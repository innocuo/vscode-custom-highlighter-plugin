const vscode = require('vscode');

/**
 * @type {Map<string, vscode.TextEditorDecorationType>}
 */
let decorationTypes = new Map();

/**
 * Timeout for debouncing decoration updates
 */
let updateTimeout = null;

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    console.log('Custom Syntax Highlighter is now active!');

    // Initialize decorations
    updateDecorationTypes();
    updateAllEditors();

    // Register commands
    context.subscriptions.push(
        vscode.commands.registerCommand('customSyntaxHighlighter.addWord', addWord),
        vscode.commands.registerCommand('customSyntaxHighlighter.removeWord', removeWord),
        vscode.commands.registerCommand('customSyntaxHighlighter.toggleEnabled', toggleEnabled),
        vscode.commands.registerCommand('customSyntaxHighlighter.refresh', refresh),
        vscode.commands.registerCommand('customSyntaxHighlighter.listWords', listWords)
    );

    // Listen to configuration changes
    context.subscriptions.push(
        vscode.workspace.onDidChangeConfiguration(e => {
            if (e.affectsConfiguration('customSyntaxHighlighter')) {
                updateDecorationTypes();
                updateAllEditors();
            }
        })
    );

    // Listen to active editor changes
    context.subscriptions.push(
        vscode.window.onDidChangeActiveTextEditor(editor => {
            if (editor) {
                updateDecorations(editor);
            }
        })
    );

    // Listen to document changes
    context.subscriptions.push(
        vscode.workspace.onDidChangeTextDocument(event => {
            const editor = vscode.window.activeTextEditor;
            if (editor && event.document === editor.document) {
                // Debounce updates for performance
                if (updateTimeout) {
                    clearTimeout(updateTimeout);
                }
                updateTimeout = setTimeout(() => {
                    updateDecorations(editor);
                }, 100);
            }
        })
    );

    // Listen to visible editors changes
    context.subscriptions.push(
        vscode.window.onDidChangeVisibleTextEditors(editors => {
            editors.forEach(editor => updateDecorations(editor));
        })
    );
}

/**
 * Update decoration types based on current configuration
 */
function updateDecorationTypes() {
    // Dispose old decoration types
    decorationTypes.forEach(decorationType => decorationType.dispose());
    decorationTypes.clear();

    const config = vscode.workspace.getConfiguration('customSyntaxHighlighter');
    const wordColorMappings = config.get('wordColorMappings', {});
    const fontWeight = config.get('fontWeight', 'bold');

    // Create new decoration types for each word-color mapping
    for (const [word, color] of Object.entries(wordColorMappings)) {
        const decorationType = vscode.window.createTextEditorDecorationType({
            color: color,
            fontWeight: fontWeight,
            // Optional: add other styling properties
            // textDecoration: 'underline',
            // backgroundColor: 'rgba(255, 153, 51, 0.1)'
        });
        decorationTypes.set(word, decorationType);
    }
}

/**
 * Update decorations for a specific editor
 * @param {vscode.TextEditor} editor
 */
function updateDecorations(editor) {
    if (!editor) {
        return;
    }

    const config = vscode.workspace.getConfiguration('customSyntaxHighlighter');
    const enabled = config.get('enabled', true);
    
    if (!enabled) {
        // Clear all decorations if disabled
        decorationTypes.forEach(decorationType => {
            editor.setDecorations(decorationType, []);
        });
        return;
    }

    const caseSensitive = config.get('caseSensitive', false);
    const matchWholeWord = config.get('matchWholeWord', true);
    const text = editor.document.getText();

    // For each word-color mapping, find all occurrences and apply decorations
    decorationTypes.forEach((decorationType, word) => {
        const ranges = findWordRanges(text, word, editor.document, caseSensitive, matchWholeWord);
        editor.setDecorations(decorationType, ranges);
    });
}

/**
 * Find all ranges of a word in the document
 * @param {string} text - Full document text
 * @param {string} word - Word to search for
 * @param {vscode.TextDocument} document
 * @param {boolean} caseSensitive
 * @param {boolean} matchWholeWord
 * @returns {vscode.Range[]}
 */
function findWordRanges(text, word, document, caseSensitive, matchWholeWord) {
    const ranges = [];
    
    // Build regex pattern
    let pattern = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // Escape special chars
    
    if (matchWholeWord) {
        pattern = `\\b${pattern}\\b`;
    }
    
    const flags = caseSensitive ? 'g' : 'gi';
    const regex = new RegExp(pattern, flags);
    
    let match;
    while ((match = regex.exec(text)) !== null) {
        const startPos = document.positionAt(match.index);
        const endPos = document.positionAt(match.index + match[0].length);
        const range = new vscode.Range(startPos, endPos);
        ranges.push(range);
    }
    
    return ranges;
}

/**
 * Update all visible editors
 */
function updateAllEditors() {
    vscode.window.visibleTextEditors.forEach(editor => {
        updateDecorations(editor);
    });
}

/**
 * Command: Add a new word-color mapping
 */
async function addWord() {
    const word = await vscode.window.showInputBox({
        prompt: 'Enter the word to highlight',
        placeHolder: 'e.g., function'
    });

    if (!word) {
        return;
    }

    const color = await vscode.window.showInputBox({
        prompt: 'Enter the color (hex code)',
        placeHolder: 'e.g., #ff9933',
        validateInput: (value) => {
            if (!/^#[0-9A-Fa-f]{6}$/.test(value)) {
                return 'Please enter a valid hex color (e.g., #ff9933)';
            }
            return null;
        }
    });

    if (!color) {
        return;
    }

    // Update configuration
    const config = vscode.workspace.getConfiguration('customSyntaxHighlighter');
    const mappings = config.get('wordColorMappings', {});
    mappings[word] = color;
    
    await config.update('wordColorMappings', mappings, vscode.ConfigurationTarget.Global);
    
    vscode.window.showInformationMessage(`Added highlighting for "${word}" with color ${color}`);
}

/**
 * Command: Remove a word-color mapping
 */
async function removeWord() {
    const config = vscode.workspace.getConfiguration('customSyntaxHighlighter');
    const mappings = config.get('wordColorMappings', {});
    const words = Object.keys(mappings);

    if (words.length === 0) {
        vscode.window.showInformationMessage('No words to remove');
        return;
    }

    const word = await vscode.window.showQuickPick(words, {
        placeHolder: 'Select a word to remove'
    });

    if (!word) {
        return;
    }

    delete mappings[word];
    await config.update('wordColorMappings', mappings, vscode.ConfigurationTarget.Global);
    
    vscode.window.showInformationMessage(`Removed highlighting for "${word}"`);
}

/**
 * Command: Toggle extension enabled/disabled
 */
async function toggleEnabled() {
    const config = vscode.workspace.getConfiguration('customSyntaxHighlighter');
    const enabled = config.get('enabled', true);
    
    await config.update('enabled', !enabled, vscode.ConfigurationTarget.Global);
    
    const status = !enabled ? 'enabled' : 'disabled';
    vscode.window.showInformationMessage(`Custom Syntax Highlighter ${status}`);
}

/**
 * Command: Refresh all decorations
 */
function refresh() {
    updateDecorationTypes();
    updateAllEditors();
    vscode.window.showInformationMessage('Custom highlighting refreshed');
}

/**
 * Command: List all word-color mappings
 */
function listWords() {
    const config = vscode.workspace.getConfiguration('customSyntaxHighlighter');
    const mappings = config.get('wordColorMappings', {});
    const words = Object.keys(mappings);

    if (words.length === 0) {
        vscode.window.showInformationMessage('No words configured');
        return;
    }

    const items = words.map(word => ({
        label: word,
        description: mappings[word],
        detail: `Color: ${mappings[word]}`
    }));

    vscode.window.showQuickPick(items, {
        placeHolder: 'Current word-color mappings'
    });
}

function deactivate() {
    // Dispose all decoration types
    decorationTypes.forEach(decorationType => decorationType.dispose());
    decorationTypes.clear();
    
    if (updateTimeout) {
        clearTimeout(updateTimeout);
    }
}

module.exports = {
    activate,
    deactivate
};
