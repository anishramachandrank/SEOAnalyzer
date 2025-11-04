# SEO Meta Tag Analyzer

## Overview
An interactive web application that analyzes website SEO meta tags and displays beautiful previews of how pages appear on Google and social media platforms. Built with a stunning Apple-inspired design featuring clean typography, smooth animations, and an intuitive user interface.

## Purpose
Help website owners, developers, and SEO professionals optimize their meta tags by providing:
- Real-time analysis of any website's SEO implementation
- Visual previews of Google search results
- Social media card previews (Open Graph and Twitter)
- Detailed feedback on SEO best practices
- Health score with actionable recommendations

## Current State
**Production-ready** - All features implemented and tested successfully.

## Recent Changes
- 2024-11-04: Initial implementation with complete SEO analysis functionality
  - Frontend: Apple-style UI with React, TanStack Query, Shadcn components
  - Backend: Express API endpoint with Cheerio for HTML parsing
  - Comprehensive validation and error handling
  - End-to-end testing completed successfully

## Project Architecture

### Frontend Stack
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **State Management**: TanStack Query (React Query)
- **UI Components**: Shadcn UI with Radix primitives
- **Styling**: Tailwind CSS with Apple-inspired design tokens
- **Form Handling**: React Hook Form with Zod validation

### Backend Stack
- **Server**: Express.js
- **HTML Parsing**: Cheerio
- **HTTP Client**: Axios
- **Validation**: Zod schemas

### Key Features
1. **URL Analysis**
   - POST /api/analyze endpoint
   - Fetches and parses website HTML
   - Extracts all SEO-relevant meta tags

2. **SEO Validation**
   - Health score calculation (0-100%)
   - Character count validation for titles and descriptions
   - Best practice recommendations
   - Color-coded status indicators (optimal, warning, missing)

3. **Preview Cards**
   - Google Search: Replica of Google's search result appearance
   - Open Graph: Facebook, LinkedIn, Discord preview
   - Twitter Card: X (Twitter) preview with multiple formats

4. **Meta Tags Display**
   - Essential tags (title, description, canonical)
   - Technical tags (robots, viewport, charset)
   - Open Graph tags (og:title, og:description, og:image, etc.)
   - Twitter Card tags (twitter:card, twitter:title, etc.)

### Design System
- **Color Scheme**: Neutral grays with blue primary accent
- **Typography**: SF Pro-inspired system fonts (Inter fallback)
- **Spacing**: Consistent 8px grid system
- **Components**: Card-based layouts with subtle shadows
- **Interactions**: Smooth transitions (200-300ms ease-in-out)
- **States**: Beautiful loading skeletons, error banners, empty states

## File Structure

### Core Application Files
- `client/src/pages/home.tsx` - Main page with URL input and results display
- `server/routes.ts` - API endpoint for SEO analysis
- `shared/schema.ts` - TypeScript types and Zod schemas

### SEO Components
- `client/src/components/seo/google-preview.tsx` - Google search result preview
- `client/src/components/seo/social-previews.tsx` - Open Graph and Twitter previews
- `client/src/components/seo/meta-tags-display.tsx` - Detailed meta tags breakdown
- `client/src/components/seo/validation-feedback.tsx` - SEO health score and recommendations
- `client/src/components/seo/results-skeleton.tsx` - Loading state skeletons

### Configuration
- `design_guidelines.md` - Comprehensive Apple-style design specifications
- `tailwind.config.ts` - Tailwind CSS configuration with design tokens
- `client/index.html` - HTML entry point with SEO meta tags

## API Documentation

### POST /api/analyze
Analyzes a website's SEO meta tags.

**Request Body:**
```json
{
  "url": "https://example.com"
}
```

**Response:** SEOAnalysis object
```json
{
  "url": "https://example.com",
  "title": "Example Page",
  "description": "Page description",
  "canonical": "https://example.com",
  "robots": "index, follow",
  "viewport": "width=device-width, initial-scale=1",
  "charset": "UTF-8",
  "ogTitle": "Example Page",
  "ogDescription": "Page description",
  "ogImage": "https://example.com/image.jpg",
  "twitterCard": "summary_large_image",
  ...
}
```

**Error Responses:**
- 400: Invalid URL or unreachable website
- 404: Website not found
- 500: Server error or analysis failed

## Usage

### Running the Application
The application runs automatically via the "Start application" workflow which executes `npm run dev`. This starts both the Express backend (port 5000) and Vite frontend development server.

### Analyzing a Website
1. Enter any website URL (e.g., https://example.com) in the search input
2. Click the "Analyze" button
3. View the results:
   - SEO Health Score with recommendations
   - Google Search Preview
   - Social Media Previews (Open Graph and Twitter)
   - Detailed Meta Tags breakdown

### User Preferences
- **Design Style**: Apple-inspired minimalist aesthetic
- **Color Palette**: Neutral with blue accents
- **Typography**: SF Pro-style system fonts
- **Layout**: Clean, spacious, card-based

## Dependencies

### Production
- axios: HTTP client for fetching external websites
- cheerio: HTML parsing and meta tag extraction
- @tanstack/react-query: Data fetching and state management
- wouter: Lightweight routing
- zod: Schema validation
- react-hook-form: Form handling
- @radix-ui/*: Accessible component primitives
- lucide-react: Icon library

### Development
- vite: Fast build tool
- typescript: Type safety
- tailwindcss: Utility-first CSS
- drizzle-orm: (template dependency, not actively used)

## Future Enhancements (Optional Roadmap)
1. **History Feature**: Save and compare multiple analyzed URLs
2. **Export Reports**: PDF export of SEO analysis results
3. **Structured Data**: Schema.org/JSON-LD detection and validation
4. **Image Analysis**: og:image dimension and file size validation
5. **Comparison Mode**: Side-by-side analysis of multiple URLs
6. **Rate Limiting**: API usage throttling and monitoring
7. **Batch Analysis**: Analyze multiple URLs from a sitemap

## Technical Notes

### State Management
- Uses TanStack Query mutations for POST requests
- Local state stores analysis results
- Automatic stale data clearing on new mutations or errors
- Proper error boundary with user-friendly messages

### Error Handling
- Client-side URL validation with Zod
- Server-side network error differentiation (DNS, timeout, 404, 5xx)
- User-friendly error messages
- Graceful degradation

### Performance
- Lazy loading of components
- Optimized re-renders with proper React patterns
- Fast HTML parsing with Cheerio
- 10-second timeout for external requests

### Accessibility
- Semantic HTML throughout
- ARIA labels on interactive elements
- Keyboard navigation support
- Sufficient color contrast (WCAG compliant)
- Screen reader friendly

## Project Status
✅ MVP Complete and Production-Ready
✅ All end-to-end tests passing
✅ Architect approved
✅ Apple design guidelines implemented
✅ Responsive across all screen sizes
✅ Comprehensive error handling
✅ Beautiful loading and empty states
