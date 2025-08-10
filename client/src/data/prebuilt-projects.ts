export const preBuiltProjectsData = [
  {
    title: 'Calculator App',
    html: `<div class="calculator">
  <div class="display">
    <input type="text" id="display" readonly>
  </div>
  <div class="buttons">
    <button onclick="clearDisplay()" class="operator">C</button>
    <button onclick="deleteLast()" class="operator">⌫</button>
    <button onclick="appendToDisplay('/')" class="operator">÷</button>
    <button onclick="appendToDisplay('*')" class="operator">×</button>
    
    <button onclick="appendToDisplay('7')">7</button>
    <button onclick="appendToDisplay('8')">8</button>
    <button onclick="appendToDisplay('9')">9</button>
    <button onclick="appendToDisplay('-')" class="operator">-</button>
    
    <button onclick="appendToDisplay('4')">4</button>
    <button onclick="appendToDisplay('5')">5</button>
    <button onclick="appendToDisplay('6')">6</button>
    <button onclick="appendToDisplay('+')" class="operator">+</button>
    
    <button onclick="appendToDisplay('1')">1</button>
    <button onclick="appendToDisplay('2')">2</button>
    <button onclick="appendToDisplay('3')">3</button>
    <button onclick="calculate()" class="equals" rowspan="2">=</button>
    
    <button onclick="appendToDisplay('0')" class="zero">0</button>
    <button onclick="appendToDisplay('.')">.</button>
  </div>
</div>`,
    css: `body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}

.calculator {
  background: white;
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  width: 300px;
}

.display {
  margin-bottom: 20px;
}

#display {
  width: 100%;
  height: 60px;
  font-size: 24px;
  text-align: right;
  border: none;
  background: #f8f9fa;
  border-radius: 10px;
  padding: 0 15px;
  box-sizing: border-box;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  height: 60px;
  border: none;
  border-radius: 10px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  background: #f8f9fa;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

.operator {
  background: #007bff !important;
  color: white;
}

.equals {
  background: #28a745 !important;
  color: white;
  grid-row: span 2;
}

.zero {
  grid-column: span 2;
}`,
    js: `let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let previousInput = '';

function appendToDisplay(value) {
  if (value === '+' || value === '-' || value === '*' || value === '/') {
    if (currentInput !== '') {
      if (previousInput !== '' && operator !== '') {
        calculate();
      }
      operator = value;
      previousInput = currentInput;
      currentInput = '';
    }
  } else {
    currentInput += value;
  }
  updateDisplay();
}

function updateDisplay() {
  if (currentInput !== '') {
    display.value = currentInput;
  } else if (operator !== '') {
    display.value = previousInput + ' ' + operator + ' ';
  }
}

function calculate() {
  if (previousInput !== '' && currentInput !== '' && operator !== '') {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    switch (operator) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '*':
        result = prev * current;
        break;
      case '/':
        result = prev / current;
        break;
      default:
        return;
    }
    
    display.value = result;
    currentInput = result.toString();
    operator = '';
    previousInput = '';
  }
}

function clearDisplay() {
  display.value = '';
  currentInput = '';
  operator = '';
  previousInput = '';
}

function deleteLast() {
  if (currentInput !== '') {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  }
}`
  },
  {
    title: 'To-Do List',
    html: `<div class="todo-container">
  <h1>📝 My To-Do List</h1>
  <div class="input-container">
    <input type="text" id="taskInput" placeholder="Add a new task..." onkeypress="handleKeyPress(event)">
    <button onclick="addTask()">Add Task</button>
  </div>
  <div class="filter-buttons">
    <button onclick="filterTasks('all')" class="active">All</button>
    <button onclick="filterTasks('active')">Active</button>
    <button onclick="filterTasks('completed')">Completed</button>
  </div>
  <ul id="taskList"></ul>
  <div class="task-counter">
    <span id="taskCount">0 tasks remaining</span>
    <button onclick="clearCompleted()">Clear Completed</button>
  </div>
</div>`,
    css: `body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #74b9ff, #0984e3);
  margin: 0;
  padding: 20px;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.todo-container {
  background: white;
  border-radius: 15px;
  padding: 30px;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}

h1 {
  text-align: center;
  color: #2d3436;
  margin-bottom: 30px;
}

.input-container {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

#taskInput {
  flex: 1;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
}

#taskInput:focus {
  outline: none;
  border-color: #74b9ff;
}

button {
  padding: 12px 20px;
  background: #74b9ff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

button:hover {
  background: #0984e3;
}

.filter-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  justify-content: center;
}

.filter-buttons button {
  background: #ddd;
  color: #2d3436;
  padding: 8px 16px;
}

.filter-buttons button.active {
  background: #74b9ff;
  color: white;
}

#taskList {
  list-style: none;
  padding: 0;
  margin: 0 0 20px 0;
}

.task-item {
  display: flex;
  align-items: center;
  padding: 15px;
  border: 1px solid #eee;
  border-radius: 8px;
  margin-bottom: 10px;
  background: #f8f9fa;
  transition: all 0.2s;
}

.task-item:hover {
  background: #e9ecef;
}

.task-item.completed {
  opacity: 0.6;
  text-decoration: line-through;
}

.task-item input[type="checkbox"] {
  margin-right: 15px;
  transform: scale(1.2);
}

.task-text {
  flex: 1;
  font-size: 16px;
}

.delete-btn {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 12px;
}

.delete-btn:hover {
  background: #c0392b;
}

.task-counter {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #636e72;
  font-size: 14px;
}

.task-counter button {
  background: #e74c3c;
  padding: 8px 15px;
  font-size: 12px;
}`,
    js: `let tasks = [];
let currentFilter = 'all';

function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();
  
  if (taskText !== '') {
    const task = {
      id: Date.now(),
      text: taskText,
      completed: false
    };
    
    tasks.push(task);
    input.value = '';
    renderTasks();
    updateTaskCounter();
  }
}

function handleKeyPress(event) {
  if (event.key === 'Enter') {
    addTask();
  }
}

function toggleTask(id) {
  tasks = tasks.map(task => 
    task.id === id ? {...task, completed: !task.completed} : task
  );
  renderTasks();
  updateTaskCounter();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
  updateTaskCounter();
}

function filterTasks(filter) {
  currentFilter = filter;
  
  // Update active button
  document.querySelectorAll('.filter-buttons button').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById('taskList');
  let filteredTasks = tasks;
  
  if (currentFilter === 'active') {
    filteredTasks = tasks.filter(task => !task.completed);
  } else if (currentFilter === 'completed') {
    filteredTasks = tasks.filter(task => task.completed);
  }
  
  taskList.innerHTML = filteredTasks.map(task => '<li class="task-item ' + (task.completed ? 'completed' : '') + '">' +
    '<input type="checkbox" ' + (task.completed ? 'checked' : '') + ' onchange="toggleTask(' + task.id + ')">' +
    '<span class="task-text">' + task.text + '</span>' +
    '<button class="delete-btn" onclick="deleteTask(' + task.id + ')">Delete</button>' +
    '</li>').join('');
}

function updateTaskCounter() {
  const activeTasks = tasks.filter(task => !task.completed).length;
  document.getElementById('taskCount').textContent = 
    activeTasks + ' task' + (activeTasks !== 1 ? 's' : '') + ' remaining';
}

function clearCompleted() {
  tasks = tasks.filter(task => !task.completed);
  renderTasks();
  updateTaskCounter();
}

// Initialize
renderTasks();
updateTaskCounter();`
  },
  {
    title: 'Digital Clock',
    html: `<div class="clock-container">
  <div class="clock">
    <div class="time" id="time">00:00:00</div>
    <div class="date" id="date">Loading...</div>
    <div class="controls">
      <button onclick="toggleFormat()" id="formatBtn">24H</button>
      <button onclick="toggleTheme()" id="themeBtn">🌙</button>
    </div>
  </div>
  <div class="timezone-selector">
    <label for="timezone">Timezone:</label>
    <select id="timezone" onchange="changeTimezone()">
      <option value="America/New_York">New York</option>
      <option value="America/Los_Angeles">Los Angeles</option>
      <option value="Europe/London">London</option>
      <option value="Europe/Paris">Paris</option>
      <option value="Asia/Tokyo">Tokyo</option>
      <option value="Asia/Shanghai">Shanghai</option>
      <option value="Australia/Sydney">Sydney</option>
    </select>
  </div>
</div>`,
    css: `body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  color: white;
  transition: all 0.3s ease;
}

body.light {
  background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
  color: #2d3436;
}

.clock-container {
  text-align: center;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 40px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}

.clock {
  margin-bottom: 30px;
}

.time {
  font-size: 4rem;
  font-weight: 300;
  margin-bottom: 10px;
  font-family: 'Courier New', monospace;
  text-shadow: 0 2px 10px rgba(0,0,0,0.3);
}

.date {
  font-size: 1.5rem;
  opacity: 0.8;
  margin-bottom: 30px;
}

.controls {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-bottom: 20px;
}

.controls button {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
}

.controls button:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.timezone-selector {
  display: flex;
  align-items: center;
  gap: 15px;
  justify-content: center;
}

#timezone {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  padding: 10px 15px;
  border-radius: 10px;
  backdrop-filter: blur(10px);
  cursor: pointer;
}

#timezone option {
  background: #2d3436;
  color: white;
}

@media (max-width: 768px) {
  .time {
    font-size: 2.5rem;
  }
  
  .date {
    font-size: 1.2rem;
  }
  
  .clock-container {
    padding: 20px;
    margin: 20px;
  }
}`,
    js: `let is24Hour = true;
let currentTimezone = 'America/New_York';

function updateClock() {
  const now = new Date();
  
  // Format time based on timezone and 12/24 hour preference
  const timeOptions = {
    timeZone: currentTimezone,
    hour12: !is24Hour,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };
  
  const dateOptions = {
    timeZone: currentTimezone,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };
  
  const timeString = now.toLocaleTimeString('en-US', timeOptions);
  const dateString = now.toLocaleDateString('en-US', dateOptions);
  
  document.getElementById('time').textContent = timeString;
  document.getElementById('date').textContent = dateString;
}

function toggleFormat() {
  is24Hour = !is24Hour;
  const btn = document.getElementById('formatBtn');
  btn.textContent = is24Hour ? '24H' : '12H';
  updateClock();
}

function toggleTheme() {
  document.body.classList.toggle('light');
  const btn = document.getElementById('themeBtn');
  btn.textContent = document.body.classList.contains('light') ? '🌞' : '🌙';
}

function changeTimezone() {
  const select = document.getElementById('timezone');
  currentTimezone = select.value;
  updateClock();
}

// Update clock every second
setInterval(updateClock, 1000);

// Initialize clock
updateClock();

// Set default timezone to user's local timezone if available
if (Intl.DateTimeFormat().resolvedOptions().timeZone) {
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const timezoneSelect = document.getElementById('timezone');
  
  // Check if user's timezone is in our list
  for (let option of timezoneSelect.options) {
    if (option.value === userTimezone) {
      timezoneSelect.value = userTimezone;
      currentTimezone = userTimezone;
      break;
    }
  }
}`
  },
  {
    title: 'Weather App',
    html: `<div class="weather-container">
  <div class="search-box">
    <input type="text" id="cityInput" placeholder="Enter city name..." onkeypress="handleKeyPress(event)">
    <button onclick="searchWeather()">🔍</button>
  </div>
  
  <div class="weather-card" id="weatherCard" style="display: none;">
    <div class="weather-header">
      <h2 id="cityName">City Name</h2>
      <p id="date">Date</p>
    </div>
    
    <div class="weather-main">
      <div class="temperature">
        <span id="temp">--°</span>
        <div class="temp-toggle">
          <button onclick="toggleUnit()" id="unitBtn">°F</button>
        </div>
      </div>
      <div class="weather-icon">
        <span id="weatherIcon">☀️</span>
        <p id="description">Description</p>
      </div>
    </div>
    
    <div class="weather-details">
      <div class="detail-item">
        <span class="label">Feels like</span>
        <span id="feelsLike">--°</span>
      </div>
      <div class="detail-item">
        <span class="label">Humidity</span>
        <span id="humidity">--%</span>
      </div>
      <div class="detail-item">
        <span class="label">Wind Speed</span>
        <span id="windSpeed">-- mph</span>
      </div>
      <div class="detail-item">
        <span class="label">Pressure</span>
        <span id="pressure">-- hPa</span>
      </div>
    </div>
  </div>
  
  <div class="error-message" id="errorMessage" style="display: none;">
    City not found. Please try again.
  </div>
</div>`,
    css: `body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #74b9ff, #0984e3);
  margin: 0;
  padding: 20px;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.weather-container {
  width: 100%;
  max-width: 400px;
}

.search-box {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

#cityInput {
  flex: 1;
  padding: 15px;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  background: rgba(255, 255, 255, 0.9);
}

#cityInput:focus {
  outline: none;
  background: white;
}

.search-box button {
  padding: 15px 20px;
  border: none;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.9);
  cursor: pointer;
  font-size: 16px;
  transition: all 0.2s;
}

.search-box button:hover {
  background: white;
  transform: translateY(-2px);
}

.weather-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 30px;
  backdrop-filter: blur(10px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  color: #2d3436;
}

.weather-header {
  text-align: center;
  margin-bottom: 30px;
}

.weather-header h2 {
  margin: 0;
  font-size: 24px;
  color: #2d3436;
}

.weather-header p {
  margin: 5px 0 0 0;
  color: #636e72;
  font-size: 14px;
}

.weather-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.temperature {
  display: flex;
  align-items: center;
  gap: 15px;
}

#temp {
  font-size: 3rem;
  font-weight: 300;
  color: #2d3436;
}

.temp-toggle button {
  background: #74b9ff;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 12px;
}

.weather-icon {
  text-align: center;
}

#weatherIcon {
  font-size: 3rem;
  display: block;
  margin-bottom: 10px;
}

#description {
  margin: 0;
  color: #636e72;
  font-size: 14px;
  text-transform: capitalize;
}

.weather-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: rgba(116, 185, 255, 0.1);
  border-radius: 10px;
}

.label {
  color: #636e72;
  font-size: 14px;
}

.error-message {
  background: rgba(231, 76, 60, 0.9);
  color: white;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  margin-top: 20px;
}

@media (max-width: 480px) {
  .weather-main {
    flex-direction: column;
    gap: 20px;
  }
  
  .weather-details {
    grid-template-columns: 1fr;
  }
}`,
    js: `let isCelsius = true;
let currentWeatherData = null;

// Mock weather data (in a real app, you'd use an API like OpenWeatherMap)
const mockWeatherData = {
  'new york': {
    city: 'New York',
    country: 'US',
    temp: 22,
    feelsLike: 25,
    humidity: 65,
    windSpeed: 12,
    pressure: 1013,
    description: 'partly cloudy',
    icon: '⛅'
  },
  'london': {
    city: 'London',
    country: 'UK',
    temp: 18,
    feelsLike: 16,
    humidity: 78,
    windSpeed: 8,
    pressure: 1015,
    description: 'light rain',
    icon: '🌧️'
  },
  'tokyo': {
    city: 'Tokyo',
    country: 'JP',
    temp: 28,
    feelsLike: 32,
    humidity: 72,
    windSpeed: 6,
    pressure: 1008,
    description: 'sunny',
    icon: '☀️'
  },
  'paris': {
    city: 'Paris',
    country: 'FR',
    temp: 20,
    feelsLike: 19,
    humidity: 68,
    windSpeed: 10,
    pressure: 1016,
    description: 'clear sky',
    icon: '🌤️'
  },
  'sydney': {
    city: 'Sydney',
    country: 'AU',
    temp: 24,
    feelsLike: 26,
    humidity: 60,
    windSpeed: 15,
    pressure: 1018,
    description: 'few clouds',
    icon: '🌥️'
  }
};

function searchWeather() {
  const cityInput = document.getElementById('cityInput');
  const cityName = cityInput.value.trim().toLowerCase();
  
  if (cityName === '') return;
  
  const weatherData = mockWeatherData[cityName];
  
  if (weatherData) {
    currentWeatherData = weatherData;
    displayWeather(weatherData);
    hideError();
  } else {
    showError();
    hideWeather();
  }
}

function displayWeather(data) {
  document.getElementById('cityName').textContent = data.city + ', ' + data.country;
  document.getElementById('date').textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  updateTemperatures(data);
  
  document.getElementById('humidity').textContent = data.humidity + '%';
  document.getElementById('windSpeed').textContent = data.windSpeed + ' mph';
  document.getElementById('pressure').textContent = data.pressure + ' hPa';
  document.getElementById('description').textContent = data.description;
  document.getElementById('weatherIcon').textContent = data.icon;
  
  document.getElementById('weatherCard').style.display = 'block';
}

function updateTemperatures(data) {
  const temp = isCelsius ? data.temp : celsiusToFahrenheit(data.temp);
  const feelsLike = isCelsius ? data.feelsLike : celsiusToFahrenheit(data.feelsLike);
  const unit = isCelsius ? '°C' : '°F';
  
  document.getElementById('temp').textContent = Math.round(temp) + unit;
  document.getElementById('feelsLike').textContent = Math.round(feelsLike) + unit;
}

function toggleUnit() {
  isCelsius = !isCelsius;
  const unitBtn = document.getElementById('unitBtn');
  unitBtn.textContent = isCelsius ? '°F' : '°C';
  
  if (currentWeatherData) {
    updateTemperatures(currentWeatherData);
  }
}

function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}

function showError() {
  document.getElementById('errorMessage').style.display = 'block';
}

function hideError() {
  document.getElementById('errorMessage').style.display = 'none';
}

function hideWeather() {
  document.getElementById('weatherCard').style.display = 'none';
}

function handleKeyPress(event) {
  if (event.key === 'Enter') {
    searchWeather();
  }
}

// Default weather for demo
setTimeout(() => {
  document.getElementById('cityInput').value = 'New York';
  searchWeather();
}, 500);`
  }
];