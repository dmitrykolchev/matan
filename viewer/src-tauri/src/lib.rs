mod pandoc;
use std::collections::HashMap;
use std::io::{Read, Seek};
use std::path::{Component, Path, PathBuf};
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
    // the markdown file the operating system handed to the app on a cold start: the
    // file association starts the app with the file as its argument (Windows, Linux);
    // the renderer takes the start file once and opens it
    startup: Mutex<Option<String>>,
    // per-window dirty state mirrored from the renderers, so closing a window warns
    // about its own unsaved edits (several windows can be open at once)
    dirty: Mutex<HashMap<String, bool>>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct Config {
    root: String,
    contents: String,
    toc: String,
    books_dir: String,
    platform: String,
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

// the advanced Monaco options file: JSON with comments next to settings.json in
// the app config directory, so it survives reinstalls; the renderer seeds it
// with the commented template on first open and writes it back on save
fn editor_options_file(app: &AppHandle) -> Option<PathBuf> {
    app.path().app_config_dir().ok().map(|dir| dir.join("editor-options.json"))
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct EditorOptionsFile {
    path: String,
    text: Option<String>,
}

#[tauri::command]
fn get_editor_options(app: AppHandle) -> Result<EditorOptionsFile, String> {
    let path = editor_options_file(&app).ok_or_else(|| "каталог настроек недоступен".to_string())?;
    let text = std::fs::read_to_string(&path).ok();
    Ok(EditorOptionsFile {
        path: path.display().to_string(),
        text,
    })
}

#[tauri::command]
fn save_editor_options(app: AppHandle, text: String) -> Result<(), String> {
    let path = editor_options_file(&app).ok_or_else(|| "каталог настроек недоступен".to_string())?;
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    let tmp = path.with_extension("json.tmp");
    if std::fs::write(&tmp, &text).is_ok() {
        if std::fs::rename(&tmp, &path).is_err() {
            let _ = std::fs::write(&path, text);
            let _ = std::fs::remove_file(&tmp);
        }
    } else {
        let _ = std::fs::write(&path, text);
    }
    Ok(())
}

#[tauri::command]
fn reveal_editor_options(app: AppHandle) -> Result<(), String> {
    let dir = editor_options_file(&app)
        .ok_or_else(|| "каталог настроек недоступен".to_string())?;
    if let Some(parent) = dir.parent() {
        return open_folder(parent);
    }
    Err("каталог настроек недоступен".to_string())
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

fn meta_time_ms(time: std::io::Result<std::time::SystemTime>) -> Option<u64> {
    time.ok()?
        .duration_since(std::time::UNIX_EPOCH)
        .ok()
        .map(|duration| duration.as_millis() as u64)
}

fn meta_mtime_ms(meta: &std::fs::Metadata) -> Option<u64> {
    meta_time_ms(meta.modified())
}

fn file_manager_platform() -> &'static str {
    #[cfg(target_os = "windows")]
    {
        "windows"
    }
    #[cfg(target_os = "macos")]
    {
        "macos"
    }
    #[cfg(target_os = "linux")]
    {
        "linux"
    }
    #[cfg(not(any(target_os = "windows", target_os = "macos", target_os = "linux")))]
    {
        "unknown"
    }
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
        platform: file_manager_platform().to_string(),
    }
}

// the dirty flag belongs to the calling window, so one window with unsaved edits
// never blocks the close of another one
#[tauri::command]
fn set_dirty(window: tauri::Window, state: State<'_, AppState>, dirty: bool) {
    state
        .dirty
        .lock()
        .unwrap_or_else(|e| e.into_inner())
        .insert(window.label().to_string(), dirty);
}

#[tauri::command]
fn confirm_close(window: tauri::Window, state: State<'_, AppState>) {
    state
        .dirty
        .lock()
        .unwrap_or_else(|e| e.into_inner())
        .remove(&window.label().to_string());
    let _ = window.close();
}

#[tauri::command]
fn quit_app(app: AppHandle) {
    // every window gets the close-requested event: the ones without unsaved edits
    // confirm and close themselves, the dirty ones prompt; the process exits once
    // the last window is gone
    for (_, window) in app.webview_windows() {
        let _ = window.emit("close-requested", ());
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

// the renderer takes the start file once, so opening it again is not repeated
#[tauri::command]
fn startup_file(state: State<'_, AppState>) -> Option<String> {
    state.startup.lock().unwrap_or_else(|e| e.into_inner()).take()
}

// a fresh window on the app URL, optionally carrying a place in its hash
fn spawn_app_window(app: &AppHandle, url: String) {
    let handle = app.clone();
    let _ = app.run_on_main_thread(move || {
        let millis = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_millis())
            .unwrap_or(0);
        // labels must stay unique: the timestamp plus the window count is enough
        let label = format!("window-{}-{}", millis, handle.webview_windows().len());
        let _ = tauri::WebviewWindowBuilder::new(&handle, label, tauri::WebviewUrl::App(url.into()))
            .title("Matan Viewer")
            .inner_size(1400.0, 900.0)
            .min_inner_size(1000.0, 640.0)
            .center()
            .build();
    });
}

// a shell launch with --new-window (or -n) asks the running app for a fresh
// window instead of delivering its arguments to the window already on screen
fn wants_new_window(args: &[String]) -> bool {
    args.iter().any(|arg| arg == "--new-window" || arg == "-n")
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

// a slice of a binary file by its absolute path (external documents: PDF preview,
// media players, archive listings read their bytes through the converter pipeline);
// the renderer asks for full files up to MEDIA_PREVIEW_MAX_BYTES, so the slice cap
// matches LIB_MAX_SLICE_BYTES and the result is never truncated
#[tauri::command]
async fn read_any_binary_slice(
    path: String,
    offset: i64,
    length: i64,
) -> Result<LibraryBinaryResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let fail = || LibraryBinaryResult {
            ok: false,
            content: None,
            size: None,
            offset: None,
            length: None,
            mtime_ms: None,
        };
        let abs = PathBuf::from(&path);
        let meta = match std::fs::metadata(&abs) {
            Ok(m) if m.is_file() => m,
            _ => return Ok(fail()),
        };
        let size = meta.len();
        let safe_offset = offset.max(0).min(size as i64) as u64;
        let want = if length > 0 {
            length as u64
        } else {
            LIB_MAX_SLICE_BYTES as u64
        };
        let to_read = want
            .min(LIB_MAX_SLICE_BYTES as u64)
            .min(size.saturating_sub(safe_offset));
        let mut buf = vec![0u8; to_read as usize];
        let filled = {
            let mut file = match std::fs::File::open(&abs) {
                Ok(f) => f,
                Err(_) => return Ok(fail()),
            };
            if file.seek(std::io::SeekFrom::Start(safe_offset)).is_err() {
                return Ok(fail());
            }
            match file.read(&mut buf) {
                Ok(n) => n,
                Err(_) => return Ok(fail()),
            }
        };
        buf.truncate(filled);
        Ok(LibraryBinaryResult {
            ok: true,
            content: Some(encode_base64(&buf)),
            size: Some(size),
            offset: Some(safe_offset),
            length: Some(buf.len() as u64),
            mtime_ms: meta_mtime_ms(&meta),
        })
    })
    .await
    .map_err(|e| e.to_string())?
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

// file picker for a book archive: one .mbk / .matan (.zip legacy) file, the app
// unzips it into the library
#[tauri::command]
async fn choose_zip(app: AppHandle) -> Result<Option<String>, String> {
    let picked = app
        .dialog()
        .file()
        .add_filter("Book archive", &["mbk", "matan", "zip"])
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

// ---- File libraries: arbitrary folders the reader adds ----
// The list lives in settings.json under "libraries" (id, name, path, addedAt).
// The tree is lazy: one folder per call (list_library_dir); the search walks
// the folder on the shell side and returns only the matching files, mirroring
// the web server's /api/lib* endpoints.

const LIB_KEY: &str = "libraries";
const LIB_SKIP_DIRS: [&str; 10] = [
    ".git",
    "node_modules",
    "dist",
    "build",
    "target",
    ".next",
    ".vite",
    "__pycache__",
    ".cache",
    // the app's own per-library state folder — never part of the tree
    ".matan",
];
const LIB_MAX_TREE_NODES: usize = 2500;
const LIB_MAX_SEARCH_MATCHES: usize = 500;
const LIB_MAX_SEARCH_VISITED: usize = 200_000;
const LIB_MAX_TEXT_READ_BYTES: usize = 4 * 1024 * 1024;
// full bytes for the media/PDF/archive/SQLite converters (matches
// MEDIA_PREVIEW_MAX_BYTES in the renderer): the built-in PDF viewer renders the
// whole file, so a slice must never come back truncated
const LIB_MAX_SLICE_BYTES: usize = 20 * 1024 * 1024;

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryEntry {
    id: String,
    name: String,
    path: String,
    exists: bool,
    is_git: bool,
    added_at: i64,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibrarySaveResult {
    ok: bool,
    library: Option<LibraryEntry>,
    libraries: Vec<LibraryEntry>,
    #[serde(skip_serializing_if = "Option::is_none")]
    duplicate: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    message: Option<String>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryNode {
    path: String,
    name: String,
    kind: &'static str,
    size: u64,
    mtime_ms: u64,
    ext: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryTreeResult {
    ok: bool,
    nodes: Vec<LibraryNode>,
    truncated: bool,
    total_files: u64,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibrarySearchResult {
    ok: bool,
    matches: Vec<LibraryNode>,
    total: u64,
    truncated: bool,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryEntryMeta {
    ok: bool,
    name: String,
    path: String,
    abs_path: String,
    kind: &'static str,
    is_root: bool,
    is_symlink: bool,
    size: u64,
    mtime_ms: u64,
    #[serde(skip_serializing_if = "Option::is_none")]
    birthtime_ms: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    atime_ms: Option<u64>,
    readonly: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    permissions: Option<String>,
    ext: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    mime: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    is_binary: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    encoding: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    lines: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    words: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    chars: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    direct_files: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    direct_dirs: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    total_files: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    total_dirs: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    total_size: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    truncated: Option<bool>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryFileResult {
    ok: bool,
    content: Option<String>,
    size: Option<u64>,
    mtime_ms: Option<u64>,
    is_binary: bool,
    truncated: bool,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryBinaryResult {
    ok: bool,
    content: Option<String>,
    size: Option<u64>,
    offset: Option<u64>,
    length: Option<u64>,
    mtime_ms: Option<u64>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryImageResult {
    ok: bool,
    content: Option<String>,
    mime: Option<String>,
    size: Option<u64>,
}

fn lib_dir_exists(path: &str) -> bool {
    !path.is_empty() && Path::new(path).is_dir()
}

// a project counts as git-integrated when its folder sits inside a git work
// tree: walk up looking for a .git marker (a directory for a normal repo, a
// file for a linked worktree or submodule), the same scope git itself covers
// with `rev-parse --show-toplevel`
fn lib_git_marker_exists(path: &str) -> bool {
    if !lib_dir_exists(path) {
        return false;
    }
    let mut cur = std::fs::canonicalize(path).unwrap_or_else(|_| PathBuf::from(path));
    loop {
        if cur.join(".git").exists() {
            return true;
        }
        if !cur.pop() {
            return false;
        }
    }
}

fn now_ms() -> i64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_millis() as i64)
        .unwrap_or(0)
}

// ids look like the web server's: lib-<base36 millis>-<5 random chars>
fn base36(mut n: u128) -> String {
    const ALPHABET: &[u8] = b"0123456789abcdefghijklmnopqrstuvwxyz";
    if n == 0 {
        return String::from("0");
    }
    let mut out = Vec::new();
    while n > 0 {
        out.push(ALPHABET[(n % 36) as usize]);
        n /= 36;
    }
    out.reverse();
    String::from_utf8(out).unwrap_or_default()
}

fn new_library_id() -> String {
    let nanos = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_nanos())
        .unwrap_or(0);
    let mut x = (nanos as u64) ^ 0x9e37_79b9_7f4a_7c15;
    let mut tail = String::new();
    for _ in 0..5 {
        x = x.wrapping_mul(6364136223846793005).wrapping_add(1442695040888963407);
        tail.push(char::from(b'0' + ((x >> 33) % 36) as u8));
    }
    format!("lib-{}-{}", base36(nanos / 1_000_000), tail)
}

fn canonical_or_self(path: &Path) -> String {
    path.canonicalize()
        .unwrap_or_else(|_| path.to_path_buf())
        .display()
        .to_string()
}

fn libraries_raw(app: &AppHandle) -> Vec<serde_json::Value> {
    settings_value(app)
        .get(LIB_KEY)
        .and_then(|v| v.as_array().cloned())
        .unwrap_or_default()
}

fn library_entry_from(value: &serde_json::Value) -> Option<LibraryEntry> {
    let id = value.get("id")?.as_str()?.to_string();
    let path = value.get("path")?.as_str()?.to_string();
    let folder = folder_name(Path::new(&path));
    let fallback = if folder.is_empty() {
        path.clone()
    } else {
        folder
    };
    let name = value
        .get("name")
        .and_then(|v| v.as_str())
        .map(str::trim)
        .filter(|n| !n.is_empty())
        .map(|n| n.to_string())
        .unwrap_or(fallback);
    let exists = lib_dir_exists(&path);
    let is_git = lib_git_marker_exists(&path);
    Some(LibraryEntry {
        id,
        name,
        path,
        exists,
        is_git,
        added_at: value.get("addedAt").and_then(|v| v.as_i64()).unwrap_or(0),
    })
}

fn libraries_json(app: &AppHandle) -> Vec<LibraryEntry> {
    libraries_raw(app).iter().filter_map(library_entry_from).collect()
}

fn library_by_id(app: &AppHandle, id: &str) -> Option<String> {
    libraries_raw(app).iter().find_map(|item| {
        if item.get("id").and_then(|v| v.as_str()) == Some(id) {
            item.get("path").and_then(|v| v.as_str()).map(|s| s.to_string())
        } else {
            None
        }
    })
}

fn persist_libraries(app: &AppHandle, entries: &[serde_json::Value]) {
    let Ok(_guard) = SETTINGS_LOCK.lock() else {
        return;
    };
    let mut value = settings_value(app);
    if value.is_object() {
        value[LIB_KEY] = json!(entries);
        write_settings(app, &value);
    }
}

// the requested folder must stay inside the library root ('..' and friends)
fn lib_rel_normalize(rel: &str) -> String {
    rel.replace('\\', "/").trim_start_matches('/').to_string()
}

fn lib_node_rel(rel: &str, name: &str) -> String {
    if rel.is_empty() {
        name.to_string()
    } else {
        format!("{}/{}", rel, name)
    }
}

// one directory listing: the tree is lazy, so the reader opens folders one by
// one instead of downloading the whole library
fn scan_library_dir(root: &Path, rel_dir: &str) -> LibraryTreeResult {
    let fail = || LibraryTreeResult {
        ok: false,
        nodes: vec![],
        truncated: false,
        total_files: 0,
    };
    let real_root = match root.canonicalize() {
        Ok(p) if p.is_dir() => p,
        _ => return fail(),
    };
    let rel = lib_rel_normalize(rel_dir);
    let abs_dir = if rel.is_empty() {
        real_root.clone()
    } else {
        real_root.join(&rel)
    };
    if abs_dir != real_root && !abs_dir.starts_with(&real_root) {
        return fail();
    }
    if !abs_dir.is_dir() {
        return fail();
    }
    let mut entries: Vec<std::fs::DirEntry> =
        match std::fs::read_dir(&abs_dir) {
            Ok(rd) => rd.filter_map(|e| e.ok()).collect(),
            Err(_) => return fail(),
        };
    entries.sort_by(|a, b| {
        let a_dir = a.file_type().map(|t| t.is_dir()).unwrap_or(false);
        let b_dir = b.file_type().map(|t| t.is_dir()).unwrap_or(false);
        match b_dir.cmp(&a_dir) {
            std::cmp::Ordering::Equal => {}
            ord => return ord,
        }
        a.file_name()
            .to_string_lossy()
            .to_lowercase()
            .cmp(&b.file_name().to_string_lossy().to_lowercase())
    });
    let mut nodes: Vec<LibraryNode> = Vec::new();
    let mut truncated = false;
    let mut total_files = 0u64;
    for entry in entries {
        if nodes.len() >= LIB_MAX_TREE_NODES {
            truncated = true;
            break;
        }
        let Ok(ft) = entry.file_type() else {
            continue;
        };
        if ft.is_symlink() {
            continue;
        }
        let name = entry.file_name().to_string_lossy().to_string();
        let node_rel = lib_node_rel(&rel, &name);
        if ft.is_dir() {
            if LIB_SKIP_DIRS.contains(&name.as_str()) {
                continue;
            }
            nodes.push(LibraryNode {
                path: node_rel,
                name,
                kind: "dir",
                size: 0,
                mtime_ms: 0,
                ext: String::new(),
            });
        } else if ft.is_file() {
            let meta = match entry.metadata() {
                Ok(m) => m,
                Err(_) => continue,
            };
            total_files += 1;
            let ext = Path::new(&name)
                .extension()
                .map(|e| e.to_string_lossy().to_lowercase())
                .unwrap_or_default();
            nodes.push(LibraryNode {
                path: node_rel,
                name,
                kind: "file",
                size: meta.len(),
                mtime_ms: meta_mtime_ms(&meta).unwrap_or(0),
                ext,
            });
        }
    }
    LibraryTreeResult {
        ok: true,
        nodes,
        truncated,
        total_files,
    }
}

// library-wide file count for the sidebar badge: a metadata-only walk, the
// entries themselves never leave the shell
fn count_library_files(root: &Path) -> u64 {
    let real_root = match root.canonicalize() {
        Ok(p) if p.is_dir() => p,
        _ => return 0,
    };
    let mut count = 0u64;
    let mut visited = 0usize;
    let mut stack = vec![real_root];
    while let Some(dir) = stack.pop() {
        if count >= 1_000_000 || visited >= 500_000 {
            break;
        }
        let entries: Vec<std::fs::DirEntry> =
            match std::fs::read_dir(&dir) {
                Ok(rd) => rd.filter_map(|e| e.ok()).collect(),
                Err(_) => continue,
            };
        visited += entries.len();
        for entry in entries {
            let Ok(ft) = entry.file_type() else {
                continue;
            };
            if ft.is_symlink() {
                continue;
            }
            let name = entry.file_name().to_string_lossy().to_string();
            if ft.is_dir() {
                if !LIB_SKIP_DIRS.contains(&name.as_str()) {
                    stack.push(entry.path());
                }
            } else if ft.is_file() {
                count += 1;
            }
        }
    }
    count
}

// name/path search over the whole library: the walk stays shell-side, only the
// matching files (capped) are returned
fn search_library_files(root: &Path, query: &str) -> LibrarySearchResult {
    let fail = || LibrarySearchResult {
        ok: false,
        matches: vec![],
        total: 0,
        truncated: false,
    };
    let real_root = match root.canonicalize() {
        Ok(p) if p.is_dir() => p,
        _ => return fail(),
    };
    let q = query.trim().to_lowercase();
    if q.is_empty() {
        return LibrarySearchResult {
            ok: true,
            matches: vec![],
            total: 0,
            truncated: false,
        };
    }
    let mut matches: Vec<LibraryNode> = Vec::new();
    let mut total = 0u64;
    let mut truncated = false;
    let mut visited = 0usize;
    let mut stack: Vec<(PathBuf, String)> = vec![(real_root, String::new())];
    while let Some((abs, rel)) = stack.pop() {
        let entries: Vec<std::fs::DirEntry> =
            match std::fs::read_dir(&abs) {
                Ok(rd) => rd.filter_map(|e| e.ok()).collect(),
                Err(_) => continue,
            };
        visited += entries.len();
        if visited > LIB_MAX_SEARCH_VISITED {
            truncated = true;
            break;
        }
        for entry in entries {
            let Ok(ft) = entry.file_type() else {
                continue;
            };
            if ft.is_symlink() {
                continue;
            }
            let name = entry.file_name().to_string_lossy().to_string();
            let node_rel = lib_node_rel(&rel, &name);
            if ft.is_dir() {
                if LIB_SKIP_DIRS.contains(&name.as_str()) {
                    continue;
                }
                stack.push((entry.path(), node_rel));
            } else if ft.is_file() {
                let lname = name.to_lowercase();
                let lrel = node_rel.to_lowercase();
                if !lname.contains(&q) && !lrel.contains(&q) {
                    continue;
                }
                total += 1;
                if matches.len() >= LIB_MAX_SEARCH_MATCHES {
                    continue;
                }
                let meta = match entry.metadata() {
                    Ok(m) => m,
                    Err(_) => {
                        total -= 1;
                        continue;
                    }
                };
                let ext = Path::new(&name)
                    .extension()
                    .map(|e| e.to_string_lossy().to_lowercase())
                    .unwrap_or_default();
                matches.push(LibraryNode {
                    path: node_rel,
                    name,
                    kind: "file",
                    size: meta.len(),
                    mtime_ms: meta_mtime_ms(&meta).unwrap_or(0),
                    ext,
                });
            }
        }
    }
    LibrarySearchResult {
        ok: true,
        matches,
        total,
        truncated,
    }
}

// resolve a library-relative path, refusing escapes outside the library root;
// when the file does not exist yet (a write), the nearest existing parent must
// stay inside as well
fn resolve_library_file(root: &Path, rel: &str) -> Option<PathBuf> {
    let real_root = root.canonicalize().ok()?;
    if !real_root.is_dir() {
        return None;
    }
    let rel = lib_rel_normalize(rel);
    if rel.is_empty() {
        return None;
    }
    let rel_path = Path::new(&rel);
    if rel_path.is_absolute() {
        return None;
    }
    let candidate = real_root.join(rel_path);
    if candidate != real_root && !candidate.starts_with(&real_root) {
        return None;
    }
    if candidate.exists() {
        let real_target = candidate.canonicalize().ok()?;
        if real_target != real_root && !real_target.starts_with(&real_root) {
            return None;
        }
        return Some(real_target);
    }
    let mut parent = candidate.parent()?.to_path_buf();
    loop {
        if parent == real_root || parent.exists() {
            break;
        }
        let next = parent.parent()?.to_path_buf();
        if next == parent {
            return None;
        }
        parent = next;
    }
    let real_parent = parent.canonicalize().ok()?;
    if real_parent != real_root && !real_parent.starts_with(&real_root) {
        return None;
    }
    Some(candidate)
}

// Reveal receives an absolute path from the renderer's metadata response.
// Resolve it again and keep it inside the requested library root.
fn resolve_library_absolute_file(root: &Path, path: &str) -> Option<PathBuf> {
    let real_root = root.canonicalize().ok()?;
    if !real_root.is_dir() {
        return None;
    }
    let candidate = Path::new(path);
    if !candidate.is_absolute() {
        return None;
    }
    let real_target = candidate.canonicalize().ok()?;
    if real_target == real_root || !real_target.starts_with(&real_root) {
        return None;
    }
    if !real_target.is_file() {
        return None;
    }
    Some(real_target)
}

// the text formats the reader can edit, mirroring the web server's allow list
fn is_editable_text_path(rel: &str) -> bool {
    const EDIT_EXT: [&str; 64] = [
        "md", "markdown", "mdx", "txt", "log", "csv", "tsv", "json", "jsonc", "ipynb",
        "yaml", "yml", "toml", "ini", "cfg", "conf", "env", "xml", "html",
        "htm", "css", "scss", "less", "svg", "js", "mjs", "cjs", "ts", "mts",
        "cts", "jsx", "tsx", "py", "rs", "go", "java", "kt", "cs", "c", "cpp",
        "cc", "cxx", "h", "hpp", "sh", "bash", "zsh", "ps1", "bat", "cmd",
        "sql", "graphql", "gql", "lua", "rb", "php", "swift", "dart", "vue",
        "svelte", "tex", "bib", "rst", "adoc",
    ];
    const EDIT_BASENAMES: [&str; 10] = [
        "makefile",
        "dockerfile",
        "readme",
        "license",
        "changelog",
        ".gitignore",
        ".gitattributes",
        ".editorconfig",
        ".env",
        ".env.example",
    ];
    let path = Path::new(rel);
    if let Some(ext) = path.extension() {
        if EDIT_EXT.contains(&ext.to_string_lossy().to_lowercase().as_str()) {
            return true;
        }
    }
    let base = path
        .file_name()
        .map(|n| n.to_string_lossy().to_lowercase())
        .unwrap_or_default();
    EDIT_BASENAMES.contains(&base.as_str())
}

fn read_library_file_inner(root: &Path, rel: &str) -> LibraryFileResult {
    let fail = || LibraryFileResult {
        ok: false,
        content: None,
        size: None,
        mtime_ms: None,
        is_binary: false,
        truncated: false,
    };
    let Some(abs) = resolve_library_file(root, rel) else {
        return fail();
    };
    let meta = match std::fs::metadata(&abs) {
        Ok(m) if m.is_file() => m,
        _ => return fail(),
    };
    let mut buf = Vec::new();
    {
        let file = match std::fs::File::open(&abs) {
            Ok(f) => f,
            Err(_) => return fail(),
        };
        if file
            .take(LIB_MAX_TEXT_READ_BYTES as u64)
            .read_to_end(&mut buf)
            .is_err()
        {
            return fail();
        }
    }
    // a single stray NUL (export artifacts in text files) must not classify the
    // file as binary: UTF-16 text carries ~50% NUL bytes, real binaries are
    // dense, so only a meaningful share of NULs in the first 4 KiB counts
    // (mirrors isBufferLikelyBinary in server.js)
    let head_len = buf.len().min(4096);
    let nuls = buf[..head_len].iter().filter(|&&b| b == 0).count();
    if nuls > 32 {
        return LibraryFileResult {
            ok: true,
            content: None,
            size: Some(meta.len()),
            mtime_ms: meta_mtime_ms(&meta),
            is_binary: true,
            truncated: false,
        };
    }
    LibraryFileResult {
        ok: true,
        content: Some(String::from_utf8_lossy(&buf).to_string()),
        size: Some(meta.len()),
        mtime_ms: meta_mtime_ms(&meta),
        is_binary: false,
        truncated: meta.len() > LIB_MAX_TEXT_READ_BYTES as u64,
    }
}

fn library_image_mime(rel: &str) -> Option<&'static str> {
    let ext = Path::new(rel).extension()?.to_string_lossy().to_lowercase();
    match ext.as_str() {
        "png" => Some("image/png"),
        "jpg" | "jpeg" => Some("image/jpeg"),
        "gif" => Some("image/gif"),
        "webp" => Some("image/webp"),
        "svg" => Some("image/svg+xml"),
        "bmp" => Some("image/bmp"),
        "ico" => Some("image/x-icon"),
        "avif" => Some("image/avif"),
        _ => None,
    }
}

// MIME types shown by the library information panel. Keep this list aligned
// with the web server's /api/lib/meta endpoint.
fn library_file_mime(ext: &str) -> Option<&'static str> {
    match ext {
        "png" => Some("image/png"),
        "jpg" | "jpeg" => Some("image/jpeg"),
        "gif" => Some("image/gif"),
        "webp" => Some("image/webp"),
        "svg" => Some("image/svg+xml"),
        "bmp" => Some("image/bmp"),
        "ico" => Some("image/x-icon"),
        "avif" => Some("image/avif"),
        "md" | "markdown" => Some("text/markdown"),
        "txt" => Some("text/plain"),
        "json" => Some("application/json"),
        "yaml" | "yml" => Some("application/yaml"),
        "toml" => Some("application/toml"),
        "csv" => Some("text/csv"),
        "tsv" => Some("text/tab-separated-values"),
        "xml" => Some("application/xml"),
        "html" | "htm" => Some("text/html"),
        "css" => Some("text/css"),
        "js" => Some("text/javascript"),
        "mjs" => Some("text/javascript"),
        "cjs" => Some("text/javascript"),
        "ts" => Some("text/typescript"),
        "mts" => Some("text/typescript"),
        "py" => Some("text/x-python"),
        "rs" => Some("text/x-rust"),
        "go" => Some("text/x-go"),
        "java" => Some("text/x-java"),
        "c" => Some("text/x-c"),
        "cpp" => Some("text/x-c++"),
        "h" => Some("text/x-c-header"),
        "sql" => Some("application/sql"),
        "sh" => Some("application/x-sh"),
        "ps1" => Some("text/plain"),
        "tex" => Some("application/x-tex"),
        "pdf" => Some("application/pdf"),
        "zip" => Some("application/zip"),
        "gz" => Some("application/gzip"),
        _ => None,
    }
}

fn library_is_binary(bytes: &[u8]) -> bool {
    let head_len = bytes.len().min(4096);
    bytes[..head_len].iter().filter(|&&byte| byte == 0).count() > 32
}

fn library_permissions(meta: &std::fs::Metadata) -> (bool, Option<String>) {
    #[cfg(target_os = "windows")]
    {
        (meta.permissions().readonly(), None)
    }
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        let mode = meta.permissions().mode();
        (mode & 0o222 == 0, Some(format!("{:04o}", mode & 0o777)))
    }
    #[cfg(not(any(target_os = "windows", unix)))]
    {
        (meta.permissions().readonly(), None)
    }
}

// direct and recursive counts for the folder information panel. The walk is
// deliberately bounded like /api/lib/meta: a huge folder is marked truncated
// instead of making the info request hang.
fn library_dir_stats(abs: &Path) -> (u64, u64, u64, u64, u64, bool) {
    let mut direct_files = 0u64;
    let mut direct_dirs = 0u64;
    if let Ok(entries) = std::fs::read_dir(abs) {
        for entry in entries.flatten() {
            let Ok(file_type) = entry.file_type() else {
                continue;
            };
            if file_type.is_dir() {
                direct_dirs += 1;
            } else if file_type.is_file() {
                direct_files += 1;
            }
        }
    }

    const MAX_ENTRIES: usize = 5000;
    const MAX_MS: u128 = 120;
    let start = std::time::Instant::now();
    let mut total_files = 0u64;
    let mut total_dirs = 0u64;
    let mut total_size = 0u64;
    let mut truncated = false;
    let mut visited = 0usize;
    let mut stack = vec![abs.to_path_buf()];
    while let Some(current) = stack.pop() {
        if visited >= MAX_ENTRIES || start.elapsed().as_millis() > MAX_MS {
            truncated = true;
            break;
        }
        let entries = match std::fs::read_dir(&current) {
            Ok(entries) => entries,
            Err(_) => continue,
        };
        for entry in entries.flatten() {
            if visited >= MAX_ENTRIES || start.elapsed().as_millis() > MAX_MS {
                truncated = true;
                break;
            }
            visited += 1;
            let Ok(file_type) = entry.file_type() else {
                continue;
            };
            let name = entry.file_name().to_string_lossy().to_string();
            if file_type.is_dir() {
                total_dirs += 1;
                if name != "node_modules" && name != ".git" {
                    stack.push(entry.path());
                } else {
                    truncated = true;
                }
            } else if file_type.is_file() {
                total_files += 1;
                if let Ok(meta) = entry.metadata() {
                    total_size = total_size.saturating_add(meta.len());
                }
            }
        }
    }
    (direct_files, direct_dirs, total_files, total_dirs, total_size, truncated)
}

// Full filesystem metadata for one library entry. resolve_library_file keeps
// every read inside the library root; symlink_metadata is taken on the original
// relative path so a final symlink is still reported even though reads use its
// canonical target.
fn library_entry_meta_inner(root: &Path, rel: &str, library_name: &str) -> Option<LibraryEntryMeta> {
    let real_root = root.canonicalize().ok()?;
    if !real_root.is_dir() {
        return None;
    }
    let normalized = lib_rel_normalize(rel);
    let is_root = normalized.is_empty() || normalized == ".";
    let abs = if is_root {
        real_root.clone()
    } else {
        resolve_library_file(&real_root, &normalized)?
    };
    if !abs.exists() {
        return None;
    }
    let link_path = if is_root {
        real_root.clone()
    } else {
        real_root.join(&normalized)
    };
    let is_symlink = std::fs::symlink_metadata(&link_path)
        .map(|meta| meta.file_type().is_symlink())
        .unwrap_or(false);
    let meta = std::fs::metadata(&abs).ok()?;
    let is_dir = meta.is_dir();
    let name = if is_root {
        if library_name.is_empty() {
            folder_name(&abs)
        } else {
            library_name.to_string()
        }
    } else {
        abs.file_name()
            .map(|name| name.to_string_lossy().to_string())
            .unwrap_or_else(|| normalized.clone())
    };
    let ext_no_dot = if is_dir {
        String::new()
    } else {
        Path::new(&name)
            .extension()
            .map(|ext| ext.to_string_lossy().to_lowercase())
            .unwrap_or_default()
    };
    let ext = if ext_no_dot.is_empty() {
        String::new()
    } else {
        format!(".{}", ext_no_dot)
    };
    let (readonly, permissions) = library_permissions(&meta);
    let mut out = LibraryEntryMeta {
        ok: true,
        name,
        path: if is_root { String::new() } else { normalized },
        abs_path: abs.display().to_string(),
        kind: if is_dir { "dir" } else { "file" },
        is_root,
        is_symlink,
        size: if is_dir { 0 } else { meta.len() },
        mtime_ms: meta_time_ms(meta.modified()).unwrap_or(0),
        birthtime_ms: meta_time_ms(meta.created()),
        atime_ms: meta_time_ms(meta.accessed()),
        readonly,
        permissions,
        ext,
        mime: None,
        is_binary: None,
        encoding: None,
        lines: None,
        words: None,
        chars: None,
        direct_files: None,
        direct_dirs: None,
        total_files: None,
        total_dirs: None,
        total_size: None,
        truncated: None,
    };

    if is_dir {
        let (direct_files, direct_dirs, total_files, total_dirs, total_size, truncated) =
            library_dir_stats(&abs);
        out.direct_files = Some(direct_files);
        out.direct_dirs = Some(direct_dirs);
        out.total_files = Some(total_files);
        out.total_dirs = Some(total_dirs);
        out.total_size = Some(total_size);
        out.truncated = Some(truncated);
        return Some(out);
    }

    out.mime = library_file_mime(&ext_no_dot).map(str::to_string);
    let head_len = meta.len().min(4096) as usize;
    let mut head = vec![0u8; head_len];
    let is_binary = {
        let mut file = std::fs::File::open(&abs).ok()?;
        let filled = file.read(&mut head).ok()?;
        head.truncate(filled);
        library_is_binary(&head)
    };
    out.is_binary = Some(is_binary);

    // Text statistics are intentionally lightweight: only files up to 2 MiB
    // are read, matching the web endpoint's TEXT_STATS_LIMIT.
    if !is_binary && meta.len() <= 2 * 1024 * 1024 {
        let buf = std::fs::read(&abs).ok()?;
        let has_utf8_bom = buf.len() >= 3 && buf[0] == 0xef && buf[1] == 0xbb && buf[2] == 0xbf;
        let has_utf16_le_bom = buf.len() >= 2 && buf[0] == 0xff && buf[1] == 0xfe;
        let has_utf16_be_bom = buf.len() >= 2 && buf[0] == 0xfe && buf[1] == 0xff;
        let encoding = if has_utf8_bom {
            "UTF-8 BOM".to_string()
        } else if has_utf16_le_bom {
            "UTF-16 LE".to_string()
        } else if has_utf16_be_bom {
            "UTF-16 BE".to_string()
        } else if buf.iter().all(|&byte| byte <= 0x7f) {
            "ASCII".to_string()
        } else {
            "UTF-8".to_string()
        };
        let text = String::from_utf8_lossy(&buf).to_string();
        let text = text.strip_prefix('\u{feff}').unwrap_or(text.as_str());
        let normalized_text = text.replace("\r\n", "\n").replace('\r', "\n");
        out.encoding = Some(encoding);
        out.lines = Some(if text.is_empty() {
            0
        } else {
            normalized_text.split('\n').count() as u64
        });
        out.words = Some(text.split_whitespace().count() as u64);
        // JavaScript's String.length counts UTF-16 code units, so use the
        // same unit for the panel's character count.
        out.chars = Some(text.encode_utf16().count() as u64);
    }
    Some(out)
}

#[tauri::command]
fn list_libraries(app: AppHandle) -> Vec<LibraryEntry> {
    libraries_json(&app)
}

#[tauri::command]
async fn add_library(
    app: AppHandle,
    path: String,
    name: Option<String>,
) -> Result<LibrarySaveResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let raw = path.trim().to_string();
        if !lib_dir_exists(&raw) {
            return Ok(LibrarySaveResult {
                ok: false,
                library: None,
                libraries: libraries_json(&app),
                duplicate: None,
                message: Some("directory does not exist".to_string()),
            });
        }
        let resolved = PathBuf::from(&raw);
        let real = canonical_or_self(&resolved);
        let existing = libraries_raw(&app);
        if let Some(dup) = existing.iter().find(|item| {
            item.get("path")
                .and_then(|v| v.as_str())
                .map(|p| canonical_or_self(Path::new(p)) == real)
                .unwrap_or(false)
        }) {
            return Ok(LibrarySaveResult {
                ok: true,
                library: library_entry_from(dup),
                libraries: libraries_json(&app),
                duplicate: Some(true),
                message: None,
            });
        }
        let name = name.unwrap_or_default();
        let name = name.trim();
        let name = if name.is_empty() {
            folder_name(&resolved)
        } else {
            name.to_string()
        };
        let entry_value = json!({
            "id": new_library_id(),
            "name": name,
            "path": resolved.display().to_string(),
            "addedAt": now_ms(),
        });
        let entry = library_entry_from(&entry_value);
        let mut list = existing;
        list.push(entry_value);
        persist_libraries(&app, &list);
        Ok(LibrarySaveResult {
            ok: true,
            library: entry,
            libraries: libraries_json(&app),
            duplicate: None,
            message: None,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn update_library(
    app: AppHandle,
    id: String,
    name: Option<String>,
    path: Option<String>,
) -> Result<LibrarySaveResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let existing = libraries_raw(&app);
        let Some(idx) = existing
            .iter()
            .position(|item| item.get("id").and_then(|v| v.as_str()) == Some(id.as_str()))
        else {
            return Ok(LibrarySaveResult {
                ok: false,
                library: None,
                libraries: libraries_json(&app),
                duplicate: None,
                message: Some("library not found".to_string()),
            });
        };
        let mut next = existing[idx].clone();
        if let Some(n) = name.as_deref().map(str::trim).filter(|n| !n.is_empty()) {
            next["name"] = json!(n);
        }
        if let Some(p) = path.as_deref().map(str::trim).filter(|p| !p.is_empty()) {
            if !lib_dir_exists(p) {
                return Ok(LibrarySaveResult {
                    ok: false,
                    library: None,
                    libraries: libraries_json(&app),
                    duplicate: None,
                    message: Some("directory does not exist".to_string()),
                });
            }
            next["path"] = json!(PathBuf::from(p).display().to_string());
        }
        let mut list = existing;
        list[idx] = next.clone();
        persist_libraries(&app, &list);
        Ok(LibrarySaveResult {
            ok: true,
            library: library_entry_from(&next),
            libraries: libraries_json(&app),
            duplicate: None,
            message: None,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn remove_library(app: AppHandle, id: String) -> Result<Vec<LibraryEntry>, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let list: Vec<serde_json::Value> = libraries_raw(&app)
            .into_iter()
            .filter(|item| item.get("id").and_then(|v| v.as_str()) != Some(id.as_str()))
            .collect();
        persist_libraries(&app, &list);
        Ok(libraries_json(&app))
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn list_library_dir(
    app: AppHandle,
    id: String,
    dir: String,
) -> Result<LibraryTreeResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(root) = library_by_id(&app, &id) else {
            return Ok(LibraryTreeResult {
                ok: false,
                nodes: vec![],
                truncated: false,
                total_files: 0,
            });
        };
        let mut out = scan_library_dir(Path::new(&root), &dir);
        // the root listing also carries the library-wide file count for the badge
        if lib_rel_normalize(&dir).is_empty() {
            out.total_files = count_library_files(Path::new(&root));
        }
        Ok(out)
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn library_entry_meta(
    app: AppHandle,
    id: String,
    path: String,
) -> Result<LibraryEntryMeta, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(library) = libraries_json(&app)
            .into_iter()
            .find(|item| item.id.as_str() == id.as_str())
        else {
            return Err("библиотека не найдена".to_string());
        };
        library_entry_meta_inner(Path::new(&library.path), &path, &library.name)
            .ok_or_else(|| "элемент библиотеки не найден".to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn search_library(
    app: AppHandle,
    id: String,
    query: String,
) -> Result<LibrarySearchResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(root) = library_by_id(&app, &id) else {
            return Ok(LibrarySearchResult {
                ok: false,
                matches: vec![],
                total: 0,
                truncated: false,
            });
        };
        Ok(search_library_files(Path::new(&root), &query))
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn read_library_file(
    app: AppHandle,
    id: String,
    path: String,
) -> Result<LibraryFileResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(root) = library_by_id(&app, &id) else {
            return Ok(LibraryFileResult {
                ok: false,
                content: None,
                size: None,
                mtime_ms: None,
                is_binary: false,
                truncated: false,
            });
        };
        Ok(read_library_file_inner(Path::new(&root), &path))
    })
    .await
    .map_err(|e| e.to_string())?
}

// create_only refuses to overwrite an existing file: the «new file» action of
// the library tree creates a file without ever clobbering one
#[tauri::command]
async fn write_library_file(
    app: AppHandle,
    id: String,
    path: String,
    content: String,
    create_only: Option<bool>,
) -> Result<LibraryFileResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let fail = || LibraryFileResult {
            ok: false,
            content: None,
            size: None,
            mtime_ms: None,
            is_binary: false,
            truncated: false,
        };
        if !is_editable_text_path(&path) {
            return Ok(fail());
        }
        let Some(root) = library_by_id(&app, &id) else {
            return Ok(fail());
        };
        let Some(abs) = resolve_library_file(Path::new(&root), &path) else {
            return Ok(fail());
        };
        if create_only.unwrap_or(false) && abs.exists() {
            return Ok(fail());
        }
        if let Some(parent) = abs.parent() {
            if std::fs::create_dir_all(parent).is_err() {
                return Ok(fail());
            }
        }
        if std::fs::write(&abs, content).is_err() {
            return Ok(fail());
        }
        let meta = match std::fs::metadata(&abs) {
            Ok(m) => m,
            Err(_) => return Ok(fail()),
        };
        Ok(LibraryFileResult {
            ok: true,
            content: None,
            size: Some(meta.len()),
            mtime_ms: meta_mtime_ms(&meta),
            is_binary: false,
            truncated: false,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

// create a folder inside a library (the «new folder» action of the library
// tree): the parent must exist and the name must be free, nothing is overwritten
#[tauri::command]
async fn create_library_dir(app: AppHandle, id: String, dir: String) -> Result<(), String> {
    let Some(root) = library_by_id(&app, &id) else {
        return Err("библиотека не найдена".to_string());
    };
    let rel = lib_rel_normalize(&dir);
    if rel.is_empty() {
        return Err("некорректный путь".to_string());
    }
    let target = match resolve_library_file(Path::new(&root), &rel) {
        Some(p) => p,
        None => return Err("папка не найдена".to_string()),
    };
    if target.exists() {
        return Err("папка уже существует".to_string());
    }
    std::fs::create_dir(&target).map_err(|e| e.to_string())
}

// rename a library entry (file or folder): the new name lives in the same
// folder, the target name must be free, nothing is overwritten
#[tauri::command]
async fn rename_library_entry(app: AppHandle, id: String, from: String, name: String) -> Result<(), String> {
    let Some(root) = library_by_id(&app, &id) else {
        return Err("библиотека не найдена".to_string());
    };
    let src = match resolve_library_file(Path::new(&root), &from) {
        Some(p) if p.exists() => p,
        _ => return Err("исходный элемент не найден".to_string()),
    };
    let rel = lib_rel_normalize(&from);
    let slash = rel.rfind('/');
    let to = match slash {
        Some(i) => format!("{}/{}", &rel[..i], name),
        None => name.to_string(),
    };
    let dst = match resolve_library_file(Path::new(&root), &to) {
        Some(p) => p,
        None => return Err("некорректное имя".to_string()),
    };
    if dst.exists() {
        return Err("элемент с таким именем уже существует".to_string());
    }
    std::fs::rename(&src, &dst).map_err(|e| e.to_string())
}

// move a library entry (file or folder) into another folder: the target folder
// must exist, the landing path must be free, a folder never lands inside itself
#[tauri::command]
async fn move_library_entry(app: AppHandle, id: String, from: String, dir: String) -> Result<(), String> {
    let Some(root) = library_by_id(&app, &id) else {
        return Err("библиотека не найдена".to_string());
    };
    let src = match resolve_library_file(Path::new(&root), &from) {
        Some(p) if p.exists() => p,
        _ => return Err("исходный элемент не найден".to_string()),
    };
    let dir_rel = lib_rel_normalize(&dir);
    let dir_path = if dir_rel.is_empty() {
        PathBuf::from(&root)
    } else {
        match resolve_library_file(Path::new(&root), &dir_rel) {
            Some(p) => p,
            None => return Err("папка не найдена".to_string()),
        }
    };
    if !dir_path.is_dir() {
        return Err("папка не найдена".to_string());
    }
    let rel = lib_rel_normalize(&from);
    let base = rel.rsplit('/').next().unwrap_or("").to_string();
    if base.is_empty() {
        return Err("некорректный путь".to_string());
    }
    let to = if dir_rel.is_empty() {
        base.clone()
    } else {
        format!("{}/{}", dir_rel, base)
    };
    if to == rel {
        return Err("то же место".to_string());
    }
    if src.is_dir() && to.starts_with(&format!("{}/", rel)) {
        return Err("нельзя переместить папку внутрь себя".to_string());
    }
    let dst = match resolve_library_file(Path::new(&root), &to) {
        Some(p) => p,
        None => return Err("некорректный путь".to_string()),
    };
    if dst.exists() {
        return Err("элемент с таким именем уже существует".to_string());
    }
    std::fs::rename(&src, &dst).map_err(|e| e.to_string())
}

// the per-library state the app keeps next to the files, in the library's
// .matan/ folder: structured annotations live in state.json, the scratchpad
// texts are separate Markdown files under .matan/scratchpad/. The folder is
// created lazily on the first write.

#[tauri::command]
async fn read_matan_state(app: AppHandle, id: String) -> Result<serde_json::Value, String> {
    let Some(root) = library_by_id(&app, &id) else {
        return Err("библиотека не найдена".to_string());
    };
    let path = PathBuf::from(&root).join(".matan").join("state.json");
    if !path.exists() {
        return Ok(json!({}));
    }
    let text = std::fs::read_to_string(&path).map_err(|e| e.to_string())?;
    serde_json::from_str(&text).map_err(|e| e.to_string())
}

#[tauri::command]
async fn write_matan_state(app: AppHandle, id: String, state: serde_json::Value) -> Result<(), String> {
    let Some(root) = library_by_id(&app, &id) else {
        return Err("библиотека не найдена".to_string());
    };
    let dir = PathBuf::from(&root).join(".matan");
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let text = serde_json::to_string_pretty(&state).map_err(|e| e.to_string())?;
    std::fs::write(dir.join("state.json"), text).map_err(|e| e.to_string())
}

#[tauri::command]
async fn read_matan_scratchpad(app: AppHandle, id: String, rel: String) -> Result<String, String> {
    let Some(root) = library_by_id(&app, &id) else {
        return Err("библиотека не найдена".to_string());
    };
    let Some(abs) = resolve_library_file(Path::new(&root), &format!(".matan/scratchpad/{}", rel)) else {
        return Err("некорректный путь".to_string());
    };
    if !abs.exists() {
        return Ok(String::new());
    }
    std::fs::read_to_string(&abs).map_err(|e| e.to_string())
}

#[tauri::command]
async fn write_matan_scratchpad(app: AppHandle, id: String, rel: String, text: String) -> Result<(), String> {
    let Some(root) = library_by_id(&app, &id) else {
        return Err("библиотека не найдена".to_string());
    };
    let Some(abs) = resolve_library_file(Path::new(&root), &format!(".matan/scratchpad/{}", rel)) else {
        return Err("некорректный путь".to_string());
    };
    if text.trim().is_empty() {
        // an empty draft deletes its file and prunes the folders it emptied
        if abs.exists() {
            std::fs::remove_file(&abs).map_err(|e| e.to_string())?;
        }
        let stop = PathBuf::from(&root).join(".matan").join("scratchpad");
        let mut parent = abs.parent();
        while let Some(p) = parent {
            if p == stop {
                break;
            }
            match std::fs::read_dir(p) {
                Ok(entries) => {
                    if entries.count() == 0 {
                        let _ = std::fs::remove_dir(p);
                    } else {
                        break;
                    }
                }
                Err(_) => break,
            }
            parent = p.parent();
        }
        return Ok(());
    }
    if let Some(parent) = abs.parent() {
        std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }
    std::fs::write(&abs, text).map_err(|e| e.to_string())
}

// Del moves a library file to the OS Trash; Shift+Del removes it permanently.
// Folders are not deletable through this command.
#[tauri::command]
async fn delete_library_entry(
    app: AppHandle,
    id: String,
    from: String,
    permanent: bool,
) -> Result<(), String> {
    let Some(root) = library_by_id(&app, &id) else {
        return Err("библиотека не найдена".to_string());
    };
    let src = match resolve_library_file(Path::new(&root), &from) {
        Some(p) if p.exists() => p,
        _ => return Err("исходный элемент не найден".to_string()),
    };
    if src.is_dir() {
        return Err("удалять можно только файлы".to_string());
    }
    if permanent {
        std::fs::remove_file(&src).map_err(|e| e.to_string())
    } else {
        trash::delete(&src).map_err(|e| e.to_string())
    }
}

#[tauri::command]
async fn read_library_binary_slice(
    app: AppHandle,
    id: String,
    path: String,
    offset: i64,
    length: i64,
) -> Result<LibraryBinaryResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let fail = || LibraryBinaryResult {
            ok: false,
            content: None,
            size: None,
            offset: None,
            length: None,
            mtime_ms: None,
        };
        let Some(root) = library_by_id(&app, &id) else {
            return Ok(fail());
        };
        let Some(abs) = resolve_library_file(Path::new(&root), &path) else {
            return Ok(fail());
        };
        let meta = match std::fs::metadata(&abs) {
            Ok(m) if m.is_file() => m,
            _ => return Ok(fail()),
        };
        let size = meta.len();
        let safe_offset = offset.max(0).min(size as i64) as u64;
        let want = if length > 0 {
            length as u64
        } else {
            LIB_MAX_SLICE_BYTES as u64
        };
        let to_read = want
            .min(LIB_MAX_SLICE_BYTES as u64)
            .min(size.saturating_sub(safe_offset));
        let mut buf = vec![0u8; to_read as usize];
        let filled = {
            let mut file = match std::fs::File::open(&abs) {
                Ok(f) => f,
                Err(_) => return Ok(fail()),
            };
            if file.seek(std::io::SeekFrom::Start(safe_offset)).is_err() {
                return Ok(fail());
            }
            match file.read(&mut buf) {
                Ok(n) => n,
                Err(_) => return Ok(fail()),
            }
        };
        buf.truncate(filled);
        Ok(LibraryBinaryResult {
            ok: true,
            content: Some(encode_base64(&buf)),
            size: Some(size),
            offset: Some(safe_offset),
            length: Some(buf.len() as u64),
            mtime_ms: meta_mtime_ms(&meta),
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

// open a library folder in the system file manager (Explorer / Finder)
#[tauri::command]
fn open_library_dir(app: AppHandle, id: String, dir: String) -> Result<(), String> {
    let Some(root) = library_by_id(&app, &id) else {
        return Err("библиотека не найдена".to_string());
    };
    let rel = lib_rel_normalize(&dir);
    let target = if rel.is_empty() {
        PathBuf::from(&root)
    } else {
        match resolve_library_file(Path::new(&root), &rel) {
            Some(p) => p,
            None => return Err("папка не найдена".to_string()),
        }
    };
    if !target.is_dir() {
        return Err("папка не найдена".to_string());
    }
    open_folder(&target)
}

// reveal a library file in its containing folder in the system file manager
#[tauri::command]
fn reveal_library_file(app: AppHandle, id: String, path: String) -> Result<(), String> {
    let Some(root) = library_by_id(&app, &id) else {
        return Err("библиотека не найдена".to_string());
    };
    let target = match resolve_library_absolute_file(Path::new(&root), &path) {
        Some(p) => p,
        None => return Err("файл не найден".to_string()),
    };
    reveal_file(&target)
}

// the desktop has no /api/lib/raw server: images travel as base64 and the
// renderer turns them into data: URLs
#[tauri::command]
async fn read_library_image(
    app: AppHandle,
    id: String,
    path: String,
) -> Result<LibraryImageResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let fail = || LibraryImageResult {
            ok: false,
            content: None,
            mime: None,
            size: None,
        };
        let Some(root) = library_by_id(&app, &id) else {
            return Ok(fail());
        };
        let Some(abs) = resolve_library_file(Path::new(&root), &path) else {
            return Ok(fail());
        };
        let Some(mime) = library_image_mime(&path) else {
            return Ok(fail());
        };
        let bytes = match std::fs::read(&abs) {
            Ok(b) => b,
            Err(_) => return Ok(fail()),
        };
        Ok(LibraryImageResult {
            ok: true,
            content: Some(encode_base64(&bytes)),
            mime: Some(mime.to_string()),
            size: Some(bytes.len() as u64),
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

// the AI assistant settings on the desktop: a key saved in settings.json takes
// precedence over the environment fallback (MATAN_AI_API_KEY / OPENAI_API_KEY).
// The key goes to the renderer only when set and is used solely as the Bearer
// token of the provider the user configured.
#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct AiEnvConfig {
    api_key: String,
    key_source: &'static str,
    default_base_url: String,
    default_model: String,
}

fn env_ai_api_key() -> String {
    let env = |name: &str| std::env::var(name).unwrap_or_default();
    let primary = env("MATAN_AI_API_KEY");
    let api_key = if primary.trim().is_empty() {
        env("OPENAI_API_KEY")
    } else {
        primary
    };
    api_key.trim().to_string()
}

fn saved_ai_api_key(app: &AppHandle) -> String {
    settings_value(app)
        .get("aiApiKey")
        .and_then(|v| v.as_str())
        .map(|s| s.trim().to_string())
        .unwrap_or_default()
}

fn ai_api_key(app: &AppHandle) -> String {
    let saved = saved_ai_api_key(app);
    if !saved.is_empty() {
        saved
    } else {
        env_ai_api_key()
    }
}

fn ai_key_source(app: &AppHandle) -> &'static str {
    if !saved_ai_api_key(app).is_empty() {
        "settings"
    } else if !env_ai_api_key().is_empty() {
        "env"
    } else {
        "none"
    }
}

#[tauri::command]
fn get_ai_env_config(app: AppHandle) -> AiEnvConfig {
    let env = |name: &str| std::env::var(name).unwrap_or_default();
    AiEnvConfig {
        api_key: ai_api_key(&app),
        key_source: ai_key_source(&app),
        default_base_url: env("MATAN_AI_BASE_URL").trim().to_string(),
        default_model: env("MATAN_AI_MODEL").trim().to_string(),
    }
}

#[tauri::command]
fn set_ai_api_key(app: AppHandle, api_key: String) -> Result<(), String> {
    let clean = api_key.trim().to_string();
    if clean.is_empty() {
        return Err("API key is empty".to_string());
    }
    if clean.chars().any(|c| c.is_whitespace() || c.is_control()) {
        return Err("Invalid characters in API key".to_string());
    }
    if clean.chars().count() > 4096 {
        return Err("API key is too long".to_string());
    }
    let Ok(_guard) = SETTINGS_LOCK.lock() else {
        return Err("Settings lock error".to_string());
    };
    let mut value = settings_value(&app);
    if !value.is_object() {
        return Err("Invalid settings file".to_string());
    }
    value["aiApiKey"] = json!(clean);
    write_settings(&app, &value);
    Ok(())
}

#[tauri::command]
fn clear_ai_api_key(app: AppHandle) -> Result<(), String> {
    let Ok(_guard) = SETTINGS_LOCK.lock() else {
        return Err("Settings lock error".to_string());
    };
    let mut value = settings_value(&app);
    if let Some(obj) = value.as_object_mut() {
        obj.remove("aiApiKey");
        write_settings(&app, &value);
    }
    Ok(())
}

// the AI assistant streams answers: the provider's SSE response is forwarded
// to the renderer as events (ai-stream-delta / ai-stream-done / ai-stream-error)
// so the answer grows while the model generates it. The URL rules mirror the
// web proxy and the renderer: https for remote providers, http only for
// loopback, no credentials in the URL, no redirects; the key is attached only
// as the Bearer token of the configured provider and never leaves the shell
// inside error texts (they are sanitized like the web proxy does).

fn starts_with_ci(chars: &[char], at: usize, word: &str) -> bool {
    let w: Vec<char> = word.chars().collect();
    if at + w.len() > chars.len() {
        return false;
    }
    chars[at..at + w.len()].iter().zip(w.iter()).all(|(a, b)| a.eq_ignore_ascii_case(b))
}

fn sanitize_ai_error_text(raw: &str) -> String {
    let chars: Vec<char> = raw.chars().collect();
    let mut out = String::new();
    let mut i = 0;
    while i < chars.len() {
        if starts_with_ci(&chars, i, "bearer") {
            out.push_str("Bearer [redacted]");
            i += "bearer".chars().count();
            while i < chars.len() && !chars[i].is_whitespace() {
                i += 1;
            }
            continue;
        }
        if chars[i] == 's' && starts_with_ci(&chars, i, "sk-") {
            let mut j = i + 3;
            while j < chars.len() && (chars[j].is_alphanumeric() || chars[j] == '_' || chars[j] == '-') {
                j += 1;
            }
            if j - (i + 3) >= 8 {
                out.push_str("[redacted-key]");
                i = j;
                continue;
            }
        }
        out.push(chars[i]);
        i += 1;
    }
    out.chars().take(320).collect()
}

fn normalize_ai_base_url(raw: &str) -> String {
    let mut out = raw.trim().trim_end_matches('/').to_string();
    for suffix in ["/chat/completions", "/models"] {
        if out.len() > suffix.len() && out.ends_with(suffix) {
            out.truncate(out.len() - suffix.len());
        }
    }
    out.trim_end_matches('/').to_string()
}

// returns (baseUrl, isLocal) or the error code the renderer maps to guidance
fn validate_ai_stream_url(raw: &str) -> Result<(String, bool), String> {
    let normalized = normalize_ai_base_url(raw);
    if normalized.is_empty() {
        return Err("missing_url".to_string());
    }
    let parsed = reqwest::Url::parse(&normalized).map_err(|_| "invalid_url".to_string())?;
    if !parsed.username().is_empty() || parsed.password().is_some() {
        return Err("invalid_url".to_string());
    }
    let host = parsed.host_str().unwrap_or("").to_lowercase();
    let is_local = host == "localhost" || host == "127.0.0.1" || host == "::1";
    match parsed.scheme() {
        "https" => {}
        "http" if is_local => {}
        _ => return Err("invalid_url".to_string()),
    }
    if host == "169.254.169.254" || host.starts_with("169.254.") {
        return Err("invalid_url".to_string());
    }
    Ok((parsed.as_str().trim_end_matches('/').to_string(), is_local))
}

fn ai_streams() -> &'static Mutex<std::collections::HashMap<String, tauri::async_runtime::JoinHandle<()>>> {
    static STREAMS: std::sync::OnceLock<
        Mutex<std::collections::HashMap<String, tauri::async_runtime::JoinHandle<()>>>,
    > = std::sync::OnceLock::new();
    STREAMS.get_or_init(Default::default)
}

#[tauri::command]
fn ai_chat_stop(request_id: String) {
    if let Ok(mut guard) = ai_streams().lock() {
        if let Some(handle) = guard.remove(&request_id) {
            handle.abort();
        }
    }
}

fn extract_json_text_field(val: Option<&serde_json::Value>) -> String {
    let Some(v) = val else {
        return String::new();
    };
    if let Some(s) = v.as_str() {
        return s.to_string();
    }
    if let Some(arr) = v.as_array() {
        let mut out = String::new();
        for item in arr {
            if let Some(s) = item.as_str() {
                out.push_str(s);
            } else if let Some(obj) = item.as_object() {
                if let Some(t) = obj
                    .get("text")
                    .or_else(|| obj.get("content"))
                    .or_else(|| obj.get("summary"))
                    .and_then(|x| x.as_str())
                {
                    out.push_str(t);
                }
            }
        }
        return out;
    }
    String::new()
}

#[tauri::command]
async fn ai_chat_stream(app: AppHandle, request: serde_json::Value) -> Result<(), String> {
    let request_id = request
        .get("requestId")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim()
        .to_string();
    if request_id.is_empty() {
        return Err("invalid_request".to_string());
    }
    let (base_url, is_local) =
        validate_ai_stream_url(request.get("baseUrl").and_then(|v| v.as_str()).unwrap_or(""))?;
    let model = request
        .get("model")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim()
        .to_string();
    if model.is_empty() {
        return Err("missing_model".to_string());
    }
    let api_key = ai_api_key(&app);
    if !is_local && api_key.is_empty() {
        return Err("missing_key".to_string());
    }

    let mut messages: Vec<serde_json::Value> = Vec::new();
    if let Some(arr) = request.get("messages").and_then(|v| v.as_array()) {
        for m in arr.iter().rev().take(40) {
            let role = m.get("role").and_then(|v| v.as_str()).unwrap_or("");
            // content is a plain string or OpenAI-style parts (text + image_url)
            // when the user attached images to the assistant's context
            let content = match m.get("content") {
                Some(v) if v.is_array() => {
                    if v.as_array().map(|a| a.is_empty()).unwrap_or(true) {
                        None
                    } else {
                        Some(v.clone())
                    }
                }
                Some(v) if v.is_string() => {
                    let s = v.as_str().unwrap_or("");
                    if s.trim().is_empty() {
                        None
                    } else {
                        Some(json!(s.chars().take(140000).collect::<String>()))
                    }
                }
                _ => None,
            };
            if (role == "system" || role == "user" || role == "assistant") && content.is_some() {
                messages.push(json!({
                    "role": role,
                    "content": content.unwrap(),
                }));
            }
        }
    }
    messages.reverse();
    if messages.is_empty() {
        return Err("invalid_request".to_string());
    }

    let temperature = request
        .get("temperature")
        .and_then(|v| v.as_f64())
        .unwrap_or(0.3)
        .clamp(0.0, 1.5);
    let raw_max_tokens = request.get("maxTokens").and_then(|v| v.as_i64());
    let reasoning_effort = request
        .get("reasoningEffort")
        .and_then(|v| v.as_str())
        .map(|s| s.trim().to_lowercase())
        .filter(|s| s == "low" || s == "medium" || s == "high");

    let mut payload = serde_json::Map::new();
    payload.insert("model".to_string(), json!(model));
    payload.insert("messages".to_string(), json!(messages));
    payload.insert("temperature".to_string(), json!(temperature));
    payload.insert("stream".to_string(), json!(true));
    match raw_max_tokens {
        Some(0) => {}
        Some(v) => {
            payload.insert("max_tokens".to_string(), json!(v.clamp(64, 32768)));
        }
        None => {
            payload.insert("max_tokens".to_string(), json!(8192));
        }
    }
    if let Some(effort) = reasoning_effort {
        payload.insert("reasoning_effort".to_string(), json!(effort));
    }

    let client = reqwest::Client::builder()
        .redirect(reqwest::redirect::Policy::none())
        .connect_timeout(std::time::Duration::from_secs(15))
        .build()
        .map_err(|e| e.to_string())?;
    let mut req_builder = client
        .post(format!("{base_url}/chat/completions"))
        .header("Accept", "text/event-stream")
        .json(&serde_json::Value::Object(payload));
    if !api_key.is_empty() && (is_local || base_url.starts_with("https:")) {
        req_builder = req_builder.bearer_auth(api_key);
    }

    let handle = tauri::async_runtime::spawn(run_ai_stream(app, request_id.clone(), model, req_builder));
    if let Ok(mut guard) = ai_streams().lock() {
        guard.insert(request_id, handle);
    }
    Ok(())
}

async fn run_ai_stream(app: AppHandle, request_id: String, requested_model: String, req_builder: reqwest::RequestBuilder) {
    use futures_util::StreamExt;

    let mut content = String::new();
    let mut reasoning = String::new();
    let mut model_seen = String::new();
    let mut error: Option<(String, String)> = None;
    let mut stream_done = false;

    let response = match req_builder.send().await {
        Ok(res) => Some(res),
        Err(e) => {
            let code = if e.is_timeout() { "timeout" } else { "unreachable" };
            error = Some((code.to_string(), sanitize_ai_error_text(&e.to_string())));
            None
        }
    };

    if let Some(res) = response {
        let status = res.status();
        if status == reqwest::StatusCode::UNAUTHORIZED || status == reqwest::StatusCode::FORBIDDEN {
            error = Some((
                "auth_error".to_string(),
                format!("Provider rejected credentials (HTTP {})", status.as_u16()),
            ));
        } else if status == reqwest::StatusCode::TOO_MANY_REQUESTS {
            error = Some(("rate_limited".to_string(), "Provider rate limit exceeded".to_string()));
        } else if !status.is_success() {
            let mut detail = format!("HTTP {}", status.as_u16());
            if let Ok(text) = res.text().await {
                if let Ok(parsed) = serde_json::from_str::<serde_json::Value>(&text) {
                    let msg = parsed
                        .pointer("/error/message")
                        .and_then(|v| v.as_str())
                        .or_else(|| parsed.get("message").and_then(|v| v.as_str()));
                    if let Some(m) = msg {
                        detail = sanitize_ai_error_text(m);
                    }
                }
            }
            let code = if status == reqwest::StatusCode::NOT_FOUND {
                "not_found"
            } else {
                "upstream_error"
            };
            error = Some((code.to_string(), detail));
        } else {
            let content_type = res
                .headers()
                .get(reqwest::header::CONTENT_TYPE)
                .and_then(|v| v.to_str().ok())
                .unwrap_or("")
                .to_lowercase();
            if content_type.contains("json") {
                // the provider ignored the stream flag: one full JSON answer
                match res.json::<serde_json::Value>().await {
                    Ok(data) => {
                        if let Some(m) = data.get("model").and_then(|v| v.as_str()) {
                            model_seen = m.to_string();
                        }
                        let reason_part = extract_json_text_field(
                            data.pointer("/choices/0/message/reasoning_content")
                                .or_else(|| data.pointer("/choices/0/message/reasoning"))
                                .or_else(|| data.pointer("/choices/0/message/thinking"))
                                .or_else(|| data.pointer("/choices/0/message/reasoning_details")),
                        );
                        if !reason_part.is_empty() {
                            reasoning.push_str(&reason_part);
                            let _ = app.emit(
                                "ai-stream-reasoning",
                                json!({ "requestId": request_id, "reasoning": reason_part }),
                            );
                        }
                        let msg_part = extract_json_text_field(data.pointer("/choices/0/message/content"));
                        if !msg_part.is_empty() {
                            content.push_str(&msg_part);
                            let _ = app.emit(
                                "ai-stream-delta",
                                json!({ "requestId": request_id, "delta": content.clone() }),
                            );
                        }
                    }
                    Err(_) => {
                        error = Some((
                            "invalid_response".to_string(),
                            "Provider did not return OpenAI JSON".to_string(),
                        ));
                    }
                }
            } else {
                // SSE: forward both delta tokens and reasoning tokens as they arrive
                let mut buffer = String::new();
                let mut byte_stream = res.bytes_stream();
                while !stream_done {
                    match byte_stream.next().await {
                        None => break,
                        Some(Err(e)) => {
                            error = Some(("unreachable".to_string(), sanitize_ai_error_text(&e.to_string())));
                            break;
                        }
                        Some(Ok(chunk)) => {
                            buffer.push_str(&String::from_utf8_lossy(&chunk));
                            while let Some(pos) = buffer.find('\n') {
                                let line: String = buffer.drain(..=pos).collect();
                                let line = line.trim_end_matches(['\r', '\n']);
                                let Some(payload) = line.strip_prefix("data:") else {
                                    continue;
                                };
                                let payload = payload.trim();
                                if payload.is_empty() {
                                    continue;
                                }
                                if payload == "[DONE]" {
                                    stream_done = true;
                                    break;
                                }
                                let Ok(value) = serde_json::from_str::<serde_json::Value>(payload) else {
                                    continue;
                                };
                                if model_seen.is_empty() {
                                    if let Some(m) = value.get("model").and_then(|v| v.as_str()) {
                                        model_seen = m.to_string();
                                    }
                                }
                                let delta = extract_json_text_field(value.pointer("/choices/0/delta/content"));
                                let reason = extract_json_text_field(
                                    value
                                        .pointer("/choices/0/delta/reasoning_content")
                                        .or_else(|| value.pointer("/choices/0/delta/reasoning"))
                                        .or_else(|| value.pointer("/choices/0/delta/thinking"))
                                        .or_else(|| value.pointer("/choices/0/delta/reasoning_details")),
                                );
                                if !reason.is_empty() && reasoning.len() < 800_000 {
                                    reasoning.push_str(&reason);
                                    let _ = app.emit(
                                        "ai-stream-reasoning",
                                        json!({ "requestId": request_id, "reasoning": reason }),
                                    );
                                }
                                if !delta.is_empty() && content.len() < 800_000 {
                                    content.push_str(&delta);
                                    let _ = app.emit(
                                        "ai-stream-delta",
                                        json!({ "requestId": request_id, "delta": delta }),
                                    );
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    // thinking models that never fill `content`: promote reasoning into answer
    if content.trim().is_empty() && !reasoning.trim().is_empty() {
        content = reasoning.clone();
        let _ = app.emit(
            "ai-stream-delta",
            json!({ "requestId": request_id, "delta": reasoning.clone() }),
        );
    }

    let done_model = if model_seen.is_empty() {
        requested_model
    } else {
        model_seen
    };
    match error {
        Some((code, message)) => {
            let _ = app.emit(
                "ai-stream-error",
                json!({ "requestId": request_id, "code": code, "message": message }),
            );
        }
        None => {
            let _ = app.emit(
                "ai-stream-done",
                json!({
                    "requestId": request_id,
                    "model": done_model,
                    "content": content,
                    "reasoning": reasoning,
                }),
            );
        }
    }
    if let Ok(mut guard) = ai_streams().lock() {
        guard.remove(&request_id);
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
        return Err("папка не найдена".to_string());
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

fn reveal_file(file: &Path) -> Result<(), String> {
    if !file.is_file() {
        return Err("файл не найден".to_string());
    }
    let spawned = {
        #[cfg(target_os = "windows")]
        {
            std::process::Command::new("explorer")
                .arg(format!("/select,{}", file.display()))
                .spawn()
        }
        #[cfg(target_os = "macos")]
        {
            std::process::Command::new("open").arg("-R").arg(file).spawn()
        }
        #[cfg(target_os = "linux")]
        {
            std::process::Command::new("xdg-open")
                .arg(file.parent().unwrap_or(file))
                .spawn()
        }
        #[cfg(not(any(target_os = "windows", target_os = "macos", target_os = "linux")))]
        {
            Err(std::io::Error::new(
                std::io::ErrorKind::Unsupported,
                "no file revealer for this platform",
            ))
        }
    };
    spawned.map(|_| ()).map_err(|e| format!("не удалось показать файл: {e}"))
}

// external links open in the system browser: the webview cannot navigate to
// them on its own (target="_blank" does nothing there), so the renderer hands
// the URL to the OS opener
#[tauri::command]
fn open_external(url: String) -> Result<(), String> {
    let trimmed = url.trim();
    if !(trimmed.starts_with("http://") || trimmed.starts_with("https://")) {
        return Err("неподдерживаемая ссылка".to_string());
    }
    let spawned = {
        #[cfg(target_os = "windows")]
        {
            std::process::Command::new("explorer").arg(trimmed).spawn()
        }
        #[cfg(target_os = "macos")]
        {
            std::process::Command::new("open").arg(trimmed).spawn()
        }
        #[cfg(target_os = "linux")]
        {
            std::process::Command::new("xdg-open").arg(trimmed).spawn()
        }
        #[cfg(not(any(target_os = "windows", target_os = "macos", target_os = "linux")))]
        {
            Err(std::io::Error::new(
                std::io::ErrorKind::Unsupported,
                "no opener for this platform",
            ))
        }
    };
    spawned.map(|_| ()).map_err(|e| format!("не удалось открыть ссылку: {e}"))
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
    // book archives: .mbk / .matan are the canonical extensions, .zip is legacy
    if matches!(ext.as_str(), "zip" | "mbk" | "matan") && p.is_file() {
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
    app: AppHandle,
    state: State<'_, AppState>,
    filename: String,
    data_base64: String,
    library_id: Option<String>,
    dir: Option<String>,
) -> Result<SaveResult, String> {
    // the image lands in the images/ folder that matches its target: for a
    // library file that is the folder holding the file, otherwise the open
    // book's folder
    let root = match library_id.as_deref().filter(|s| !s.is_empty()) {
        Some(lib_id) => {
            let rel = lib_rel_normalize(dir.as_deref().unwrap_or(""));
            match library_by_id(&app, lib_id) {
                Some(lib_root) => {
                    if rel.is_empty() {
                        PathBuf::from(lib_root)
                    } else {
                        resolve_library_file(Path::new(&lib_root), &rel)
                            .unwrap_or_else(|| PathBuf::from(lib_root))
                    }
                }
                None => state.root.read().unwrap_or_else(|e| e.into_inner()).clone(),
            }
        }
        None => state.root.read().unwrap_or_else(|e| e.into_inner()).clone(),
    };
    if root.as_os_str().is_empty() || !root.exists() || !root.is_dir() {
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

// native save dialog for exports: WebView2 never opens a dialog for the
// webview's blob downloads, so the desktop shell asks for the target file
// itself; the content travels base64-encoded so text and binary share one path
#[tauri::command]
async fn save_file_dialog(
    app: AppHandle,
    default_name: String,
    content: String,
    extension: String,
) -> Result<Option<String>, String> {
    let mut file_name = sanitize_name(&default_name);
    if file_name.is_empty() {
        file_name = format!("untitled.{}", extension.to_lowercase());
    }
    let ext = extension.to_lowercase();
    let picked = app
        .dialog()
        .file()
        .add_filter(&ext.to_uppercase(), &[ext.as_str()])
        .set_file_name(&file_name)
        .blocking_save_file();
    let Some(chosen) = picked else {
        return Ok(None);
    };
    let target = chosen.into_path().map_err(|e| e.to_string())?;
    let target_str = target.to_string_lossy().to_string();
    use base64::Engine;
    let bytes = base64::engine::general_purpose::STANDARD
        .decode(&content)
        .map_err(|e| e.to_string())?;
    tauri::async_runtime::spawn_blocking(move || std::fs::write(&target, bytes))
        .await
        .map_err(|e| e.to_string())?
        .map_err(|e| e.to_string())?;
    Ok(Some(target_str))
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

// ---- Library Git & GitHub integration ----

const GIT_MAX_DIFF_BYTES: usize = 2 * 1024 * 1024;
const GIT_MAX_STATUS_BYTES: usize = 1024 * 1024;

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
struct LibraryGitFile {
    path: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    orig_path: Option<String>,
    status: String,
    staged: bool,
    unstaged: bool,
    xy: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryGitStatus {
    ok: bool,
    is_repo: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    root_path: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    branch: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    upstream: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    remote_name: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    remote_url: Option<String>,
    ahead: usize,
    behind: usize,
    files: Vec<LibraryGitFile>,
    has_changes: bool,
    dirty_count: usize,
    conflict_count: usize,
    #[serde(skip_serializing_if = "Option::is_none")]
    detached: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    error_code: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    message: Option<String>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryGitDiff {
    ok: bool,
    path: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    status: Option<String>,
    original: String,
    modified: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    binary: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    truncated: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    error_code: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    message: Option<String>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryGitActionResult {
    ok: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    summary: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    commit_hash: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    status: Option<LibraryGitStatus>,
    #[serde(skip_serializing_if = "Option::is_none")]
    error_code: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    message: Option<String>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryGitCloneResult {
    ok: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    library: Option<LibraryEntry>,
    #[serde(skip_serializing_if = "Option::is_none")]
    libraries: Option<Vec<LibraryEntry>>,
    #[serde(skip_serializing_if = "Option::is_none")]
    duplicate: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    status: Option<LibraryGitStatus>,
    #[serde(skip_serializing_if = "Option::is_none")]
    error_code: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    message: Option<String>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryGitConfigStatus {
    has_token: bool,
    source: &'static str,
    can_edit: bool,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct LibraryGitTokenResult {
    ok: bool,
    has_token: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    message: Option<String>,
}

struct GitCmdOutput {
    code: i32,
    stdout: Vec<u8>,
    stderr: String,
    git_missing: bool,
}

fn read_git_token(app: &AppHandle) -> String {
    let val = settings_value(app);
    val.get("githubToken")
        .and_then(|v| v.as_str())
        .map(|s| s.trim().to_string())
        .unwrap_or_default()
}

fn git_is_likely_binary(bytes: &[u8]) -> bool {
    let len = bytes.len().min(4096);
    let mut nuls = 0usize;
    for &b in &bytes[..len] {
        if b == 0 {
            nuls += 1;
            if nuls > 32 {
                return true;
            }
        }
    }
    false
}

fn git_encode_basic_token(token: &str) -> String {
    use base64::Engine;
    let raw = format!("x-access-token:{}", token);
    base64::engine::general_purpose::STANDARD.encode(raw.as_bytes())
}

fn git_redact_secrets(input: &str, token: &str) -> String {
    let mut out = input.to_string();
    if !token.is_empty() {
        out = out.replace(token, "***");
        let b64 = git_encode_basic_token(token);
        out = out.replace(&b64, "***");
    }
    // Strip embedded user:pass@ credentials from HTTP(S) URLs
    let mut cleaned = String::with_capacity(out.len());
    let mut rest = out.as_str();
    while let Some(pos) = rest.find("://") {
        let prefix_end = pos + 3;
        cleaned.push_str(&rest[..prefix_end]);
        rest = &rest[prefix_end..];
        let end = rest.find('/').unwrap_or(rest.len());
        let auth = &rest[..end];
        if let Some(at_pos) = auth.rfind('@') {
            if !auth[..at_pos].contains(' ') {
                cleaned.push_str("***@");
                cleaned.push_str(&auth[at_pos + 1..]);
                rest = &rest[end..];
                continue;
            }
        }
        cleaned.push_str(auth);
        rest = &rest[end..];
    }
    cleaned.push_str(rest);
    // Redact `AUTHORIZATION: basic <base64>` even when no token is passed
    let lower = cleaned.to_ascii_lowercase();
    let needle = "authorization:";
    let mut final_out = String::with_capacity(cleaned.len());
    let mut cursor = 0;
    while let Some(rel_idx) = lower[cursor..].find(needle) {
        let start = cursor + rel_idx;
        let after_colon = start + needle.len();
        let after_ws_rel = lower[after_colon..]
            .find(|c: char| !c.is_whitespace())
            .unwrap_or(lower.len() - after_colon);
        let basic_start = after_colon + after_ws_rel;
        if lower[basic_start..].starts_with("basic") {
            let after_basic = basic_start + "basic".len();
            let val_ws_rel = lower[after_basic..]
                .find(|c: char| !c.is_whitespace())
                .unwrap_or(lower.len() - after_basic);
            let val_start = after_basic + val_ws_rel;
            if val_ws_rel > 0 {
                let val_len = cleaned[val_start..]
                    .find(|c: char| !(c.is_ascii_alphanumeric() || matches!(c, '+' | '/' | '=')))
                    .unwrap_or(cleaned.len() - val_start);
                if val_len > 0 {
                    final_out.push_str(&cleaned[cursor..val_start]);
                    final_out.push_str("***");
                    cursor = val_start + val_len;
                    continue;
                }
            }
        }
        final_out.push_str(&cleaned[cursor..after_colon]);
        cursor = after_colon;
    }
    final_out.push_str(&cleaned[cursor..]);
    final_out
}

fn git_sanitize_remote_url(raw: &str) -> String {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return String::new();
    }
    // Strip embedded credentials (user:pass@) completely to match Node/TS
    let mut cleaned = String::with_capacity(trimmed.len());
    let mut rest = trimmed;
    while let Some(pos) = rest.find("://") {
        let prefix_end = pos + 3;
        cleaned.push_str(&rest[..prefix_end]);
        rest = &rest[prefix_end..];
        let end = rest.find('/').unwrap_or(rest.len());
        let auth = &rest[..end];
        if let Some(at_pos) = auth.rfind('@') {
            if !auth[..at_pos].contains(' ') {
                cleaned.push_str(&auth[at_pos + 1..]);
                rest = &rest[end..];
                continue;
            }
        }
        cleaned.push_str(auth);
        rest = &rest[end..];
    }
    cleaned.push_str(rest);
    cleaned.trim_end_matches('/').to_string()
}

fn git_is_github_https_url(url: &str) -> bool {
    let lower = url.trim().to_ascii_lowercase();
    if !lower.starts_with("https://") {
        return false;
    }
    let rest = &lower["https://".len()..];
    let authority = rest.split('/').next().unwrap_or("");
    let host = authority.split('@').next_back().unwrap_or("");
    let host = host.split(':').next().unwrap_or("");
    host == "github.com" || host.ends_with(".github.com")
}

fn git_is_valid_branch_name(branch: &str) -> bool {
    let b = branch.trim();
    if b.is_empty() {
        return true;
    }
    if b.len() > 200
        || b.starts_with('-')
        || b.starts_with('/')
        || b.ends_with('/')
        || b.ends_with('.')
        || b.ends_with(".lock")
        || b.contains("..")
        || b.contains("//")
        || b.contains("@{")
    {
        return false;
    }
    !b.chars().any(|c| {
        c.is_whitespace()
            || c.is_control()
            || matches!(c, '~' | '^' | ':' | '?' | '*' | '[' | '\\')
    })
}

fn git_normalize_clone_url(input: &str) -> Result<(String, String), (&'static str, &'static str)> {
    let raw = input.trim();
    if raw.is_empty() {
        return Err(("invalid_url", "Repository URL is empty"));
    }
    if raw.starts_with('-') || raw.chars().any(|c| c.is_whitespace() || c.is_control()) {
        return Err(("invalid_url", "Invalid characters in repository URL"));
    }
    let lower = raw.to_ascii_lowercase();
    for blocked in ["file:", "ext:", "git::", "http:", "ftp:", "javascript:", "data:"] {
        if lower.starts_with(blocked) {
            return Err(("invalid_url", "Unsupported repository protocol"));
        }
    }
    // SCP-style git@host:owner/repo(.git)
    if let Some(after_at) = raw.strip_prefix("git@") {
        if let Some((host, path_part)) = after_at.split_once(':') {
            let parts: Vec<&str> = path_part.split('/').collect();
            if parts.len() == 2
                && !host.is_empty()
                && parts.iter().all(|p| !p.is_empty() && !p.contains(".."))
            {
                let repo = parts[1].strip_suffix(".git").unwrap_or(parts[1]);
                if !repo.is_empty() {
                    return Ok((
                        format!("git@{}:{}/{}.git", host.to_ascii_lowercase(), parts[0], repo),
                        repo.to_string(),
                    ));
                }
            }
        }
        return Err(("invalid_url", "Malformed SSH repository URL"));
    }
    // Bare owner/repo shorthand
    if !raw.contains("://") {
        let parts: Vec<&str> = raw.split('/').collect();
        if parts.len() == 2
            && parts.iter().all(|p| {
                !p.is_empty()
                    && !p.starts_with('.')
                    && !p.contains("..")
                    && p.chars()
                        .all(|c| c.is_ascii_alphanumeric() || matches!(c, '_' | '.' | '-'))
            })
        {
            let repo = parts[1].strip_suffix(".git").unwrap_or(parts[1]);
            if !repo.is_empty() {
                return Ok((
                    format!("https://github.com/{}/{}.git", parts[0], repo),
                    repo.to_string(),
                ));
            }
        }
        return Err(("invalid_url", "Malformed repository URL"));
    }
    // Standard https:// or ssh:// URL
    let (scheme, rest) = if let Some(r) = raw.strip_prefix("https://") {
        ("https://", r)
    } else if let Some(r) = raw.strip_prefix("ssh://") {
        ("ssh://", r)
    } else {
        return Err(("invalid_url", "Only https:// and ssh:// URLs are allowed"));
    };
    let (authority, path_part) = match rest.split_once('/') {
        Some((a, p)) => (a, p),
        None => return Err(("invalid_url", "Repository URL must include owner and repository name")),
    };
    if authority.is_empty() {
        return Err(("invalid_url", "Repository URL is missing a host"));
    }
    if let Some((userinfo, _)) = authority.split_once('@') {
        if userinfo.contains(':') {
            return Err(("invalid_url", "Do not embed passwords or tokens in the URL"));
        }
    }
    let path_clean = path_part.split('?').next().unwrap_or(path_part);
    let path_clean = path_clean.split('#').next().unwrap_or(path_clean);
    let segments: Vec<&str> = path_clean.split('/').filter(|s| !s.is_empty()).collect();
    if segments.len() < 2 || segments.iter().any(|s| *s == "." || *s == "..") {
        return Err(("invalid_url", "Repository URL must include owner and repository name"));
    }
    let last = segments[segments.len() - 1];
    let repo = last.strip_suffix(".git").unwrap_or(last);
    if repo.is_empty() {
        return Err(("invalid_url", "Repository URL is missing a repository name"));
    }
    Ok((format!("{}{}/{}", scheme, authority, path_clean.trim_end_matches('/')), repo.to_string()))
}

fn run_git_cmd(
    args: &[&str],
    cwd: Option<&Path>,
    stdin_data: Option<&str>,
    use_token: bool,
    token: &str,
) -> GitCmdOutput {
    use std::io::Write;
    use std::process::{Command, Stdio};

    let mut cmd = Command::new("git");
    cmd.args(args)
        .env("GIT_TERMINAL_PROMPT", "0")
        .env("LC_ALL", "C")
        .stdin(if stdin_data.is_some() { Stdio::piped() } else { Stdio::null() })
        .stdout(Stdio::piped())
        .stderr(Stdio::piped());

    if let Some(dir) = cwd {
        cmd.current_dir(dir);
    }
    if use_token && !token.is_empty() {
        let b64 = git_encode_basic_token(token);
        cmd.env("GIT_CONFIG_COUNT", "1")
            .env("GIT_CONFIG_KEY_0", "http.https://github.com/.extraheader")
            .env("GIT_CONFIG_VALUE_0", format!("AUTHORIZATION: basic {}", b64));
    }
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        cmd.creation_flags(0x08000000);
    }

    let mut child = match cmd.spawn() {
        Ok(c) => c,
        Err(e) => {
            let missing = e.kind() == std::io::ErrorKind::NotFound;
            return GitCmdOutput {
                code: -1,
                stdout: Vec::new(),
                stderr: git_redact_secrets(&e.to_string(), token),
                git_missing: missing,
            };
        }
    };

    if let Some(data) = stdin_data {
        if let Some(mut stdin) = child.stdin.take() {
            let _ = stdin.write_all(data.as_bytes());
        }
    }

    match child.wait_with_output() {
        Ok(out) => GitCmdOutput {
            code: out.status.code().unwrap_or(-1),
            stdout: out.stdout,
            stderr: git_redact_secrets(&String::from_utf8_lossy(&out.stderr).trim(), token),
            git_missing: false,
        },
        Err(e) => GitCmdOutput {
            code: -1,
            stdout: Vec::new(),
            stderr: git_redact_secrets(&e.to_string(), token),
            git_missing: false,
        },
    }
}

fn git_classify_error(out: &GitCmdOutput) -> &'static str {
    if out.git_missing {
        return "git_missing";
    }
    let text = format!(
        "{}\n{}",
        out.stderr.to_ascii_lowercase(),
        String::from_utf8_lossy(&out.stdout).to_ascii_lowercase()
    );
    if text.contains("not a git repository") {
        return "not_git";
    }
    if text.contains("authentication failed")
        || text.contains("could not read username")
        || text.contains("permission denied (publickey)")
        || text.contains("invalid username or password")
        || text.contains("repository not found")
        || text.contains("http 401")
        || text.contains("http 403")
        || text.contains("terminal prompts disabled")
    {
        return "auth_failed";
    }
    if text.contains("conflict")
        || text.contains("automatic merge failed")
        || text.contains("non-fast-forward")
        || text.contains("fetch first")
    {
        return "conflict";
    }
    if text.contains("would be overwritten by merge")
        || text.contains("cannot pull with rebase")
        || text.contains("please commit your changes or stash them")
    {
        return "dirty_pull";
    }
    if text.contains("could not resolve host")
        || text.contains("unable to access")
        || text.contains("failed to connect")
        || text.contains("connection timed out")
        || text.contains("network is unreachable")
    {
        return "network";
    }
    if text.contains("no configured push destination")
        || text.contains("no remote configured")
        || text.contains("does not appear to be a git repository")
    {
        return "no_remote";
    }
    if text.contains("nothing to commit") {
        return "no_changes";
    }
    "failed"
}

fn git_classify_xy(xy: &str) -> (&'static str, bool, bool) {
    let bytes = xy.as_bytes();
    let x = bytes.first().copied().unwrap_or(b'.') as char;
    let y = bytes.get(1).copied().unwrap_or(b'.') as char;
    let staged = x != '.' && x != '?';
    let unstaged = y != '.';
    let status = if x == 'U' || y == 'U' || (x == 'A' && y == 'A') || (x == 'D' && y == 'D') {
        "conflicted"
    } else if x == 'R' || y == 'R' {
        "renamed"
    } else if x == 'C' || y == 'C' {
        "copied"
    } else if x == 'D' || y == 'D' {
        "deleted"
    } else if x == 'A' {
        "added"
    } else {
        "modified"
    };
    (status, staged, unstaged)
}

fn git_parse_status_v2(raw: &str) -> (String, String, usize, usize, bool, Vec<LibraryGitFile>) {
    let mut branch = String::new();
    let mut upstream = String::new();
    let mut ahead = 0usize;
    let mut behind = 0usize;
    let mut detached = false;
    let mut files = Vec::new();
    let tokens: Vec<&str> = raw.split('\0').collect();
    let mut i = 0usize;
    while i < tokens.len() {
        let entry = tokens[i];
        i += 1;
        if entry.is_empty() {
            continue;
        }
        if let Some(head) = entry.strip_prefix("# branch.head ") {
            let h = head.trim();
            if h == "(detached)" {
                detached = true;
                branch = "HEAD".to_string();
            } else {
                branch = h.to_string();
            }
            continue;
        }
        if let Some(up) = entry.strip_prefix("# branch.upstream ") {
            upstream = up.trim().to_string();
            continue;
        }
        if let Some(ab) = entry.strip_prefix("# branch.ab ") {
            for part in ab.split_whitespace() {
                if let Some(n) = part.strip_prefix('+') {
                    ahead = n.parse().unwrap_or(0);
                } else if let Some(n) = part.strip_prefix('-') {
                    behind = n.parse().unwrap_or(0);
                }
            }
            continue;
        }
        if entry.starts_with("# ") {
            continue;
        }
        if let Some(p) = entry.strip_prefix("? ") {
            let clean = p.replace('\\', "/").trim_start_matches('/').to_string();
            if !clean.is_empty() {
                files.push(LibraryGitFile {
                    path: clean,
                    orig_path: None,
                    status: "untracked".to_string(),
                    staged: false,
                    unstaged: true,
                    xy: "??".to_string(),
                });
            }
            continue;
        }
        if entry.starts_with("1 ") {
            let parts: Vec<&str> = entry.split(' ').collect();
            if parts.len() >= 9 {
                let xy = parts[1];
                let clean = parts[8..].join(" ").replace('\\', "/").trim_start_matches('/').to_string();
                let (status, staged, unstaged) = git_classify_xy(xy);
                if !clean.is_empty() {
                    files.push(LibraryGitFile {
                        path: clean,
                        orig_path: None,
                        status: status.to_string(),
                        staged,
                        unstaged,
                        xy: xy.to_string(),
                    });
                }
            }
            continue;
        }
        if entry.starts_with("2 ") {
            let parts: Vec<&str> = entry.split(' ').collect();
            if parts.len() >= 10 {
                let xy = parts[1];
                let clean = parts[9..].join(" ").replace('\\', "/").trim_start_matches('/').to_string();
                let orig = if i < tokens.len() && !tokens[i].is_empty() {
                    let o = tokens[i].replace('\\', "/").trim_start_matches('/').to_string();
                    i += 1;
                    Some(o)
                } else {
                    None
                };
                let (status, staged, unstaged) = git_classify_xy(xy);
                if !clean.is_empty() {
                    files.push(LibraryGitFile {
                        path: clean,
                        orig_path: orig,
                        status: status.to_string(),
                        staged,
                        unstaged,
                        xy: xy.to_string(),
                    });
                }
            }
            continue;
        }
        if entry.starts_with("u ") {
            let parts: Vec<&str> = entry.split(' ').collect();
            if parts.len() >= 11 {
                let xy = parts[1];
                let clean = parts[10..].join(" ").replace('\\', "/").trim_start_matches('/').to_string();
                if !clean.is_empty() {
                    files.push(LibraryGitFile {
                        path: clean,
                        orig_path: None,
                        status: "conflicted".to_string(),
                        staged: true,
                        unstaged: true,
                        xy: xy.to_string(),
                    });
                }
            }
        }
    }
    (branch, upstream, ahead, behind, detached, files)
}

fn git_empty_status(ok: bool, is_repo: bool, err: Option<(&str, String)>) -> LibraryGitStatus {
    LibraryGitStatus {
        ok,
        is_repo,
        root_path: None,
        branch: None,
        upstream: None,
        remote_name: None,
        remote_url: None,
        ahead: 0,
        behind: 0,
        files: Vec::new(),
        has_changes: false,
        dirty_count: 0,
        conflict_count: 0,
        detached: None,
        error_code: err.as_ref().map(|(c, _)| c.to_string()),
        message: err.map(|(_, m)| m),
    }
}

fn git_resolve_repo_root(dir_path: &str) -> Result<Option<(PathBuf, PathBuf)>, (&'static str, String)> {
    let real_dir = std::fs::canonicalize(dir_path)
        .map_err(|_| ("invalid_path", "Library directory not found".to_string()))?;
    if !real_dir.is_dir() {
        return Err(("invalid_path", "Library directory not found".to_string()));
    }
    let probe = run_git_cmd(&["rev-parse", "--show-toplevel"], Some(&real_dir), None, false, "");
    if probe.git_missing {
        return Err(("git_missing", "Git is not installed on this system".to_string()));
    }
    if probe.code != 0 {
        return Ok(None);
    }
    let top = String::from_utf8_lossy(&probe.stdout).trim().to_string();
    if top.is_empty() {
        return Ok(None);
    }
    let real_root = std::fs::canonicalize(&top).unwrap_or_else(|_| PathBuf::from(&top));
    Ok(Some((real_root, real_dir)))
}

fn git_get_remote_info(real_root: &Path) -> (String, String, String) {
    let origin = run_git_cmd(&["remote", "get-url", "origin"], Some(real_root), None, false, "");
    if origin.code == 0 {
        let raw = String::from_utf8_lossy(&origin.stdout).trim().to_string();
        if !raw.is_empty() {
            let sanitized = git_sanitize_remote_url(&raw);
            return ("origin".to_string(), raw, sanitized);
        }
    }
    let list = run_git_cmd(&["remote"], Some(real_root), None, false, "");
    let first = String::from_utf8_lossy(&list.stdout)
        .lines()
        .map(|s| s.trim().to_string())
        .find(|s| !s.is_empty())
        .unwrap_or_default();
    if first.is_empty() {
        return (String::new(), String::new(), String::new());
    }
    let url_res = run_git_cmd(&["remote", "get-url", "--", &first], Some(real_root), None, false, "");
    let raw = if url_res.code == 0 {
        String::from_utf8_lossy(&url_res.stdout).trim().to_string()
    } else {
        String::new()
    };
    let sanitized = git_sanitize_remote_url(&raw);
    (first, raw, sanitized)
}

fn git_resolve_path_safe(real_dir: &Path, rel_path: &str) -> Option<(String, PathBuf)> {
    if rel_path.is_empty() || rel_path.contains('\0') {
        return None;
    }
    // rooted paths are absolute wherever the Node server runs (win32 treats a
    // leading slash as absolute), so reject them before any cleaning
    if rel_path.starts_with('/') || rel_path.starts_with('\\') {
        return None;
    }
    let p = Path::new(rel_path);
    if p.is_absolute() {
        return None;
    }
    let cleaned = rel_path.replace('\\', "/").trim_start_matches('/').to_string();
    if cleaned.is_empty() || cleaned == ".." || cleaned.starts_with("../") {
        return None;
    }
    if Path::new(&cleaned).components().any(|c| {
        matches!(
            c,
            std::path::Component::ParentDir
                | std::path::Component::RootDir
                | std::path::Component::Prefix(_)
        )
    }) {
        return None;
    }
    let candidate = real_dir.join(&cleaned);
    if candidate.exists() {
        let real_target = std::fs::canonicalize(&candidate).ok()?;
        if !real_target.starts_with(real_dir) {
            return None;
        }
        return Some((cleaned, real_target));
    }
    // Verify nearest existing parent stays inside real_dir (supports deleted files)
    let mut parent = candidate.parent()?;
    while parent != real_dir && !parent.exists() {
        parent = parent.parent()?;
    }
    let real_parent = std::fs::canonicalize(parent).ok()?;
    if !real_parent.starts_with(real_dir) {
        return None;
    }
    Some((cleaned, candidate))
}

fn git_rel_to_root(real_root: &Path, abs_path: &Path) -> Option<String> {
    let rel = abs_path.strip_prefix(real_root).ok()?;
    let s = rel.to_string_lossy().replace('\\', "/");
    if s.is_empty() || s.starts_with("..") {
        return None;
    }
    Some(s)
}

fn git_status_for_dir(dir_path: &str, token: &str, fetch_remote: bool) -> LibraryGitStatus {
    let (real_root, real_dir) = match git_resolve_repo_root(dir_path) {
        Ok(Some(pair)) => pair,
        Ok(None) => return git_empty_status(true, false, None),
        Err((code, msg)) => return git_empty_status(false, false, Some((code, msg))),
    };
    let (remote_name, raw_remote_url, remote_url) = git_get_remote_info(&real_root);
    if fetch_remote && !remote_name.is_empty() {
        let use_tok = !token.is_empty() && git_is_github_https_url(&raw_remote_url);
        let _ = run_git_cmd(
            &["fetch", "--quiet", "--", &remote_name],
            Some(&real_root),
            None,
            use_tok,
            token,
        );
    }
    let status_out = run_git_cmd(
        &["status", "--porcelain=v2", "--branch", "-z", "--untracked-files=all"],
        Some(&real_root),
        None,
        false,
        "",
    );
    if status_out.code != 0 {
        let code = git_classify_error(&status_out);
        let msg = if status_out.stderr.is_empty() {
            "git status failed".to_string()
        } else {
            status_out.stderr
        };
        return git_empty_status(false, true, Some((code, msg)));
    }
    let slice = if status_out.stdout.len() > GIT_MAX_STATUS_BYTES {
        &status_out.stdout[..GIT_MAX_STATUS_BYTES]
    } else {
        &status_out.stdout[..]
    };
    let text = String::from_utf8_lossy(slice);
    let (branch, upstream, ahead, behind, detached, parsed_files) = git_parse_status_v2(&text);

    let prefix = real_dir
        .strip_prefix(&real_root)
        .ok()
        .map(|p| p.to_string_lossy().replace('\\', "/"))
        .unwrap_or_default();

    let files: Vec<LibraryGitFile> = parsed_files
        .into_iter()
        .filter_map(|mut f| {
            if prefix.is_empty() {
                return Some(f);
            }
            let pfx = format!("{}/", prefix);
            if !f.path.starts_with(&pfx) {
                return None;
            }
            f.path = f.path[pfx.len()..].to_string();
            f.orig_path = f.orig_path.and_then(|o| o.strip_prefix(&pfx).map(|s| s.to_string()));
            Some(f)
        })
        .collect();

    let dirty_count = files.len();
    let conflict_count = files.iter().filter(|f| f.status == "conflicted").count();

    LibraryGitStatus {
        ok: true,
        is_repo: true,
        root_path: Some(real_root.display().to_string()),
        branch: Some(if branch.is_empty() { "HEAD".to_string() } else { branch }),
        upstream: if upstream.is_empty() { None } else { Some(upstream) },
        remote_name: if remote_name.is_empty() { None } else { Some(remote_name) },
        remote_url: if remote_url.is_empty() { None } else { Some(remote_url) },
        ahead,
        behind,
        has_changes: dirty_count > 0,
        dirty_count,
        conflict_count,
        files,
        detached: if detached { Some(true) } else { None },
        error_code: None,
        message: None,
    }
}

#[tauri::command]
async fn lib_git_status(
    app: AppHandle,
    id: String,
    fetch_remote: Option<bool>,
) -> Result<LibraryGitStatus, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(root) = library_by_id(&app, &id) else {
            return Ok(git_empty_status(
                false,
                false,
                Some(("invalid_path", "Library not found".to_string())),
            ));
        };
        let token = read_git_token(&app);
        Ok(git_status_for_dir(&root, &token, fetch_remote.unwrap_or(false)))
    })
    .await
    .map_err(|e| e.to_string())?
}

/// Create a Git repository inside an existing library folder. Idempotent: when
/// the folder is already inside a repository the current status is returned
/// unchanged. Never touches remotes or the history.
#[tauri::command]
async fn lib_git_init(app: AppHandle, id: String) -> Result<LibraryGitActionResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let fail = |code: &'static str, msg: String| {
            Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: None,
                error_code: Some(code.to_string()),
                message: Some(msg),
            })
        };
        let Some(root) = library_by_id(&app, &id) else {
            return fail("invalid_path", "Library not found".to_string());
        };
        if let Ok(Some(_)) = git_resolve_repo_root(&root) {
            let token = read_git_token(&app);
            return Ok(LibraryGitActionResult {
                ok: true,
                summary: Some("Repository already initialized".to_string()),
                commit_hash: None,
                status: Some(git_status_for_dir(&root, &token, false)),
                error_code: None,
                message: None,
            });
        }
        let out = run_git_cmd(&["init"], Some(std::path::Path::new(root.as_str())), None, false, "");
        if out.code != 0 {
            let code = git_classify_error(&out);
            let msg = if out.stderr.is_empty() {
                "git init failed".to_string()
            } else {
                out.stderr
            };
            return fail(code, msg);
        }
        let token = read_git_token(&app);
        Ok(LibraryGitActionResult {
            ok: true,
            summary: Some(String::from_utf8_lossy(&out.stdout).trim().to_string()),
            commit_hash: None,
            status: Some(git_status_for_dir(&root, &token, false)),
            error_code: None,
            message: None,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn lib_git_diff(app: AppHandle, id: String, path: String) -> Result<LibraryGitDiff, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let fail = |code: &str, msg: &str| {
            Ok(LibraryGitDiff {
                ok: false,
                path: path.clone(),
                status: None,
                original: String::new(),
                modified: String::new(),
                binary: None,
                truncated: None,
                error_code: Some(code.to_string()),
                message: Some(msg.to_string()),
            })
        };
        let Some(root) = library_by_id(&app, &id) else {
            return fail("invalid_path", "Library not found");
        };
        let (real_root, real_dir) = match git_resolve_repo_root(&root) {
            Ok(Some(pair)) => pair,
            Ok(None) => return fail("not_git", "Not a Git repository"),
            Err((code, msg)) => return fail(code, &msg),
        };
        let Some((rel, abs)) = git_resolve_path_safe(&real_dir, &path) else {
            return fail("invalid_path", "Path is outside the library directory");
        };
        let Some(repo_rel) = git_rel_to_root(&real_root, &abs) else {
            return fail("invalid_path", "Path is outside the repository root");
        };
        let spec = format!("HEAD:{}", repo_rel);
        let head_out = run_git_cmd(&["show", &spec], Some(&real_root), None, false, "");
        let has_head = head_out.code == 0;
        let mut truncated = head_out.stdout.len() > GIT_MAX_DIFF_BYTES;
        let head_slice = if truncated {
            &head_out.stdout[..GIT_MAX_DIFF_BYTES]
        } else {
            &head_out.stdout[..]
        };
        let mut binary = has_head && git_is_likely_binary(head_slice);
        let original = if has_head && !binary {
            String::from_utf8_lossy(head_slice).to_string()
        } else {
            String::new()
        };

        let mut modified = String::new();
        let mut exists = false;
        if abs.is_file() {
            exists = true;
            if let Ok(bytes) = std::fs::read(&abs) {
                if bytes.len() > GIT_MAX_DIFF_BYTES {
                    truncated = true;
                }
                let slice = &bytes[..bytes.len().min(GIT_MAX_DIFF_BYTES)];
                if git_is_likely_binary(slice) {
                    binary = true;
                } else {
                    modified = String::from_utf8_lossy(slice).to_string();
                }
            }
        }
        let status = if !has_head && exists {
            "untracked"
        } else if has_head && !exists {
            "deleted"
        } else {
            "modified"
        };

        Ok(LibraryGitDiff {
            ok: true,
            path: rel,
            status: Some(status.to_string()),
            original: if binary { String::new() } else { original },
            modified: if binary { String::new() } else { modified },
            binary: if binary { Some(true) } else { None },
            truncated: if truncated { Some(true) } else { None },
            error_code: None,
            message: None,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn lib_git_commit(
    app: AppHandle,
    id: String,
    message: String,
    paths: Vec<String>,
) -> Result<LibraryGitActionResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let clean_msg = message.trim();
        if clean_msg.is_empty() {
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: None,
                error_code: Some("empty_message".to_string()),
                message: Some("Commit message is required".to_string()),
            });
        }
        if paths.is_empty() {
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: None,
                error_code: Some("no_changes".to_string()),
                message: Some("No files selected to commit".to_string()),
            });
        }
        let Some(root) = library_by_id(&app, &id) else {
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: None,
                error_code: Some("invalid_path".to_string()),
                message: Some("Library not found".to_string()),
            });
        };
        let (real_root, real_dir) = match git_resolve_repo_root(&root) {
            Ok(Some(pair)) => pair,
            Ok(None) => {
                return Ok(LibraryGitActionResult {
                    ok: false,
                    summary: None,
                    commit_hash: None,
                    status: None,
                    error_code: Some("not_git".to_string()),
                    message: Some("Not a Git repository".to_string()),
                });
            }
            Err((code, msg)) => {
                return Ok(LibraryGitActionResult {
                    ok: false,
                    summary: None,
                    commit_hash: None,
                    status: None,
                    error_code: Some(code.to_string()),
                    message: Some(msg),
                });
            }
        };

        let mut repo_paths = Vec::with_capacity(paths.len());
        for raw in &paths {
            let Some((_, abs)) = git_resolve_path_safe(&real_dir, raw) else {
                return Ok(LibraryGitActionResult {
                    ok: false,
                    summary: None,
                    commit_hash: None,
                    status: None,
                    error_code: Some("invalid_path".to_string()),
                    message: Some(format!("Invalid path: {}", raw)),
                });
            };
            let Some(repo_rel) = git_rel_to_root(&real_root, &abs) else {
                return Ok(LibraryGitActionResult {
                    ok: false,
                    summary: None,
                    commit_hash: None,
                    status: None,
                    error_code: Some("invalid_path".to_string()),
                    message: Some(format!("Path outside repository: {}", raw)),
                });
            };
            repo_paths.push(repo_rel);
        }

        let mut add_args: Vec<&str> = vec!["add", "-A", "--"];
        for p in &repo_paths {
            add_args.push(p.as_str());
        }
        let add_out = run_git_cmd(&add_args, Some(&real_root), None, false, "");
        if add_out.code != 0 {
            let code = git_classify_error(&add_out);
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: None,
                error_code: Some(code.to_string()),
                message: Some(if add_out.stderr.is_empty() {
                    "git add failed".to_string()
                } else {
                    add_out.stderr
                }),
            });
        }

        let mut commit_args: Vec<&str> = vec!["commit", "-F", "-", "--"];
        for p in &repo_paths {
            commit_args.push(p.as_str());
        }
        let msg_stdin = format!("{}\n", clean_msg);
        let commit_out = run_git_cmd(&commit_args, Some(&real_root), Some(&msg_stdin), false, "");
        let token = read_git_token(&app);
        let status = git_status_for_dir(&root, &token, false);
        if commit_out.code != 0 {
            let code = git_classify_error(&commit_out);
            let stdout_msg = String::from_utf8_lossy(&commit_out.stdout).trim().to_string();
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: Some(status),
                error_code: Some(code.to_string()),
                message: Some(if !commit_out.stderr.is_empty() {
                    commit_out.stderr
                } else if !stdout_msg.is_empty() {
                    stdout_msg
                } else {
                    "git commit failed".to_string()
                }),
            });
        }
        let hash_out = run_git_cmd(&["rev-parse", "--short", "HEAD"], Some(&real_root), None, false, "");
        let commit_hash = if hash_out.code == 0 {
            let h = String::from_utf8_lossy(&hash_out.stdout).trim().to_string();
            if h.is_empty() { None } else { Some(h) }
        } else {
            None
        };
        let summary = String::from_utf8_lossy(&commit_out.stdout)
            .lines()
            .next()
            .map(|s| s.trim().to_string());
        Ok(LibraryGitActionResult {
            ok: true,
            summary,
            commit_hash,
            status: Some(status),
            error_code: None,
            message: None,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn lib_git_pull(app: AppHandle, id: String) -> Result<LibraryGitActionResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(root) = library_by_id(&app, &id) else {
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: None,
                error_code: Some("invalid_path".to_string()),
                message: Some("Library not found".to_string()),
            });
        };
        let (real_root, _) = match git_resolve_repo_root(&root) {
            Ok(Some(pair)) => pair,
            Ok(None) => {
                return Ok(LibraryGitActionResult {
                    ok: false,
                    summary: None,
                    commit_hash: None,
                    status: None,
                    error_code: Some("not_git".to_string()),
                    message: Some("Not a Git repository".to_string()),
                });
            }
            Err((code, msg)) => {
                return Ok(LibraryGitActionResult {
                    ok: false,
                    summary: None,
                    commit_hash: None,
                    status: None,
                    error_code: Some(code.to_string()),
                    message: Some(msg),
                });
            }
        };
        let (remote_name, raw_url, _) = git_get_remote_info(&real_root);
        if remote_name.is_empty() {
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: None,
                error_code: Some("no_remote".to_string()),
                message: Some("No Git remote configured".to_string()),
            });
        }
        let token = read_git_token(&app);
        let use_tok = !token.is_empty() && git_is_github_https_url(&raw_url);
        let out = run_git_cmd(&["pull", "--ff-only"], Some(&real_root), None, use_tok, &token);
        let status = git_status_for_dir(&root, &token, false);
        if out.code != 0 {
            let code = git_classify_error(&out);
            let stdout_msg = String::from_utf8_lossy(&out.stdout).trim().to_string();
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: Some(status),
                error_code: Some(code.to_string()),
                message: Some(if !out.stderr.is_empty() { out.stderr } else { stdout_msg }),
            });
        }
        let summary = String::from_utf8_lossy(&out.stdout)
            .lines()
            .last()
            .map(|s| s.trim().to_string());
        Ok(LibraryGitActionResult {
            ok: true,
            summary,
            commit_hash: None,
            status: Some(status),
            error_code: None,
            message: None,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn lib_git_push(app: AppHandle, id: String) -> Result<LibraryGitActionResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(root) = library_by_id(&app, &id) else {
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: None,
                error_code: Some("invalid_path".to_string()),
                message: Some("Library not found".to_string()),
            });
        };
        let (real_root, _) = match git_resolve_repo_root(&root) {
            Ok(Some(pair)) => pair,
            Ok(None) => {
                return Ok(LibraryGitActionResult {
                    ok: false,
                    summary: None,
                    commit_hash: None,
                    status: None,
                    error_code: Some("not_git".to_string()),
                    message: Some("Not a Git repository".to_string()),
                });
            }
            Err((code, msg)) => {
                return Ok(LibraryGitActionResult {
                    ok: false,
                    summary: None,
                    commit_hash: None,
                    status: None,
                    error_code: Some(code.to_string()),
                    message: Some(msg),
                });
            }
        };
        let (remote_name, raw_url, _) = git_get_remote_info(&real_root);
        if remote_name.is_empty() {
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: None,
                error_code: Some("no_remote".to_string()),
                message: Some("No Git remote configured".to_string()),
            });
        }
        let token = read_git_token(&app);
        let before = git_status_for_dir(&root, &token, false);
        let use_tok = !token.is_empty() && git_is_github_https_url(&raw_url);
        let branch_opt = before.branch.clone().unwrap_or_default();
        let out = if before.upstream.is_none()
            && !branch_opt.is_empty()
            && branch_opt != "HEAD"
            && git_is_valid_branch_name(&branch_opt)
        {
            run_git_cmd(
                &["push", "--set-upstream", "--", &remote_name, &branch_opt],
                Some(&real_root),
                None,
                use_tok,
                &token,
            )
        } else {
            run_git_cmd(&["push"], Some(&real_root), None, use_tok, &token)
        };
        let status = git_status_for_dir(&root, &token, false);
        if out.code != 0 {
            let code = git_classify_error(&out);
            let stdout_msg = String::from_utf8_lossy(&out.stdout).trim().to_string();
            return Ok(LibraryGitActionResult {
                ok: false,
                summary: None,
                commit_hash: None,
                status: Some(status),
                error_code: Some(code.to_string()),
                message: Some(if !out.stderr.is_empty() { out.stderr } else { stdout_msg }),
            });
        }
        let summary = out
            .stderr
            .lines()
            .last()
            .map(|s| s.trim().to_string())
            .filter(|s| !s.is_empty());
        Ok(LibraryGitActionResult {
            ok: true,
            summary,
            commit_hash: None,
            status: Some(status),
            error_code: None,
            message: None,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
async fn lib_git_clone(
    app: AppHandle,
    url: String,
    target_dir: String,
    name: Option<String>,
    branch: Option<String>,
) -> Result<LibraryGitCloneResult, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let fail = |code: &str, msg: &str| {
            Ok(LibraryGitCloneResult {
                ok: false,
                library: None,
                libraries: None,
                duplicate: None,
                status: None,
                error_code: Some(code.to_string()),
                message: Some(msg.to_string()),
            })
        };
        let (norm_url, repo_name) = match git_normalize_clone_url(&url) {
            Ok(pair) => pair,
            Err((code, msg)) => return fail(code, msg),
        };
        let branch_clean = branch.unwrap_or_default().trim().to_string();
        if !branch_clean.is_empty() && !git_is_valid_branch_name(&branch_clean) {
            return fail("invalid_branch", "Invalid branch name");
        }
        let target_raw = target_dir.trim();
        if target_raw.is_empty() || target_raw.contains('\0') {
            return fail("invalid_path", "Target directory is required");
        }
        let target_path = PathBuf::from(target_raw);
        if target_path.exists() {
            match std::fs::read_dir(&target_path) {
                Ok(mut it) => {
                    if it.next().is_some() {
                        return fail("target_exists", "Target directory already exists and is not empty");
                    }
                }
                Err(_) => return fail("invalid_path", "Target directory is not accessible"),
            }
        } else if let Some(parent) = target_path.parent() {
            if let Err(e) = std::fs::create_dir_all(parent) {
                return fail("invalid_path", &e.to_string());
            }
        }

        let target_str = target_path.display().to_string();
        let mut args: Vec<&str> = vec!["clone"];
        if !branch_clean.is_empty() {
            args.push("--branch");
            args.push(&branch_clean);
        }
        args.push("--");
        args.push(&norm_url);
        args.push(&target_str);

        let token = read_git_token(&app);
        let use_tok = !token.is_empty() && git_is_github_https_url(&norm_url);
        let out = run_git_cmd(&args, None, None, use_tok, &token);
        if out.code != 0 {
            let code = git_classify_error(&out);
            let msg = if out.stderr.is_empty() {
                "git clone failed".to_string()
            } else {
                out.stderr
            };
            return fail(code, &msg);
        }

        let real = canonical_or_self(&target_path);
        let existing = libraries_raw(&app);
        let status = git_status_for_dir(&target_str, &token, false);
        if let Some(dup) = existing.iter().find(|item| {
            item.get("path")
                .and_then(|v| v.as_str())
                .map(|p| canonical_or_self(Path::new(p)) == real)
                .unwrap_or(false)
        }) {
            return Ok(LibraryGitCloneResult {
                ok: true,
                library: library_entry_from(dup),
                libraries: Some(libraries_json(&app)),
                duplicate: Some(true),
                status: Some(status),
                error_code: None,
                message: None,
            });
        }
        let lib_name = name
            .unwrap_or_default()
            .trim()
            .to_string();
        let final_name = if lib_name.is_empty() {
            if repo_name.is_empty() { folder_name(&target_path) } else { repo_name }
        } else {
            lib_name
        };
        let entry_value = json!({
            "id": new_library_id(),
            "name": final_name,
            "path": target_str,
            "addedAt": now_ms(),
        });
        let entry = library_entry_from(&entry_value);
        let mut list = existing;
        list.push(entry_value);
        persist_libraries(&app, &list);
        Ok(LibraryGitCloneResult {
            ok: true,
            library: entry,
            libraries: Some(libraries_json(&app)),
            duplicate: None,
            status: Some(status),
            error_code: None,
            message: None,
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
fn get_git_token_status(app: AppHandle) -> LibraryGitConfigStatus {
    let has = !read_git_token(&app).is_empty();
    LibraryGitConfigStatus {
        has_token: has,
        source: if has { "settings" } else { "none" },
        can_edit: true,
    }
}

#[tauri::command]
fn set_git_token(app: AppHandle, token: String) -> LibraryGitTokenResult {
    let clean = token.trim().to_string();
    if clean.is_empty() {
        return LibraryGitTokenResult {
            ok: false,
            has_token: !read_git_token(&app).is_empty(),
            message: Some("Token is empty".to_string()),
        };
    }
    if clean.chars().any(|c| c.is_whitespace() || c.is_control()) {
        return LibraryGitTokenResult {
            ok: false,
            has_token: !read_git_token(&app).is_empty(),
            message: Some("Invalid characters in token".to_string()),
        };
    }
    let Ok(_guard) = SETTINGS_LOCK.lock() else {
        return LibraryGitTokenResult {
            ok: false,
            has_token: false,
            message: Some("Settings lock error".to_string()),
        };
    };
    let mut value = settings_value(&app);
    if value.is_object() {
        value["githubToken"] = json!(clean);
        write_settings(&app, &value);
        LibraryGitTokenResult {
            ok: true,
            has_token: true,
            message: None,
        }
    } else {
        LibraryGitTokenResult {
            ok: false,
            has_token: false,
            message: Some("Invalid settings file".to_string()),
        }
    }
}

#[tauri::command]
fn clear_git_token(app: AppHandle) -> LibraryGitTokenResult {
    let Ok(_guard) = SETTINGS_LOCK.lock() else {
        return LibraryGitTokenResult {
            ok: false,
            has_token: false,
            message: Some("Settings lock error".to_string()),
        };
    };
    let mut value = settings_value(&app);
    if let Some(obj) = value.as_object_mut() {
        obj.remove("githubToken");
        write_settings(&app, &value);
    }
    LibraryGitTokenResult {
        ok: true,
        has_token: false,
        message: None,
    }
}

pub fn run() {
    let app = tauri::Builder::default()
        .manage(AppState {
            root: RwLock::new(PathBuf::new()),
            startup: Mutex::new(md_arg()),
            dirty: Mutex::new(HashMap::new()),
        })
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_http::init())
        .plugin(tauri_plugin_single_instance::init(|app, args, _env| {
            // a second instance does not start: the arguments of the new launch go to
            // the running one; --new-window (or -n) opens an empty window, a markdown
            // file joins the running window as a tab
            let launch: Vec<String> = args.iter().skip(1).cloned().collect();
            if wants_new_window(&launch) {
                spawn_app_window(app, "index.html".to_string());
                return;
            }
            if let Some(path) = launch.iter().find_map(|arg| md_path(&PathBuf::from(arg))) {
                // the file opens in a tab of the existing instance: the focused
                // window takes it, the main window is the fallback
                let windows: Vec<tauri::WebviewWindow> = app.webview_windows().values().cloned().collect();
                let target = windows
                    .iter()
                    .find(|window| window.is_focused().unwrap_or(false))
                    .cloned()
                    .or_else(|| app.get_webview_window("main"))
                    .or_else(|| windows.into_iter().next());
                if let Some(window) = target {
                    let _ = window.emit("open-md-file", path);
                }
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
                    let label = window.label().to_string();
                    let dirty = state
                        .dirty
                        .lock()
                        .map(|map| map.get(&label).copied().unwrap_or(false))
                        .unwrap_or(false);
                    if dirty {
                        api.prevent_close();
                        let _ = window.emit("close-requested", ());
                    }
                }
                WindowEvent::Destroyed => {
                    let state = window.state::<AppState>();
                    state
                        .dirty
                        .lock()
                        .unwrap_or_else(|e| e.into_inner())
                        .remove(&window.label().to_string());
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
            read_any_binary_slice,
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
            list_libraries,
            add_library,
            update_library,
            remove_library,
            list_library_dir,
            library_entry_meta,
            search_library,
            read_library_file,
            write_library_file,
            create_library_dir,
            rename_library_entry,
            move_library_entry,
            delete_library_entry,
            read_matan_state,
            write_matan_state,
            read_matan_scratchpad,
            write_matan_scratchpad,
            read_library_binary_slice,
            read_library_image,
            open_library_dir,
            reveal_library_file,
            lib_git_status,
            lib_git_init,
            lib_git_diff,
            lib_git_commit,
            lib_git_pull,
            lib_git_push,
            lib_git_clone,
            get_git_token_status,
            set_git_token,
            clear_git_token,
            get_editor_options,
            save_editor_options,
            reveal_editor_options,
            get_ai_env_config,
            set_ai_api_key,
            clear_ai_api_key,
            ai_chat_stream,
            ai_chat_stop,
            open_releases,
            choose_books_dir,
            remove_book,
            save_book,
            save_book_image,
            save_text_dialog,
            save_file_dialog,
            save_md_as,
            reveal_book_dir,
            open_external,
            inspect_dropped_path,
            pandoc::pandoc_status,
            pandoc::pandoc_install,
            pandoc::pandoc_cancel_install,
            pandoc::pandoc_remove,
            pandoc::pandoc_import,
            pandoc::pandoc_export,
            pandoc::pandoc_preview,
            pandoc::pick_pandoc_source_file,
            pandoc::pick_pandoc_target_dir,
            pandoc::pick_pandoc_output_file
        ])
        .build(tauri::generate_context!())
        .expect("error while running Matan Viewer");
    app.run(|app_handle, event| {
        // macOS delivers a double-clicked markdown file via AppleEvent
        // (RunEvent::Opened): like the Windows launch, the file joins the
        // running app as a tab in the focused window (main is the fallback)
        #[cfg(target_os = "macos")]
        if let tauri::RunEvent::Opened { urls } = event {
            if let Some(path) = urls
                .iter()
                .find_map(|url| url.to_file_path().ok().and_then(|file| md_path(&file)))
            {
                let windows: Vec<tauri::WebviewWindow> =
                    app_handle.webview_windows().values().cloned().collect();
                let target = windows
                    .iter()
                    .find(|window| window.is_focused().unwrap_or(false))
                    .cloned()
                    .or_else(|| app_handle.get_webview_window("main"))
                    .or_else(|| windows.into_iter().next());
                if let Some(window) = target {
                    let _ = window.emit("open-md-file", path);
                }
            }
        }
        #[cfg(not(target_os = "macos"))]
        {
            let _ = (app_handle, event);
        }
    });
}

#[cfg(test)]
mod tests {
    use super::*;

    fn test_root() -> PathBuf {
        let nanos = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|duration| duration.as_nanos())
            .unwrap_or(0);
        let root = std::env::temp_dir().join(format!(
            "matan-library-meta-{}-{}",
            std::process::id(),
            nanos
        ));
        std::fs::create_dir_all(&root).unwrap();
        root
    }

    #[test]
    fn library_metadata_reads_file_attributes_and_text_stats() {
        let root = test_root();
        std::fs::write(root.join("chapter.md"), "one two\r\nthree").unwrap();
        let meta = library_entry_meta_inner(&root, "chapter.md", "Test library").unwrap();

        assert!(meta.ok);
        assert_eq!(meta.name, "chapter.md");
        assert_eq!(meta.path, "chapter.md");
        assert_eq!(meta.kind, "file");
        assert_eq!(meta.size, 14);
        assert_eq!(meta.ext, ".md");
        assert_eq!(meta.mime.as_deref(), Some("text/markdown"));
        assert_eq!(meta.is_binary, Some(false));
        assert_eq!(meta.encoding.as_deref(), Some("ASCII"));
        assert_eq!(meta.lines, Some(2));
        assert_eq!(meta.words, Some(3));
        assert_eq!(meta.chars, Some(14));
        assert!(meta.mtime_ms > 0);
        assert!(library_entry_meta_inner(&root, "../outside.md", "Test library").is_none());

        std::fs::remove_dir_all(&root).unwrap();
    }

    #[test]
    fn library_metadata_reads_directory_counts_and_binary_files() {
        let root = test_root();
        std::fs::create_dir(root.join("docs")).unwrap();
        std::fs::write(root.join("docs/a.md"), "a b").unwrap();
        std::fs::write(root.join("root.txt"), "root").unwrap();
        std::fs::write(root.join("data.bin"), vec![0u8; 40]).unwrap();

        let dir = library_entry_meta_inner(&root, "docs", "Test library").unwrap();
        assert_eq!(dir.kind, "dir");
        assert_eq!(dir.direct_files, Some(1));
        assert_eq!(dir.direct_dirs, Some(0));
        assert_eq!(dir.total_files, Some(1));
        assert_eq!(dir.total_dirs, Some(0));
        assert_eq!(dir.total_size, Some(3));
        assert_eq!(dir.truncated, Some(false));

        let library_root = library_entry_meta_inner(&root, "", "Test library").unwrap();
        assert!(library_root.is_root);
        assert_eq!(library_root.name, "Test library");
        assert_eq!(library_root.path, "");
        assert_eq!(library_root.direct_files, Some(2));
        assert_eq!(library_root.direct_dirs, Some(1));
        assert_eq!(library_root.total_files, Some(3));
        assert_eq!(library_root.total_dirs, Some(1));
        assert_eq!(library_root.total_size, Some(47));

        let binary = library_entry_meta_inner(&root, "data.bin", "Test library").unwrap();
        assert_eq!(binary.is_binary, Some(true));
        assert_eq!(binary.encoding, None);
        assert_eq!(binary.lines, None);

        std::fs::remove_dir_all(&root).unwrap();
    }

    #[test]
    fn library_entry_flags_git_projects() {
        let root = test_root();
        let plain = root.join("plain");
        std::fs::create_dir(&plain).unwrap();
        let repo = root.join("repo");
        std::fs::create_dir(&repo).unwrap();
        std::fs::create_dir(repo.join(".git")).unwrap();
        let worktree = root.join("worktree");
        std::fs::create_dir(&worktree).unwrap();
        std::fs::write(worktree.join(".git"), "gitdir: /somewhere/else").unwrap();
        // a folder inside a repo counts as git-integrated even without its own marker
        let nested = repo.join("docs");
        std::fs::create_dir(&nested).unwrap();
        let missing = root.join("missing");

        let entry = |path: &PathBuf| {
            library_entry_from(&json!({
                "id": "lib-test",
                "name": "Test",
                "path": path.display().to_string(),
                "addedAt": 0,
            }))
            .unwrap()
        };

        assert!(!entry(&plain).is_git);
        assert!(entry(&repo).is_git);
        assert!(entry(&worktree).is_git);
        assert!(entry(&nested).is_git);
        assert!(!entry(&missing).is_git);

        std::fs::remove_dir_all(&root).unwrap();
    }

    #[test]
    fn library_reveal_requires_an_absolute_file_path() {
        let root = test_root();
        std::fs::create_dir(root.join("docs")).unwrap();
        let file = root.join("docs/chapter.md");
        std::fs::write(&file, "chapter").unwrap();
        let absolute = file.canonicalize().unwrap();

        assert_eq!(
            resolve_library_absolute_file(&root, absolute.to_str().unwrap()),
            Some(absolute)
        );
        assert!(resolve_library_absolute_file(&root, "docs/chapter.md").is_none());
        assert!(resolve_library_absolute_file(&root, root.join("docs").to_str().unwrap()).is_none());

        std::fs::remove_dir_all(&root).unwrap();
    }

    #[test]
    fn contract_fixtures_match_node_and_ts() {
        let fixture_raw = include_str!("../../tests/fixtures/api-contract.json");
        let fixture: serde_json::Value = serde_json::from_str(fixture_raw).unwrap();

        for item in fixture["gitCloneUrls"]["valid"].as_array().unwrap() {
            let input = item["input"].as_str().unwrap();
            let expected_url = item["expectedUrl"].as_str().unwrap();
            let expected_repo = item["expectedRepoName"].as_str().unwrap();
            let (url, repo) = git_normalize_clone_url(input)
                .unwrap_or_else(|e| panic!("rejected valid clone URL {}: {:?}", input, e));
            assert_eq!(url, expected_url, "URL mismatch for {}", input);
            assert_eq!(repo, expected_repo, "repo mismatch for {}", input);
        }
        for item in fixture["gitCloneUrls"]["invalid"].as_array().unwrap() {
            let bad = item.as_str().unwrap();
            assert!(
                git_normalize_clone_url(bad).is_err(),
                "accepted invalid clone URL {}",
                bad
            );
        }

        for item in fixture["gitBranchNames"]["valid"].as_array().unwrap() {
            let branch = item.as_str().unwrap();
            assert!(
                git_is_valid_branch_name(branch),
                "rejected valid branch {}",
                branch
            );
        }
        for item in fixture["gitBranchNames"]["invalid"].as_array().unwrap() {
            let branch = item.as_str().unwrap();
            assert!(
                !git_is_valid_branch_name(branch),
                "accepted invalid branch {}",
                branch
            );
        }

        for item in fixture["gitRemoteSanitize"].as_array().unwrap() {
            let input = item["input"].as_str().unwrap();
            let expected = item["expected"].as_str().unwrap();
            assert_eq!(git_sanitize_remote_url(input), expected, "sanitize {}", input);
        }

        for item in fixture["gitSecretRedaction"].as_array().unwrap() {
            let token = item["token"].as_str().unwrap();
            let input = item["input"].as_str().unwrap();
            let redacted = git_redact_secrets(input, token);
            for secret in item["mustNotContain"].as_array().unwrap() {
                let s = secret.as_str().unwrap();
                assert!(!redacted.contains(s), "leaked secret {} in {}", s, redacted);
            }
            for marker in item["mustContain"].as_array().unwrap() {
                let m = marker.as_str().unwrap();
                assert!(redacted.contains(m), "missing marker {} in {}", m, redacted);
            }
        }

        let raw_records: Vec<&str> = fixture["gitStatusPorcelainV2"]["rawRecords"]
            .as_array()
            .unwrap()
            .iter()
            .map(|v| v.as_str().unwrap())
            .collect();
        let mut raw_status = raw_records.join("\0");
        raw_status.push('\0');
        let (branch, upstream, ahead, behind, detached, files) = git_parse_status_v2(&raw_status);
        let expected_status = &fixture["gitStatusPorcelainV2"]["expected"];
        assert_eq!(branch, expected_status["branch"].as_str().unwrap());
        assert_eq!(upstream, expected_status["upstream"].as_str().unwrap());
        assert_eq!(ahead, expected_status["ahead"].as_u64().unwrap() as usize);
        assert_eq!(behind, expected_status["behind"].as_u64().unwrap() as usize);
        assert_eq!(detached, expected_status["detached"].as_bool().unwrap());
        let expected_files = expected_status["files"].as_array().unwrap();
        assert_eq!(files.len(), expected_files.len());
        for (actual, exp) in files.iter().zip(expected_files.iter()) {
            assert_eq!(actual.path, exp["path"].as_str().unwrap());
            assert_eq!(actual.orig_path.as_deref(), exp["origPath"].as_str());
            assert_eq!(actual.status, exp["status"].as_str().unwrap());
            assert_eq!(actual.staged, exp["staged"].as_bool().unwrap());
            assert_eq!(actual.unstaged, exp["unstaged"].as_bool().unwrap());
        }

        let root = test_root();
        let real_root = root.canonicalize().unwrap();
        std::fs::create_dir(real_root.join("docs")).unwrap();
        std::fs::write(real_root.join("chapter_01.md"), "# One").unwrap();
        std::fs::write(real_root.join("docs/chapter_02.md"), "# Two").unwrap();
        for item in fixture["gitPathConfinement"]["rejected"].as_array().unwrap() {
            let rel = item.as_str().unwrap();
            assert!(
                git_resolve_path_safe(&real_root, rel).is_none(),
                "accepted unsafe path {}",
                rel
            );
        }
        for item in fixture["gitPathConfinement"]["allowed"].as_array().unwrap() {
            let rel = item.as_str().unwrap();
            assert!(
                git_resolve_path_safe(&real_root, rel).is_some(),
                "rejected safe path {}",
                rel
            );
        }
        std::fs::remove_dir_all(&root).unwrap();
    }
}
