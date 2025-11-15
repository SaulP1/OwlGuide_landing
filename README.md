# OwlGuide Landing Page

A fast, accessible, and responsive landing page for OwlGuide, an intelligent assistant that helps students complete academic tasks with personalized guidance and automation.

## Features

- ⚡ Fast and lightweight (React + Vite)
- ♿ Fully accessible (WCAG AA compliant)
- 📱 Mobile-first responsive design
- 🎨 Dark-on-dark theme with CSS variables
- 🧪 Tested with React Testing Library
- 🔍 SEO optimized with meta tags
- 🎯 Simple, focused design with 3 action buttons

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and builds
- **CSS Modules** for component-scoped styles
- **Vitest** for testing
- **React Testing Library** for component tests

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
npm run build
```

The optimized build will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Testing

Run tests:

```bash
npm test
```

Run tests with UI:

```bash
npm run test:ui
```

## Project Structure

```
src/
├── components/
│   └── ActionPanel/    # Main section with 3 action buttons
├── test/
│   └── setup.ts        # Test configuration
├── App.tsx             # Main app component
├── App.module.css      # App styles
├── index.css           # Global styles and CSS variables
└── main.tsx            # App entry point
```

## What's Included

The landing page is a simple, focused design featuring:
- **OwlGuide** heading
- **Three action buttons** with descriptions:
  1. Call for help with filling out a form
  2. Get personalized advising for courses (bot)
  3. Get help on where to register for classes

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles where needed
- Keyboard navigation support
- Visible focus indicators
- Skip link to main content
- Proper heading hierarchy
- Color contrast meeting WCAG AA standards

## TODOs

The codebase includes TODO comments for:

1. **Content Updates**: Replace placeholder copy with final messaging
2. **Assets**: Add actual logo and hero images (with lazy loading)
3. **Routes**: Replace `href="#"` with actual routes/links
4. **Open Graph Images**: Add actual OG and Twitter card images
5. **Social Proof**: Add optional social proof section
6. **Footer Links**: Add About, Contact, Privacy, Terms links

## Performance Optimizations

- Lazy loading for non-critical images
- Deferred JavaScript loading
- Mobile-first CSS approach
- Minimal bundle size
- Optimized font loading

## Browser Support

Modern browsers that support:
- ES2020 features
- CSS Grid and Flexbox
- CSS Custom Properties (variables)

## License

Copyright © 2024 OwlGuide. All rights reserved.
