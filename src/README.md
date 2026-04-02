# Custom Syntax Highlighter

Override syntax highlighting for specific words with custom colors in VS Code.

## Features

- 🎨 **Custom Word Colors**: Define specific words and assign them custom colors
- ⚡ **Real-time Updates**: Highlighting updates automatically as you type
- 🔧 **Highly Configurable**: Case sensitivity, whole word matching, font weight options
- 🎯 **Works with Any Language**: Overlays on top of existing syntax highlighting
- 📝 **Easy Commands**: Add/remove words via command palette

## Default Mappings

The extension comes with some example mappings:
- `function` → <span style="color:#ff9933">#ff9933 (orange)</span>
- `control` → <span style="color:#ff6b6b">#ff6b6b (red)</span>
- `debug` → <span style="color:#4ecdc4">#4ecdc4 (cyan)</span>
- `var` → <span style="color:#95e1d3">#95e1d3 (light cyan)</span>

## Usage

### Via Settings

1. Open VS Code Settings (`Ctrl+,` or `Cmd+,`)
2. Search for "Custom Syntax Highlighter"
3. Edit `Word Color Mappings` to add your own word-color pairs:

```json
{
  "customSyntaxHighlighter.wordColorMappings": {
    "function": "#ff9933",
    "TODO": "#ff0000",
    "FIXME": "#ffaa00",
    "NOTE": "#00ff00"
  }
}
```

### Via Commands

Use the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`):

- **Custom Highlighter: Add Word** - Add a new word-color mapping
- **Custom Highlighter: Remove Word** - Remove an existing mapping
- **Custom Highlighter: List All Words** - View all current mappings
- **Custom Highlighter: Toggle Enable/Disable** - Turn highlighting on/off
- **Custom Highlighter: Refresh Highlighting** - Force refresh all decorations

## Configuration Options

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `wordColorMappings` | object | See above | Map of words to their colors |
| `caseSensitive` | boolean | `false` | Whether matching is case-sensitive |
| `matchWholeWord` | boolean | `true` | Match whole words only vs partial matches |
| `fontWeight` | string | `"bold"` | Font weight for highlighted words |
| `enabled` | boolean | `true` | Enable/disable the extension |

## Examples

### Highlight Comments Keywords
```json
{
  "customSyntaxHighlighter.wordColorMappings": {
    "TODO": "#ff6b6b",
    "FIXME": "#ffd93d",
    "NOTE": "#6bcf7f",
    "HACK": "#c084fc"
  }
}
```

### Highlight Specific Variable Names
```json
{
  "customSyntaxHighlighter.wordColorMappings": {
    "userId": "#3b82f6",
    "sessionId": "#10b981",
    "config": "#f59e0b"
  }
}
```

### Debug Mode Highlighting
```json
{
  "customSyntaxHighlighter.wordColorMappings": {
    "console": "#ff9933",
    "log": "#ff9933",
    "error": "#ff0000",
    "warn": "#ffaa00"
  }
}
```

## Installation

### From Source

1. Clone or download this extension
2. Copy the `custom-syntax-highlighter` folder to your VS Code extensions directory:
   - **Windows**: `%USERPROFILE%\.vscode\extensions\`
   - **macOS/Linux**: `~/.vscode/extensions/`
3. Reload VS Code
4. The extension will activate automatically

### Development

1. Open the extension folder in VS Code
2. Press `F5` to launch Extension Development Host
3. Test the extension in the new VS Code window

## Performance

The extension is optimized for performance:
- ✅ Debounced updates (100ms) to avoid excessive re-rendering
- ✅ Efficient regex-based word matching
- ✅ Only updates visible editors
- ✅ Minimal memory footprint

## Tips

- Use **whole word matching** to avoid highlighting parts of longer words
- Keep the number of words reasonable (< 50) for best performance
- Use distinct colors for better visual separation
- Combine with your existing theme for maximum effect

## License

MIT

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.
