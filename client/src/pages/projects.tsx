import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, Code, Play, Eye, Lightbulb } from "lucide-react";
import { preBuiltProjectsData } from "@/data/prebuilt-projects";

interface ProjectIdea {
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  features: string[];
  tags: string[];
}

// Project ideas data
const projectIdeas: ProjectIdea[] = [
  {
    title: "Personal Portfolio Website",
    description: "Create a responsive portfolio showcasing your projects and skills with smooth animations and modern design.",
    difficulty: "Beginner",
    features: ["Responsive design", "Smooth scrolling", "Project showcase", "Contact form"],
    tags: ["HTML", "CSS", "JavaScript", "Responsive"]
  },
  {
    title: "Expense Tracker App",
    description: "Build a comprehensive expense tracking application with categories, charts, and budget management.",
    difficulty: "Intermediate",
    features: ["Add/edit expenses", "Category management", "Charts and analytics", "Budget tracking"],
    tags: ["Local Storage", "Charts", "Forms", "Data Management"]
  },
  {
    title: "Real-time Chat Application",
    description: "Develop a real-time chat app with multiple rooms, user authentication, and message history.",
    difficulty: "Advanced",
    features: ["Real-time messaging", "Multiple chat rooms", "User authentication", "Message history"],
    tags: ["WebSockets", "Authentication", "Real-time", "Database"]
  },
  {
    title: "Recipe Finder",
    description: "Create an app that searches for recipes based on available ingredients with filtering options.",
    difficulty: "Intermediate",
    features: ["Ingredient search", "Recipe filtering", "Favorite recipes", "Nutrition info"],
    tags: ["API Integration", "Search", "Filtering", "Local Storage"]
  },
  {
    title: "Password Generator",
    description: "Build a secure password generator with customizable options and strength indicator.",
    difficulty: "Beginner",
    features: ["Customizable length", "Character options", "Strength meter", "Copy to clipboard"],
    tags: ["Security", "Random Generation", "Validation", "Clipboard API"]
  },
  {
    title: "Kanban Board",
    description: "Develop a drag-and-drop Kanban board for project management with multiple boards and tasks.",
    difficulty: "Advanced",
    features: ["Drag and drop", "Multiple boards", "Task management", "Progress tracking"],
    tags: ["Drag & Drop", "State Management", "Local Storage", "UI/UX"]
  },
  {
    title: "Music Player",
    description: "Create a feature-rich music player with playlists, visualizations, and audio controls.",
    difficulty: "Intermediate",
    features: ["Audio playback", "Playlist management", "Audio visualizer", "Shuffle/repeat"],
    tags: ["Audio API", "File Handling", "Visualizations", "Media Controls"]
  },
  {
    title: "Quiz Application",
    description: "Build an interactive quiz app with multiple categories, timers, and score tracking.",
    difficulty: "Beginner",
    features: ["Multiple choice questions", "Timer functionality", "Score calculation", "Results display"],
    tags: ["JSON Data", "Timers", "State Management", "Interactive UI"]
  },
  {
    title: "Cryptocurrency Tracker",
    description: "Develop a crypto price tracker with real-time updates, charts, and portfolio management.",
    difficulty: "Advanced",
    features: ["Real-time prices", "Price charts", "Portfolio tracking", "Price alerts"],
    tags: ["API Integration", "Real-time Data", "Charts", "Notifications"]
  },
  {
    title: "Image Gallery",
    description: "Create a responsive image gallery with filters, lightbox view, and upload functionality.",
    difficulty: "Intermediate",
    features: ["Image upload", "Filtering options", "Lightbox view", "Grid layout"],
    tags: ["File Upload", "Image Processing", "Responsive Design", "Filtering"]
  }
];

// Built-in JavaScript Compiler Component
function JavaScriptCompiler() {
  const [html, setHtml] = useState('<h1>Hello, World!</h1>\n<p>Start coding here...</p>');
  const [css, setCss] = useState('body {\n  font-family: Arial, sans-serif;\n  padding: 20px;\n  background: #f0f0f0;\n}\n\nh1 {\n  color: #333;\n}');
  const [js, setJs] = useState('console.log("Welcome to JS HERE Compiler!");\n\n// Your JavaScript code here\ndocument.querySelector("h1").addEventListener("click", function() {\n  alert("Hello from JavaScript!");\n});');
  const [output, setOutput] = useState('');

  const runCode = () => {
    try {
      // Clear previous output
      setOutput('');
      
      // Create a complete HTML document
      const fullHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>${css}</style>
        </head>
        <body>
          ${html}
          <script>
            // Capture console.log output
            const originalLog = console.log;
            console.log = function(...args) {
              window.parent.postMessage({
                type: 'console',
                message: args.join(' ')
              }, '*');
              originalLog.apply(console, args);
            };
            
            try {
              ${js}
            } catch (error) {
              window.parent.postMessage({
                type: 'error',
                message: error.toString()
              }, '*');
            }
          </script>
        </body>
        </html>
      `;

      // Create blob URL for the iframe
      const blob = new Blob([fullHTML], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      
      // Update iframe
      const iframe = document.getElementById('preview-iframe') as HTMLIFrameElement;
      if (iframe) {
        iframe.src = url;
      }

      // Clean up the blob URL after a short delay
      setTimeout(() => URL.revokeObjectURL(url), 1000);

    } catch (error) {
      setOutput(`Error: ${error}`);
    }
  };

  // Listen for messages from iframe (console output)
  useState(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'console') {
        setOutput(prev => prev + event.data.message + '\n');
      } else if (event.data.type === 'error') {
        setOutput(prev => prev + 'Error: ' + event.data.message + '\n');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">JavaScript Compiler</h2>
        <Button onClick={runCode} className="bg-green-600 hover:bg-green-700">
          <Play className="mr-2 h-4 w-4" />
          Run Code
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Code Editors */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              HTML
            </label>
            <textarea
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              className="w-full h-32 p-3 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
              placeholder="Enter your HTML code here..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              CSS
            </label>
            <textarea
              value={css}
              onChange={(e) => setCss(e.target.value)}
              className="w-full h-32 p-3 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
              placeholder="Enter your CSS code here..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              JavaScript
            </label>
            <textarea
              value={js}
              onChange={(e) => setJs(e.target.value)}
              className="w-full h-32 p-3 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
              placeholder="Enter your JavaScript code here..."
            />
          </div>
        </div>

        {/* Preview and Output */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Preview
            </label>
            <iframe
              id="preview-iframe"
              className="w-full h-64 border border-gray-300 dark:border-gray-600 rounded-lg bg-white"
              title="Code Preview"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Console Output
            </label>
            <div className="w-full h-32 p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900 font-mono text-sm overflow-auto">
              <pre className="text-gray-900 dark:text-white whitespace-pre-wrap">{output || 'Console output will appear here...'}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreBuiltProjectCard({ project, onViewCode }: { project: any; onViewCode: () => void }) {
  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{project.title}</span>
          <Button variant="outline" size="sm" onClick={onViewCode}>
            <Eye className="mr-2 h-4 w-4" />
            View Code
          </Button>
        </CardTitle>
        <CardDescription>
          Interactive {project.title.toLowerCase()} with full source code
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div 
            className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-900"
            dangerouslySetInnerHTML={{ __html: project.html.substring(0, 200) + (project.html.length > 200 ? '...' : '') }}
          />
          <div className="flex gap-2">
            <Badge variant="secondary">HTML</Badge>
            <Badge variant="secondary">CSS</Badge>
            <Badge variant="secondary">JavaScript</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProjectIdeaCard({ project }: { project: ProjectIdea }) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{project.title}</span>
          <Badge className={getDifficultyColor(project.difficulty)}>
            {project.difficulty}
          </Badge>
        </CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">Key Features:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-400">
              {project.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);

  const filteredProjectIdeas = projectIdeas.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredPreBuiltProjects = preBuiltProjectsData.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewCode = (project: any) => {
    setSelectedProject(project);
    setIsCodeModalOpen(true);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 pt-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            JavaScript Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore our collection of interactive projects and get inspired with 100+ project ideas
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <Tabs defaultValue="prebuilt" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            <TabsTrigger value="prebuilt" className="flex items-center gap-2">
              <Code className="h-4 w-4" />
              Pre-built
            </TabsTrigger>
            <TabsTrigger value="ideas" className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              Ideas
            </TabsTrigger>
            <TabsTrigger value="compiler" className="flex items-center gap-2">
              <Play className="h-4 w-4" />
              Compiler
            </TabsTrigger>
          </TabsList>

          <TabsContent value="prebuilt" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Interactive Pre-built Projects
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Complete projects with full source code to learn and modify
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPreBuiltProjects.map((project, index) => (
                <PreBuiltProjectCard
                  key={index}
                  project={project}
                  onViewCode={() => handleViewCode(project)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="ideas" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Project Ideas for Practice
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {filteredProjectIdeas.length} carefully curated project ideas to enhance your skills
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjectIdeas.map((project, index) => (
                <ProjectIdeaCard key={index} project={project} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="compiler">
            <JavaScriptCompiler />
          </TabsContent>
        </Tabs>

        {/* Code Modal */}
        {isCodeModalOpen && selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedProject.title} - Source Code
                </h3>
                <Button
                  variant="outline"
                  onClick={() => setIsCodeModalOpen(false)}
                >
                  Close
                </Button>
              </div>
              
              <Tabs defaultValue="html" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="html">HTML</TabsTrigger>
                  <TabsTrigger value="css">CSS</TabsTrigger>
                  <TabsTrigger value="js">JavaScript</TabsTrigger>
                </TabsList>
                
                <TabsContent value="html">
                  <div className="relative">
                    <Button
                      variant="outline"
                      size="sm"
                      className="absolute top-2 right-2 z-10"
                      onClick={() => copyToClipboard(selectedProject.html)}
                    >
                      Copy
                    </Button>
                    <ScrollArea className="h-96">
                      <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg text-sm overflow-x-auto">
                        <code>{selectedProject.html}</code>
                      </pre>
                    </ScrollArea>
                  </div>
                </TabsContent>
                
                <TabsContent value="css">
                  <div className="relative">
                    <Button
                      variant="outline"
                      size="sm"
                      className="absolute top-2 right-2 z-10"
                      onClick={() => copyToClipboard(selectedProject.css)}
                    >
                      Copy
                    </Button>
                    <ScrollArea className="h-96">
                      <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg text-sm overflow-x-auto">
                        <code>{selectedProject.css}</code>
                      </pre>
                    </ScrollArea>
                  </div>
                </TabsContent>
                
                <TabsContent value="js">
                  <div className="relative">
                    <Button
                      variant="outline"
                      size="sm"
                      className="absolute top-2 right-2 z-10"
                      onClick={() => copyToClipboard(selectedProject.js)}
                    >
                      Copy
                    </Button>
                    <ScrollArea className="h-96">
                      <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg text-sm overflow-x-auto">
                        <code>{selectedProject.js}</code>
                      </pre>
                    </ScrollArea>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}