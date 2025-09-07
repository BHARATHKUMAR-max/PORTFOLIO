# Portfolio Application

## Overview

This is a modern, interactive portfolio website built as a full-stack application. The frontend features a stunning 3D-animated portfolio with sections for hero, about, skills, projects, and contact, while the backend provides API endpoints for handling contact form submissions. The application showcases advanced web technologies including Three.js animations, motion effects, and a comprehensive UI component library.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming
- **UI Components**: Comprehensive Shadcn/UI component library with Radix UI primitives
- **Animations**: Framer Motion for smooth page transitions and component animations
- **3D Graphics**: Three.js with React Three Fiber for interactive 3D elements (star fields, particle systems, tech orbits)
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript throughout the entire codebase
- **API Design**: RESTful endpoints with structured error handling and logging middleware
- **Data Storage**: In-memory storage implementation with interface for easy database migration
- **Database Ready**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Validation**: Zod schemas shared between frontend and backend for consistent validation

### Design System
- **Theme**: Dark mode portfolio theme with purple/cyan accent colors
- **Typography**: Inter font family with multiple weight variants
- **Components**: Glass-morphism effects, gradient backgrounds, and magnetic hover interactions
- **Icons**: Font Awesome and Lucide React icons
- **Responsive**: Mobile-first design with adaptive layouts

### Data Layer
- **Database Schema**: PostgreSQL tables for users and contacts with proper constraints
- **ORM**: Drizzle ORM with type-safe queries and migrations
- **Validation**: Shared Zod schemas between client and server
- **Storage Interface**: Abstracted storage layer allowing easy switching between in-memory and database storage

### Development Environment
- **Development Server**: Vite with HMR and React Fast Refresh
- **Production Build**: Optimized bundle with code splitting and asset optimization
- **Path Aliases**: Configured for clean imports (@/ for client, @shared for shared code)
- **Error Handling**: Runtime error overlay in development with proper error boundaries

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management and caching

### UI and Animation Libraries
- **@radix-ui/***: Comprehensive set of unstyled, accessible UI primitives
- **framer-motion**: Production-ready motion library for React
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers and abstractions for React Three Fiber

### Styling and Design
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant management for components
- **clsx**: Utility for constructing className strings conditionally

### Form and Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation
- **drizzle-zod**: Integration between Drizzle ORM and Zod

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling (conditional)

### Routing and Navigation
- **wouter**: Minimalist routing for React applications

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **embla-carousel-react**: Carousel component for React
- **cmdk**: Command palette component
- **nanoid**: URL-safe unique string ID generator