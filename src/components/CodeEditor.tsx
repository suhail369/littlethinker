import CodeMirror, { EditorView, Decoration, type Extension } from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { StateField, RangeSetBuilder } from '@codemirror/state';
import { useMemo } from 'react';

const errorLineTheme = EditorView.baseTheme({
  '.cm-error-line': { backgroundColor: 'rgba(244, 63, 94, 0.14)' },
});

function errorLineField(line: number | null): Extension {
  return StateField.define({
    create(state) {
      const b = new RangeSetBuilder<Decoration>();
      if (line && line >= 1 && line <= state.doc.lines) {
        const l = state.doc.line(line);
        b.add(l.from, l.from, Decoration.line({ class: 'cm-error-line' }));
      }
      return b.finish();
    },
    update(value, tr) {
      return tr.docChanged ? Decoration.none : value;
    },
    provide: (f) => EditorView.decorations.from(f),
  });
}

/** Python code editor (CodeMirror) with syntax highlighting and an error-line marker. */
export default function CodeEditor({
  value,
  onChange,
  height,
  errorLine,
  readOnly,
}: {
  value: string;
  onChange?: (v: string) => void;
  height?: string;
  errorLine?: number | null;
  readOnly?: boolean;
}) {
  const extensions = useMemo(() => [python(), errorLineTheme, errorLineField(errorLine ?? null), EditorView.lineWrapping], [errorLine]);
  return (
    <CodeMirror
      value={value}
      onChange={onChange}
      height={height}
      extensions={extensions}
      readOnly={readOnly}
      basicSetup={{ lineNumbers: true, foldGutter: false, highlightActiveLine: true, autocompletion: false, indentOnInput: true, tabSize: 4 }}
      aria-label="Python code editor"
    />
  );
}
