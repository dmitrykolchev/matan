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

After installation the app opens with the library start screen. The book is
found next to the program, by `MATAN_ROOT` or by a saved choice; the books
folder defaults to `~/Documents/MatanBooks`.

## Web mode

The same interface also runs in a browser from the repository source
(`npm run dev` at the root, then `http://127.0.0.1:3000`): the book file API
is served locally and a read-only web library can be published from the
`library/` archives. The desktop app remains the primary target — file
saving, native dialogs, drag-and-drop and the `.md` file association are its
features.