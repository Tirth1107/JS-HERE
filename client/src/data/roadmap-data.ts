export const roadmapStages = [
  {
    level: 'Beginner',
    range: 'Stages 1-20',
    startNumber: 1,
    totalLessons: 20,
    icon: 'fas fa-seedling',
    lessons: [
      {
        title: 'Intro to JavaScript & Setup',
        description: 'console.log, basic setup'
      },
      {
        title: 'Variables (var, let, const)',
        description: 'Declaration & assignment'
      },
      {
        title: 'Data Types',
        description: 'strings, numbers, booleans'
      },
      {
        title: 'Basic Operators',
        description: '+, -, *, /, %, **'
      }
    ]
  },
  {
    level: 'Intermediate',
    range: 'Stages 21-40',
    startNumber: 21,
    totalLessons: 20,
    icon: 'fas fa-rocket',
    lessons: [
      {
        title: 'Template Literals',
        description: 'String interpolation with `${}`'
      },
      {
        title: 'Destructuring',
        description: 'Arrays & Objects extraction'
      },
      {
        title: 'Arrow Functions',
        description: 'ES6 syntax & this binding'
      },
      {
        title: 'Array Methods',
        description: 'map, filter, reduce, forEach'
      }
    ]
  },
  {
    level: 'Advanced',
    range: 'Stages 41-55',
    startNumber: 41,
    totalLessons: 15,
    icon: 'fas fa-crown',
    lessons: [
      {
        title: 'Async/Await',
        description: 'Modern asynchronous patterns'
      },
      {
        title: 'Web APIs',
        description: 'Geolocation, Canvas, etc.'
      },
      {
        title: 'Design Patterns',
        description: 'Module, Singleton, Observer'
      },
      {
        title: 'Full App Development',
        description: 'Building complete applications'
      }
    ]
  }
];

export const allRoadmapLessons = [
  // Beginner (1-20)
  { id: 1, title: 'Intro to JavaScript & Setup', level: 'Beginner' },
  { id: 2, title: 'Variables (var, let, const)', level: 'Beginner' },
  { id: 3, title: 'Data Types', level: 'Beginner' },
  { id: 4, title: 'Basic Operators (+, -, *, /, %, **)', level: 'Beginner' },
  { id: 5, title: 'Strings & String Methods', level: 'Beginner' },
  { id: 6, title: 'Numbers & Math Methods', level: 'Beginner' },
  { id: 7, title: 'Boolean Logic & Comparison Operators', level: 'Beginner' },
  { id: 8, title: 'If-Else Statements', level: 'Beginner' },
  { id: 9, title: 'Switch Statements', level: 'Beginner' },
  { id: 10, title: 'Loops (for, while, do...while)', level: 'Beginner' },
  { id: 11, title: 'Functions & Parameters', level: 'Beginner' },
  { id: 12, title: 'Scope (Local, Global, Block)', level: 'Beginner' },
  { id: 13, title: 'Arrays & Array Methods', level: 'Beginner' },
  { id: 14, title: 'Objects & Object Methods', level: 'Beginner' },
  { id: 15, title: 'Date & Time in JS', level: 'Beginner' },
  { id: 16, title: 'DOM Introduction', level: 'Beginner' },
  { id: 17, title: 'DOM Selectors', level: 'Beginner' },
  { id: 18, title: 'DOM Manipulation', level: 'Beginner' },
  { id: 19, title: 'Events (click, keydown, mouseover)', level: 'Beginner' },
  { id: 20, title: 'Form Handling', level: 'Beginner' },
  
  // Intermediate (21-40)
  { id: 21, title: 'Template Literals', level: 'Intermediate' },
  { id: 22, title: 'Destructuring Arrays & Objects', level: 'Intermediate' },
  { id: 23, title: 'Spread & Rest Operators', level: 'Intermediate' },
  { id: 24, title: 'ES6 Arrow Functions', level: 'Intermediate' },
  { id: 25, title: 'Default Parameters', level: 'Intermediate' },
  { id: 26, title: 'Array Iteration (forEach, map, filter)', level: 'Intermediate' },
  { id: 27, title: 'JSON Basics', level: 'Intermediate' },
  { id: 28, title: 'Local Storage & Session Storage', level: 'Intermediate' },
  { id: 29, title: 'Error Handling (try...catch)', level: 'Intermediate' },
  { id: 30, title: 'Regular Expressions (RegEx)', level: 'Intermediate' },
  { id: 31, title: 'Timers (setTimeout, setInterval)', level: 'Intermediate' },
  { id: 32, title: 'Modular JavaScript (import/export)', level: 'Intermediate' },
  { id: 33, title: 'Event Delegation', level: 'Intermediate' },
  { id: 34, title: 'Class & Object-Oriented JavaScript', level: 'Intermediate' },
  { id: 35, title: 'Inheritance & Prototypes', level: 'Intermediate' },
  { id: 36, title: 'This Keyword', level: 'Intermediate' },
  { id: 37, title: 'Closures', level: 'Intermediate' },
  { id: 38, title: 'Call, Apply, Bind', level: 'Intermediate' },
  { id: 39, title: 'Fetch API (Basics)', level: 'Intermediate' },
  { id: 40, title: 'Promises', level: 'Intermediate' },
  
  // Advanced (41-55)
  { id: 41, title: 'Async/Await', level: 'Advanced' },
  { id: 42, title: 'Advanced DOM Manipulation', level: 'Advanced' },
  { id: 43, title: 'Web APIs (Geolocation, Clipboard, etc.)', level: 'Advanced' },
  { id: 44, title: 'Canvas API', level: 'Advanced' },
  { id: 45, title: 'Drag & Drop API', level: 'Advanced' },
  { id: 46, title: 'Intersection Observer', level: 'Advanced' },
  { id: 47, title: 'Mutation Observer', level: 'Advanced' },
  { id: 48, title: 'Web Workers', level: 'Advanced' },
  { id: 49, title: 'Service Workers (Offline Basics)', level: 'Advanced' },
  { id: 50, title: 'Performance Optimization in JS', level: 'Advanced' },
  { id: 51, title: 'ES2020+ Features', level: 'Advanced' },
  { id: 52, title: 'Data Structures in JS', level: 'Advanced' },
  { id: 53, title: 'Algorithms in JS', level: 'Advanced' },
  { id: 54, title: 'Design Patterns', level: 'Advanced' },
  { id: 55, title: 'Building a Full App with Pure JS', level: 'Advanced' }
];
