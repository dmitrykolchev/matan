use std::path::{Component, Path, PathBuf};
use std::sync::RwLock;

use serde::Serialize;
use serde_json::json;
use tauri::menu::{Menu, MenuItem, PredefinedMenuItem, Submenu};
use tauri::{AppHandle, Emitter, Manager, State, Wry};
use tauri_plugin_dialog::DialogExt;

// the book folder is the app root. The navigation source is book/toc.yaml
// (DocFX-style), generated from book/contents.md; contents.md is the fallback
// and the folder marker that identifies a book folder
const CONTENTS_REL: &str = "book/contents.md";
const TOC_REL: &str = "book/toc.yaml";

struct AppState {
    root: RwLock<PathBuf>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct Config {
    root: String,
    contents: String,
    toc: String,
}

#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
struct FileResult {
    ok: bool,
    content: Option<String>,
    size: Option<u64>,
    mtime_ms: Option<u64>,
}

// a book folder carries book/toc.yaml (the navigation source) and
// book/contents.md. The book files live in the book/ subfolder, so picking that
// subfolder in the dialog means the same folder as picking its parent: book_base
// normalizes either into the base root the renderer's paths (book/toc.yaml,
// book/contents.md, book/chapter_01.md, …) are relative to
fn book_base(dir: &Path) -> Option<PathBuf> {
    if dir.join(TOC_REL).is_file() {
        return Some(dir.to_path_buf());
    }
    if dir.join("book").join("contents.md").is_file() {
        return Some(dir.to_path_buf());
    }
    if dir.join("toc.yaml").is_file() || dir.join("contents.md").is_file() {
        return dir.parent().map(|base| base.to_path_buf());
    }
    None
}

fn settings_file(app: &AppHandle) -> Option<PathBuf> {
    app.path().app_config_dir().ok().map(|dir| dir.join("settings.json"))
}

fn saved_root(app: &AppHandle) -> Option<PathBuf> {
    let path = settings_file(app)?;
    let text = std::fs::read_to_string(path).ok()?;
    let value: serde_json::Value = serde_json::from_str(&text).ok()?;
    Some(PathBuf::from(value.get("bookRoot")?.as_str()?))
}

fn persist_root(app: &AppHandle, root: &Path) {
    if let Some(path) = settings_file(app) {
        if let Some(dir) = path.parent() {
            let _ = std::fs::create_dir_all(dir);
        }
        if let Ok(text) = serde_json::to_string(&json!({ "bookRoot": root.display().to_string() })) {
            let _ = std::fs::write(path, text);
        }
    }
}

// MATAN_ROOT wins, then the folder the user picked in the dialog, then the
// folders around the installed app; the first candidate that has
// book/contents.md is used, so a portable app placed inside the book folder
// works out of the box. When no candidate is a book, the root stays empty:
// the sidebar then shows the folder-picker prompt instead of a "file not
// found" error for a folder that is not the book
fn resolve_root(app: &AppHandle) -> PathBuf {
    let mut candidates: Vec<PathBuf> = Vec::new();
    if let Ok(value) = std::env::var("MATAN_ROOT") {
        if !value.is_empty() {
            candidates.push(PathBuf::from(value));
        }
    }
    if let Some(saved) = saved_root(app) {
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
fn get_config(state: State<'_, AppState>) -> Config {
    let root = state.root.read().unwrap().clone();
    Config {
        root: root.display().to_string(),
        contents: CONTENTS_REL.to_string(),
        toc: TOC_REL.to_string(),
    }
}

#[tauri::command]
fn read_file(state: State<'_, AppState>, path: String) -> FileResult {
    let root = state.root.read().unwrap().clone();
    let Some(target) = safe_join(&root, &path) else {
        return FileResult::default();
    };
    match std::fs::read_to_string(&target) {
        Ok(content) => {
            let meta = std::fs::metadata(&target).ok();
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

#[tauri::command]
fn write_file(state: State<'_, AppState>, path: String, content: String) -> FileResult {
    let root = state.root.read().unwrap().clone();
    let Some(target) = safe_join(&root, &path) else {
        return FileResult::default();
    };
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
}

// folder picker; async so the blocking dialog does not run on the main thread
#[tauri::command]
async fn choose_root(app: AppHandle, state: State<'_, AppState>) -> Result<Option<String>, String> {
    let current = state.root.read().unwrap().clone();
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
    // picking the book/ subfolder is the same book: normalize to the base root
    // so the renderer's book/… paths resolve, and remember it for the next start
    let root = book_base(&chosen).unwrap_or_else(|| chosen.clone());
    *state.root.write().unwrap() = root.clone();
    persist_root(&app, &root);
    Ok(Some(root.display().to_string()))
}

fn menu_items(app: &AppHandle, ids: &[(&str, &str, Option<&str>)]) -> tauri::Result<Vec<MenuItem<Wry>>> {
    let mut items = Vec::new();
    for (id, label, accelerator) in ids {
        items.push(MenuItem::with_id(
            app,
            *id,
            *label,
            true,
            accelerator.map(|key| key.to_string()),
        )?);
    }
    Ok(items)
}

fn build_menu(app: &AppHandle) -> tauri::Result<Menu<Wry>> {
    let file = Submenu::with_items(
        app,
        "Файл",
        true,
        &[
            &menu_items(app, &[("save", "Сохранить", Some("CmdOrCtrl+S"))])?[0],
            &menu_items(app, &[("contents", "Оглавление книги", Some("CmdOrCtrl+O"))])?[0],
            &PredefinedMenuItem::separator(app)?,
            &menu_items(app, &[("choose-root", "Папка книги…", None)])?[0],
            &PredefinedMenuItem::separator(app)?,
            &PredefinedMenuItem::quit(app, Some("Выход"))?,
        ],
    )?;
    let edit = Submenu::with_items(
        app,
        "Правка",
        true,
        &[
            &menu_items(app, &[("undo", "Отменить", Some("CmdOrCtrl+Z"))])?[0],
            &menu_items(app, &[("redo", "Повторить", Some("CmdOrCtrl+Shift+Z"))])?[0],
            &PredefinedMenuItem::separator(app)?,
            &PredefinedMenuItem::cut(app, Some("Вырезать"))?,
            &PredefinedMenuItem::copy(app, Some("Копировать"))?,
            &PredefinedMenuItem::paste(app, Some("Вставить"))?,
            &PredefinedMenuItem::select_all(app, Some("Выделить всё"))?,
        ],
    )?;
    let view = Submenu::with_items(
        app,
        "Вид",
        true,
        &[
            &menu_items(app, &[("zoom-in", "Увеличить текст", Some("CmdOrCtrl+Plus"))])?[0],
            &menu_items(app, &[("zoom-out", "Уменьшить текст", Some("CmdOrCtrl+-"))])?[0],
            &menu_items(app, &[("zoom-reset", "Сбросить масштаб", Some("CmdOrCtrl+0"))])?[0],
            &PredefinedMenuItem::separator(app)?,
            &menu_items(app, &[("reload", "Обновить", Some("CmdOrCtrl+R"))])?[0],
        ],
    )?;
    let settings = Submenu::with_items(
        app,
        "Настройки",
        true,
        &[&menu_items(app, &[("settings", "Тема и палитра…", Some("CmdOrCtrl+,"))])?[0]],
    )?;
    Menu::with_items(app, &[&file, &edit, &view, &settings])
}

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .setup(|app| {
            let root = resolve_root(&app.handle().clone());
            app.manage(AppState {
                root: RwLock::new(root),
            });
            app.set_menu(build_menu(app.handle())?)?;
            Ok(())
        })
        .on_menu_event(|app, event| {
            let id = event.id().as_ref().to_string();
            if id == "reload" {
                if let Some(window) = app.get_webview_window("main") {
                    let _ = window.reload();
                }
            } else {
                let _ = app.emit("shortcut", id);
            }
        })
        .invoke_handler(tauri::generate_handler![
            get_config, read_file, write_file, choose_root
        ])
        .run(tauri::generate_context!())
        .expect("error while running Matan Viewer");
}
