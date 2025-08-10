import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CodeEditor from "@/components/ui/code-editor";

const defaultCode = `// Welcome to JS HERE Compiler!
// Try some JavaScript code below

function calculateArea(radius) {
  const pi = 3.14159;
  return pi * radius * radius;
}

const radius = 5;
const area = calculateArea(radius);

console.log(\`Circle area: \${area}\`);

// Click "Run Code" to execute!`;

const templates = [
  {
    title: 'Basic Function',
    icon: 'fas fa-function',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
    code: `function myFunction() {
  // Your code here
  console.log("Hello!");
}`
  },
  {
    title: 'Array Processing',
    icon: 'fas fa-list',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-600 dark:text-green-400',
    code: `const numbers = [1,2,3,4,5];
const doubled = numbers.map(
  n => n * 2
);
console.log(doubled);`
  },
  {
    title: 'DOM Manipulation',
    icon: 'fas fa-mouse-pointer',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-600 dark:text-purple-400',
    code: `// Create a button
const btn = document.createElement('button');
btn.textContent = 'Click me!';
btn.addEventListener('click', () => {
  alert('Button clicked!');
});
document.body.appendChild(btn);`
  }
];

export default function Compiler() {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState<string[]>([
    '> Circle area: 78.53975',
    '> Code executed successfully!'
  ]);
  const [mode, setMode] = useState('javascript');
  const [activeTab, setActiveTab] = useState('javascript');
  const [outputTab, setOutputTab] = useState('console');

  const runCode = () => {
    try {
      // Clear previous output
      const newOutput: string[] = [];
      
      // Override console.log to capture output
      const originalLog = console.log;
      console.log = (...args) => {
        newOutput.push('> ' + args.join(' '));
      };

      // Execute the code
      const func = new Function(code);
      func();

      // Restore original console.log
      console.log = originalLog;

      // Add success message
      newOutput.push(`> Code executed at ${new Date().toLocaleTimeString()}`);
      setOutput(newOutput);
    } catch (error) {
      setOutput([
        `> Error: ${error instanceof Error ? error.message : String(error)}`,
        `> Please check your code and try again.`
      ]);
    }
  };

  const loadTemplate = (templateCode: string) => {
    setCode(templateCode);
  };

  const clearCode = () => {
    setCode('// Start coding here...\n\n');
    setOutput([]);
  };

  const undoCode = () => {
    // Simple undo implementation
    setCode(defaultCode);
  };

  return (
    <section id="compiler" className="py-20 bg-slate-100 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Built-in JavaScript Compiler</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Write, test, and run JavaScript code instantly in your browser. Perfect for practicing and experimenting.
          </p>
        </div>

        {/* Code Editor Interface */}
        <Card className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-xl">
          {/* Editor Toolbar */}
          <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <span className="text-sm font-medium">JavaScript Playground</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <Select value={mode} onValueChange={setMode}>
                <SelectTrigger className="w-36 px-3 py-1 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="javascript">JavaScript</SelectItem>
                  <SelectItem value="html-css-js">HTML + CSS + JS</SelectItem>
                </SelectContent>
              </Select>
              <Button
                size="sm"
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors"
                onClick={runCode}
              >
                <i className="fas fa-play mr-2"></i>Run Code
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors"
              >
                <i className="fas fa-download mr-2"></i>Save
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors"
              >
                <i className="fas fa-share mr-2"></i>Share
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 min-h-96">
            {/* Code Input Area */}
            <div className="flex flex-col">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
                <TabsList className="w-full justify-start rounded-none border-b border-slate-200 dark:border-slate-700 bg-transparent p-0 h-auto">
                  <TabsTrigger 
                    value="javascript" 
                    className="data-[state=active]:bg-brand-50 data-[state=active]:dark:bg-brand-900/30 data-[state=active]:text-brand-600 data-[state=active]:dark:text-brand-400 data-[state=active]:border-b-2 data-[state=active]:border-brand-500 px-4 py-2 rounded-none"
                  >
                    JavaScript
                  </TabsTrigger>
                  <TabsTrigger 
                    value="html" 
                    className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 px-4 py-2"
                  >
                    HTML
                  </TabsTrigger>
                  <TabsTrigger 
                    value="css" 
                    className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 px-4 py-2"
                  >
                    CSS
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="javascript" className="flex-1 p-0 m-0">
                  <CodeEditor
                    value={code}
                    onChange={setCode}
                    language="javascript"
                    className="h-full"
                  />
                </TabsContent>
                <TabsContent value="html" className="flex-1 p-4 bg-slate-900 text-green-400 font-mono text-sm">
                  <div>{'<!-- HTML content will go here -->'}</div>
                </TabsContent>
                <TabsContent value="css" className="flex-1 p-4 bg-slate-900 text-green-400 font-mono text-sm">
                  <div>{'/* CSS content will go here */'}</div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Output Area */}
            <div className="flex flex-col border-l border-slate-200 dark:border-slate-700">
              <Tabs value={outputTab} onValueChange={setOutputTab} className="h-full flex flex-col">
                <TabsList className="w-full justify-start rounded-none border-b border-slate-200 dark:border-slate-700 bg-transparent p-0 h-auto">
                  <TabsTrigger 
                    value="console" 
                    className="data-[state=active]:bg-emerald-50 data-[state=active]:dark:bg-emerald-900/30 data-[state=active]:text-emerald-600 data-[state=active]:dark:text-emerald-400 data-[state=active]:border-b-2 data-[state=active]:border-emerald-500 px-4 py-2 rounded-none"
                  >
                    Console Output
                  </TabsTrigger>
                  <TabsTrigger 
                    value="preview" 
                    className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 px-4 py-2"
                  >
                    Preview
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="console" className="flex-1 p-4 bg-slate-900 font-mono text-sm m-0">
                  <div className="space-y-2">
                    {output.map((line, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className={`${line.includes('Error') ? 'text-red-400' : 'text-blue-400'}`}>
                          {line.includes('Error') ? '!' : '>'}
                        </span>
                        <span className={`${line.includes('Error') ? 'text-red-400' : 'text-green-400'}`}>
                          {line.substring(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="preview" className="flex-1 p-4 bg-white dark:bg-slate-900 m-0">
                  <div className="text-slate-500 dark:text-slate-400">
                    Preview area for HTML/CSS output
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={undoCode}
                  className="px-3 py-1 text-xs bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                >
                  <i className="fas fa-undo mr-1"></i>Undo
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="px-3 py-1 text-xs bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                >
                  <i className="fas fa-redo mr-1"></i>Redo
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={clearCode}
                  className="px-3 py-1 text-xs bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                >
                  <i className="fas fa-eraser mr-1"></i>Clear
                </Button>
              </div>
              
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Press <kbd className="px-1 bg-slate-200 dark:bg-slate-700 rounded">Ctrl+Enter</kbd> to run code
              </div>
            </div>
          </div>
        </Card>

        {/* Code Templates */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold mb-6 text-center">Quick Start Templates</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {templates.map((template, index) => (
              <Card 
                key={index} 
                className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white dark:bg-slate-900"
                onClick={() => loadTemplate(template.code)}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-10 h-10 ${template.bgColor} rounded-lg flex items-center justify-center mr-3`}>
                    <i className={`${template.icon} ${template.iconColor}`}></i>
                  </div>
                  <h4 className="font-semibold">{template.title}</h4>
                </div>
                <div className="font-mono text-xs bg-slate-100 dark:bg-slate-800 p-3 rounded-lg mb-3">
                  {template.code.split('\n').slice(0, 4).map((line, lineIndex) => (
                    <div key={lineIndex}>{line}</div>
                  ))}
                  {template.code.split('\n').length > 4 && <div>...</div>}
                </div>
                <Button
                  variant="ghost"
                  className="text-brand-600 dark:text-brand-400 text-sm font-medium hover:underline p-0 h-auto"
                >
                  Load Template
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
