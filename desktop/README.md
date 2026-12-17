# Windows desktop build

This folder replaces the old Nativefier wrapper with a small Electron desktop shell. The old wrapper stored a `file:///C:/Users/...` URL in its configuration, which only worked on the original computer. Nativefier itself is archived, so this build uses maintained Electron packaging instead.

## Target

- Windows 10 and Windows 11
- x64 PCs
- One portable `.exe`
- No Node.js, npm, Nativefier, or separate Electron installation required on the computer running the finished app
- The website, font, images, and local `music/` directory are copied into the app's resources

## Build on Windows

1. Install Node.js 22 LTS on the computer doing the build.
2. Open PowerShell in the repository.
3. Run:

   ```powershell
   .\desktop\build-windows.ps1
   ```

4. The portable executable is written to the repository's `dist\` folder.

The build computer needs internet access once to download npm dependencies and Electron. The finished app does not need Node.js or npm.

## Why paths work on other PCs

The Electron main process resolves the page from `process.resourcesPath\site\index.html`. It does not contain a user-specific drive letter or Windows account name. The website's existing relative paths (such as `music/Beginning.wav`) therefore resolve inside the packaged resource folder.

## Notes

- This is an x64 build; it is not intended for 32-bit Windows or ARM-only Windows devices.
- The app's audio files are local. Some existing album-art URLs in `index.html` are remote, so those particular images may not load while offline.
- The executable is not code-signed. Windows SmartScreen may show an unknown-publisher warning.
- This repository contains copyrighted DELTARUNE music. Keep distribution within the rights permitted by the music's owner; packaging does not grant redistribution rights.
