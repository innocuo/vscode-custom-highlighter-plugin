# Custom Syntax Highlighter

A VS Code extension that overrides syntax highlighting for specific words with custom colors using the Decoration API.

## Features

- Define custom word-to-color mappings
- Real-time highlighting as you type
- Case sensitive/insensitive matching
- Whole word or partial matching
- Configurable font weight
- Works with any file type

## Project Structure

```
├── src/                  # Extension source
│   ├── extension.js      # Main extension logic
│   ├── package.json      # Extension manifest
│   ├── test-example.js   # Demo file for testing
│   └── settings-example.json
├── docs/                 # Additional documentation
│   ├── QUICKSTART.md     # Installation & setup guide
│   └── SETTINGS-GUIDE.md # Detailed settings reference
```

## Development

1. Open the `src/` folder in VS Code
2. Press `F5` to launch the Extension Development Host
3. Test the extension in the new window

## Building

```bash
npm install -g @vscode/vsce
cd src
vsce package
```

This produces a `.vsix` file you can install with:

```bash
code --install-extension custom-syntax-highlighter-1.0.0.vsix
```

## License

MIT
