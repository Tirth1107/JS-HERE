export const syntaxCategories = [
  {
    title: 'Variables',
    icon: 'fas fa-cube',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-600 dark:text-blue-400',
    examples: [
      {
        title: 'Variable Declaration (let)',
        description: 'Block-scoped variable that can be reassigned',
        code: 'let name = "JavaScript";'
      },
      {
        title: 'Constant Declaration',
        description: 'Block-scoped constant that cannot be reassigned',
        code: 'const PI = 3.14159;'
      },
      {
        title: 'Variable Declaration (var)',
        description: 'Function-scoped variable (legacy syntax)',
        code: 'var age = 25;'
      }
    ]
  },
  {
    title: 'Functions',
    icon: 'fas fa-function',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-600 dark:text-purple-400',
    examples: [
      {
        title: 'Function Declaration',
        description: 'Named function that\'s hoisted',
        code: `function greet(name) {\n  return \`Hello, \${name}!\`;\n}`
      },
      {
        title: 'Arrow Function',
        description: 'ES6 concise function syntax',
        code: 'const add = (a, b) => a + b;'
      },
      {
        title: 'Function Expression',
        description: 'Anonymous function assigned to variable',
        code: `const multiply = function(x, y) {\n  return x * y;\n};`
      }
    ]
  },
  {
    title: 'Arrays',
    icon: 'fas fa-list',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-600 dark:text-green-400',
    examples: [
      {
        title: 'Array Creation',
        description: 'Create array with literal syntax',
        code: 'const fruits = [\'apple\', \'banana\'];'
      },
      {
        title: 'Array Map Method',
        description: 'Transform each element and return new array',
        code: 'fruits.map(fruit => fruit.toUpperCase())'
      },
      {
        title: 'Array Filter Method',
        description: 'Return elements that pass test condition',
        code: 'fruits.filter(fruit => fruit.length > 5)'
      }
    ]
  }
];

export const interactiveExample = {
  comment: '// Array destructuring example',
  code: `<span class="text-blue-400">const</span> numbers = [<span class="text-purple-400">1</span>, <span class="text-purple-400">2</span>, <span class="text-purple-400">3</span>, <span class="text-purple-400">4</span>, <span class="text-purple-400">5</span>];
<span class="text-blue-400">const</span> [first, second, ...rest] = numbers;

console.<span class="text-yellow-400">log</span>(first);  <span class="text-gray-400">// 1</span>
console.<span class="text-yellow-400">log</span>(second); <span class="text-gray-400">// 2</span>
console.<span class="text-yellow-400">log</span>(rest);   <span class="text-gray-400">// [3, 4, 5]</span>`,
  explanations: [
    {
      title: 'Destructuring Assignment',
      description: 'Extract values from arrays into distinct variables'
    },
    {
      title: 'Rest Operator (...)',
      description: 'Collect remaining elements into new array'
    },
    {
      title: 'Pattern Matching',
      description: 'Position-based assignment from left to right'
    }
  ]
};

export const allSyntaxExamples = [
  // Variables
  { 
    category: 'Variables', 
    title: 'let declaration',
    code: 'let message = "Hello World";',
    description: 'Declares a block-scoped variable'
  },
  { 
    category: 'Variables', 
    title: 'const declaration',
    code: 'const MAX_SIZE = 100;',
    description: 'Declares a constant that cannot be reassigned'
  },
  { 
    category: 'Variables', 
    title: 'var declaration',
    code: 'var count = 0;',
    description: 'Declares a function-scoped variable (legacy)'
  },

  // Functions
  { 
    category: 'Functions', 
    title: 'Function Declaration',
    code: 'function calculateSum(a, b) {\n  return a + b;\n}',
    description: 'Named function that is hoisted'
  },
  { 
    category: 'Functions', 
    title: 'Arrow Function',
    code: 'const square = x => x * x;',
    description: 'Concise function syntax introduced in ES6'
  },
  { 
    category: 'Functions', 
    title: 'Method Definition',
    code: 'const obj = {\n  greet() { return "Hello!"; }\n};',
    description: 'Function defined as object method'
  },

  // Arrays
  { 
    category: 'Arrays', 
    title: 'Array Literal',
    code: 'const colors = ["red", "green", "blue"];',
    description: 'Create array using literal syntax'
  },
  { 
    category: 'Arrays', 
    title: 'Array.push()',
    code: 'colors.push("yellow");',
    description: 'Add element to end of array'
  },
  { 
    category: 'Arrays', 
    title: 'Array.map()',
    code: 'const doubled = numbers.map(x => x * 2);',
    description: 'Transform each element and create new array'
  },

  // Objects
  { 
    category: 'Objects', 
    title: 'Object Literal',
    code: 'const person = { name: "John", age: 30 };',
    description: 'Create object using literal syntax'
  },
  { 
    category: 'Objects', 
    title: 'Property Access',
    code: 'console.log(person.name);',
    description: 'Access object property using dot notation'
  },
  { 
    category: 'Objects', 
    title: 'Bracket Notation',
    code: 'console.log(person["age"]);',
    description: 'Access object property using bracket notation'
  },

  // DOM
  { 
    category: 'DOM', 
    title: 'getElementById',
    code: 'const element = document.getElementById("myId");',
    description: 'Select element by its ID attribute'
  },
  { 
    category: 'DOM', 
    title: 'querySelector',
    code: 'const element = document.querySelector(".myClass");',
    description: 'Select first element matching CSS selector'
  },
  { 
    category: 'DOM', 
    title: 'addEventListener',
    code: 'element.addEventListener("click", handleClick);',
    description: 'Attach event listener to element'
  },

  // Events
  { 
    category: 'Events', 
    title: 'Click Event',
    code: 'button.onclick = () => console.log("Clicked!");',
    description: 'Handle click events on elements'
  },
  { 
    category: 'Events', 
    title: 'Event Object',
    code: 'function handleClick(event) {\n  event.preventDefault();\n}',
    description: 'Access event object in event handlers'
  },

  // Promises
  { 
    category: 'Promises', 
    title: 'Promise Creation',
    code: 'const promise = new Promise((resolve, reject) => {\n  // async operation\n});',
    description: 'Create a new Promise for async operations'
  },
  { 
    category: 'Promises', 
    title: 'Promise.then()',
    code: 'promise.then(result => console.log(result));',
    description: 'Handle successful promise resolution'
  },
  { 
    category: 'Promises', 
    title: 'Promise.catch()',
    code: 'promise.catch(error => console.error(error));',
    description: 'Handle promise rejection'
  },

  // Async/Await
  { 
    category: 'Async', 
    title: 'Async Function',
    code: 'async function fetchData() {\n  // async operations\n}',
    description: 'Declare asynchronous function'
  },
  { 
    category: 'Async', 
    title: 'Await Expression',
    code: 'const result = await fetchData();',
    description: 'Wait for promise resolution'
  },
  { 
    category: 'Async', 
    title: 'Try/Catch with Async',
    code: 'try {\n  const data = await fetchAPI();\n} catch (error) {\n  console.error(error);\n}',
    description: 'Error handling with async/await'
  }
];
