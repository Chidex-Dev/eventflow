# EventFlow

## Overview

EventFlow is a modern event management platform that streamlines event organization through automation and intuitive design. The application provides comprehensive tools for event creation, guest management, photo sharing, RSVP tracking, and floor plan design. Built with a focus on user experience, EventFlow eliminates the need for guests to create accounts or download apps while offering event organizers powerful management capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing
- **Build System**: Vite for fast development and optimized production builds
- **State Management**: TanStack React Query for server state management and caching
- **Styling**: Tailwind CSS with a custom design system based on shadcn/ui components
- **Design System**: Custom component library built on Radix UI primitives for accessibility

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL session store
- **API Design**: RESTful API structure with centralized error handling

### Data Storage Solutions
- **Primary Database**: PostgreSQL for persistent data storage
- **ORM**: Drizzle ORM with schema-first approach for type safety
- **Session Storage**: PostgreSQL-based session store using connect-pg-simple
- **Development Storage**: In-memory storage implementation for development/testing

### Authentication and Authorization
- **Session-based Authentication**: Server-side sessions with PostgreSQL persistence
- **User Management**: Username/password authentication with secure password handling
- **Guest Access**: No authentication required for guest interactions (photo uploads, RSVP)

### Frontend Patterns
- **Component Architecture**: Modular component design with clear separation of concerns
- **Theming**: Dynamic theme switching (light/dark/system) with CSS custom properties
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Accessibility**: Built on Radix UI primitives ensuring WCAG compliance

### Development Workflow
- **Type Safety**: End-to-end TypeScript with shared types between client and server
- **Hot Reload**: Vite's fast HMR for instant development feedback
- **Path Aliases**: Organized imports with @/ for client code and @shared/ for shared utilities
- **Error Handling**: Runtime error overlay in development with graceful production fallbacks

### Design Philosophy
- **Reference-Based Design**: Inspired by Linear, Notion, and Figma for productivity-focused UX
- **Geometric Aesthetics**: Clean geometric patterns and technical precision
- **Performance-First**: Optimized for fast loading and smooth interactions
- **Automation Focus**: Smart defaults and intelligent workflow automation

## External Dependencies

### Database Services
- **Neon Database**: PostgreSQL hosting via @neondatabase/serverless for production
- **Drizzle Kit**: Database migration and schema management tools

### UI and Design
- **Radix UI**: Complete set of accessible component primitives
- **Lucide React**: Modern icon library with consistent design
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **shadcn/ui**: Pre-built component system based on Radix UI

### Development Tools
- **Vite**: Frontend build tool with fast HMR and optimized production builds
- **TSX**: TypeScript execution for Node.js development
- **ESBuild**: JavaScript bundler for production server builds

### Form and Validation
- **React Hook Form**: Performant form library with TypeScript support
- **Zod**: Schema validation with TypeScript integration via Drizzle Zod

### Payment Processing
- **Stripe**: Payment processing for premium features and print marketplace
- **Stripe React Components**: Pre-built UI components for payment flows

### Fonts and Assets
- **Google Fonts**: Inter for UI text and JetBrains Mono for technical elements
- **Generated Assets**: AI-generated images for testimonials and dashboard mockups