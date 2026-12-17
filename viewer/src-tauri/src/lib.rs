use std::path::{Component, Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Mutex, RwLock};

use serde::{Deserialize, Serialize};
use serde_json::json;
use tauri::{AppHandle, Emitter, Manager, State, WindowEvent};
use tauri_plugin_dialog::DialogExt;

// the book folder is the app root. The navigation source is toc.yaml
// (DocFX-style), generated from contents.md; contents.md is the fallback and the
// marker that identifies a book folder. The chapters, the cover and the pictures
// of the book live in the same folder, so the file API reads them as top-level
// paths (toc.yaml, contents.md, chapter_01.md, images/pic.png, cover.jpg)
const CONTENTS_REL: &str = "contents.md";
const TOC_REL: &str = "toc.yaml";

// the books library: one folder that holds the books (each book is a subfolder
// with the book marker) and receives the books downloaded from GitHub
const BOOK_ROOT_KEY: &str = "bookRoot";
const BOOKS_DIR_KEY: &str = "booksDir";
// the books taken out of the library list: the files on disk stay, only the list
// entry is dropped
const REMOVED_BOOKS_KEY: &str = "removedBooks";

struct AppState {
    root: RwLock<PathBuf>,
    // the markdown file the operating system handed to the app: the file association
    // starts the app with the file as its argument (Windows, Linux), macOS delivers an
    // Opened event (often before the webview finishes loading); the renderer takes the
    // start file once and opens it
    startup: Mutex<Option<String>>,
    // becomes true once the renderer has attached its open-md-file listener and polled
    // startup_file(); before that, OS file-open events queue into `startup` instead of
    // emitting an event that would be lost while the webview is still booting
    renderer_ready: AtomicBool,
    // dirty state mirrored from the renderer so closing the window warns about unsaved edits
    dirty: AtomicBool,
    force_close: AtomicBool,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct Config {
    root: String,
    contents: String,
    toc: String,
    books_dir: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct BookEntry {
    name: String,
    root: String,
    current: bool,
    // the cover image the book folder carries (cover.jpg in the book folder),
    // as the path the file API reads; empty when the book has no cover
    cover: String,
}

#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
struct SaveResult {
    ok: bool,
    root: Option<String>,
    name: Option<String>,
    written: Option<usize>,
    message: Option<String>,
}

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
struct BookFile {
    path: String,
    content: String,
    // "base64" for a binary file (cover, images): the content is base64 text and
    // is decoded before writing; anything else writes the text as it is
    encoding: Option<String>,
}

#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
struct BinaryResult {
    ok: bool,
    content: Option<String>,
    size: Option<u64>,
}

#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
struct FileResult {
    ok: bool,
    content: Option<String>,
    size: Option<u64>,
    mtime_ms: Option<u64>,
}

// a book folder carries toc.yaml (the navigation source) and contents.md, and the
// chapters, the cover and the pictures next to them. book_base normalizes the
// folders a user can pick, or that stand around the installed app, into the book
// root the renderer's paths (toc.yaml, contents.md, chapter_01.md, images/…) are
// relative to: the book folder itself, a `book` subfolder of a repo, and the repo
// layout with the textbook in examples/analysis
fn book_base(dir: &Path) -> Option<PathBuf> {
    [dir.to_path_buf(), dir.join("book"), dir.join("examples").join("analysis")]
        .into_iter()
        .find(|candidate| candidate.join(TOC_REL).is_file() || candidate.join(CONTENTS_REL).is_file())
}

fn settings_file(app: &AppHandle) -> Option<PathBuf> {
    app.path().app_config_dir().ok().map(|dir| dir.join("settings.json"))
}

// settings.json keeps the book root and the books library folder; the whole file
// is read into JSON and rewritten, so adding a key never drops the other one
fn settings_value(app: &AppHandle) -> serde_json::Value {
    let Some(path) = settings_file(app) else {
        return json!({});
    };
    std::fs::read_to_string(path)
        .ok()
        .and_then(|text| serde_json::from_str(&text).ok())
        .unwrap_or(json!({}))
}

fn saved_dir(app: &AppHandle, key: &str) -> Option<PathBuf> {
    settings_value(app).get(key)?.as_str().map(PathBuf::from)
}

fn persist_dir(app: &AppHandle, key: &str, dir: &Path) {
    let Ok(_guard) = SETTINGS_LOCK.lock() else {
        return;
    };
    let mut value = settings_value(app);
    if value.is_object() {
        value[key] = json!(dir.display().to_string());
        write_settings(app, &value);
    }
}

// the default books library on every platform: ~/Documents/MatanBooks
// (on Windows %USERPROFILE%\Documents\MatanBooks). The folder is created on
// the first use, so the app can download a book before the reader picked any
// folder; a folder picked in settings overrides the default
fn default_books_dir(app: &AppHandle) -> PathBuf {
    app.path()
        .document_dir()
        .map(|docs| docs.join("MatanBooks"))
        .unwrap_or_default()
}

fn books_dir(app: &AppHandle) -> PathBuf {
    let saved = saved_dir(app, BOOKS_DIR_KEY).unwrap_or_default();
    if saved.as_os_str().is_empty() {
        let def = default_books_dir(app);
        if !def.as_os_str().is_empty() {
            let _ = std::fs::create_dir_all(&def);
        }
        return def;
    }
    saved
}

// the cover image of a book: the file named cover.* in the book folder, as the
// path the file API reads (cover.jpg is the canonical name, the other formats
// are accepted because a downloaded book can ship any of them)
const COVER_NAMES: [&str; 4] = ["cover.jpg", "cover.jpeg", "cover.png", "cover.webp"];

fn cover_rel(dir: &Path) -> String {
    COVER_NAMES
        .iter()
        .find(|name| dir.join(name).is_file())
        .map(|name| (*name).to_string())
        .unwrap_or_default()
}

// bytes as base64 text for the webview (the file API transfers text, so an image
// travels as base64 and becomes a data: URL in the renderer)
fn encode_base64(bytes: &[u8]) -> String {
    use base64::Engine;
    base64::engine::general_purpose::STANDARD.encode(bytes)
}

// folder name of a root, used as the book label in the library list
fn folder_name(path: &Path) -> String {
    path.file_name()
        .map(|name| name.to_string_lossy().to_string())
        .unwrap_or_else(|| path.display().to_string())
}

// a repository layout puts the book in a subfolder named book: the book is named by
// its own folder, not by that subfolder
fn book_name(book: &Path) -> String {
    let name = folder_name(book);
    if name != "book" {
        return name;
    }
    let parent = book.parent().map(folder_name).unwrap_or_default();
    if parent.is_empty() {
        name
    } else {
        parent
    }
}

// the library folder name must not escape the library: strip the characters
// Windows forbids in a folder name, keep it short, and refuse the dot entries
fn sanitize_name(raw: &str) -> String {
    let cleaned: String = raw
        .trim()
        .chars()
        .filter(|c| !matches!(c, '<' | '>' | ':' | '"' | '/' | '\\' | '|' | '?' | '*'))
        .filter(|c| !c.is_control())
        .collect();
    let name = cleaned.trim().trim_end_matches(['.', ' ']).to_string();
    if name.is_empty() || name == "." || name == ".." {
        return String::new();
    }
    name.chars().take(60).collect()
}

// books the app has opened: a book outside the library (a picked book folder) is
// remembered, so the switcher can come back to it after a book from the library
// becomes the current one
fn known_roots_from(value: &serde_json::Value) -> Vec<PathBuf> {
    value
        .get("knownBooks")
        .and_then(|v| v.as_array())
        .map(|array| {
            array
                .iter()
                .filter_map(|item| item.as_str().map(PathBuf::from))
                .collect()
        })
        .unwrap_or_default()
}

fn remember_root(app: &AppHandle, root: &Path) {
    let Ok(_guard) = SETTINGS_LOCK.lock() else {
        return;
    };
    let mut value = settings_value(app);
    let mut list = known_roots_from(&value);
    if !list.iter().any(|known| known == root) {
        list.push(root.to_path_buf());
    }
    if value.is_object() {
        value["knownBooks"] = json!(list.iter().map(|p| p.display().to_string()).collect::<Vec<_>>());
        write_settings(app, &value);
    }
}

// settings.json is rewritten atomically via a temp file + rename so concurrent writes never truncate
fn write_settings(app: &AppHandle, value: &serde_json::Value) {
    let Some(path) = settings_file(app) else {
        return;
    };
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    if let Ok(text) = serde_json::to_string(value) {
        let tmp = path.with_extension("json.tmp");
        if std::fs::write(&tmp, &text).is_ok() {
            if std::fs::rename(&tmp, &path).is_err() {
                let _ = std::fs::write(&path, text);
                let _ = std::fs::remove_file(&tmp);
            }
        } else {
            let _ = std::fs::write(&path, text);
        }
    }
}

// books taken out of the library list: the files on disk stay, the list entry is
// dropped, and the scan of the books folder is filtered by this list so the book
// does not come back on the next scan
fn removed_books_from(value: &serde_json::Value) -> Vec<PathBuf> {
    value
        .get(REMOVED_BOOKS_KEY)
        .and_then(|v| v.as_array())
        .map(|array| {
            array
                .iter()
                .filter_map(|item| item.as_str().map(PathBuf::from))
                .collect()
        })
        .unwrap_or_default()
}

// MATAN_ROOT wins, then the folder the user picked in the dialog, then the
// folders around the installed app; the first candidate that resolves to a book
// (book_base) is used, so a portable app placed inside the book folder works out
// of the box. When no candidate is a book, the root stays empty: the sidebar then
// shows the folder-picker prompt instead of a "file not found" error for a folder
// that is not the book
fn resolve_root(app: &AppHandle) -> PathBuf {
    let mut candidates: Vec<PathBuf> = Vec::new();
    if let Ok(value) = std::env::var("MATAN_ROOT") {
        if !value.is_empty() {
            candidates.push(PathBuf::from(value));
        }
    }
    if let Some(saved) = saved_dir(app, BOOK_ROOT_KEY) {
        candidates.push(saved);
    }
    // tauri dev runs from src-tauri: its parent is the viewer folder, the
    // parent of that is the book root
    if let Ok(cwd) = std::env::current_dir() {
        if let Some(viewer) = cwd.parent() {
            candidates.push(viewer.to_path_buf());
            if let Some(book) = viewer.parent() {
                candidates.push(book.to_path_buf());
            }
        }
    }
    if let Ok(exe) = std::env::current_exe() {
        if let Some(dir) = exe.parent() {
            if let Some(parent) = dir.parent() {
                candidates.push(parent.to_path_buf());
            }
            candidates.push(dir.to_path_buf());
        }
    }
    // the first candidate that is a book folder, normalized to its base root
    candidates
        .into_iter()
        .filter_map(|p| book_base(&p))
        .next()
        .unwrap_or_default()
}

// relative book paths must stay inside the root: no absolute paths, no
// escaping through .., no symlink-style prefixes
fn safe_join(root: &Path, rel: &str) -> Option<PathBuf> {
    let path = Path::new(rel);
    if path.is_absolute() {
        return None;
    }
    let mut depth: i32 = 0;
    for component in path.components() {
        match component {
            Component::Normal(_) => depth += 1,
            Component::CurDir => {}
            Component::ParentDir => {
                depth -= 1;
                if depth < 0 {
                    return None;
                }
            }
            _ => return None,
        }
    }
    if depth <= 0 {
        return None;
    }
    Some(root.join(path))
}

fn meta_mtime_ms(meta: &std::fs::Metadata) -> Option<u64> {
    meta.modified()
        .ok()
        .and_then(|time| time.duration_since(std::time::UNIX_EPOCH).ok())
        .map(|duration| duration.as_millis() as u64)
}

#[tauri::command]
fn get_config(app: AppHandle, state: State<'_, AppState>) -> Config {
    let root = state.root.read().unwrap_or_else(|e| e.into_inner()).clone();
    let books_dir = books_dir(&app);
    Config {
        root: root.display().to_string(),
        contents: CONTENTS_REL.to_string(),
        toc: TOC_REL.to_string(),
        books_dir: books_dir.display().to_string(),
    }
}

#[tauri::command]
fn set_dirty(state: State<'_, AppState>, dirty: bool) {
    state.dirty.store(dirty, Ordering::SeqCst);
}

#[tauri::command]
fn confirm_close(app: AppHandle, state: State<'_, AppState>) {
    state.dirty.store(false, Ordering::SeqCst);
    state.force_close.store(true, Ordering::SeqCst);
    if let Some(window) = app.get_webview_window("main") {
        let _ = window.close();
    } else {
        app.exit(0);
    }
}

#[tauri::command]
fn quit_app(app: AppHandle, state: State<'_, AppState>) {
    if !state.force_close.load(Ordering::SeqCst) && state.dirty.load(Ordering::SeqCst) {
        let _ = app.emit("close-requested", ());
    } else if let Some(window) = app.get_webview_window("main") {
        let _ = window.close();
    } else {
        app.exit(0);
    }
}

// the text of one file with its size and modification time
fn read_text(target: &Path) -> FileResult {
    match std::fs::read_to_string(target) {
        Ok(content) => {
            let meta = std::fs::metadata(target).ok();
            FileResult {
                ok: true,
                content: Some(content),
                size: meta.as_ref().map(|m| m.len()),
                mtime_ms: meta.as_ref().and_then(|m| meta_mtime_ms(m)),
            }
        }
        Err(_) => FileResult::default(),
    }
}

fn read_text_at(root: &Path, path: &str) -> FileResult {
    let Some(target) = safe_join(root, path) else {
        return FileResult::default();
    };
    read_text(&target)
}

fn read_bytes_at(root: &Path, path: &str) -> BinaryResult {
    let Some(target) = safe_join(root, path) else {
        return BinaryResult::default();
    };
    match std::fs::read(&target) {
        Ok(bytes) => BinaryResult {
            ok: true,
            content: Some(encode_base64(&bytes)),
            size: Some(bytes.len() as u64),
        },
        Err(_) => BinaryResult::default(),
    }
}

#[tauri::command]
async fn read_file(state: State<'_, AppState>, path: String) -> Result<FileResult, String> {
    let root = state.root.read().unwrap_or_else(|e| e.into_inner()).clone();
    tauri::async_runtime::spawn_blocking(move || read_text_at(&root, &path))
        .await
        .map_err(|e| e.to_string())
}

fn collect_markdown_files(base: &Path, dir: &Path, out: &mut Vec<String>) {
    let Ok(entries) = std::fs::read_dir(dir) else {
        return;
    };
    for entry in entries.flatten() {
        let path = entry.path();
        let name = entry.file_name().to_string_lossy().to_string();
        if name.starts_with('.') || name == "node_modules" {
            continue;
        }
        let Ok(ft) = entry.file_type() else {
            continue;
        };
        if ft.is_dir() {
            collect_markdown_files(base, &path, out);
        } else if ft.is_file() {
            let lower = name.to_lowercase();
            if lower.ends_with(".md") || lower.ends_with(".markdown") {
                if let Ok(rel) = path.strip_prefix(base) {
                    let normalized = rel.to_string_lossy().replace('\\', "/");
                    out.push(normalized);
                }
            }
        }
    }
}

// the markdown files of the open book root (book-relative paths, sorted): the
// renderer builds the book-wide search and the cross-reference index over every
// markdown file of the folder and its subfolders, not only top-level chapters
#[tauri::command]
fn list_book_markdown(state: State<'_, AppState>) -> Vec<String> {
    let root = state.root.read().unwrap_or_else(|e| e.into_inner()).clone();
    let mut files = Vec::new();
    collect_markdown_files(&root, &root, &mut files);
    files.sort();
    files
}

// a binary file of a book (the cover, a picture the markdown links to): the bytes
// travel as base64 and the renderer turns them into a data: URL. The book folder is
// given per call, so the open book and any other book of the library read the same
// way — the start screen reads the title and the chapter count of every book too
#[tauri::command]
async fn read_book_file(root: String, path: String) -> Result<FileResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(base) = book_base(&PathBuf::from(&root)) else {
            return FileResult::default();
        };
        read_text_at(&base, &path)
    })
    .await
    .map_err(|e| e.to_string())
}

const BOOK_WRITE_EXT: [&str; 5] = ["yaml", "yml", "md", "markdown", "txt"];

#[tauri::command]
async fn write_book_file(root: String, path: String, content: String) -> Result<FileResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(base) = book_base(&PathBuf::from(&root)) else {
            return FileResult::default();
        };
        let extension = PathBuf::from(&path)
            .extension()
            .map(|ext| ext.to_string_lossy().to_lowercase())
            .unwrap_or_default();
        if !BOOK_WRITE_EXT.contains(&extension.as_str()) {
            return FileResult::default();
        }
        let Some(target) = safe_join(&base, &path) else {
            return FileResult::default();
        };
        if let Some(parent) = target.parent() {
            if std::fs::create_dir_all(parent).is_err() {
                return FileResult::default();
            }
        }
        match std::fs::write(&target, content) {
            Ok(_) => {
                let meta = std::fs::metadata(&target).ok();
                FileResult {
                    ok: true,
                    content: None,
                    size: meta.as_ref().map(|m| m.len()),
                    mtime_ms: meta.as_ref().and_then(|m| meta_mtime_ms(m)),
                }
            }
            Err(_) => FileResult::default(),
        }
    })
    .await
    .map_err(|e| e.to_string())
}

#[tauri::command]
async fn read_book_binary(root: String, path: String) -> Result<BinaryResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(base) = book_base(&PathBuf::from(&root)) else {
            return BinaryResult::default();
        };
        read_bytes_at(&base, &path)
    })
    .await
    .map_err(|e| e.to_string())
}

#[tauri::command]
async fn write_file(state: State<'_, AppState>, path: String, content: String) -> Result<FileResult, String> {
    let root = state.root.read().unwrap_or_else(|e| e.into_inner()).clone();
    tauri::async_runtime::spawn_blocking(move || {
        let Some(target) = safe_join(&root, &path) else {
            return FileResult::default();
        };
        if let Some(parent) = target.parent() {
            if std::fs::create_dir_all(parent).is_err() {
                return FileResult::default();
            }
        }
        match std::fs::write(&target, content) {
            Ok(_) => {
                let meta = std::fs::metadata(&target).ok();
                FileResult {
                    ok: true,
                    content: None,
                    size: meta.as_ref().map(|m| m.len()),
                    mtime_ms: meta.as_ref().and_then(|m| meta_mtime_ms(m)),
                }
            }
            Err(_) => FileResult::default(),
        }
    })
    .await
    .map_err(|e| e.to_string())
}

// the text formats the app can write (the reader edits markdown)
const EDIT_EXT: [&str; 3] = ["md", "markdown", "txt"];

// a markdown file the operating system handed to the app: the extension filter is the
// one the file picker uses, and the file has to be on disk
fn md_path(candidate: &Path) -> Option<String> {
    let extension = candidate
        .extension()
        .map(|ext| ext.to_string_lossy().to_lowercase())
        .unwrap_or_default();
    if !EDIT_EXT.contains(&extension.as_str()) || !candidate.is_file() {
        return None;
    }
    Some(candidate.display().to_string())
}

// the file association launches the app with the file as one of its arguments
// (Windows and Linux), so the start file is read from the command line
fn md_arg() -> Option<String> {
    std::env::args().skip(1).find_map(|arg| md_path(&PathBuf::from(arg)))
}

// fallback buffer if an OS file-open event ever arrives before AppState is managed
static EARLY_STARTUP_MD: Mutex<Option<String>> = Mutex::new(None);

// the renderer takes the start file once, so opening it again is not repeated;
// flipping renderer_ready under the same mutex ensures no RunEvent::Opened falls
// into the gap between checking the flag and storing the startup path
#[tauri::command]
fn startup_file(state: State<'_, AppState>) -> Option<String> {
    let mut guard = state.startup.lock().unwrap_or_else(|e| e.into_inner());
    state.renderer_ready.store(true, Ordering::SeqCst);
    let early = EARLY_STARTUP_MD.lock().unwrap_or_else(|e| e.into_inner()).take();
    guard.take().or(early)
}

fn focus_main_window(app: &AppHandle) {
    let handle = app.clone();
    let _ = app.run_on_main_thread(move || {
        if let Some(window) = handle.get_webview_window("main") {
            if window.is_minimized().unwrap_or(false) {
                let _ = window.unminimize();
            }
            let _ = window.show();
            let _ = window.set_focus();
        }
    });
}

fn deliver_md_file(app: &AppHandle, path: String) {
    let Some(state) = app.try_state::<AppState>() else {
        *EARLY_STARTUP_MD.lock().unwrap_or_else(|e| e.into_inner()) = Some(path);
        return;
    };
    let mut guard = state.startup.lock().unwrap_or_else(|e| e.into_inner());
    if state.renderer_ready.load(Ordering::SeqCst) {
        drop(guard);
        focus_main_window(app);
        let _ = app.emit("open-md-file", path);
    } else {
        *guard = Some(path);
    }
}

// a file the reader picked with the system dialog lives outside the book root, so
// it is read and written by its absolute path; writing is limited to the text
// formats the app edits, so a pick cannot overwrite a binary file
#[tauri::command]
async fn read_any(path: String) -> Result<FileResult, String> {
    tauri::async_runtime::spawn_blocking(move || read_text(&PathBuf::from(&path)))
        .await
        .map_err(|e| e.to_string())
}

// a binary file by its absolute path: the archive the reader pointed at, read as
// base64 bytes and unzipped by the renderer
#[tauri::command]
async fn read_any_binary(path: String) -> Result<BinaryResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let target = PathBuf::from(&path);
        match std::fs::read(&target) {
            Ok(bytes) => BinaryResult {
                ok: true,
                content: Some(encode_base64(&bytes)),
                size: Some(bytes.len() as u64),
            },
            Err(_) => BinaryResult::default(),
        }
    })
    .await
    .map_err(|e| e.to_string())
}

#[tauri::command]
async fn write_any(path: String, content: String) -> Result<FileResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let extension = PathBuf::from(&path)
            .extension()
            .map(|ext| ext.to_string_lossy().to_lowercase())
            .unwrap_or_default();
        if !EDIT_EXT.contains(&extension.as_str()) {
            return FileResult::default();
        }
        let target = PathBuf::from(&path);
        if let Some(parent) = target.parent() {
            let _ = std::fs::create_dir_all(parent);
        }
        match std::fs::write(&target, content) {
            Ok(_) => {
                let meta = std::fs::metadata(&target).ok();
                FileResult {
                    ok: true,
                    content: None,
                    size: meta.as_ref().map(|m| m.len()),
                    mtime_ms: meta.as_ref().and_then(|m| meta_mtime_ms(m)),
                }
            }
            Err(_) => FileResult::default(),
        }
    })
    .await
    .map_err(|e| e.to_string())
}

// the list of files the reader has opened: absolute paths, the freshest first,
// kept by the shell side (settings.json of the app, dev-settings.json of the dev
// server) so the behaviour is the same in Tauri and in the browser
const OPEN_FILES_KEY: &str = "openFiles";
const OPEN_FILES_MAX: usize = 20;

// serializes the read-modify-write cycles over settings.json (a settings save
// and an open-file update arriving together must not lose each other's change)
static SETTINGS_LOCK: Mutex<()> = Mutex::new(());

fn open_paths_from(value: &serde_json::Value) -> Vec<String> {
    value
        .get(OPEN_FILES_KEY)
        .and_then(|v| v.as_array())
        .map(|array| array.iter().filter_map(|item| item.as_str().map(String::from)).collect())
        .unwrap_or_default()
}

fn open_paths(app: &AppHandle) -> Vec<String> {
    open_paths_from(&settings_value(app))
}

fn update_open_paths(app: &AppHandle, mut update: impl FnMut(&mut Vec<String>)) {
    let Ok(_guard) = SETTINGS_LOCK.lock() else {
        return;
    };
    let mut value = settings_value(app);
    if value.is_object() {
        let mut list = open_paths_from(&value);
        update(&mut list);
        value[OPEN_FILES_KEY] = json!(list);
        // the atomic temp-file + rename write: a concurrent settings save never
        // sees a truncated settings.json
        write_settings(app, &value);
    }
}

fn open_files_list(app: &AppHandle) -> Vec<OpenFile> {
    open_paths(app)
        .into_iter()
        .map(|path| {
            let file = PathBuf::from(&path);
            OpenFile {
                name: folder_name(&file),
                missing: !file.is_file(),
                path,
            }
        })
        .collect()
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct OpenFile {
    path: String,
    name: String,
    // the file is not on disk any more: the list row says so and cannot open it
    missing: bool,
}

#[tauri::command]
fn list_open_files(app: AppHandle) -> Vec<OpenFile> {
    open_files_list(&app)
}

// the file joins the list at the front; a path that is already listed moves up
fn remember_open_file(app: &AppHandle, path: &str) {
    update_open_paths(app, |list| {
        list.retain(|known| known != path);
        list.insert(0, path.to_string());
        list.truncate(OPEN_FILES_MAX);
    });
}

#[tauri::command]
fn add_open_file(app: AppHandle, path: String) -> Vec<OpenFile> {
    remember_open_file(&app, &path);
    open_files_list(&app)
}

#[tauri::command]
fn remove_open_file(app: AppHandle, path: String) -> Vec<OpenFile> {
    update_open_paths(&app, |list| {
        list.retain(|known| known != &path);
    });
    open_files_list(&app)
}

// system file picker for a markdown file; async so the blocking dialog does not
// run on the main thread. The picked file joins the list of opened files
#[tauri::command]
async fn choose_md_file(app: AppHandle) -> Result<Option<String>, String> {
    let picked = app
        .dialog()
        .file()
        .add_filter("Markdown", &["md", "markdown"])
        .set_title("Открыть Markdown-файл")
        .blocking_pick_file();
    let Some(chosen) = picked else {
        return Ok(None);
    };
    let file = chosen.into_path().map_err(|e| e.to_string())?;
    let path = file.display().to_string();
    remember_open_file(&app, &path);
    Ok(Some(path))
}

// file picker for a book archive: one .zip file, the app unzips it into the library
#[tauri::command]
async fn choose_zip(app: AppHandle) -> Result<Option<String>, String> {
    let picked = app
        .dialog()
        .file()
        .add_filter("Zip", &["zip"])
        .set_title("Архив книги")
        .blocking_pick_file();
    let Some(chosen) = picked else {
        return Ok(None);
    };
    let file = chosen.into_path().map_err(|e| e.to_string())?;
    Ok(Some(file.display().to_string()))
}

// folder picker; async so the blocking dialog does not run on the main thread
#[tauri::command]
async fn choose_root(app: AppHandle, state: State<'_, AppState>) -> Result<Option<String>, String> {
    let current = state.root.read().unwrap_or_else(|e| e.into_inner()).clone();
    let picked = app
        .dialog()
        .file()
        .set_directory(if current.as_os_str().is_empty() {
            std::env::current_dir().unwrap_or_default()
        } else {
            current.clone()
        })
        .set_title("Папка книги")
        .blocking_pick_folder();
    let chosen = match picked {
        Some(path) => path.into_path().map_err(|e| e.to_string())?,
        None => return Ok(None),
    };
    // picking a folder that is not the book root (the book subfolder of a repo,
    // the repo root with examples/analysis) is the same book: normalize it so the
    // renderer's paths resolve, and remember it for the next start
    let root = book_base(&chosen).unwrap_or_else(|| chosen.clone());
    *state.root.write().unwrap_or_else(|e| e.into_inner()) = root.clone();
    persist_dir(&app, BOOK_ROOT_KEY, &root);
    remember_root(&app, &root);
    Ok(Some(root.display().to_string()))
}

// the library scan, the remembered books and the current book, merged and
// deduplicated; a path that is not a book root (a repo folder with examples/analysis,
// a book subfolder) is normalized by book_base the same way the picker normalizes.
// Books the reader took out of the list are skipped
fn add_book(
    entries: &mut Vec<BookEntry>,
    seen: &mut Vec<PathBuf>,
    path: PathBuf,
    current: &Path,
    removed: &[PathBuf],
) {
    let Some(book) = book_base(&path) else {
        return;
    };
    if seen.iter().any(|known| known == &book) {
        return;
    }
    if removed.iter().any(|taken| taken == &book) {
        return;
    }
    seen.push(book.clone());
    entries.push(BookEntry {
        name: book_name(&book),
        root: book.display().to_string(),
        current: book == current,
        cover: cover_rel(&book),
    });
}

// the books library: subfolders of the library folder that carry the book marker,
// plus the remembered books (book folders picked outside the library) and the
// current book, so the switcher always shows what the app can open
fn collect_books(app: &AppHandle, root: &Path) -> Vec<BookEntry> {
    let settings = settings_value(app);
    let removed = removed_books_from(&settings);
    let mut entries: Vec<BookEntry> = Vec::new();
    let mut seen: Vec<PathBuf> = Vec::new();
    let dir = books_dir(app);
    if !dir.as_os_str().is_empty() {
        if let Ok(reads) = std::fs::read_dir(&dir) {
            for entry in reads.flatten() {
                add_book(&mut entries, &mut seen, entry.path(), root, &removed);
            }
        }
    }
    for known in known_roots_from(&settings) {
        add_book(&mut entries, &mut seen, known, root, &removed);
    }
    add_book(&mut entries, &mut seen, root.to_path_buf(), root, &removed);
    entries.sort_by(|a, b| a.name.to_lowercase().cmp(&b.name.to_lowercase()));
    entries
}

#[tauri::command]
async fn list_books(app: AppHandle, state: State<'_, AppState>) -> Result<Vec<BookEntry>, String> {
    let root = state.root.read().unwrap_or_else(|e| e.into_inner()).clone();
    tauri::async_runtime::spawn_blocking(move || collect_books(&app, &root))
        .await
        .map_err(|e| e.to_string())
}

// repoint the app at a book from the library: the same normalization as the folder
// picker (a repo folder resolves to its book), persisted as the book root
#[tauri::command]
fn set_book_root(app: AppHandle, state: State<'_, AppState>, root: String) -> Result<String, String> {
    let path = PathBuf::from(&root);
    let Some(base) = book_base(&path) else {
        return Err("не папка книги".to_string());
    };
    *state.root.write().unwrap_or_else(|e| e.into_inner()) = base.clone();
    persist_dir(&app, BOOK_ROOT_KEY, &base);
    remember_root(&app, &base);
    // opening a book that was taken out of the list brings it back: the removal
    // covers the list, not the files, and the reader asked for this book
    if let Ok(_guard) = SETTINGS_LOCK.lock() {
        let mut value = settings_value(&app);
        if value.is_object() {
            if let Some(array) = value.get(REMOVED_BOOKS_KEY).and_then(|v| v.as_array()) {
                let kept: Vec<serde_json::Value> = array
                    .iter()
                    .filter(|item| item.as_str().map(PathBuf::from) != Some(base.clone()))
                    .cloned()
                    .collect();
                value[REMOVED_BOOKS_KEY] = json!(kept);
                write_settings(&app, &value);
            }
        }
    }
    Ok(base.display().to_string())
}

// the library folder is free-form (it is not a book), and is created on demand
// so the GitHub download has a place to write into
#[tauri::command]
fn set_books_dir(app: AppHandle, dir: String) -> Result<String, String> {
    let path = PathBuf::from(&dir);
    if path.as_os_str().is_empty() {
        return Err("папка книг не указана".to_string());
    }
    if !path.exists() {
        std::fs::create_dir_all(&path).map_err(|e| e.to_string())?;
    }
    persist_dir(&app, BOOKS_DIR_KEY, &path);
    Ok(path.display().to_string())
}

// first launch: has the reader already been asked to download the demo books
// (the question is asked once, the answer is kept in settings.json)
const DEMO_ASKED_KEY: &str = "demoAsked";

#[tauri::command]
fn get_demo_asked(app: AppHandle) -> bool {
    settings_value(&app)
        .get(DEMO_ASKED_KEY)
        .and_then(|v| v.as_bool())
        .unwrap_or(false)
}

#[tauri::command]
fn set_demo_asked(app: AppHandle, asked: bool) -> bool {
    let Ok(_guard) = SETTINGS_LOCK.lock() else {
        return asked;
    };
    let mut value = settings_value(&app);
    if value.is_object() {
        value[DEMO_ASKED_KEY] = json!(asked);
        write_settings(&app, &value);
    }
    asked
}

// update check: the app looks for a newer release on GitHub, at most once a day;
// the time of the last check (unix milliseconds) lives in settings.json, so the
// startup check runs only when a day has passed since the previous one
const UPDATE_CHECK_KEY: &str = "updateCheckAt";

#[tauri::command]
fn get_update_check(app: AppHandle) -> i64 {
    settings_value(&app)
        .get(UPDATE_CHECK_KEY)
        .and_then(|v| v.as_i64())
        .unwrap_or(0)
}

#[tauri::command]
fn set_update_check(app: AppHandle, at: i64) -> i64 {
    let Ok(_guard) = SETTINGS_LOCK.lock() else {
        return at;
    };
    let mut value = settings_value(&app);
    if value.is_object() {
        value[UPDATE_CHECK_KEY] = json!(at);
        write_settings(&app, &value);
    }
    at
}

// the version of the running app: tauri.conf.json puts it in the package info
#[tauri::command]
fn get_app_version(app: AppHandle) -> String {
    app.package_info().version.to_string()
}

// the AI assistant settings on the desktop: the same environment variables the
// web server reads (MATAN_AI_API_KEY / OPENAI_API_KEY, MATAN_AI_BASE_URL,
// MATAN_AI_MODEL). The key goes to the renderer only when set and is used
// solely as the Bearer token of the provider the user configured
#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct AiEnvConfig {
    api_key: String,
    default_base_url: String,
    default_model: String,
}

#[tauri::command]
fn get_ai_env_config() -> AiEnvConfig {
    let env = |name: &str| std::env::var(name).unwrap_or_default();
    let primary = env("MATAN_AI_API_KEY");
    let api_key = if primary.trim().is_empty() {
        env("OPENAI_API_KEY")
    } else {
        primary
    };
    AiEnvConfig {
        api_key: api_key.trim().to_string(),
        default_base_url: env("MATAN_AI_BASE_URL").trim().to_string(),
        default_model: env("MATAN_AI_MODEL").trim().to_string(),
    }
}

// the release page of the repository: the app asks the operating system to open it
// in the system browser, because the app's own webview is not a browser and the
// installer of the platform is downloaded there; the standard opener of each
// platform is used, and a failed open is written to a log next to the settings
const RELEASES_URL: &str = "https://github.com/dmitrykolchev/matan/releases/latest";

fn open_url(url: &str) -> Result<(), String> {
    let spawned = {
        #[cfg(target_os = "windows")]
        {
            std::process::Command::new("cmd").args(["/C", "start", "", url]).spawn()
        }
        #[cfg(target_os = "macos")]
        {
            std::process::Command::new("open").arg(url).spawn()
        }
        #[cfg(target_os = "linux")]
        {
            std::process::Command::new("xdg-open").arg(url).spawn()
        }
        #[cfg(not(any(target_os = "windows", target_os = "macos", target_os = "linux")))]
        {
            Err(std::io::Error::new(
                std::io::ErrorKind::Unsupported,
                "no opener for this platform",
            ))
        }
    };
    match spawned {
        Ok(_) => Ok(()),
        Err(e) => Err(format!("the release page did not open: {e}")),
    }
}

#[tauri::command]
fn open_releases(app: AppHandle) -> String {
    match open_url(RELEASES_URL) {
        Ok(()) => "opened".to_string(),
        Err(text) => {
            if let Ok(dir) = app.path().app_config_dir() {
                let _ = std::fs::write(dir.join("release-page.log"), text.clone());
            }
            text
        }
    }
}

// native picker for the books library folder
#[tauri::command]
async fn choose_books_dir(app: AppHandle) -> Result<Option<String>, String> {
    let current = books_dir(&app);
    let picked = app
        .dialog()
        .file()
        .set_directory(if current.as_os_str().is_empty() {
            std::env::current_dir().unwrap_or_default()
        } else {
            current.clone()
        })
        .set_title("Папка книг")
        .blocking_pick_folder();
    let Some(path) = picked.map(|p| p.into_path().map_err(|e| e.to_string())) else {
        return Ok(None);
    };
    let path = path?;
    persist_dir(&app, BOOKS_DIR_KEY, &path);
    Ok(Some(path.display().to_string()))
}

// take a book out of the library list: the files on disk are untouched, the entry
// goes into removedBooks and the remembered book is dropped. The scan of the books
// folder filters by removedBooks, so the book does not reappear
#[tauri::command]
async fn remove_book(app: AppHandle, state: State<'_, AppState>, root: String) -> Result<Vec<BookEntry>, String> {
    let current_root = state.root.read().unwrap_or_else(|e| e.into_inner()).clone();
    tauri::async_runtime::spawn_blocking(move || {
        let path = PathBuf::from(&root);
        let book = book_base(&path).unwrap_or(path);
        if let Ok(_guard) = SETTINGS_LOCK.lock() {
            let mut value = settings_value(&app);
            let mut removed = removed_books_from(&value);
            if !removed.iter().any(|taken| taken == &book) {
                removed.push(book.clone());
            }
            let mut known = known_roots_from(&value);
            known.retain(|known| known != &book);
            if value.is_object() {
                value[REMOVED_BOOKS_KEY] =
                    json!(removed.iter().map(|p| p.display().to_string()).collect::<Vec<_>>());
                value["knownBooks"] =
                    json!(known.iter().map(|p| p.display().to_string()).collect::<Vec<_>>());
                write_settings(&app, &value);
            }
        }
        collect_books(&app, &current_root)
    })
    .await
    .map_err(|e| e.to_string())
}

fn open_folder(dir: &Path) -> Result<(), String> {
    if dir.as_os_str().is_empty() || !dir.exists() {
        return Err("папка книги не найдена".to_string());
    }
    let spawned = {
        #[cfg(target_os = "windows")]
        {
            std::process::Command::new("explorer").arg(dir).spawn()
        }
        #[cfg(target_os = "macos")]
        {
            std::process::Command::new("open").arg(dir).spawn()
        }
        #[cfg(target_os = "linux")]
        {
            std::process::Command::new("xdg-open").arg(dir).spawn()
        }
        #[cfg(not(any(target_os = "windows", target_os = "macos", target_os = "linux")))]
        {
            Err(std::io::Error::new(
                std::io::ErrorKind::Unsupported,
                "no opener for this platform",
            ))
        }
    };
    spawned.map(|_| ()).map_err(|e| format!("не удалось открыть папку: {e}"))
}

#[tauri::command]
fn reveal_book_dir(state: State<'_, AppState>, root: Option<String>) -> Result<(), String> {
    if let Some(target_root) = root {
        let trimmed = target_root.trim();
        if !trimmed.is_empty() {
            let candidate = PathBuf::from(trimmed);
            let resolved = book_base(&candidate).unwrap_or(candidate);
            return open_folder(&resolved);
        }
    }
    let current = state.root.read().unwrap_or_else(|e| e.into_inner()).clone();
    open_folder(&current)
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct DropTarget {
    kind: String,
    path: String,
}

#[tauri::command]
fn inspect_dropped_path(path: String) -> DropTarget {
    let p = PathBuf::from(&path);
    if p.is_dir() {
        if let Some(base) = book_base(&p) {
            return DropTarget {
                kind: "book".to_string(),
                path: base.display().to_string(),
            };
        }
        return DropTarget {
            kind: "unknown".to_string(),
            path,
        };
    }
    if let Some(md) = md_path(&p) {
        return DropTarget {
            kind: "md".to_string(),
            path: md,
        };
    }
    let ext = p
        .extension()
        .map(|e| e.to_string_lossy().to_lowercase())
        .unwrap_or_default();
    if ext == "zip" && p.is_file() {
        return DropTarget {
            kind: "zip".to_string(),
            path,
        };
    }
    DropTarget {
        kind: "unknown".to_string(),
        path,
    }
}

const IMAGE_EXT: [&str; 6] = ["png", "jpg", "jpeg", "gif", "webp", "svg"];

#[tauri::command]
async fn save_book_image(
    state: State<'_, AppState>,
    filename: String,
    data_base64: String,
) -> Result<SaveResult, String> {
    let root = state.root.read().unwrap_or_else(|e| e.into_inner()).clone();
    if root.as_os_str().is_empty() || !root.exists() {
        return Ok(SaveResult {
            ok: false,
            message: Some("папка книги не найдена".to_string()),
            ..Default::default()
        });
    }
    tauri::async_runtime::spawn_blocking(move || {
        let path_obj = Path::new(&filename);
        let ext = path_obj
            .extension()
            .map(|e| e.to_string_lossy().to_lowercase())
            .unwrap_or_default();
        if !IMAGE_EXT.contains(&ext.as_str()) {
            return Ok(SaveResult {
                ok: false,
                message: Some("неподдерживаемый формат изображения".to_string()),
                ..Default::default()
            });
        }
        let raw_stem = path_obj
            .file_stem()
            .map(|s| s.to_string_lossy().to_string())
            .unwrap_or_default();
        let cleaned_stem: String = sanitize_name(&raw_stem)
            .chars()
            .map(|c| if c.is_alphanumeric() || c == '-' || c == '_' { c } else { '-' })
            .collect();
        let stem = cleaned_stem.trim_matches('-');
        let stem = if stem.is_empty() { "image" } else { stem };

        let encoded = data_base64
            .split_once(";base64,")
            .map(|(_, b)| b)
            .unwrap_or(&data_base64)
            .trim();
        let bytes = {
            use base64::Engine;
            base64::engine::general_purpose::STANDARD
                .decode(encoded)
                .map_err(|e| format!("изображение не декодировано: {e}"))?
        };
        if bytes.is_empty() || bytes.len() > 16 * 1024 * 1024 {
            return Ok(SaveResult {
                ok: false,
                message: Some("недопустимый размер изображения".to_string()),
                ..Default::default()
            });
        }

        let images_dir = root.join("images");
        std::fs::create_dir_all(&images_dir).map_err(|e| e.to_string())?;

        let mut candidate = format!("{stem}.{ext}");
        let mut idx = 2usize;
        while images_dir.join(&candidate).exists() && idx < 1000 {
            candidate = format!("{stem}-{idx}.{ext}");
            idx += 1;
        }
        let rel = format!("images/{candidate}");
        let Some(target) = safe_join(&root, &rel) else {
            return Ok(SaveResult {
                ok: false,
                message: Some("недопустимый путь изображения".to_string()),
                ..Default::default()
            });
        };
        std::fs::write(&target, &bytes).map_err(|e| e.to_string())?;
        Ok(SaveResult {
            ok: true,
            root: Some(rel),
            name: Some(candidate),
            written: Some(bytes.len()),
            message: None,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn save_text_dialog(
    app: AppHandle,
    default_name: String,
    content: String,
) -> Result<bool, String> {
    let file_name = sanitize_name(&default_name);
    let file_name = if file_name.is_empty() {
        "study-notes.md".to_string()
    } else {
        file_name
    };
    let picked = app
        .dialog()
        .file()
        .add_filter("Markdown", &["md"])
        .set_file_name(&file_name)
        .blocking_save_file();
    let Some(chosen) = picked else {
        return Ok(false);
    };
    let target = chosen.into_path().map_err(|e| e.to_string())?;
    tauri::async_runtime::spawn_blocking(move || std::fs::write(&target, content))
        .await
        .map_err(|e| e.to_string())?
        .map_err(|e| e.to_string())?;
    Ok(true)
}

#[tauri::command]
async fn save_md_as(
    app: AppHandle,
    default_name: String,
    content: String,
) -> Result<Option<String>, String> {
    let cleaned = sanitize_name(&default_name);
    let file_name = if cleaned.is_empty() {
        "untitled.md".to_string()
    } else {
        let ext = PathBuf::from(&cleaned)
            .extension()
            .map(|e| e.to_string_lossy().to_lowercase())
            .unwrap_or_default();
        if EDIT_EXT.contains(&ext.as_str()) {
            cleaned
        } else {
            format!("{cleaned}.md")
        }
    };
    let picked = app
        .dialog()
        .file()
        .add_filter("Markdown", &["md", "markdown"])
        .add_filter("Text", &["txt"])
        .set_title("Сохранить Markdown-файл")
        .set_file_name(&file_name)
        .blocking_save_file();
    let Some(chosen) = picked else {
        return Ok(None);
    };
    let mut target = chosen.into_path().map_err(|e| e.to_string())?;
    let ext = target
        .extension()
        .map(|e| e.to_string_lossy().to_lowercase())
        .unwrap_or_default();
    if ext.is_empty() {
        target.set_extension("md");
    }
    let write_target = target.clone();
    tauri::async_runtime::spawn_blocking(move || {
        if let Some(parent) = write_target.parent() {
            std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
        }
        std::fs::write(&write_target, content).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())??;
    let path_str = target.display().to_string();
    remember_open_file(&app, &path_str);
    Ok(Some(path_str))
}

// write a downloaded book into the library: books/<name>/<file> — the layout the
// renderer's paths expect, so a downloaded book is the whole bundle: the markdown,
// the cover and the images the markdown links to. Relative paths are validated by
// safe_join against the book folder and no file escapes it; a base64 file (an
// image) is decoded before writing
#[tauri::command]
async fn save_book(app: AppHandle, name: String, files: Vec<BookFile>) -> Result<SaveResult, String> {
    let books_dir = books_dir(&app);
    if books_dir.as_os_str().is_empty() {
        return Err("папка книг не указана".to_string());
    }
    let name = sanitize_name(&name);
    if name.is_empty() {
        return Err("имя книги не подходит для папки".to_string());
    }
    tauri::async_runtime::spawn_blocking(move || {
        let base = books_dir.join(&name);
        let mut written = 0;
        for file in &files {
            let Some(target) = safe_join(&base, &file.path) else {
                return Err(format!("файл вне книги: {}", file.path));
            };
            if let Some(parent) = target.parent() {
                std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
            }
            let bytes = match file.encoding.as_deref() {
                Some("base64") => {
                    use base64::Engine;
                    base64::engine::general_purpose::STANDARD
                        .decode(&file.content)
                        .map_err(|e| format!("файл {path} не декодирован: {e}", path = file.path))?
                }
                _ => file.content.as_bytes().to_vec(),
            };
            std::fs::write(&target, bytes).map_err(|e| e.to_string())?;
            written += 1;
        }
        Ok(SaveResult {
            ok: true,
            root: Some(base.display().to_string()),
            name: Some(name),
            written: Some(written),
            message: None,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

pub fn run() {
    let app = tauri::Builder::default()
        // register AppState before .build()/.run() so early macOS RunEvent::Opened
        // callbacks firing before setup() never panic on unmanaged state
        .manage(AppState {
            root: RwLock::new(PathBuf::new()),
            startup: Mutex::new(md_arg()),
            renderer_ready: AtomicBool::new(false),
            dirty: AtomicBool::new(false),
            force_close: AtomicBool::new(false),
        })
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_http::init())
        .plugin(tauri_plugin_single_instance::init(|app, args, _env| {
            // a second instance does not start: the arguments of the new launch go to
            // the running one, so a double-clicked markdown file opens in the window
            // that is already on screen
            if let Some(path) = args
                .iter()
                .skip(1)
                .find_map(|arg| md_path(&PathBuf::from(arg)))
            {
                deliver_md_file(app, path);
            }
        }))
        .setup(|app| {
            let root = resolve_root(&app.handle().clone());
            // the book the app starts on belongs to the library list, so the
            // switcher can return to it after a downloaded book becomes current
            if !root.as_os_str().is_empty() {
                remember_root(&app.handle().clone(), &root);
            }
            if let Some(state) = app.try_state::<AppState>() {
                *state.root.write().unwrap_or_else(|e| e.into_inner()) = root;
            }
            Ok(())
        })
        .on_window_event(|window, event| {
            match event {
                WindowEvent::CloseRequested { api, .. } => {
                    let state = window.state::<AppState>();
                    if !state.force_close.load(Ordering::SeqCst) && state.dirty.load(Ordering::SeqCst) {
                        api.prevent_close();
                        let _ = window.emit("close-requested", ());
                    }
                }
                WindowEvent::DragDrop(tauri::DragDropEvent::Drop { paths, .. }) => {
                    let list: Vec<String> = paths
                        .iter()
                        .map(|p| p.display().to_string())
                        .collect();
                    if !list.is_empty() {
                        let _ = window.emit("drop-paths", list);
                    }
                }
                _ => {}
            }
        })
        .invoke_handler(tauri::generate_handler![
            get_config,
            set_dirty,
            confirm_close,
            quit_app,
            read_file,
            list_book_markdown,
            read_book_file,
            write_book_file,
            read_book_binary,
            read_any,
            write_file,
            write_any,
            startup_file,
            choose_root,
            choose_md_file,
            choose_zip,
            read_any_binary,
            list_open_files,
            add_open_file,
            remove_open_file,
            list_books,
            set_book_root,
            set_books_dir,
            get_demo_asked,
            set_demo_asked,
            get_update_check,
            set_update_check,
            get_app_version,
            get_ai_env_config,
            open_releases,
            choose_books_dir,
            remove_book,
            save_book,
            save_book_image,
            save_text_dialog,
            save_md_as,
            reveal_book_dir,
            inspect_dropped_path
        ])
        .build(tauri::generate_context!())
        .expect("error while running Matan Viewer");
    app.run(|app_handle, event| {
        // macOS delivers a double-clicked markdown file via AppleEvent (RunEvent::Opened);
        // on cold start this arrives before the webview loads, so deliver_md_file stores
        // it in startup until startup_file() signals the renderer is ready
        #[cfg(target_os = "macos")]
        if let tauri::RunEvent::Opened { urls } = event {
            if let Some(path) = urls
                .iter()
                .find_map(|url| url.to_file_path().ok().and_then(|file| md_path(&file)))
            {
                deliver_md_file(app_handle, path);
            }
        }
        #[cfg(not(target_os = "macos"))]
        {
            let _ = (app_handle, event);
        }
    });
}
