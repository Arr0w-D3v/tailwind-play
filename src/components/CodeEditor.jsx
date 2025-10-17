import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';

/**
 * Composant CodeEditor
 * Éditeur de code HTML avec coloration syntaxique
 *
 * @param {string} value - Le code HTML actuel
 * @param {function} onChange - Fonction appelée quand le code change
 */
const CodeEditor = ({ value, onChange }) => {
  return (
    <div className="border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-semibold flex items-center gap-2">
        <span className="text-green-400">●</span>
        <span className="text-yellow-400">●</span>
        <span className="text-red-400">●</span>
        <span className="ml-2">index.html</span>
      </div>
      <CodeMirror
        value={value}
        height="300px"
        theme="dark"
        extensions={[html()]}
        onChange={onChange}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          highlightSpecialChars: true,
          foldGutter: true,
          drawSelection: true,
          dropCursor: true,
          allowMultipleSelections: true,
          indentOnInput: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: true,
          highlightActiveLine: true,
          highlightSelectionMatches: true,
        }}
        className="text-sm"
      />
    </div>
  );
};

export default CodeEditor;
