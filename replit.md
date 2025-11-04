# SEO Meta Tag Analyzer

## Overview

An SEO Meta Tag Analyzer that allows users to analyze and optimize website meta tags with instant previews. The application fetches meta tags from any URL and displays how the site appears in Google search results and on social media platforms (Facebook, LinkedIn, Discord, Twitter). It provides a comprehensive SEO health score with actionable recommendations for improving meta tag optimization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (single-page application)

**UI Component System**
- Shadcn UI (New York style) with Radix UI primitives for accessible components
- Tailwind CSS for utility-first styling with custom design tokens
- Apple Human Interface Guidelines design philosophy emphasizing clarity, hierarchy, and generous whitespace

**State Management**
- TanStack Query (React Query) for server state management, caching, and data fetching
- React Hook Form with Zod for form validation and type-safe schema validation
- Local component state using React hooks

**Styling Approach**
- Custom CSS variables for theming with light/dark mode support
- Design tokens defined in `index.css` for colors, spacing, and elevation
- Hover and active state utilities (`hover-elevate`, `active-elevate-2`) for interactive feedback
- Custom border radius system (9px/6px/3px) and shadow system

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- Custom Vite middleware integration for development with HMR
- Request/response logging middleware for API monitoring

**API Design**
- RESTful endpoint: `POST /api/analyze` for URL analysis
- Schema validation using Zod for type-safe request/response handling
- Centralized error handling

**Web Scraping**
- Axios for HTTP requests with custom User-Agent and timeout configuration
- Cheerio for HTML parsing and meta tag extraction
- Extracts standard SEO tags (title, description, canonical, robots, viewport, charset)
- Extracts Open Graph tags for social media previews
- Extracts Twitter Card tags for Twitter-specific previews

### Data Storage Solutions

**Current Implementation**
- In-memory storage (`MemStorage` class in `server/storage.ts`)
- No persistent database currently configured

**Database Configuration Present**
- Drizzle ORM configured for PostgreSQL (via `@neondatabase/serverless`)
- Schema file location: `shared/schema.ts`
- Migration configuration in `drizzle.config.ts`
- Database commands: `db:push` for schema migrations
- Note: Database is configured but not actively used; application is stateless

### Authentication and Authorization

No authentication or authorization mechanisms are currently implemented. The application is fully public and open-access.

### Key Architectural Patterns

**Monorepo Structure**
- `/client` - Frontend React application
- `/server` - Express backend server
- `/shared` - Shared types and schemas (Zod schemas for runtime validation)
- Centralized TypeScript configuration with path aliases (@/, @shared/)

**Type Safety**
- End-to-end type safety using Zod schemas
- Shared type definitions between client and server via `@shared/schema`
- TypeScript strict mode enabled

**Component Organization**
- UI components in `/client/src/components/ui` (Shadcn components)
- Feature components in `/client/src/components/seo` (domain-specific)
- Page components in `/client/src/pages`

**SEO Analysis Workflow**
1. User submits URL via form with validation
2. POST request to `/api/analyze` endpoint
3. Server fetches HTML content via Axios
4. Cheerio parses HTML and extracts meta tags
5. Validated SEO data returned to client
6. Client renders multiple preview cards (Google, Open Graph, Twitter)
7. Validation feedback generated with SEO health score

## External Dependencies

### Third-Party Services
- **None currently integrated** - The application operates independently without external API dependencies

### Core Libraries

**Frontend**
- `@tanstack/react-query` - Server state management and caching
- `@radix-ui/*` - Accessible UI component primitives
- `react-hook-form` - Form state management
- `@hookform/resolvers` - Form validation adapters
- `zod` - Runtime type validation and schema definition
- `wouter` - Lightweight routing
- `axios` - HTTP client for API requests
- `date-fns` - Date formatting utilities
- `lucide-react` - Icon library
- `tailwind-merge` & `clsx` - Utility for merging Tailwind classes

**Backend**
- `express` - Web server framework
- `axios` - HTTP client for fetching URLs
- `cheerio` - HTML parsing and DOM manipulation
- `@neondatabase/serverless` - PostgreSQL client (configured but unused)
- `drizzle-orm` - ORM for database operations (configured but unused)

**Development Tools**
- `vite` - Build tool and dev server
- `@vitejs/plugin-react` - React plugin for Vite
- `typescript` - Type checking
- `tailwindcss` - CSS framework
- `esbuild` - JavaScript bundler for production server build
- `tsx` - TypeScript execution for development
- `@replit/*` - Replit-specific development plugins (cartographer, dev-banner, runtime-error-modal)

### Database
- PostgreSQL via Neon serverless (configured in `drizzle.config.ts` but not actively used)
- Connection managed via `DATABASE_URL` environment variable