# Launch FinVera

Double-click **FinVera.exe** in this folder. It starts FinVera and opens your default browser when the page is ready. **Start FinVera.cmd** does the same thing as an alternative.

Keep the launcher window open while using the app. Press **Ctrl+C** or close that window to stop the server. Opening the launcher again opens the existing running app.

The launcher uses `http://127.0.0.1:3000`, or the next available port if that port is busy. It runs the current source in Next.js development mode, so edits appear automatically. This launches the website locally on this PC; public hosting is a separate deployment.

## Requirements

- Windows with Node.js 20.9 or newer installed, including npm.
- Keep the executable with this project folder. It is a launcher, so the app source and dependencies are still needed.
- If dependencies are missing, the first launch installs them with `npm ci`, which requires internet. Installation or server errors remain visible in the launcher window.
- The app's existing local data stays in `.data`. Launcher state is stored in `.launcher`.

## Optional commands

```powershell
npm run launch
# Run without opening a browser (for checking startup):
npm run launch -- --no-browser
# Prefer a different port; a running instance still takes priority:
npm run launch -- --port 3100
# Rebuild the Windows executable from scripts/FinVeraLauncher.cs:
npm run launcher:build
```

You can create a desktop shortcut to `FinVera.exe` for convenient access. Keep the executable itself in this project folder.
