# Photography Portfolio v2 - Build Task

Create an artistic, fashionable photography portfolio page using Next.js + React + TypeScript + Tailwind CSS + GSAP.

## DESIGN REQUIREMENTS (Follow frontend-elite principles)

### Visual Direction
- Atmospheric depth with layering, blur, and scale
- Modern sophistication: clean swiss-style typography + contemporary trends  
- Generous whitespace, refined palettes (use slate/zinc/stone, never default primaries)
- One primary accent color for cohesion

### Animation Requirements
- Choreographed entrance animations (stagger children, fade + slide)
- Satisfying hover states (subtle scale, shadow lift, color shifts)
- Smooth transitions (200-400ms, appropriate easing)
- Micro-interactions that reward engagement
- Use GSAP with useGSAP hook for complex sequences

## FEATURES

1. **Hero Section**
   - Bold, artistic headline with staggered text animation
   - Subtle parallax or floating elements
   - Atmospheric gradient background (sophisticated neutrals)

2. **Photo Gallery**
   - Grid layout with bento-style varying sizes
   - Per-photo 5-star rating system (clickable, persisted in component state)
   - Expressive image hover effects:
     - Scale transform (1.02-1.05)
     - Shadow elevation
     - Optional: subtle tilt or 3D effect
     - Overlay with photo title/category

3. **Photo Modal/Lightbox**
   - Click to expand with smooth GSAP animation
   - Shows full image + rating + description
   - Elegant close button

4. **Atmospheric Details**
   - Floating ambient particles or gradient orbs (subtle, not distracting)
   - Glassmorphism cards for photo containers
   - Smooth scroll behavior

5. **Accessibility**
   - Keyboard navigation support
   - ARIA labels for interactive elements
   - Focus-visible styles
   - prefers-reduced-motion support

## TECHNICAL STACK
- Next.js 16+ with App Router
- React 19 + TypeScript 5
- Tailwind CSS v4
- GSAP + @gsap/react
- lucide-react for icons

## PROJECT STRUCTURE
Create all files in the current directory (/root/codex-output/photography-portfolio-v2/)

## WHEN DONE
1. Ensure `npm run build` succeeds (static export)
2. Commit all files with git
3. Report completion

Build this now with your best creative vision. Make it award-worthy.
