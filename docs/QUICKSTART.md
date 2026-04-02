# Quick Start Guide

## Installation

### Option 1: Install Locally (Recommended for Testing)

1. **Copy the extension to VS Code extensions folder:**

   **Windows:**
   ```powershell
   xcopy /E /I "src" "%USERPROFILE%\.vscode\extensions\custom-syntax-highlighter"
   ```

   **macOS/Linux:**
   ```bash
   cp -r src ~/.vscode/extensions/custom-syntax-highlighter
   ```

2. **Reload VS Code:**
   - Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
   - Type "Reload Window" and press Enter
   - Or just restart VS Code

3. **The extension is now active!**

### Option 2: Run in Development Mode

1. **Open the extension folder in VS Code:**
   ```
   code src
   ```

2. **Press `F5`** to launch the Extension Development Host

3. **Test the extension in the new window** that opens

## Testing the Extension

1. **Open the test file:**
   - Open `test-example.js` in the extension folder
   - You should see these words highlighted:
     - `function` in orange (#ff9933)
     - `control` in red (#ff6b6b)
     - `debug` in cyan (#4ecdc4)
     - `var` in light cyan (#95e1d3)

2. **Try the commands:**
   - Press `Ctrl+Shift+P` (or `Cmd+Shift+P`)
   - Type "Custom Highlighter" to see all available commands
   - Try "Custom Highlighter: Add Word" to add a new word

## Customizing

### Via Settings UI

1. Open Settings: `Ctrl+,` (or `Cmd+,`)
2. Search for "Custom Syntax Highlighter"
3. Click "Edit in settings.json" under Word Color Mappings
4. Add your custom mappings:

```json
{
  "customSyntaxHighlighter.wordColorMappings": {
    "function": "#ff9933",
    "TODO": "#ff0000",
    "IMPORTANT": "#00ff00",
    "myVariable": "#ffaa00"
  }
}
```

### Via settings.json Directly

1. Press `Ctrl+Shift+P` (or `Cmd+Shift+P`)
2. Type "Preferences: Open Settings (JSON)"
3. Add the configuration:

```json
{
  "customSyntaxHighlighter.wordColorMappings": {
    "function": "#ff9933",
    "class": "#e74c3c",
    "const": "#3498db",
    "let": "#2ecc71",
    "var": "#95e1d3"
  },
  "customSyntaxHighlighter.caseSensitive": false,
  "customSyntaxHighlighter.matchWholeWord": true,
  "customSyntaxHighlighter.fontWeight": "bold"
}
```

## Common Use Cases

### Highlight Comment Keywords
```json
{
  "customSyntaxHighlighter.wordColorMappings": {
    "TODO": "#ff6b6b",
    "FIXME": "#ffd93d",
    "NOTE": "#6bcf7f",
    "HACK": "#c084fc",
    "OPTIMIZE": "#3b82f6"
  }
}
```

### Highlight Debugging Keywords
```json
{
  "customSyntaxHighlighter.wordColorMappings": {
    "console": "#ff9933",
    "log": "#ff9933",
    "error": "#ff0000",
    "warn": "#ffaa00",
    "info": "#00aaff"
  }
}
```

### Track Specific Variables
```json
{
  "customSyntaxHighlighter.wordColorMappings": {
    "userId": "#3b82f6",
    "sessionId": "#10b981",
    "authToken": "#f59e0b",
    "apiKey": "#ef4444"
  }
}
```

## Troubleshooting

**Extension not activating?**
- Make sure you reloaded VS Code after copying the extension
- Check the Output panel (View → Output) and select "Extension Host" to see any errors

**Words not highlighting?**
- Verify the extension is enabled: Run "Custom Highlighter: Toggle Enable/Disable"
- Check your `settings.json` for syntax errors
- Try "Custom Highlighter: Refresh Highlighting"

**Wrong words being highlighted?**
- If partial words are matching, enable "matchWholeWord" setting
- Check if case sensitivity matters for your use case

## Performance Tips

- Keep word count under 50 for best performance
- Use whole word matching when possible (it's faster)
- The extension automatically debounces updates for smooth typing

## Package Extension (Advanced)

To create a `.vsix` file for distribution:

```bash
npm install -g @vscode/vsce
cd src
vsce package
```

This creates a `.vsix` file you can share or install on other machines.

---

Enjoy your custom syntax highlighting! 🎨
