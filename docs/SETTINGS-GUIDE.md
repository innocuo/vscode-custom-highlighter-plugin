# Settings Guide

## How to Access Extension Settings

There are **3 ways** to access the Custom Syntax Highlighter settings:

### Method 1: Via Settings UI

1. Press `Ctrl+,` (or `Cmd+,` on Mac) to open Settings
2. In the search bar, type: **`customSyntaxHighlighter`**
3. You should see all the extension settings:
   - Word Color Mappings
   - Case Sensitive
   - Match Whole Word
   - Font Weight
   - Enabled

### Method 2: Via Extensions Panel

1. Press `Ctrl+Shift+X` (or `Cmd+Shift+X` on Mac) to open Extensions
2. Search for "Custom Syntax Highlighter"
3. Click on the extension, then click the **gear icon ⚙️**
4. Select **"Extension Settings"**

### Method 3: Directly Edit settings.json

1. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
2. Type: **"Preferences: Open User Settings (JSON)"**
3. Add your configuration:

```json
{
  "customSyntaxHighlighter.wordColorMappings": {
    "function": "#ff9933",
    "control": "#ff6b6b",
    "debug": "#4ecdc4",
    "var": "#95e1d3"
  },
  "customSyntaxHighlighter.caseSensitive": false,
  "customSyntaxHighlighter.matchWholeWord": true,
  "customSyntaxHighlighter.fontWeight": "bold",
  "customSyntaxHighlighter.enabled": true
}
```

## Troubleshooting

### Settings Not Showing Up?

**Solution 1: Full Reload**
1. Press `Ctrl+Shift+P`
2. Type: **"Developer: Reload Window"**
3. This will reload VS Code completely

**Solution 2: Restart VS Code**
- Close ALL VS Code windows
- Reopen VS Code
- This clears all extension caches

**Solution 3: Check Extension is Active**
1. Press `Ctrl+Shift+P`
2. Type: **"Developer: Show Running Extensions"**
3. Look for "Custom Syntax Highlighter" in the list
4. It should show as "Activated"

### Still Not Working?

If settings still don't appear, manually add them to your `settings.json` using **Method 3** above. The settings will work even if they don't appear in the UI.

## Available Settings

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `customSyntaxHighlighter.wordColorMappings` | Object | See below | Map of words to their colors |
| `customSyntaxHighlighter.caseSensitive` | Boolean | `false` | Case-sensitive word matching |
| `customSyntaxHighlighter.matchWholeWord` | Boolean | `true` | Match whole words only |
| `customSyntaxHighlighter.fontWeight` | String | `"bold"` | Font weight for highlights |
| `customSyntaxHighlighter.enabled` | Boolean | `true` | Enable/disable highlighting |

### Default Word Color Mappings
```json
{
  "function": "#ff9933",
  "control": "#ff6b6b",
  "debug": "#4ecdc4",
  "var": "#95e1d3"
}
```

## Available Commands

Access these via `Ctrl+Shift+P`:

- **Custom Highlighter: Add Word** - Add a new word-color mapping
- **Custom Highlighter: Remove Word** - Remove a word from highlighting
- **Custom Highlighter: List All Words** - Show all current mappings
- **Custom Highlighter: Toggle Enable/Disable** - Turn highlighting on/off
- **Custom Highlighter: Refresh Highlighting** - Manually refresh all highlights
