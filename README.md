# CloudQube Landing Page

A modern, premium enterprise-tech landing page built with React, Next.js, Tailwind CSS, and Framer Motion. Features advanced animations with futuristic design elements, SVG grid patterns, morphing shapes, and neon glow effects.

## Features

- ✨ **Advanced Animations** - Futuristic tech-style animations with Framer Motion
- 🎨 **Modern Design** - Glass morphism, gradient effects, and premium aesthetics
- 📱 **Fully Responsive** - Mobile, tablet, and desktop optimized
- ⚡ **Performance** - Fast loading, optimized animations, 60fps targets
- 🎯 **Accessible** - WCAG compliant with keyboard navigation support
- 🌙 **Dark Theme** - Premium dark mode throughout
- 🔐 **Enterprise Grade** - Professional, security-focused design

## Tech Stack

- **Framework**: Next.js 15 with React 19
- **Styling**: Tailwind CSS 3 with custom theme
- **Animations**: Framer Motion 11
- **Icons**: Lucide React
- **Language**: TypeScript
- **Package Manager**: npm/yarn/pnpm

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Navigation header
│   │   └── Footer.tsx      # Footer section
│   ├── sections/
│   │   ├── HeroSection.tsx       # Hero with advanced animations
│   │   ├── FeaturesSection.tsx   # Features grid
│   │   ├── ProcessSection.tsx    # Timeline/process section
│   │   └── CTASection.tsx        # Call-to-action
│   └── ui/
│       ├── Button.tsx            # Button component
│       ├── Card.tsx              # Card component
│       ├── Badge.tsx             # Badge component
│       ├── GradientText.tsx       # Animated gradient text
│       └── AnimatedBackground.tsx # Background animations
├── lib/
│   └── utils.ts            # Utility functions
├── styles/
│   └── globals.css         # Global styles and animations
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cloudqube
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Create environment variables:
```bash
cp .env.example .env.local
```

4. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  primary: {
    // Emerald green theme
    500: "#10B981",
    // ... other shades
  },
  dark: {
    // Dark navy background
    900: "#0f172a",
    // ... other shades
  }
}
```

### Fonts

Typography is configured in `tailwind.config.ts`:
- Primary: Inter
- Display: Plus Jakarta Sans

### Animations

Global animations are defined in `src/styles/globals.css`. Framer Motion animations are in individual React components.

## Animation Features

### Hero Section
- Grid pattern animations
- Morphing SVG shapes
- Floating particles with parallax
- Staggered text reveals
- Neon glow effects

### Sections
- Scroll-triggered animations
- Staggered card entrance
- Button ripple effects
- Icon hovering animations
- Timeline animations

### Interactions
- Smooth hover states
- Button scale effects
- Link transitions
- Card glows and shadows

## Performance Optimization

- Image optimization with Next.js Image component
- Code splitting and lazy loading
- CSS-in-JS with Tailwind + PostCSS
- Framer Motion optimized for 60fps
- Reduced motion support for accessibility

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus indicators
- Color contrast compliance
- Reduced motion support

## Deployment

The project is optimized for deployment on:
- Vercel (recommended)
- Netlify
- AWS Amplify
- Any Node.js hosting

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Environment Variables

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Contributing

1. Create a feature branch
2. Make changes
3. Test on mobile and desktop
4. Submit pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Create an issue on GitHub
- Contact: support@cloudqube.example.com

---

**Made with ❤️ by CloudQube Team**
