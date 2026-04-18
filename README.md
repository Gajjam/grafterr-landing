# Grafterr Landing Page

A pixel-perfect, fully responsive landing page for **Grafterr** — a restaurant technology platform. Built as a Front-End Technical Assessment.

## 🛠️ Chosen Stack: React (Option B)

- **React 18** — Functional components + hooks
- **Vite** — Lightning-fast build tool  
- **Vanilla CSS** — CSS custom properties, Flexbox/Grid, animations
- **No CSS frameworks** — No Tailwind, Bootstrap, or Bulma

## 📦 Setup Instructions

```bash
# Clone the repository
git clone <repository-url>
cd grafterr-landing

# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

The development server will start at `http://localhost:5173/`.

## 🏗️ Architecture & Approach

### Component Architecture
The application follows a modular component-based architecture:

```
src/
├── components/
│   ├── ui/               # Reusable UI primitives
│   │   ├── GradientText   # Text with gradient effect
│   │   ├── GradientButton # CTA button with gradient + shine
│   │   ├── ProductCard    # Product display card
│   │   ├── Carousel       # Responsive carousel with touch
│   │   ├── FloatingShape  # Animated decorative shapes
│   │   └── Skeleton       # Loading skeleton components
│   └── sections/          # Page-level sections
│       ├── Navbar         # Sticky navigation bar
│       ├── HeroSection    # Hero with gradient text
│       └── FeaturesSection # Product carousel section
├── hooks/                 # Custom React hooks
│   ├── useContent.js      # Data fetching with loading/error
│   └── useCarousel.js     # Carousel navigation + touch
├── services/
│   └── api.js             # Mock API with simulated delay
├── data/
│   └── content.json       # All dynamic content
└── styles/
    ├── variables.css       # Design tokens (colors, spacing, etc.)
    └── global.css          # Reset, base styles, utilities
```

### Key Design Decisions

1. **Dynamic Content Loading**: All text content is fetched from `content.json` via a simulated API service with 1000-1500ms delay. No content is hardcoded in JSX.

2. **Custom Hooks**: 
   - `useContent` — Generic data fetching hook with loading, error, and retry states
   - `useCarousel` — Carousel state management with touch swipe support

3. **CSS Architecture**: Design tokens defined in `variables.css` are used throughout for consistency. Each component has its own CSS file (CSS-per-component pattern).

4. **Responsive Design**: Three breakpoints — Desktop (1440px), Tablet (768px), Mobile (375px). The carousel automatically adjusts items per view.

5. **Loading States**: CSS-only skeleton screens with shimmer animation while data loads. Content fades in after loading.

6. **Error Handling**: Error states with retry buttons are implemented for all data-fetching sections.

### Carousel Implementation
- **Desktop**: Shows 3 items, arrows hidden when all items visible
- **Tablet**: Shows 2 items with navigation arrows
- **Mobile**: Shows 1 item with touch swipe support
- **Smooth 300ms cubic-bezier transition** for sliding
- **Touch events**: `touchstart`, `touchmove`, `touchend` with 50px threshold

## 📐 Design Specifications

| Property | Value |
|----------|-------|
| Font Family | Inter (Google Fonts) |
| Hero Headline | 56px / 800 weight |
| Gradient | `linear-gradient(90deg, #3B82F6, #F97316)` |
| Container Max Width | 1200px |
| Card Border Radius | 24px |
| Decorative Colors | Teal: `#2DD4BF`, Coral: `#FB7185` |
| Primary Text | `#111827` |
| Secondary Text | `#4B5563` |

## 🎯 Features Implemented

- [x] Semantic HTML5 structure
- [x] CSS custom properties for design tokens
- [x] Pixel-perfect match to Figma design
- [x] Fully responsive (375px → 1440px)
- [x] Floating shape animations
- [x] Skeleton loading states
- [x] Error states with retry
- [x] Dynamic content from JSON
- [x] Carousel with touch swipe
- [x] Gradient text and buttons
- [x] Hover effects and micro-animations
- [x] Sticky navigation with blur backdrop
- [x] Mobile hamburger menu

## 📝 Assumptions

1. Navigation is purely visual for this assessment (no routing implemented).
2. The Grafterr logo is rendered as SVG text since no logo asset was provided in the Figma file.
3. Product images were generated to approximate the Figma design intent as actual assets were not available.
4. The mobile hamburger menu toggle is visual-only (no dropdown implementation required per the brief).

## 🚀 Deployment

This project is deployable on Vercel, Netlify, or GitHub Pages:

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

The `dist/` folder contains the production-ready static files.
