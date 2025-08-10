import { useEffect, useRef } from "react";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: string;
  className?: string;
}

export default function CodeEditor({ value, onChange, language = "javascript", className = "" }: CodeEditorProps) {
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    updateLineNumbers();
  }, [value]);

  const updateLineNumbers = () => {
    if (lineNumbersRef.current) {
      const lines = value.split('\n').length;
      const lineNumbers = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
      lineNumbersRef.current.textContent = lineNumbers;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newValue = value.substring(0, start) + '  ' + value.substring(end);
      onChange(newValue);
      
      // Reset cursor position
      setTimeout(() => {
        if (editorRef.current) {
          editorRef.current.selectionStart = editorRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }

    if (e.ctrlKey && e.key === 'Enter') {
      // Trigger run code event
      const runButton = document.querySelector('[data-run-code]') as HTMLButtonElement;
      if (runButton) {
        runButton.click();
      }
    }
  };

  return (
    <div className={`flex-1 bg-slate-900 font-mono text-sm relative overflow-hidden ${className}`}>
      <div className="flex h-full">
        {/* Line Numbers */}
        <div
          ref={lineNumbersRef}
          className="text-slate-500 select-none px-4 py-4 whitespace-pre text-right min-w-[3rem] border-r border-slate-700 bg-slate-800"
          style={{ lineHeight: '1.5' }}
        >
          1
        </div>
        
        {/* Code Input */}
        <textarea
          ref={editorRef}
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="flex-1 p-4 bg-transparent text-green-400 resize-none outline-none font-mono"
          style={{ 
            lineHeight: '1.5',
            fontFamily: 'var(--font-mono)',
            tabSize: 2
          }}
          spellCheck={false}
          placeholder="// Start coding here..."
        />
      </div>
    </div>
  );
}
