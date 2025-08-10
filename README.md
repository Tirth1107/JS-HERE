# JS HERE - JavaScript Learning Platform

**By UpSocial**

A comprehensive web-based JavaScript learning platform designed to take users from beginner to professional level. Built with modern web technologies and focused on hands-on learning through interactive projects.

## Features

### 🚀 Interactive Learning Experience
- **55-Stage Learning Roadmap**: Structured progression from Beginner → Intermediate → Advanced
- **25+ Pre-built Interactive Projects**: Complete working projects with full source code
- **100+ Project Ideas**: Categorized by difficulty with detailed descriptions and features
- **Built-in JavaScript Compiler**: Real-time code editor with HTML/CSS preview and console output

### 🎯 Key Components
- **Roadmap Section**: Step-by-step JavaScript learning path
- **Projects Library**: Searchable collection of projects and ideas
- **Syntax Reference**: Comprehensive JavaScript syntax examples
- **Live Compiler**: Practice coding with instant feedback

### 💻 Featured Pre-built Projects
- Calculator App with advanced operations
- Interactive To-Do List with filtering
- Digital Clock with multiple timezones
- Weather App with location-based data
- And many more!

## Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **Routing**: Wouter (lightweight React router)
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **State Management**: TanStack Query

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database (optional for basic features)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/js-here-learning-platform.git
cd js-here-learning-platform
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials if using PostgreSQL
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:5000](http://localhost:5000) in your browser

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application pages
│   │   ├── data/           # Static data (projects, roadmap)
│   │   └── hooks/          # Custom React hooks
├── server/                 # Express backend
├── shared/                 # Shared TypeScript schemas
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## About UpSocial

JS HERE is created by UpSocial, dedicated to making programming education accessible and engaging for everyone.

---

**Start your JavaScript journey today with JS HERE!**