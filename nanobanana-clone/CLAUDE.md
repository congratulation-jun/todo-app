# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a Next.js 16 marketing/landing page for "Nano Banana", an AI image editing tool. It's a single-page application built with React 19, TypeScript, Tailwind CSS, and shadcn/ui components.

## Development Commands

```bash
# Install dependencies
pnpm install

# Run development server (http://localhost:3000)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint
```

## Architecture

### Tech Stack
- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 with CSS variables
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Analytics**: Vercel Analytics

### Project Structure

```
app/
├── layout.tsx          # Root layout with fonts and metadata
├── page.tsx            # Home page (main landing page)
└── globals.css         # Global styles and CSS variables

components/
├── ui/                 # shadcn/ui components (58 components)
│   ├── button.tsx      # Button component with variants
│   ├── card.tsx        # Card wrapper component
│   ├── textarea.tsx    # Textarea form element
│   └── ...             # Other UI primitives
├── header.tsx          # Navigation header
├── hero.tsx            # Hero section with CTA
├── features.tsx        # Feature grid (3 features)
├── editor.tsx          # Interactive editor demo (client component)
├── showcase.tsx        # Image showcase/gallery
├── testimonials.tsx    # User testimonials
├── faq.tsx             # FAQ accordion
└── footer.tsx          # Site footer

lib/
└── utils.ts            # cn() utility for merging Tailwind classes

hooks/
├── use-mobile.ts       # Mobile viewport detection hook
└── use-toast.ts        # Toast notification hook
```

### Key Architecture Patterns

**Landing Page Structure**: The app is a single-page marketing site (`app/page.tsx`) composed of section components rendered in sequence:
1. Header (navigation)
2. Hero (CTA)
3. Features (3-column grid)
4. Editor (interactive demo)
5. Showcase (image gallery)
6. Testimonials (social proof)
7. FAQ (accordion)
8. Footer

**Component Organization**:
- `/components/ui/`: Pure UI primitives from shadcn/ui (buttons, cards, inputs, etc.)
- `/components/`: Page-specific section components (hero, features, editor, etc.)

**Styling System**:
- Tailwind CSS v4 with design tokens defined as CSS variables in `globals.css`
- `cn()` utility (`lib/utils.ts`) merges Tailwind classes with proper conflict resolution
- Theme uses neutral base color with CSS variable-based theming
- No custom Tailwind config file (uses postcss.config.mjs)

**Client vs Server Components**:
- Most components are Server Components (default in Next.js App Router)
- `components/editor.tsx` uses `"use client"` for interactive state (image upload, prompt input)
- Client components should be marked explicitly with `"use client"` directive

**Import Aliases**:
- `@/*` maps to repository root (configured in tsconfig.json)
- `@/components` → components/
- `@/lib` → lib/
- `@/hooks` → hooks/

### shadcn/ui Components

This project uses shadcn/ui (`components.json` config):
- **Style**: "new-york" variant
- **Icon Library**: Lucide React
- **CSS Variables**: Enabled for theming
- All 58+ components are already installed in `components/ui/`

To add new shadcn/ui components (if needed):
```bash
npx shadcn@latest add [component-name]
```

### Build Configuration

**next.config.mjs**:
- `typescript.ignoreBuildErrors: true` - TypeScript errors don't block builds
- `images.unoptimized: true` - Disables Next.js image optimization

**TypeScript**:
- Target: ES6
- Strict mode enabled
- Path alias: `@/*` → `./*`

## Common Development Tasks

### Adding a New Section
1. Create component in `components/[section-name].tsx`
2. Import and add to `app/page.tsx` in the desired sequence
3. Use existing section components as templates (Hero, Features, etc.)

### Styling Components
- Use Tailwind utility classes directly in JSX
- For conditional classes, use `cn()` from `@/lib/utils`
- Reference CSS variables defined in `app/globals.css` (e.g., `text-foreground`, `bg-primary`)
- Common responsive patterns: `md:text-4xl`, `lg:grid-cols-2`

### Working with shadcn/ui
- All components are in `components/ui/`
- Import and use like: `import { Button } from "@/components/ui/button"`
- Customize by editing component files directly
- Variants are controlled via props (e.g., `<Button variant="outline" size="lg">`)

### Client-Side Interactivity
- Add `"use client"` directive at top of file for components with:
  - React hooks (useState, useEffect, etc.)
  - Event handlers
  - Browser APIs
- See `components/editor.tsx` for example (image upload + form state)

### Icons
- Use Lucide React: `import { IconName } from "lucide-react"`
- Examples: `Sparkles`, `Zap`, `Upload`, `ImageIcon`
- Consistent sizing: `className="h-4 w-4"` or `h-5 w-5`

## Design Tokens

Key CSS variables (defined in `globals.css`):
- `--background`, `--foreground` - Page background/text
- `--primary`, `--primary-foreground` - Primary brand color
- `--secondary`, `--secondary-foreground` - Secondary surfaces
- `--muted`, `--muted-foreground` - Subdued text/backgrounds
- `--border` - Border colors
- `--card`, `--card-foreground` - Card backgrounds

Use via Tailwind classes: `bg-primary`, `text-foreground`, `border-border`, etc.

## Notes

- No environment variables currently configured
- No API routes or backend functionality (static marketing site)
- No database or authentication
- Vercel Analytics integrated in root layout
- Font: Geist (variable font) with Geist Mono for monospace
