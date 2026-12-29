# Install

Matan Viewer ships ready installers for Windows, macOS and Linux, built by
GitHub Actions on every release. The latest version is always at the
[releases page](https://github.com/dmitrykolchev/matan/releases/latest).

| Platform | Assets | Notes |
|---|---|---|
| Windows | `Matan.Viewer_<ver>_x64-setup.exe`, `…_x64_en-US.msi` | installer; unsigned |
| Windows portable | `…_windows_x64_portable.zip` | unpack and run `matan-viewer.exe`; WebView2 Runtime required (present on Windows 10/11) |
| macOS | `…_aarch64.dmg`, `…_aarch64.app.tar.gz` | Apple Silicon only; ad-hoc signed — first launch: right click → “Open” (Gatekeeper) |
| Linux | `…_amd64.AppImage`, `.deb`, `.rpm` | AppImage: `chmod +x` and run; unsigned |

The Windows and Linux builds are unsigned; macOS is ad-hoc signed without
notarization. Each release asset carries a GitHub artifact attestation (SLSA
build provenance), verifiable with:

```
gh attestation verify <file> --repo dmitrykolchev/matan \
  --signer-workflow dmitrykolchev/matan/.github/workflows/release.yml
```

## First launch: unsigned builds

The Windows installers are unsigned and the macOS app is only ad-hoc signed
(no Apple Developer certificate, no notarization), so both operating systems
warn on the first launch. The warnings are expected — the attestation above
proves what you downloaded — and clearing them is a one-time gesture:

### macOS

1. Open the `.dmg` and drag **Matan Viewer** into Applications. Apple
   Silicon only — Intel builds are not published; the `.app.tar.gz` asset
   holds the same `.app` without the dmg wrapper.
2. The first double-click is blocked by Gatekeeper («developer cannot be
   verified», sometimes «app is damaged»). Control-click the app → **Open** →
   **Open** in the dialog; the exception is remembered afterwards.
3. If macOS still refuses, allow it once in **System Settings → Privacy &
   Security** (the «Open Anyway» button next to the blocked-app message), or
   clear the quarantine flag from Terminal:
   `xattr -dr com.apple.quarantine "/Applications/Matan Viewer.app"`.

### Windows

1. Run `Matan.Viewer_<ver>_x64-setup.exe` (NSIS) or the `.msi`.
2. SmartScreen answers «Windows protected your PC» because the installer is
   unsigned: **More info** → **Run anyway**. The prompt can reappear for each
   new version — reputation does not accumulate for unsigned builds.
3. The portable zip installs nothing: unpack it and run `matan-viewer.exe`
   (SmartScreen as above; the WebView2 Runtime is preinstalled on Windows
   10/11). Right-click the exe → **Properties** → **Unblock** removes the
   mark-of-the-web prompt if a policy blocks unsigned exes outright.

### Linux

Linux has no signature gate for locally installed packages — the only
friction is the executable bit and FUSE:

1. Pick a bundle: `.deb` for Debian/Ubuntu, `.rpm` for Fedora/RHEL,
   `.AppImage` for any distribution.
2. `sudo apt install ./Matan.Viewer_<ver>_amd64.deb` or
   `sudo dnf install ./Matan.Viewer_<ver>_x86_64.rpm` — the desktop entry
   and the launcher icon are registered with the package.
3. The AppImage is portable: `chmod +x Matan.Viewer_<ver>_amd64.AppImage`
   and run it. Distributions that ship without FUSE by default (recent
   Ubuntu releases) need `libfuse2` installed, or the AppImage can be run
   unpacked with `--appimage-extract-and-run`.

After installation the app opens with the library start screen. The book is
found next to the program, by `MATAN_ROOT` or by a saved choice; the books
folder defaults to `~/Documents/MatanBooks`.

## Optional: let an agent install it

The install is only «fetch the newest release asset for your OS and run it»,
so a coding agent with shell access can do the whole job — point it at the
repository and ask:

> Install the latest Matan Viewer release from https://github.com/dmitrykolchev/matan

It picks the matching asset, downloads it, runs the installer and can verify
the GitHub attestation before installing. The trust dialogs above
(Gatekeeper, SmartScreen) still need one human click — they live on your side
of the screen.

## Web mode

The same interface also runs in a browser from the repository source
(`npm run dev` at the root, then `http://127.0.0.1:3000`): the book file API
is served locally and a read-only web library can be published from the
`library/` archives. The desktop app remains the primary target — file
saving, native dialogs, drag-and-drop and the `.md` file association are its
features.