# JS HERE - JavaScript Learning Platform

## Overview

JS HERE is a comprehensive web-based JavaScript learning platform designed to take users from beginner to professional level. The application provides a structured roadmap with 55 learning stages, 100 hands-on project ideas, a searchable syntax reference library, and a built-in code compiler for practice. Built with modern web technologies, it focuses exclusively on pure JavaScript education without frameworks or backend dependencies for the core learning experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui design system for consistent, accessible components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript throughout the entire stack
- **Development Server**: Custom Vite integration for seamless full-stack development
- **API Structure**: RESTful endpoints with `/api` prefix, currently minimal with placeholder routes
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development

### Database Design
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: PostgreSQL schema with user management tables
- **Migration System**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL integration

### Component Architecture
- **Design System**: Custom theme provider with light/dark mode support
- **Responsive Design**: Mobile-first approach with breakpoint-aware components
- **Accessibility**: WCAG compliant components using Radix UI primitives
- **Code Editor**: Custom syntax-highlighted editor component for the compiler feature

### Data Management
- **Content Structure**: Static data files for roadmap stages, project ideas, and syntax examples
- **Progress Tracking**: Client-side state management for learning progress
- **Search Functionality**: Real-time filtering and searching across syntax library and projects

### Development Workflow
- **Type Safety**: Strict TypeScript configuration across client, server, and shared modules
- **Path Aliases**: Configured import aliases for clean code organization
- **Development Tools**: Hot module replacement, error overlay, and development-specific tooling

## External Dependencies

### UI and Styling
- **Radix UI**: Complete set of accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide Icons**: Icon library for consistent visual elements
- **Font Awesome**: Additional icon set for specialized symbols
- **Google Fonts**: Inter font family for typography

### Development and Build
- **Vite**: Build tool and development server
- **esbuild**: Fast bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit
- **Neon Database**: Serverless PostgreSQL database service
- **Drizzle Kit**: Database migration and management tools

### Forms and Validation
- **React Hook Form**: Form state management
- **Zod**: Schema validation library
- **Hookform Resolvers**: Integration between React Hook Form and Zod

### State Management
- **TanStack Query**: Server state management and caching
- **React Context**: Client-side state management for theme and UI state

### Development Environment
- **Replit Integration**: Platform-specific development tools and runtime error handling
- **TypeScript**: Static type checking and enhanced developer experience
- **ESM Modules**: Modern JavaScript module system throughout

The architecture prioritizes developer experience, type safety, and educational content delivery while maintaining a clean separation between the learning platform interface and the underlying technical implementation.