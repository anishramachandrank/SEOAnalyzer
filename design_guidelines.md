# SEO Meta Tag Analyzer - Design Guidelines

## Design Approach
**Selected System:** Apple Human Interface Guidelines with iOS/macOS design patterns  
**Justification:** The user explicitly requested "Apple style." This utility-focused SEO tool benefits from Apple's emphasis on clarity, hierarchy, and information density while maintaining visual elegance.

**Core Principles:**
- Clarity through hierarchy and generous whitespace
- Depth through layering (cards, shadows, glassmorphism)
- Purposeful motion (subtle, meaningful transitions)
- Content-first approach with sophisticated restraint

---

## Typography System

**Primary Font:** SF Pro Display (via Google Fonts: 'Inter' as closest alternative, or system fonts)

**Type Scale:**
- Hero/Page Title: text-4xl md:text-5xl, font-bold (48-60px)
- Section Headers: text-2xl md:text-3xl, font-semibold (30-36px)
- Card Titles: text-xl font-semibold (20px)
- Body/Labels: text-base font-medium (16px)
- Metadata/Details: text-sm font-normal (14px)
- Captions/Hints: text-xs (12px)

**Hierarchy Rules:**
- Use font-weight to establish hierarchy (normal → medium → semibold → bold)
- Maintain consistent line-height: leading-tight for headings, leading-relaxed for body
- Letter-spacing: -tracking-tight for large headings, tracking-normal for body

---

## Layout & Spacing System

**Spacing Units:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 24  
**Common patterns:**
- Component padding: p-6 or p-8
- Section margins: mb-8 or mb-12
- Element gaps: gap-4 or gap-6
- Container max-width: max-w-6xl (1152px)

**Grid System:**
- Single-column layout on mobile
- Two-column layout for preview cards on tablet/desktop (md:grid-cols-2)
- Three-column for validation badges (grid-cols-3)

**Vertical Rhythm:**
- Page padding: py-8 md:py-12
- Section spacing: space-y-8 or space-y-12
- Card internal spacing: p-6 with space-y-4 for content

---

## Component Library

### 1. Header/Navigation
- Clean top bar with subtle border or shadow
- App logo/title on left (text-2xl font-bold)
- Minimal, no distracting elements
- Sticky positioning on scroll

### 2. URL Input Section
**Layout:** Centered hero-style section with max-w-3xl
**Components:**
- Large input field (h-14) with rounded-xl corners
- Placeholder: "Enter website URL (e.g., https://example.com)"
- Primary action button attached to input (inline or below on mobile)
- Loading state: Skeleton shimmer effect inside input
- Error state: Subtle red border with inline error message below

### 3. Results Container
**Structure:** Card-based layout with glassmorphic treatment
- Outer container: rounded-2xl with subtle shadow
- Background: Translucent white/frosted glass effect
- Border: 1px subtle stroke

### 4. Meta Tags Display Section
**Layout:** Organized into logical groups with clear dividers

**Tag Categories:**
1. **Essential Tags** (Title, Description, Canonical)
   - Each tag as a row with label + value + status indicator
   - Monospace font for URLs/technical values
   
2. **Technical Tags** (Robots, Viewport, Charset)
   - Grid layout (2 columns on desktop)
   
3. **Open Graph Tags** (og:title, og:description, og:image)
   - List with preview thumbnails for images

**Visual Pattern:**
- Label: text-sm font-medium, muted
- Value: text-base font-normal, prominent
- Status badges: Rounded-full pills (8px padding) with icons

### 5. Preview Cards

**Google Search Preview:**
- Replica of Google's search result card
- Blue hyperlink title (text-xl)
- Green URL breadcrumb (text-sm)
- Gray description snippet (text-sm)
- Contained in rounded-lg card with border

**Social Media Previews:**
Two cards side-by-side (single column on mobile):

**Open Graph Card (Facebook/LinkedIn):**
- Large preview image area (16:9 aspect ratio)
- Title, description, and domain below image
- Border and shadow matching real social cards

**Twitter Card:**
- Summary card with small square image (left) + text (right)
- Or large card with full-width image depending on twitter:card type
- Match Twitter's actual card styling

### 6. Validation Feedback System

**Status Indicators:**
- **Optimal:** Checkmark icon, success treatment
- **Warning:** Alert icon, warning treatment  
- **Missing:** X icon, error treatment

**Feedback Display:**
- Accordion/expandable sections for each category
- Summary bar showing counts (e.g., "8/10 tags implemented")
- Best practice recommendations as bulleted lists
- Character count indicators for titles/descriptions with visual meter

### 7. Comparison Panel (Optional Enhancement)
- Side-by-side view showing "Current" vs "Recommended"
- Diff-style highlighting of changes needed

---

## Interactive Elements & States

**Buttons:**
- Primary: Large (h-12), rounded-lg, font-semibold
- Secondary: Outlined style with rounded-lg
- Icon buttons: Square (40x40px) with rounded-lg

**Transitions:**
- Duration: 200-300ms for most interactions
- Easing: ease-in-out for natural feel
- Focus states: Ring-2 offset-2 for keyboard navigation
- Hover: Subtle scale (scale-[1.02]) or opacity changes

**Loading States:**
- Skeleton screens for preview cards
- Spinner for URL fetching
- Progressive disclosure as data loads

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (single column, stacked previews)
- Tablet: 768px - 1024px (2-column grid for previews)
- Desktop: > 1024px (full layout with side-by-side comparisons)

**Mobile Optimizations:**
- Larger touch targets (min 44x44px)
- Simplified navigation
- Collapsible sections for meta tags
- Vertical stacking of all preview cards

---

## Accessibility Standards

- Semantic HTML throughout (main, section, article)
- ARIA labels for all interactive elements
- Keyboard navigation support with visible focus indicators
- Screen reader announcements for validation results
- Sufficient contrast ratios for all text
- Alt text for status icons

---

## Animation Guidelines

**Use Sparingly:**
- Fade-in for results appearing (opacity transition)
- Slide-down for expandable sections
- Shimmer effect for loading skeletons
- **No** scroll-triggered animations
- **No** decorative motion

---

## Images

**No hero image required** - This is a utility application focused on functionality.

**Product Screenshots/Icons:**
- SEO icon or magnifying glass icon in header
- Platform icons for social previews (Facebook, Twitter, LinkedIn logos at small scale)
- Status icons: Checkmark, warning triangle, X symbol (from icon library)

Use **Heroicons** via CDN for all interface icons (outline style for most, solid for status indicators).