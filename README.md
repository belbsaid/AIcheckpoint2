# Product Gallery - Responsive 3-Card Showcase

## Overview
A lightweight, accessible, responsive product gallery with light/dark theme toggle built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies — just clean, performant code.

## Features

### ✅ Core Features
- **Responsive Layout**: 3-column grid on desktop, single column on mobile (mobile-first design)
- **Light/Dark Theme Toggle**: Smooth theme switching with sun/moon icons
- **Theme Persistence**: User preference saved to localStorage
- **System Preference Detection**: Respects `prefers-color-scheme` on first visit
- **Entrance Animations**: Cards fade and slide in with staggered timing (80ms stagger)
- **Hover Effects**: Card lift, shadow increase, and button press animations
- **Keyboard Accessible**: Full keyboard navigation, focus states, and ARIA labels
- **High Performance**: Uses CSS transforms and variables for smooth, non-jank animations

### 🎨 Design & Theme System
- **Light Theme**: Soft off-white background (#f8f8f8), dark gray text, subtle shadows
- **Dark Theme**: Near-black background (#0b0b0f), light gray text, elevated glowing shadows
- **CSS Variables**: All colors and spacing defined as CSS variables for easy customization
- **Smooth Transitions**: 300ms color transitions when switching themes

### ♿ Accessibility
- Semantic HTML5 structure (`<article>`, proper heading hierarchy)
- Full keyboard navigation on all interactive elements
- Focus indicators with visible outlines (2px solid color)
- ARIA labels on buttons and toggle (`aria-pressed`, `aria-label`)
- Meaningful alt text for all images
- Skip link for screen readers
- Respects `prefers-reduced-motion` media query
- Focus-within styles on cards

### 📦 Product Data
Three sample products included:
1. **Aurora Headphones** - $129 - Noise-cancelling over-ear headphones with 24h battery
2. **Solace Lamp** - $59 - Dimmable smart desk lamp with warm/cool modes
3. **Breeze Bottle** - $24 - Insulated stainless steel water bottle, 750ml

## File Structure

```
AIcheckpoint2/
├── index.html       (HTML structure & product content)
├── styles.css       (All styling & animations)
├── script.js        (Theme toggle & interactions)
└── README.md        (This file)
```

## How to Use

1. Open `index.html` in any modern browser (Chrome, Firefox, Safari)
2. Click the theme toggle button (☀️/🌙) in the top-right to switch themes
3. Your theme preference is saved automatically
4. On page reload, your last selected theme persists
5. Hover or focus on cards to see animations
6. Click "View product" buttons to trigger interactions (logs to console)

## Theme Persistence Logic

### First Visit
- Detects system preference via `prefers-color-scheme: dark` media query
- If system preference is dark → loads dark theme
- If system preference is light → loads light theme

### Subsequent Visits
- Checks `localStorage.getItem('theme')`
- If a theme was saved → uses that theme (ignores system preference)
- If no saved theme → reverts to system preference detection

### Theme Toggle Button
- Click or press Enter/Space to toggle
- Updates `data-theme` attribute on `<html>` element
- Saves choice to `localStorage['theme']`
- All CSS variables update instantly via CSS cascading

## Animation Details

### Entrance Animation
- **Duration**: 400–500ms
- **Effect**: Fade-in + slide-up (from 20px below)
- **Stagger**: 80ms delay between each card
- **Easing**: `ease-out` for natural deceleration

### Card Hover Effect
- **Transform**: `translateY(-8px) scale(1.02)` (lift + slight zoom)
- **Shadow**: Increases to `var(--card-shadow-hover)`
- **Border**: Changes to accent color
- **Duration**: 200ms
- **Keyboard**: Same effect on `:focus-within`

### Button Press Effect
- **Active State**: `scale(0.95)` for tactile feedback
- **Duration**: 150ms
- **Easing**: `ease-out`

### Theme Switch
- **Duration**: 300ms
- **Affects**: Background, text colors, shadows, borders
- **No Flashing**: Uses `transition` property for smooth crossfade

## CSS Variables

All theming is controlled by CSS variables. Easy to customize:

```css
:root {
    --bg-primary: #f8f8f8;           /* Page background */
    --bg-secondary: #ffffff;         /* Card background */
    --text-primary: #1a1a1a;         /* Main text */
    --text-secondary: #666666;       /* Secondary text */
    --accent-primary: #4a90e2;       /* Button & price color */
    --accent-hover: #357abd;         /* Button hover state */
    --card-shadow: 0 2px 8px ...;    /* Card shadow (light) */
    --card-shadow-hover: 0 12px 24px ...; /* Card hover shadow */
    --border-color: #e0e0e0;         /* Subtle borders */
    --toggle-bg: #e0e0e0;            /* Toggle button bg */
}
```

## Performance Considerations

- ✅ Animations use `transform` and `opacity` (GPU-accelerated, no layout repaints)
- ✅ CSS variables for theming (no JavaScript color calculations)
- ✅ Minimal JavaScript (only for theme toggle and interactions)
- ✅ No external dependencies
- ✅ Placeholder images from `via.placeholder.com` (lightweight)

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

Uses modern CSS features:
- CSS Grid
- CSS Custom Properties (variables)
- CSS Transitions & Animations
- Modern JavaScript (ES6+)

## Customization

### Change Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --accent-primary: #your-color;
    --bg-primary: #your-bg-color;
    /* etc */
}
```

### Add More Products
Add new `<article class="product-card">` elements to the `.cards-grid` in `index.html`:

```html
<article class="product-card" tabindex="0">
    <img src="..." alt="..." class="card-image">
    <div class="card-content">
        <h2 class="card-name">Product Name</h2>
        <p class="card-description">Description</p>
        <div class="card-footer">
            <span class="card-price">$XX</span>
            <button class="btn-primary" aria-label="...">View product</button>
        </div>
    </div>
</article>
```

### Adjust Animation Timing
Edit timing values in `styles.css`:

```css
:root {
    --transition-fast: 150ms ease-out;    /* Button press */
    --transition-normal: 200ms ease-out;  /* Hover states */
    --transition-slow: 300ms ease-out;    /* Theme switch */
}
```

### Disable Animations
Comment out `@keyframes cardEnter` and `@keyframes fadeInUp` in `styles.css`, or let the `prefers-reduced-motion` media query handle it for users who prefer reduced motion.

## Accessibility Notes

### Keyboard Navigation
- Tab to focus through theme toggle, cards, and buttons
- Enter/Space on toggle to switch themes
- Enter on focused card to trigger button click
- Focus outlines are visible and color-coordinated with theme

### Screen Readers
- Skip link at top for jumping to main content
- Semantic HTML structure (`<article>`, `<nav>`)
- ARIA labels on toggle button (`aria-pressed`, `aria-label`)
- Alt text on all images
- Region labels on card grid

### Motion Preferences
- Respects `prefers-reduced-motion: reduce` media query
- Users with motion sensitivity will see no animations

## License
Free to use and modify. No attribution required.

---

**Built with**: Vanilla HTML, CSS, JavaScript  
**No dependencies**: Pure web standards  
**File size**: ~15KB total (uncompressed)  
**Optimized for**: Performance & Accessibility
