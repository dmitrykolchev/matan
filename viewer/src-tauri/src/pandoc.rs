//! Managed Pandoc download, verification, removal, import, and export backend
//! for the Tauri desktop shell. Mirrors `viewer/routes/pandoc.js` strictly:
//! always pins the official `jgm/pandoc` release inside `app_data_dir`, never
//! falls back to system PATH, verifies SHA-256 before extraction, guards
//! against zip-slip / tar traversal and symlinks, and invokes Pandoc via
//! argument arrays without shell interpolation.

use base64::Engine;
use futures_util::StreamExt;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::collections::{HashMap, HashSet};
use std::fs::{self, File};
use std::io::{Read, Write};
use std::path::{Component, Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::Mutex;
use std::time::{Instant, SystemTime, UNIX_EPOCH};
use tauri::{AppHandle, Emitter, Manager};
use tauri_plugin_dialog::DialogExt;

pub const PANDOC_VERSION: &str = "3.15";
const PANDOC_MAX_ARCHIVE_BYTES: u64 = 160 * 1024 * 1024;

/// Pandoc is a console tool: launching it from the GUI shell must not flash a
/// console window (CREATE_NO_WINDOW on Windows, no-op elsewhere). Without this
/// every probe/conversion briefly shows a console window.
#[cfg(windows)]
fn no_window(cmd: &mut Command) {
    use std::os::windows::process::CommandExt;
    cmd.creation_flags(0x08000000);
}

#[cfg(not(windows))]
fn no_window(_cmd: &mut Command) {}
const MAX_REDIRECTS: usize = 6;
const RELEASE_BASE: &str = "https://github.com/jgm/pandoc/releases/download/3.15";

const ALLOWED_DOWNLOAD_HOSTS: &[&str] = &[
    "github.com",
    "objects.githubusercontent.com",
    "release-assets.githubusercontent.com",
];

static INSTALL_CANCEL: AtomicBool = AtomicBool::new(false);
static INSTALL_ACTIVE: AtomicBool = AtomicBool::new(false);
static LAST_ERROR: Mutex<Option<String>> = Mutex::new(None);

#[derive(Clone, Copy)]
struct ReleaseAsset {
    platform: &'static str,
    filename: &'static str,
    archive_type: &'static str,
    url: &'static str,
    sha256: &'static str,
    approx_bytes: u64,
    binary_name: &'static str,
}

fn current_asset() -> Option<ReleaseAsset> {
    #[cfg(all(target_os = "windows", target_arch = "x86_64"))]
    return Some(ReleaseAsset {
        platform: "windows-x86_64",
        filename: "pandoc-3.15-windows-x86_64.zip",
        archive_type: "zip",
        url: "https://github.com/jgm/pandoc/releases/download/3.15/pandoc-3.15-windows-x86_64.zip",
        sha256: "e2a4ef90759932b574f4e4afcf624b7f8b9b14cbba8744e86266a9096d351247",
        approx_bytes: 38 * 1024 * 1024,
        binary_name: "pandoc.exe",
    });

    #[cfg(all(target_os = "macos", target_arch = "x86_64"))]
    return Some(ReleaseAsset {
        platform: "macos-x86_64",
        filename: "pandoc-3.15-x86_64-macOS.zip",
        archive_type: "zip",
        url: "https://github.com/jgm/pandoc/releases/download/3.15/pandoc-3.15-x86_64-macOS.zip",
        sha256: "90e0c66d00fb4dd2333c11d26498f57093548a68e58a1d0f5ffe874dd8624ca8",
        approx_bytes: 34 * 1024 * 1024,
        binary_name: "pandoc",
    });

    #[cfg(all(target_os = "macos", target_arch = "aarch64"))]
    return Some(ReleaseAsset {
        platform: "macos-arm64",
        filename: "pandoc-3.15-arm64-macOS.zip",
        archive_type: "zip",
        url: "https://github.com/jgm/pandoc/releases/download/3.15/pandoc-3.15-arm64-macOS.zip",
        sha256: "71b87dae3a842e217588afcc2a263562eed7e97c262b15793721d7a687f17903",
        approx_bytes: 28 * 1024 * 1024,
        binary_name: "pandoc",
    });

    #[cfg(all(target_os = "linux", target_arch = "x86_64"))]
    return Some(ReleaseAsset {
        platform: "linux-amd64",
        filename: "pandoc-3.15-linux-amd64.tar.gz",
        archive_type: "tar.gz",
        url: "https://github.com/jgm/pandoc/releases/download/3.15/pandoc-3.15-linux-amd64.tar.gz",
        sha256: "b1b952cf00581713d9141f571b1855bc40fc766061ea97e51bba6f48efa0ddac",
        approx_bytes: 36 * 1024 * 1024,
        binary_name: "pandoc",
    });

    #[cfg(all(target_os = "linux", target_arch = "aarch64"))]
    return Some(ReleaseAsset {
        platform: "linux-arm64",
        filename: "pandoc-3.15-linux-arm64.tar.gz",
        archive_type: "tar.gz",
        url: "https://github.com/jgm/pandoc/releases/download/3.15/pandoc-3.15-linux-arm64.tar.gz",
        sha256: "715e5137b7594c243c4f5462ebae6d62d9d3f5bfa826f4ae833ade5e40a07052",
        approx_bytes: 34 * 1024 * 1024,
        binary_name: "pandoc",
    });

    #[allow(unreachable_code)]
    None
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PandocStatus {
    pub ok: bool,
    pub state: String,
    pub pinned_version: String,
    pub installed_version: String,
    pub platform: String,
    pub supported: bool,
    pub binary_path: String,
    pub install_dir: String,
    pub asset_url: String,
    pub asset_filename: String,
    pub approx_bytes: u64,
    pub sha256: String,
    pub error: String,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PandocInstallProgress {
    pub stage: String,
    pub downloaded_bytes: u64,
    pub total_bytes: u64,
    pub message: String,
    pub status: Option<PandocStatus>,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PandocImportRequest {
    pub source_path: String,
    pub format: Option<String>,
    pub mode: String,
    pub target_dir: String,
    pub output_name: Option<String>,
    pub split_level: Option<u8>,
    pub title: Option<String>,
    pub authors: Option<String>,
    pub language: Option<String>,
    pub media_subdir: Option<String>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PandocImportResult {
    pub ok: bool,
    pub mode: String,
    pub output_path: String,
    pub created_files: Vec<String>,
    pub chapter_count: usize,
    pub image_count: usize,
    pub warnings: Vec<String>,
    pub error: Option<String>,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PandocExportChapterInput {
    pub path: String,
    pub markdown: Option<String>,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PandocExportRequest {
    pub scope: String,
    pub format: String,
    pub output_path: String,
    pub source_path: Option<String>,
    pub markdown: Option<String>,
    pub book_root: Option<String>,
    pub chapters: Option<Vec<PandocExportChapterInput>>,
    pub title: Option<String>,
    pub authors: Option<String>,
    pub language: Option<String>,
    pub toc: Option<bool>,
    pub toc_depth: Option<u8>,
    pub number_sections: Option<bool>,
    pub standalone: Option<bool>,
    pub math_mode: Option<String>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PandocExportResult {
    pub ok: bool,
    pub output_path: String,
    pub bytes: u64,
    pub warnings: Vec<String>,
    pub error: Option<String>,
}

fn pandoc_root_dir(app: &AppHandle) -> Result<PathBuf, String> {
    let base = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to resolve app data dir: {e}"))?;
    Ok(base.join("pandoc"))
}

fn pandoc_install_dir(app: &AppHandle) -> Result<PathBuf, String> {
    Ok(pandoc_root_dir(app)?.join(PANDOC_VERSION))
}

fn is_allowed_download_url(raw: &str) -> bool {
    let Ok(parsed) = reqwest::Url::parse(raw) else {
        return false;
    };
    if parsed.scheme() != "https" {
        return false;
    }
    let Some(host) = parsed.host_str() else {
        return false;
    };
    let lower = host.to_lowercase();
    ALLOWED_DOWNLOAD_HOSTS.iter().any(|h| *h == lower)
}

fn parse_pandoc_version(stdout: &str) -> String {
    let first = stdout.lines().next().unwrap_or("");
    for token in first.split_whitespace() {
        if token
            .chars()
            .next()
            .map(|c| c.is_ascii_digit())
            .unwrap_or(false)
            && token.contains('.')
        {
            return token.trim().to_string();
        }
    }
    String::new()
}

// The `--version` probe launches the ~150 MB pandoc binary and is slow; the
// status is polled every time settings or the import/export dialogs open, so
// the probe result is cached per binary, keyed by (mtime, size). A reinstall
// changes the file and misses the cache; removal deletes the binary and
// returns "missing" before the cache is consulted.
#[derive(Clone)]
struct ProbeCacheEntry {
    mtime_nanos: u64,
    file_len: u64,
    status: PandocStatus,
}

static PROBE_CACHE: Mutex<Option<ProbeCacheEntry>> = Mutex::new(None);

fn status_inner(app: &AppHandle) -> PandocStatus {
    let _ = RELEASE_BASE;
    let last_err = LAST_ERROR.lock().ok().and_then(|g| g.clone()).unwrap_or_default();
    let install_dir = pandoc_install_dir(app).unwrap_or_default();
    let Some(asset) = current_asset() else {
        return PandocStatus {
            ok: true,
            state: "error".into(),
            pinned_version: PANDOC_VERSION.into(),
            installed_version: String::new(),
            platform: format!("{}-{}", std::env::consts::OS, std::env::consts::ARCH),
            supported: false,
            binary_path: String::new(),
            install_dir: install_dir.display().to_string(),
            asset_url: String::new(),
            asset_filename: String::new(),
            approx_bytes: 0,
            sha256: String::new(),
            error: "Unsupported platform".into(),
        };
    };

    let binary_path = install_dir.join(asset.binary_name);
    let mut base = PandocStatus {
        ok: true,
        state: "missing".into(),
        pinned_version: PANDOC_VERSION.into(),
        installed_version: String::new(),
        platform: asset.platform.into(),
        supported: true,
        binary_path: String::new(),
        install_dir: install_dir.display().to_string(),
        asset_url: asset.url.into(),
        asset_filename: asset.filename.into(),
        approx_bytes: asset.approx_bytes,
        sha256: asset.sha256.into(),
        error: last_err,
    };

    if INSTALL_ACTIVE.load(Ordering::SeqCst) {
        base.state = "installing".into();
        base.error.clear();
        return base;
    }

    if !binary_path.is_file() {
        return base;
    }

    let meta = fs::metadata(&binary_path);
    let mtime_nanos = meta
        .as_ref()
        .ok()
        .and_then(|m| m.modified().ok())
        .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
        .map(|d| d.as_nanos() as u64)
        .unwrap_or(0);
    let file_len = meta.as_ref().map(|m| m.len()).unwrap_or(0);
    if let Ok(guard) = PROBE_CACHE.lock() {
        if let Some(cached) = guard.as_ref() {
            if cached.mtime_nanos == mtime_nanos && cached.file_len == file_len {
                return cached.status.clone();
            }
        }
    }

    let mut cmd = Command::new(&binary_path);
    no_window(&mut cmd);
    cmd.arg("--version");
    let probed = match cmd.output() {
        Ok(out) if out.status.success() => {
            let stdout = String::from_utf8_lossy(&out.stdout);
            let ver = parse_pandoc_version(&stdout);
            base.state = "installed".into();
            base.installed_version = if ver.is_empty() {
                PANDOC_VERSION.into()
            } else {
                ver
            };
            base.binary_path = binary_path.display().to_string();
            base.error.clear();
            base
        }
        Ok(out) => {
            base.state = "error".into();
            base.binary_path = binary_path.display().to_string();
            base.error = String::from_utf8_lossy(&out.stderr).trim().to_string();
            base
        }
        Err(err) => {
            base.state = "error".into();
            base.binary_path = binary_path.display().to_string();
            base.error = err.to_string();
            base
        }
    };
    if let Ok(mut guard) = PROBE_CACHE.lock() {
        *guard = Some(ProbeCacheEntry {
            mtime_nanos,
            file_len,
            status: probed.clone(),
        });
    }
    probed
}

fn safe_relative_path(raw: &str) -> Option<PathBuf> {
    let cleaned = raw.replace('\\', "/");
    if cleaned.is_empty() || cleaned.contains('\0') {
        return None;
    }
    let mut out = PathBuf::new();
    for comp in Path::new(&cleaned).components() {
        match comp {
            Component::Normal(part) => out.push(part),
            Component::CurDir => {}
            Component::ParentDir | Component::RootDir | Component::Prefix(_) => return None,
        }
    }
    if out.as_os_str().is_empty() {
        None
    } else {
        Some(out)
    }
}

fn extract_zip_safe(archive_path: &Path, dest: &Path) -> Result<(), String> {
    let file = File::open(archive_path).map_err(|e| e.to_string())?;
    let mut zip = zip::ZipArchive::new(file).map_err(|e| e.to_string())?;
    for i in 0..zip.len() {
        let mut entry = zip.by_index(i).map_err(|e| e.to_string())?;
        if entry.is_dir() {
            continue;
        }
        let Some(rel) = safe_relative_path(entry.name()) else {
            return Err(format!("Unsafe zip entry path: {}", entry.name()));
        };
        let target = dest.join(rel);
        if let Some(parent) = target.parent() {
            fs::create_dir_all(parent).map_err(|e| e.to_string())?;
        }
        let mut out = File::create(&target).map_err(|e| e.to_string())?;
        std::io::copy(&mut entry, &mut out).map_err(|e| e.to_string())?;
    }
    Ok(())
}

fn extract_tar_gz_safe(archive_path: &Path, dest: &Path) -> Result<(), String> {
    let file = File::open(archive_path).map_err(|e| e.to_string())?;
    let gz = flate2::read::GzDecoder::new(file);
    let mut archive = tar::Archive::new(gz);
    for entry_res in archive.entries().map_err(|e| e.to_string())? {
        let mut entry = entry_res.map_err(|e| e.to_string())?;
        let et = entry.header().entry_type();
        if et.is_symlink() || et.is_hard_link() || et.is_block_special() || et.is_character_special() || et.is_fifo() {
            continue;
        }
        let raw_path = entry
            .path()
            .map_err(|e| e.to_string())?
            .to_string_lossy()
            .to_string();
        let Some(rel) = safe_relative_path(&raw_path) else {
            return Err(format!("Unsafe tar entry path: {raw_path}"));
        };
        let target = dest.join(rel);
        if et.is_dir() {
            fs::create_dir_all(&target).map_err(|e| e.to_string())?;
            continue;
        }
        if !et.is_file() {
            continue;
        }
        if let Some(parent) = target.parent() {
            fs::create_dir_all(parent).map_err(|e| e.to_string())?;
        }
        let mut out = File::create(&target).map_err(|e| e.to_string())?;
        std::io::copy(&mut entry, &mut out).map_err(|e| e.to_string())?;
    }
    Ok(())
}

fn find_file_recursive(dir: &Path, filename: &str) -> Option<PathBuf> {
    let entries = fs::read_dir(dir).ok()?;
    for entry in entries.flatten() {
        let ft = entry.file_type().ok()?;
        if ft.is_symlink() {
            continue;
        }
        let path = entry.path();
        if ft.is_file()
            && path
                .file_name()
                .map(|n| n.to_string_lossy().eq_ignore_ascii_case(filename))
                .unwrap_or(false)
        {
            return Some(path);
        }
        if ft.is_dir() {
            if let Some(hit) = find_file_recursive(&path, filename) {
                return Some(hit);
            }
        }
    }
    None
}

fn unique_temp_dir(prefix: &str) -> PathBuf {
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_nanos())
        .unwrap_or(0);
    std::env::temp_dir().join(format!("{prefix}-{}-{nanos}", std::process::id()))
}

fn emit_progress(app: &AppHandle, progress: PandocInstallProgress) {
    let _ = app.emit("pandoc://install-progress", progress);
}

#[tauri::command]
pub async fn pandoc_status(app: AppHandle) -> PandocStatus {
    status_inner(&app)
}

#[tauri::command]
pub fn pandoc_cancel_install() -> bool {
    INSTALL_CANCEL.store(true, Ordering::SeqCst);
    true
}

#[tauri::command]
pub fn pandoc_remove(app: AppHandle) -> PandocStatus {
    INSTALL_CANCEL.store(true, Ordering::SeqCst);
    if let Ok(root) = pandoc_root_dir(&app) {
        if root.exists() {
            let _ = fs::remove_dir_all(&root);
        }
    }
    if let Ok(mut g) = LAST_ERROR.lock() {
        *g = None;
    }
    status_inner(&app)
}

#[tauri::command]
pub async fn pandoc_install(app: AppHandle) -> Result<PandocStatus, String> {
    let Some(asset) = current_asset() else {
        return Err("Unsupported platform".into());
    };
    if INSTALL_ACTIVE.swap(true, Ordering::SeqCst) {
        return Err("Installation already in progress".into());
    }
    INSTALL_CANCEL.store(false, Ordering::SeqCst);
    if let Ok(mut g) = LAST_ERROR.lock() {
        *g = None;
    }

    let tmp_root = unique_temp_dir("matan-pandoc");
    let result = async {
        fs::create_dir_all(&tmp_root).map_err(|e| e.to_string())?;
        let archive_path = tmp_root.join(asset.filename);
        let extract_dir = tmp_root.join("extracted");

        emit_progress(
            &app,
            PandocInstallProgress {
                stage: "downloading".into(),
                downloaded_bytes: 0,
                total_bytes: asset.approx_bytes,
                message: asset.filename.into(),
                status: None,
            },
        );

        let client = reqwest::Client::builder()
            .redirect(reqwest::redirect::Policy::none())
            .user_agent(format!("matan-viewer/{PANDOC_VERSION}"))
            .build()
            .map_err(|e| e.to_string())?;

        let mut url = asset.url.to_string();
        let response = {
            let mut found = None;
            for _ in 0..=MAX_REDIRECTS {
                if !is_allowed_download_url(&url) {
                    return Err(format!("Disallowed download URL: {url}"));
                }
                let res = client.get(&url).send().await.map_err(|e| e.to_string())?;
                if res.status().is_redirection() {
                    let loc = res
                        .headers()
                        .get(reqwest::header::LOCATION)
                        .and_then(|v| v.to_str().ok())
                        .ok_or_else(|| "Redirect without Location header".to_string())?;
                    let base = reqwest::Url::parse(&url).map_err(|e| e.to_string())?;
                    url = base.join(loc).map_err(|e| e.to_string())?.to_string();
                    continue;
                }
                if !res.status().is_success() {
                    return Err(format!("Download failed: HTTP {}", res.status()));
                }
                found = Some(res);
                break;
            }
            found.ok_or_else(|| "Too many redirects while downloading Pandoc".to_string())?
        };

        let content_len = response.content_length().unwrap_or(0);
        if content_len > PANDOC_MAX_ARCHIVE_BYTES {
            return Err("Archive exceeds maximum allowed size".into());
        }
        let total = if content_len > 0 { content_len } else { asset.approx_bytes };
        let mut downloaded: u64 = 0;
        let mut hasher = Sha256::new();
        let mut out_file = File::create(&archive_path).map_err(|e| e.to_string())?;
        let mut stream = response.bytes_stream();
        let mut last_emit = Instant::now();

        while let Some(chunk_res) = stream.next().await {
            if INSTALL_CANCEL.load(Ordering::SeqCst) {
                return Err("cancelled".into());
            }
            let chunk = chunk_res.map_err(|e| e.to_string())?;
            downloaded += chunk.len() as u64;
            if downloaded > PANDOC_MAX_ARCHIVE_BYTES {
                return Err("Downloaded archive exceeded size limit".into());
            }
            hasher.update(&chunk);
            out_file.write_all(&chunk).map_err(|e| e.to_string())?;
            if last_emit.elapsed().as_millis() >= 120 {
                last_emit = Instant::now();
                emit_progress(
                    &app,
                    PandocInstallProgress {
                        stage: "downloading".into(),
                        downloaded_bytes: downloaded,
                        total_bytes: total,
                        message: asset.filename.into(),
                        status: None,
                    },
                );
            }
        }
        out_file.flush().map_err(|e| e.to_string())?;
        drop(out_file);

        emit_progress(
            &app,
            PandocInstallProgress {
                stage: "verifying".into(),
                downloaded_bytes: downloaded,
                total_bytes: downloaded,
                message: "SHA-256".into(),
                status: None,
            },
        );

        let actual_sha = format!("{:x}", hasher.finalize());
        if !actual_sha.eq_ignore_ascii_case(asset.sha256) {
            return Err(format!(
                "SHA-256 mismatch (expected {}..., got {}...)",
                &asset.sha256[..12.min(asset.sha256.len())],
                &actual_sha[..12.min(actual_sha.len())]
            ));
        }

        emit_progress(
            &app,
            PandocInstallProgress {
                stage: "extracting".into(),
                downloaded_bytes: downloaded,
                total_bytes: downloaded,
                message: asset.filename.into(),
                status: None,
            },
        );

        fs::create_dir_all(&extract_dir).map_err(|e| e.to_string())?;
        if asset.archive_type == "zip" {
            extract_zip_safe(&archive_path, &extract_dir)?;
        } else {
            extract_tar_gz_safe(&archive_path, &extract_dir)?;
        }

        let found_bin = find_file_recursive(&extract_dir, asset.binary_name)
            .ok_or_else(|| format!("Could not locate {} inside archive", asset.binary_name))?;

        let root_dir = pandoc_root_dir(&app)?;
        let install_dir = pandoc_install_dir(&app)?;
        fs::create_dir_all(&root_dir).map_err(|e| e.to_string())?;
        let staging_dir = root_dir.join(format!(".staging-{}", std::process::id()));
        if staging_dir.exists() {
            let _ = fs::remove_dir_all(&staging_dir);
        }
        fs::create_dir_all(&staging_dir).map_err(|e| e.to_string())?;
        let staged_bin = staging_dir.join(asset.binary_name);
        fs::copy(&found_bin, &staged_bin).map_err(|e| e.to_string())?;

        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            let mut perms = fs::metadata(&staged_bin).map_err(|e| e.to_string())?.permissions();
            perms.set_mode(0o755);
            fs::set_permissions(&staged_bin, perms).map_err(|e| e.to_string())?;
        }

        emit_progress(
            &app,
            PandocInstallProgress {
                stage: "checking".into(),
                downloaded_bytes: downloaded,
                total_bytes: downloaded,
                message: format!("{} --version", asset.binary_name),
                status: None,
            },
        );

        let mut check_cmd = Command::new(&staged_bin);
        no_window(&mut check_cmd);
        let check = check_cmd.arg("--version").output().map_err(|e| e.to_string())?;
        if !check.status.success() {
            let _ = fs::remove_dir_all(&staging_dir);
            return Err(String::from_utf8_lossy(&check.stderr).trim().to_string());
        }
        let detected = parse_pandoc_version(&String::from_utf8_lossy(&check.stdout));

        let meta = serde_json::json!({
            "pinnedVersion": PANDOC_VERSION,
            "installedVersion": if detected.is_empty() { PANDOC_VERSION } else { &detected },
            "platform": asset.platform,
            "sha256": actual_sha,
        });
        fs::write(
            staging_dir.join("install-meta.json"),
            serde_json::to_string_pretty(&meta).unwrap_or_default(),
        )
        .map_err(|e| e.to_string())?;

        if install_dir.exists() {
            let _ = fs::remove_dir_all(&install_dir);
        }
        fs::rename(&staging_dir, &install_dir).map_err(|e| e.to_string())?;

        Ok(downloaded)
    }
    .await;

    let _ = fs::remove_dir_all(&tmp_root);
    INSTALL_ACTIVE.store(false, Ordering::SeqCst);

    match result {
        Ok(downloaded) => {
            let status = status_inner(&app);
            emit_progress(
                &app,
                PandocInstallProgress {
                    stage: "done".into(),
                    downloaded_bytes: downloaded,
                    total_bytes: downloaded,
                    message: format!("Pandoc {}", status.installed_version),
                    status: Some(status.clone()),
                },
            );
            Ok(status)
        }
        Err(err) if err == "cancelled" => {
            let status = status_inner(&app);
            emit_progress(
                &app,
                PandocInstallProgress {
                    stage: "cancelled".into(),
                    downloaded_bytes: 0,
                    total_bytes: asset.approx_bytes,
                    message: "Installation cancelled".into(),
                    status: Some(status.clone()),
                },
            );
            Ok(status)
        }
        Err(err) => {
            if let Ok(mut g) = LAST_ERROR.lock() {
                *g = Some(err.clone());
            }
            let status = status_inner(&app);
            emit_progress(
                &app,
                PandocInstallProgress {
                    stage: "error".into(),
                    downloaded_bytes: 0,
                    total_bytes: asset.approx_bytes,
                    message: err.clone(),
                    status: Some(status),
                },
            );
            Err(err)
        }
    }
}

fn format_from_id(id: &str) -> Option<(&'static str, &'static str, bool)> {
    match id.to_lowercase().as_str() {
        "docx" => Some(("docx", "docx", false)),
        "epub" => Some(("epub", "epub", true)),
        "latex" | "tex" => Some(("latex", "latex", false)),
        "html" | "htm" => Some(("html", "html5", true)),
        "odt" => Some(("odt", "odt", false)),
        "rtf" => Some(("rtf", "rtf", false)),
        _ => None,
    }
}

fn detect_format_from_path(path: &Path) -> Option<&'static str> {
    let ext = path.extension()?.to_str()?.to_lowercase();
    match ext.as_str() {
        "docx" => Some("docx"),
        "epub" => Some("epub"),
        "tex" | "ltx" | "latex" => Some("latex"),
        "html" | "htm" => Some("html"),
        "odt" => Some("odt"),
        "rtf" => Some("rtf"),
        _ => None,
    }
}

fn yaml_scalar(value: &str) -> String {
    let s = value.replace('\r', " ").replace('\n', " ").trim().to_string();
    if s.is_empty() {
        return "\"\"".into();
    }
    let needs_quote = s.chars().any(|c| ":[]{}\"&*!|>'%@`,?#".contains(c));
    if needs_quote {
        format!("\"{}\"", s.replace('\\', "\\\\").replace('"', "\\\""))
    } else {
        s
    }
}

fn simple_slug(text: &str) -> String {
    let mut out = String::new();
    let mut prev_dash = false;
    for ch in text.to_lowercase().chars() {
        if ch.is_alphanumeric() {
            out.push(ch);
            prev_dash = false;
        } else if (ch.is_whitespace() || ch == '-') && !out.is_empty() && !prev_dash {
            out.push('-');
            prev_dash = true;
        }
    }
    out.trim_matches('-').to_string()
}

fn rewrite_image_links(
    line: &str,
    media_dir_name: &str,
    media_map: &mut HashMap<String, String>,
    counter: &mut usize,
) -> String {
    let mut result = String::with_capacity(line.len());
    let mut rest = line;
    while let Some(start) = rest.find("![") {
        result.push_str(&rest[..start]);
        let after = &rest[start..];
        if let Some(mid) = after.find("](") {
            let alt = &after[2..mid];
            let paren_part = &after[mid + 2..];
            if let Some(end) = paren_part.find(')') {
                let target = &paren_part[..end];
                let (raw_src, title_part) = match target.find(' ') {
                    Some(sp) => (&target[..sp], &target[sp..]),
                    None => (target, ""),
                };
                if raw_src.starts_with("http://")
                    || raw_src.starts_with("https://")
                    || raw_src.starts_with("data:")
                {
                    result.push_str(&after[..mid + 2 + end + 1]);
                } else {
                    let norm = raw_src.trim().replace('\\', "/").trim_start_matches("./").to_string();
                    let mapped = if let Some(existing) = media_map.get(&norm) {
                        existing.clone()
                    } else {
                        *counter += 1;
                        let ext = Path::new(&norm)
                            .extension()
                            .and_then(|e| e.to_str())
                            .map(|e| e.to_lowercase())
                            .filter(|e| !e.is_empty() && e.len() <= 5 && e.chars().all(|c| c.is_ascii_alphanumeric()))
                            .unwrap_or_else(|| "png".into());
                        let next = format!("{media_dir_name}/img{:02}.{ext}", *counter);
                        media_map.insert(norm, next.clone());
                        next
                    };
                    result.push_str(&format!("![{alt}]({mapped}{title_part})"));
                }
                rest = &paren_part[end + 1..];
                continue;
            }
        }
        result.push_str("![");
        rest = &after[2..];
    }
    result.push_str(rest);
    result
}

fn collect_warnings(stderr: &[u8]) -> Vec<String> {
    String::from_utf8_lossy(stderr)
        .lines()
        .map(|l| l.trim().to_string())
        .filter(|l| !l.is_empty())
        .take(50)
        .collect()
}

fn copy_mapped_media(temp_dir: &Path, target_dir: &Path, media_map: &HashMap<String, String>) -> usize {
    let Ok(real_temp) = fs::canonicalize(temp_dir) else {
        return 0;
    };
    let mut copied = 0usize;
    for (orig_rel, dest_rel) in media_map {
        let Some(safe_orig) = safe_relative_path(orig_rel) else { continue };
        let Some(safe_dest) = safe_relative_path(dest_rel) else { continue };
        let candidate = real_temp.join(safe_orig);
        let Ok(real_src) = fs::canonicalize(&candidate) else { continue };
        if !real_src.starts_with(&real_temp) || !real_src.is_file() {
            continue;
        }
        let dest_abs = target_dir.join(safe_dest);
        if let Some(parent) = dest_abs.parent() {
            let _ = fs::create_dir_all(parent);
        }
        if fs::copy(&real_src, &dest_abs).is_ok() {
            copied += 1;
        }
    }
    copied
}

#[tauri::command]
pub fn pandoc_import(app: AppHandle, request: PandocImportRequest) -> PandocImportResult {
    let mode = if request.mode == "book" { "book" } else { "single" }.to_string();
    let fail = |msg: String| PandocImportResult {
        ok: false,
        mode: mode.clone(),
        output_path: String::new(),
        created_files: vec![],
        chapter_count: 0,
        image_count: 0,
        warnings: vec![],
        error: Some(msg),
    };

    let status = status_inner(&app);
    if status.state != "installed" || status.binary_path.is_empty() {
        return fail("Pandoc is not installed".into());
    }
    let src = PathBuf::from(request.source_path.trim());
    let Ok(real_src) = fs::canonicalize(&src) else {
        return fail("Source file does not exist".into());
    };
    if !real_src.is_file() {
        return fail("Source path is not a file".into());
    }

    let req_fmt = request.format.as_deref().unwrap_or("auto").to_lowercase();
    let fmt_id = if req_fmt == "auto" {
        match detect_format_from_path(&real_src) {
            Some(f) => f.to_string(),
            None => return fail("Could not detect input format".into()),
        }
    } else {
        req_fmt
    };
    let Some((pandoc_from, _, _)) = format_from_id(&fmt_id) else {
        return fail(format!("Unsupported import format: {fmt_id}"));
    };

    let target_dir = PathBuf::from(request.target_dir.trim());
    if target_dir.as_os_str().is_empty() {
        return fail("targetDir is required".into());
    }

    let tmp_dir = unique_temp_dir("matan-pandoc-imp");
    let media_dir = tmp_dir.join("media");
    if let Err(e) = fs::create_dir_all(&media_dir) {
        return fail(e.to_string());
    }

    let res = (|| -> Result<PandocImportResult, String> {
        let mut cmd = Command::new(&status.binary_path);
        no_window(&mut cmd);
        let output = cmd
            .current_dir(&tmp_dir)
            .args([
                "-f",
                pandoc_from,
                "-t",
                "markdown-raw_html+tex_math_dollars+pipe_tables+fenced_code_blocks+backtick_code_blocks",
                "--wrap=none",
                &format!("--extract-media={}", media_dir.display()),
            ])
            .arg(&real_src)
            .output()
            .map_err(|e| e.to_string())?;

        if !output.status.success() {
            return Err(String::from_utf8_lossy(&output.stderr).trim().to_string());
        }
        let warnings = collect_warnings(&output.stderr);
        let raw_md = String::from_utf8_lossy(&output.stdout).replace("\r\n", "\n");
        let media_prefix = media_dir.to_string_lossy().replace('\\', "/");
        let cleaned = raw_md
            .replace(&format!("{media_prefix}/"), "media/")
            .replace(&media_prefix, "media");

        let stem = real_src
            .file_stem()
            .and_then(|s| s.to_str())
            .unwrap_or("imported")
            .to_string();
        let media_subdir: String = request
            .media_subdir
            .as_deref()
            .unwrap_or("images")
            .chars()
            .filter(|c| c.is_ascii_alphanumeric() || *c == '_' || *c == '-')
            .collect();
        let media_subdir = if media_subdir.is_empty() { "images".into() } else { media_subdir };

        fs::create_dir_all(&target_dir).map_err(|e| e.to_string())?;

        if mode == "book" {
            let book_title = request
                .title
                .as_deref()
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .unwrap_or(&stem)
                .to_string();
            let split_level = match request.split_level {
                Some(0) => 0,
                Some(2) => 2,
                _ => 1,
            };

            let mut media_map = HashMap::new();
            let mut img_counter = 0usize;
            let mut raw_chapters: Vec<(String, Vec<String>)> = Vec::new();
            let mut current: Option<(String, Vec<String>)> = None;
            let mut in_fence = false;
            let mut fence_char = ' ';

            for line in cleaned.lines() {
                let trimmed = line.trim();
                if trimmed.starts_with("```") || trimmed.starts_with("~~~") {
                    let fc = trimmed.chars().next().unwrap_or('`');
                    if !in_fence {
                        in_fence = true;
                        fence_char = fc;
                    } else if fc == fence_char {
                        in_fence = false;
                    }
                    let ch = current.get_or_insert_with(|| (book_title.clone(), Vec::new()));
                    ch.1.push(line.to_string());
                    continue;
                }
                if !in_fence && split_level > 0 {
                    let hashes = line.chars().take_while(|c| *c == '#').count();
                    if hashes >= 1 && hashes <= split_level as usize {
                        let rest = line[hashes..].trim_start();
                        if line.as_bytes().get(hashes) == Some(&b' ') && !rest.is_empty() {
                            if let Some(prev) = current.take() {
                                if prev.1.iter().any(|l| !l.trim().is_empty()) {
                                    raw_chapters.push(prev);
                                }
                            }
                            let htitle = rest.trim_end_matches('#').trim().to_string();
                            current = Some((htitle.clone(), vec![format!("# {htitle}"), String::new()]));
                            continue;
                        }
                    }
                }
                let rewritten = if in_fence {
                    line.to_string()
                } else {
                    rewrite_image_links(line, &media_subdir, &mut media_map, &mut img_counter)
                };
                let ch = current.get_or_insert_with(|| (book_title.clone(), Vec::new()));
                ch.1.push(rewritten);
            }
            if let Some(last) = current {
                raw_chapters.push(last);
            }
            if raw_chapters.is_empty() {
                raw_chapters.push((book_title.clone(), vec![format!("# {book_title}")]));
            }

            let mut created = vec!["book.yaml".to_string(), "toc.yaml".to_string()];
            let mut toc_lines = vec![format!("- name: {}", yaml_scalar(&book_title)), "  items:".to_string()];

            for (idx, (ch_title, ch_lines)) in raw_chapters.iter().enumerate() {
                let fname = format!("chapter_{:02}.md", idx + 1);
                let body = format!("{}\n", ch_lines.join("\n").trim_end());
                fs::write(target_dir.join(&fname), body).map_err(|e| e.to_string())?;
                created.push(fname.clone());

                toc_lines.push(format!("    - name: {}", yaml_scalar(ch_title)));
                toc_lines.push(format!("      href: {}", yaml_scalar(&fname)));

                let mut sections = Vec::new();
                let mut seen_slugs = HashSet::new();
                for l in ch_lines {
                    if let Some(sec) = l.strip_prefix("## ") {
                        let sname = sec.trim_end_matches('#').trim();
                        let slug = simple_slug(sname);
                        if !slug.is_empty() && seen_slugs.insert(slug.clone()) {
                            sections.push((sname.to_string(), format!("{fname}#{slug}")));
                        }
                    }
                }
                if !sections.is_empty() {
                    toc_lines.push("      items:".into());
                    for (sname, href) in sections {
                        toc_lines.push(format!("        - name: {}", yaml_scalar(&sname)));
                        toc_lines.push(format!("          href: {}", yaml_scalar(&href)));
                    }
                }
            }

            let mut book_lines = vec![format!("title: {}", yaml_scalar(&book_title))];
            if let Some(authors) = request.authors.as_deref() {
                let list: Vec<&str> = authors.split(',').map(str::trim).filter(|s| !s.is_empty()).collect();
                if !list.is_empty() {
                    book_lines.push("authors:".into());
                    for a in list {
                        book_lines.push(format!("  - {}", yaml_scalar(a)));
                    }
                }
            }
            if let Some(lang) = request.language.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
                book_lines.push(format!("language: {}", yaml_scalar(lang)));
            }
            if let Some(first_cover) = media_map.values().next() {
                book_lines.push(format!("cover: {}", yaml_scalar(first_cover)));
            }

            fs::write(target_dir.join("book.yaml"), format!("{}\n", book_lines.join("\n")))
                .map_err(|e| e.to_string())?;
            fs::write(target_dir.join("toc.yaml"), format!("{}\n", toc_lines.join("\n")))
                .map_err(|e| e.to_string())?;
            let img_count = copy_mapped_media(&tmp_dir, &target_dir, &media_map);

            return Ok(PandocImportResult {
                ok: true,
                mode: "book".into(),
                output_path: target_dir.display().to_string(),
                created_files: created,
                chapter_count: raw_chapters.len(),
                image_count: img_count,
                warnings,
                error: None,
            });
        }

        // Single Markdown file mode
        let raw_name = request
            .output_name
            .as_deref()
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(String::from)
            .unwrap_or_else(|| format!("{stem}.md"));
        let safe_name = Path::new(&raw_name)
            .file_name()
            .and_then(|n| n.to_str())
            .unwrap_or("imported.md")
            .to_string();
        let file_name = if safe_name.to_lowercase().ends_with(".md") {
            safe_name
        } else {
            format!("{safe_name}.md")
        };
        let out_path = target_dir.join(&file_name);

        let mut media_map = HashMap::new();
        let mut img_counter = 0usize;
        let rewritten_lines: Vec<String> = cleaned
            .lines()
            .map(|l| rewrite_image_links(l, &media_subdir, &mut media_map, &mut img_counter))
            .collect();
        fs::write(&out_path, format!("{}\n", rewritten_lines.join("\n").trim_end()))
            .map_err(|e| e.to_string())?;
        let img_count = copy_mapped_media(&tmp_dir, &target_dir, &media_map);

        Ok(PandocImportResult {
            ok: true,
            mode: "single".into(),
            output_path: out_path.display().to_string(),
            created_files: vec![file_name],
            chapter_count: 1,
            image_count: img_count,
            warnings,
            error: None,
        })
    })();

    let _ = fs::remove_dir_all(&tmp_dir);
    res.unwrap_or_else(fail)
}

// ---------------------------------------------------------------------------
// Preview: convert an office document (docx/odt) to markdown in memory for the
// file converter view. The bytes arrive from the renderer (library archives
// and browser-local files have no path on disk), are written into a temp dir,
// run through the managed pandoc binary, and the extracted media is inlined as
// data URLs under size caps so the markdown renders without extra files.
// Mirrors `handlePreview` in `viewer/routes/pandoc.js` strictly.
// ---------------------------------------------------------------------------

const PANDOC_PREVIEW_MAX_BYTES: usize = 20 * 1024 * 1024;
const PANDOC_PREVIEW_IMAGE_MAX_BYTES: usize = 2 * 1024 * 1024;
const PANDOC_PREVIEW_MEDIA_TOTAL_CHARS: usize = 8 * 1024 * 1024;

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PandocPreviewRequest {
    pub file_name: String,
    // base64, not a byte array: the IPC JSON of a multi-million-number array
    // costs seconds on large documents, a base64 string is native-speed
    pub bytes_base64: String,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PandocPreviewResult {
    pub ok: bool,
    pub markdown: String,
    pub warnings: Vec<String>,
    pub embedded_images: usize,
    pub skipped_images: usize,
    pub error: Option<String>,
}

fn preview_mime_for_ext(ext: &str) -> Option<&'static str> {
    match ext.to_lowercase().as_str() {
        "png" => Some("image/png"),
        "jpg" | "jpeg" => Some("image/jpeg"),
        "gif" => Some("image/gif"),
        "webp" => Some("image/webp"),
        "svg" => Some("image/svg+xml"),
        "bmp" => Some("image/bmp"),
        "avif" => Some("image/avif"),
        _ => None,
    }
}

fn percent_encode_segment(seg: &str) -> String {
    let mut out = String::new();
    for b in seg.bytes() {
        match b {
            b'A'..=b'Z' | b'a'..=b'z' | b'0'..=b'9' | b'-' | b'.' | b'_' | b'~' => out.push(b as char),
            _ => out.push_str(&format!("%{b:02X}")),
        }
    }
    out
}

fn collect_preview_media(media_dir: &Path, prefix: &str, depth: usize, out: &mut Vec<(String, PathBuf)>) {
    if depth > 8 {
        return;
    }
    let Ok(entries) = fs::read_dir(media_dir) else {
        return;
    };
    let mut paths: Vec<PathBuf> = entries.filter_map(|e| e.ok()).map(|e| e.path()).collect();
    paths.sort();
    for path in paths {
        let name = path.file_name().and_then(|n| n.to_str()).unwrap_or_default().to_string();
        if path.is_dir() {
            let nested = if prefix.is_empty() { name } else { format!("{prefix}/{name}") };
            collect_preview_media(&path, &nested, depth + 1, out);
        } else if path.is_file() {
            let rel = if prefix.is_empty() { name } else { format!("{prefix}/{name}") };
            out.push((rel, path));
        }
    }
}

/// Replace every `media/<rel>` reference in the markdown with a data URL.
/// Images over the per-file cap, past the total budget, or of an unsupported
/// type are skipped (counted); both the raw and percent-encoded reference
/// forms are handled.
fn inline_preview_media(markdown: &str, media_dir: &Path) -> (String, usize, usize) {
    let mut files: Vec<(String, PathBuf)> = Vec::new();
    collect_preview_media(media_dir, "", 0, &mut files);
    // longest references first so a nested name never gets replaced inside its parent
    files.sort_by(|a, b| b.0.len().cmp(&a.0.len()));
    let mut out = markdown.replace("\r\n", "\n");
    let mut embedded = 0usize;
    let mut skipped = 0usize;
    let mut total_chars = 0usize;
    for (rel, path) in files {
        let ext = path.extension().and_then(|e| e.to_str()).unwrap_or_default();
        let Some(mime) = preview_mime_for_ext(ext) else {
            skipped += 1;
            continue;
        };
        let Ok(buf) = fs::read(&path) else {
            skipped += 1;
            continue;
        };
        let b64 = base64::engine::general_purpose::STANDARD.encode(&buf);
        if buf.len() > PANDOC_PREVIEW_IMAGE_MAX_BYTES || total_chars + b64.len() > PANDOC_PREVIEW_MEDIA_TOTAL_CHARS {
            skipped += 1;
            continue;
        }
        let data_url = format!("data:{mime};base64,{b64}");
        let raw = format!("media/{rel}");
        let encoded = format!("media/{}", rel.split('/').map(percent_encode_segment).collect::<Vec<_>>().join("/"));
        if !out.contains(&raw) && !out.contains(&encoded) {
            continue;
        }
        out = out.replace(&raw, &data_url).replace(&encoded, &data_url);
        total_chars += data_url.len();
        embedded += 1;
    }
    (out, embedded, skipped)
}

#[tauri::command]
pub fn pandoc_preview(app: AppHandle, request: PandocPreviewRequest) -> PandocPreviewResult {
    let fail = |msg: String| PandocPreviewResult {
        ok: false,
        markdown: String::new(),
        warnings: vec![],
        embedded_images: 0,
        skipped_images: 0,
        error: Some(msg),
    };

    let file_name = request.file_name.trim();
    let fmt_id = match detect_format_from_path(Path::new(file_name)) {
        Some(f) if f == "docx" || f == "odt" => f,
        _ => return fail(format!("Unsupported preview format: {file_name}")),
    };
    let bytes = match base64::engine::general_purpose::STANDARD.decode(request.bytes_base64.as_bytes()) {
        Ok(decoded) => decoded,
        Err(_) => return fail("Invalid base64 payload".into()),
    };
    if bytes.is_empty() {
        return fail("Empty file".into());
    }
    if bytes.len() > PANDOC_PREVIEW_MAX_BYTES {
        return fail("File exceeds the preview size limit".into());
    }

    let status = status_inner(&app);
    if status.state != "installed" || status.binary_path.is_empty() {
        return fail("Pandoc is not installed".into());
    }

    let tmp_dir = unique_temp_dir("matan-pandoc-prev");
    let media_dir = tmp_dir.join("media");
    if let Err(e) = fs::create_dir_all(&media_dir) {
        return fail(e.to_string());
    }

    let res = (|| -> Result<PandocPreviewResult, String> {
        let safe_name: String = file_name
            .chars()
            .rev()
            .take_while(|c| *c != '/' && *c != '\\')
            .collect::<String>()
            .chars()
            .rev()
            .map(|c| if c.is_ascii_alphanumeric() || c == '.' || c == '_' || c == '-' { c } else { '_' })
            .collect();
        let safe_name = if safe_name.is_empty() { format!("preview.{fmt_id}") } else { safe_name };
        let source_path = tmp_dir.join(safe_name);
        fs::write(&source_path, &bytes).map_err(|e| e.to_string())?;

        let mut cmd = Command::new(&status.binary_path);
        no_window(&mut cmd);
        let output = cmd
            .current_dir(&tmp_dir)
            .args([
                "-f",
                fmt_id,
                "-t",
                "markdown-raw_html+tex_math_dollars+pipe_tables+fenced_code_blocks+backtick_code_blocks",
                "--wrap=none",
                &format!("--extract-media={}", media_dir.display()),
            ])
            .arg(&source_path)
            .output()
            .map_err(|e| e.to_string())?;

        let warnings = collect_warnings(&output.stderr);
        if !output.status.success() {
            let msg = String::from_utf8_lossy(&output.stderr).trim().to_string();
            return Ok(PandocPreviewResult {
                ok: false,
                markdown: String::new(),
                warnings,
                embedded_images: 0,
                skipped_images: 0,
                error: Some(if msg.is_empty() { "Pandoc preview failed".into() } else { msg }),
            });
        }

        let raw_md = String::from_utf8_lossy(&output.stdout);
        let media_prefix = media_dir.to_string_lossy().replace('\\', "/");
        let cleaned = raw_md.replace(&format!("{media_prefix}/"), "media/").replace(&media_prefix, "media");
        let (markdown, embedded, skipped) = inline_preview_media(&cleaned, &media_dir);
        Ok(PandocPreviewResult {
            ok: true,
            markdown,
            warnings,
            embedded_images: embedded,
            skipped_images: skipped,
            error: None,
        })
    })();

    let _ = fs::remove_dir_all(&tmp_dir);
    res.unwrap_or_else(fail)
}

#[tauri::command]
pub fn pandoc_export(app: AppHandle, request: PandocExportRequest) -> PandocExportResult {
    let output_path = PathBuf::from(request.output_path.trim());
    let fail = |msg: String| PandocExportResult {
        ok: false,
        output_path: output_path.display().to_string(),
        bytes: 0,
        warnings: vec![],
        error: Some(msg),
    };
    if output_path.as_os_str().is_empty() {
        return fail("outputPath is required".into());
    }

    let status = status_inner(&app);
    if status.state != "installed" || status.binary_path.is_empty() {
        return fail("Pandoc is not installed".into());
    }
    let Some((_, pandoc_to, supports_math)) = format_from_id(&request.format) else {
        return fail(format!("Unsupported export format: {}", request.format));
    };

    let tmp_dir = unique_temp_dir("matan-pandoc-exp");
    let res = (|| -> Result<PandocExportResult, String> {
        fs::create_dir_all(&tmp_dir).map_err(|e| e.to_string())?;
        let (input_path, resource_path) = if request.scope == "book" {
            let book_root = request
                .book_root
                .as_deref()
                .and_then(|r| fs::canonicalize(r).ok());
            let mut parts = Vec::new();
            for ch in request.chapters.unwrap_or_default() {
                if let Some(md) = ch.markdown {
                    parts.push(md.trim_end().to_string());
                } else if let Some(ref root) = book_root {
                    if let Some(safe) = safe_relative_path(&ch.path) {
                        if let Ok(real_ch) = fs::canonicalize(root.join(safe)) {
                            if real_ch.starts_with(root) {
                                if let Ok(text) = fs::read_to_string(&real_ch) {
                                    parts.push(text.trim_end().to_string());
                                }
                            }
                        }
                    }
                }
            }
            if parts.is_empty() {
                return Err("No chapters available for export".into());
            }
            let combined = tmp_dir.join("combined.md");
            fs::write(&combined, format!("{}\n", parts.join("\n\n"))).map_err(|e| e.to_string())?;
            (combined, book_root.unwrap_or_else(|| tmp_dir.clone()))
        } else if let Some(md) = request.markdown {
            let doc_path = tmp_dir.join("document.md");
            fs::write(&doc_path, md).map_err(|e| e.to_string())?;
            let res_dir = request
                .source_path
                .as_deref()
                .and_then(|p| Path::new(p).parent().map(PathBuf::from))
                .or_else(|| request.book_root.as_deref().map(PathBuf::from))
                .unwrap_or_else(|| tmp_dir.clone());
            (doc_path, res_dir)
        } else if let Some(src) = request.source_path {
            let real = fs::canonicalize(&src).map_err(|e| e.to_string())?;
            let dir = real.parent().map(PathBuf::from).unwrap_or_else(|| tmp_dir.clone());
            (real, dir)
        } else {
            return Err("Provide markdown or sourcePath".into());
        };

        if let Some(parent) = output_path.parent() {
            if !parent.as_os_str().is_empty() {
                fs::create_dir_all(parent).map_err(|e| e.to_string())?;
            }
        }

        let mut cmd = Command::new(&status.binary_path);
        no_window(&mut cmd);
        cmd.current_dir(&resource_path).args([
            "-f",
            "markdown+tex_math_dollars+pipe_tables+fenced_code_blocks+backtick_code_blocks",
            "-t",
            pandoc_to,
            "-o",
        ]);
        cmd.arg(&output_path);
        if request.standalone.unwrap_or(true) {
            cmd.arg("-s");
        }
        cmd.arg(format!("--resource-path={}", resource_path.display()));
        if request.toc.unwrap_or(false) {
            let depth = request.toc_depth.filter(|d| (1..=6).contains(d)).unwrap_or(3);
            cmd.arg("--toc").arg(format!("--toc-depth={depth}"));
        }
        if request.number_sections.unwrap_or(false) {
            cmd.arg("--number-sections");
        }
        if supports_math {
            match request.math_mode.as_deref().unwrap_or("native") {
                "mathjax" => {
                    cmd.arg("--mathjax");
                }
                "katex" => {
                    cmd.arg("--katex");
                }
                "native" => {
                    cmd.arg("--mathml");
                }
                _ => {}
            }
        }
        if let Some(title) = request.title.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
            cmd.arg("-M").arg(format!("title={title}"));
        }
        if let Some(authors) = request.authors.as_deref() {
            for a in authors.split(',').map(str::trim).filter(|s| !s.is_empty()) {
                cmd.arg("-M").arg(format!("author={a}"));
            }
        }
        if let Some(lang) = request.language.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
            cmd.arg("-M").arg(format!("lang={lang}"));
        }
        cmd.arg(&input_path);

        let output = cmd.output().map_err(|e| e.to_string())?;
        if !output.status.success() {
            return Err(String::from_utf8_lossy(&output.stderr).trim().to_string());
        }
        let bytes = fs::metadata(&output_path).map(|m| m.len()).unwrap_or(0);
        Ok(PandocExportResult {
            ok: true,
            output_path: output_path.display().to_string(),
            bytes,
            warnings: collect_warnings(&output.stderr),
            error: None,
        })
    })();

    let _ = fs::remove_dir_all(&tmp_dir);
    res.unwrap_or_else(fail)
}

#[tauri::command]
pub fn pick_pandoc_source_file(
    app: AppHandle,
    format: Option<String>,
    initial_dir: Option<String>,
) -> Option<String> {
    let mut dialog = app.dialog().file();
    if let Some(dir) = initial_dir.as_deref().filter(|s| !s.trim().is_empty()) {
        let path = PathBuf::from(dir);
        if path.exists() {
            dialog = dialog.set_directory(path);
        }
    }
    if let Some(fmt) = format.as_deref() {
        let exts: &[&str] = match fmt {
            "docx" => &["docx"],
            "epub" => &["epub"],
            "latex" => &["tex", "ltx", "latex"],
            "html" => &["html", "htm"],
            "odt" => &["odt"],
            "rtf" => &["rtf"],
            _ => &["docx", "epub", "tex", "ltx", "latex", "html", "htm", "odt", "rtf"],
        };
        dialog = dialog.add_filter("Documents", exts);
    } else {
        dialog = dialog.add_filter(
            "Documents",
            &["docx", "epub", "tex", "ltx", "latex", "html", "htm", "odt", "rtf"],
        );
    }
    dialog
        .blocking_pick_file()
        .and_then(|fp| fp.into_path().ok())
        .map(|p| p.display().to_string())
}

#[tauri::command]
pub fn pick_pandoc_target_dir(app: AppHandle, initial_dir: Option<String>) -> Option<String> {
    let mut dialog = app.dialog().file();
    if let Some(dir) = initial_dir.as_deref().filter(|s| !s.trim().is_empty()) {
        let path = PathBuf::from(dir);
        if path.exists() {
            dialog = dialog.set_directory(path);
        }
    }
    dialog
        .blocking_pick_folder()
        .and_then(|fp| fp.into_path().ok())
        .map(|p| p.display().to_string())
}

#[tauri::command]
pub fn pick_pandoc_output_file(
    app: AppHandle,
    default_name: String,
    format: String,
    initial_dir: Option<String>,
) -> Option<String> {
    let exts: &[&str] = match format.as_str() {
        "docx" => &["docx"],
        "epub" => &["epub"],
        "latex" => &["tex"],
        "html" => &["html"],
        "odt" => &["odt"],
        "rtf" => &["rtf"],
        _ => &["out"],
    };
    let mut dialog = app
        .dialog()
        .file()
        .set_file_name(&default_name)
        .add_filter(&format, exts);
    if let Some(dir) = initial_dir.as_deref().filter(|s| !s.trim().is_empty()) {
        let path = PathBuf::from(dir);
        if path.exists() {
            dialog = dialog.set_directory(path);
        }
    }
    dialog
        .blocking_save_file()
        .and_then(|fp| fp.into_path().ok())
        .map(|p| p.display().to_string())
}

#[allow(dead_code)]
fn _keep_read_trait_used<R: Read>(mut r: R) -> std::io::Result<usize> {
    let mut buf = [0u8; 0];
    r.read(&mut buf)
}
