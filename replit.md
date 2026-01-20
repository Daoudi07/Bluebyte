# Okay Centre Auto - Garage Website

## Overview

A production-ready single-page website for "Okay Centre Auto," a professional automotive garage located in Port-de-Bouc, France. The site is designed to convert visitors into customers through a modern, responsive landing page with French language content. It features service listings, customer reviews, contact forms, and an AI-powered chatbot widget for lead generation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for scroll reveals and transitions
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack React Query for server state

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript (ES Modules)
- **API Pattern**: RESTful endpoints defined in shared routes
- **Build Tool**: esbuild for server, Vite for client

### Data Storage
- **Database**: PostgreSQL (via DATABASE_URL environment variable)
- **ORM**: Drizzle ORM with Zod integration for type-safe schemas
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Drizzle Kit for database migrations (`npm run db:push`)

### Design System
- **Color Palette**: Navy blue (#0F172A) for headers, Orange (#F97316) for CTAs, White for content
- **Typography**: Inter (body) and Montserrat (headings) from Google Fonts
- **Theme**: Industrial professional automotive aesthetic with high contrast for accessibility
- **Component Style**: shadcn/ui "new-york" style with CSS variables

### Project Structure
```
client/           # React frontend application
  src/
    components/   # Reusable UI components
    pages/        # Page components (Home, 404)
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  routes.ts       # API endpoint definitions
  storage.ts      # Database operations
  db.ts           # Database connection
shared/           # Shared types and schemas
  schema.ts       # Drizzle table definitions
  routes.ts       # API route contracts with Zod
```

### Build Configuration
- **Development**: `npm run dev` - runs tsx with Vite dev server
- **Production**: `npm run build` - compiles server with esbuild, client with Vite
- **Type Checking**: `npm run check` - TypeScript compilation check

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Frontend Libraries
- **@tanstack/react-query**: Async state management and data fetching
- **framer-motion**: Animation library for scroll effects
- **react-hook-form**: Form state and validation
- **@hookform/resolvers**: Zod resolver for form validation
- **wouter**: Lightweight client-side routing

### UI Framework
- **Radix UI**: Headless component primitives (dialog, dropdown, toast, etc.)
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **lucide-react**: Icon library

### Backend Libraries
- **express**: Web server framework
- **drizzle-orm**: TypeScript ORM for PostgreSQL
- **drizzle-zod**: Zod schema generation from Drizzle tables
- **zod**: Schema validation

### Development Tools
- **Vite**: Frontend build tool with HMR
- **esbuild**: Fast JavaScript bundler for server
- **tsx**: TypeScript execution for development
- **drizzle-kit**: Database migration tooling