# Factory AI Design System Style Guide

## Overview

This design system embodies a minimal, professional, and developer-focused aesthetic. It combines clean typography, subtle color palettes, and sophisticated spacing to create an elegant interface that appeals to technical audiences. The design emphasizes readability, clarity, and a modern technical feel through the strategic use of monospace fonts and neutral colors.

**Design Philosophy:**
- Minimalist and clean with plenty of breathing room
- Technical and developer-centric
- Professional with subtle accents
- Emphasis on typography hierarchy
- Smooth, subtle interactions

---

## Color Palette

### Primary Colors

The color system uses a comprehensive neutral scale with warm undertones, complemented by an orange accent for calls-to-action and highlights.

#### Background Colors
```css
--light-base-primary: #eee;       /* Main page background - Light gray */
--light-base-secondary: #fafafa;  /* Almost white, for elevated surfaces */
--color-background: #eee;         /* Semantic background variable */
```

#### Foreground Colors
```css
--dark-base-primary: #020202;     /* Near black - Primary text */
--dark-base-secondary: #101010;   /* Dark gray - Secondary surfaces */
--color-foreground: #020202;      /* Semantic foreground variable */
```

#### Neutral Scale (Light Theme)
The neutral palette provides 10 shades from darkest to lightest:

```css
--neutral-1000: #1f1d1c;  /* → --color-base-100 (darkest) */
--neutral-900:  #2e2c2b;  /* → --color-base-200 */
--neutral-800:  #3d3a39;  /* → --color-base-300 */
--neutral-700:  #4d4947;  /* → --color-base-400 (muted text) */
--neutral-600:  #5c5855;  /* → --color-base-500 */
--neutral-500:  #8a8380;  /* → --color-base-600 */
--neutral-400:  #a49d9a;  /* → --color-base-700 */
--neutral-300:  #b8b3b0;  /* → --color-base-800 (borders) */
--neutral-200:  #ccc9c7;  /* → --color-base-900 (subtle borders) */
--neutral-100:  #d6d3d2;  /* → --color-base-1000 (lightest) */
```

**Usage Guidelines:**
- `--color-base-400` (#4d4947): Body text, descriptions, muted content
- `--color-base-500` (#5c5855): Inactive UI elements, placeholder text
- `--color-base-800` (#b8b3b0): Borders, outlines, dividers
- `--color-base-900` (#ccc9c7): Subtle borders, light dividers

#### Accent Colors
```css
--accent-100: #ef6f2e;  /* Primary orange - Main accent */
--accent-200: #ee6018;  /* Darker orange */
--accent-300: #d15010;  /* Darkest orange */
--color-accent-100: #ef6f2e;  /* Semantic accent variable */
```

**Accent Usage:**
- Primary CTA backgrounds
- Hover states
- Important highlights
- Pulsating indicators
- Terminal prompt symbols

#### Specialized Surface Colors
```css
/* Command box background - Light cream */
background: #f8f6f3;

/* Active tab background - Muted gray */
background: #e8e6e3;

/* Code preview background - Dark */
background: #1a1a1a;
border: 1px solid #2a2a2a;
color: #a0a0a0;
```

#### Text Selection
```css
*::selection {
    background-color: var(--color-accent-100);  /* Orange */
    color: var(--color-dark-base-primary);      /* Light background */
}
```

---

## Typography

The typography system uses a dual-font approach: **Inter** for general UI elements and **SF Mono/IBM Plex Mono** for technical, code-related content.

### Font Families

#### Sans-Serif (Primary)
```css
--font-geist-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI",
                   "Noto Sans", Helvetica, Arial, sans-serif;
```

**Used for:**
- Navigation
- Headings (H1)
- Buttons
- Labels
- Logo

**Google Fonts Import:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

#### Monospace (Technical)
```css
--font-geist-mono: "SF Mono", "IBM Plex Mono", ui-monospace, Menlo, Monaco,
                   "Cascadia Code", "Source Code Pro", Consolas, monospace;
```

**Used for:**
- Subtitles
- Body descriptions
- Command text
- Code snippets
- Technical content

**Google Fonts Import:**
```html
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

**Note:** SF Mono is Apple's system font and will be used automatically on macOS/iOS. IBM Plex Mono serves as the fallback for other platforms.

### Typography Scale & Hierarchy

#### Display Heading (H1)
```css
h1 {
    font-family: var(--font-geist-sans);  /* Inter */
    font-size: 5rem;                       /* 80px */
    font-weight: 300;                      /* Light */
    line-height: 1;                        /* Tight */
    letter-spacing: -0.02em;               /* Slightly condensed */
    color: var(--color-foreground);
    margin-bottom: calc(var(--spacing) * 7); /* 28px */
}

/* Responsive */
@media (max-width: 1024px) {
    h1 { font-size: 3.5rem; }  /* 56px */
}
@media (max-width: 768px) {
    h1 { font-size: 2.75rem; }  /* 44px */
}
```

**Design Notes:**
- Ultra-light weight (300) creates elegance
- Tight line-height for dramatic stacking
- Negative letter-spacing for modern feel

#### Subtitle (Large Body - Monospace)
```css
.subtitle {
    font-family: var(--font-geist-mono);  /* SF Mono/IBM Plex Mono */
    font-size: 1.25rem;                    /* 20px */
    line-height: 1.6;
    color: var(--color-foreground);
    font-weight: 400;
    word-spacing: -0.05em;                 /* Tighter words */
    letter-spacing: -0.02em;               /* Tighter letters */
    margin-bottom: calc(var(--spacing) * 5); /* 20px */
}

/* Responsive */
@media (max-width: 768px) {
    .subtitle { font-size: 1.125rem; }  /* 18px */
}
```

**Design Notes:**
- Monospace creates technical feel
- Tighter spacing for compact appearance
- Used for primary supporting text

#### Description (Body - Monospace)
```css
.description {
    font-family: var(--font-geist-mono);  /* SF Mono/IBM Plex Mono */
    font-size: 1rem;                       /* 16px */
    line-height: 1.65;
    color: var(--color-base-400);          /* Muted */
    margin-bottom: calc(var(--spacing) * 10); /* 40px */
    max-width: 600px;
}
```

**Design Notes:**
- Monospace maintains technical consistency
- Muted color for hierarchy
- Max-width ensures readability

#### Label (Overline)
```css
.label {
    font-family: var(--font-geist-sans);  /* Inter */
    font-size: 0.6875rem;                  /* 11px */
    font-weight: 600;                      /* Semibold */
    letter-spacing: 0.15em;                /* Very wide */
    text-transform: uppercase;
    color: var(--color-base-400);          /* Muted */
    margin-bottom: calc(var(--spacing) * 7); /* 28px */
}
```

**Design Notes:**
- Small, uppercase, wide-spaced
- Used as section headers/tags
- Includes animated dot indicator

#### Navigation Links
```css
.nav-link {
    font-family: var(--font-geist-sans);  /* Inter */
    font-size: 0.8125rem;                  /* 13px */
    font-weight: 500;                      /* Medium */
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--color-base-400);
    transition: color 0.15s ease;
}

.nav-link:hover {
    color: var(--color-foreground);
}
```

#### Logo Text
```css
.logo {
    font-family: var(--font-geist-sans);  /* Inter */
    font-size: 0.95rem;                    /* 15.2px */
    font-weight: 600;                      /* Semibold */
    letter-spacing: 0.05em;
    color: var(--color-foreground);
}
```

#### Command Text (Terminal)
```css
.command {
    font-family: var(--font-geist-mono);  /* Monospace */
    font-size: 0.9375rem;                  /* 15px */
    color: var(--color-foreground);
}

.command::before {
    content: '>';
    color: var(--accent-100);  /* Orange prompt */
    font-weight: 600;
}
```

#### Tab Labels
```css
.tab {
    font-family: var(--font-geist-sans);  /* Inter */
    font-size: 0.6875rem;                  /* 11px */
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
}
```

#### Footer Logos
```css
.logo-item {
    font-family: var(--font-geist-sans);  /* Inter */
    font-size: 1.75rem;                    /* 28px */
    font-weight: 300;                      /* Light */
    letter-spacing: -0.03em;
    color: var(--color-base-400);
}
```

### Typography Best Practices

1. **Font Pairing:**
   - Use Inter for UI elements, navigation, and headings
   - Use monospace (SF Mono/IBM Plex Mono) for technical content, code, and body text

2. **Weight Distribution:**
   - Light (300): Large headings, logo items
   - Regular (400): Body text, descriptions
   - Medium (500): Navigation, secondary UI
   - Semibold (600): Labels, buttons, emphasis

3. **Letter Spacing:**
   - Negative (-0.02em to -0.03em): Large headings, tight text
   - Normal (0): Body text
   - Positive (0.05em to 0.15em): Small text, labels, uppercase

4. **Text Rendering:**
   ```css
   body {
       -webkit-font-smoothing: antialiased;
       -moz-osx-font-smoothing: grayscale;
       text-rendering: optimizeLegibility;
       text-wrap: pretty;
   }
   ```

---

## Spacing System

The entire spacing system is based on a **base unit of 4px (0.25rem)**, used with multipliers for consistency.

### Base Unit
```css
--spacing: .25rem;  /* 4px */
```

### Spacing Scale

All spacing uses calculated multiples of the base unit:

```css
calc(var(--spacing) * 1)   /* 4px */
calc(var(--spacing) * 2)   /* 8px */
calc(var(--spacing) * 2.5) /* 10px */
calc(var(--spacing) * 3)   /* 12px */
calc(var(--spacing) * 3.5) /* 14px */
calc(var(--spacing) * 4)   /* 16px */
calc(var(--spacing) * 5)   /* 20px */
calc(var(--spacing) * 6)   /* 24px */
calc(var(--spacing) * 7)   /* 28px */
calc(var(--spacing) * 8)   /* 32px */
calc(var(--spacing) * 10)  /* 40px */
calc(var(--spacing) * 12)  /* 48px */
calc(var(--spacing) * 14)  /* 56px */
calc(var(--spacing) * 16)  /* 64px */
calc(var(--spacing) * 20)  /* 80px */
calc(var(--spacing) * 32)  /* 128px */
```

### Common Spacing Applications

#### Layout Padding
```css
/* Header */
padding: calc(var(--spacing) * 5) calc(var(--spacing) * 16);  /* 20px 64px */

/* Main content */
padding: calc(var(--spacing) * 12) calc(var(--spacing) * 16) calc(var(--spacing) * 16);
/* 48px 64px 64px */

/* Command box content */
padding: calc(var(--spacing) * 5) calc(var(--spacing) * 6);  /* 20px 24px */
```

#### Component Gaps
```css
/* Logo icon and text */
gap: calc(var(--spacing) * 2.5);  /* 10px */

/* Navigation links */
gap: calc(var(--spacing) * 1);  /* 4px */

/* Hero grid columns */
gap: calc(var(--spacing) * 20);  /* 80px */

/* Tab pills */
gap: calc(var(--spacing) * 2);  /* 8px */

/* Footer logos */
gap: calc(var(--spacing) * 20);  /* 80px */
```

#### Margins (Vertical Rhythm)
```css
/* Label to heading */
margin-bottom: calc(var(--spacing) * 7);   /* 28px */

/* Heading to subtitle */
margin-bottom: calc(var(--spacing) * 7);   /* 28px */

/* Subtitle to description */
margin-bottom: calc(var(--spacing) * 5);   /* 20px */

/* Description to command box */
margin-bottom: calc(var(--spacing) * 10);  /* 40px */

/* Hero to footer */
margin-top: calc(var(--spacing) * 32);     /* 128px */
```

### Responsive Spacing

```css
/* Desktop (default) */
padding: calc(var(--spacing) * 16);  /* 64px */

/* Tablet (max-width: 1024px) */
@media (max-width: 1024px) {
    padding: calc(var(--spacing) * 8);  /* 32px */
}

/* Mobile (max-width: 768px) */
@media (max-width: 768px) {
    padding: calc(var(--spacing) * 6);  /* 24px */
}
```

---

## Component Styles

### Buttons

#### Primary Button
```css
.btn-primary {
    /* Typography */
    font-family: var(--font-geist-sans);
    font-size: 0.8125rem;      /* 13px */
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;

    /* Spacing */
    padding: calc(var(--spacing) * 2.5) calc(var(--spacing) * 5);  /* 10px 20px */

    /* Style */
    background: var(--color-foreground);      /* Near black */
    color: var(--color-background);           /* Light gray */
    border: 1px solid var(--color-foreground);
    border-radius: calc(var(--spacing) * 1.5); /* 6px */

    /* Interaction */
    cursor: pointer;
    transition: all 0.15s ease;
    text-decoration: none;
}

.btn-primary:hover {
    transform: translateY(-1px);
}
```

#### Secondary Button
```css
.btn-secondary {
    /* Same typography and spacing as primary */

    /* Style */
    background: transparent;
    color: var(--color-foreground);
    border: 1px solid var(--color-base-800);  /* Light border */
    border-radius: calc(var(--spacing) * 1.5);

    /* Interaction */
    transition: all 0.15s ease;
}

.btn-secondary:hover {
    transform: translateY(-1px);
}
```

**Usage:**
- Primary: Main CTAs (Log In)
- Secondary: Secondary actions (Contact Sales)

### Navigation Links

```css
.nav-link {
    /* Typography */
    font-size: 0.8125rem;      /* 13px */
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;

    /* Spacing */
    padding: calc(var(--spacing) * 2) calc(var(--spacing) * 3.5);  /* 8px 14px */

    /* Style */
    color: var(--color-base-400);  /* Muted */
    text-decoration: none;

    /* Interaction */
    transition: color 0.15s ease;
}

.nav-link:hover {
    color: var(--color-foreground);
}
```

#### Dropdown Indicator
```css
.nav-link.dropdown::after {
    content: '';
    display: inline-block;
    width: 0;
    height: 0;
    border-left: 3px solid transparent;
    border-right: 3px solid transparent;
    border-top: 4px solid currentColor;
    margin-left: 6px;
    vertical-align: middle;
}
```

### Command Box

#### Container
```css
.command-box {
    background: #f8f6f3;  /* Light cream */
    border: 1px solid var(--color-base-900);  /* Subtle border */
    border-radius: calc(var(--spacing) * 3);  /* 12px */
    overflow: hidden;
    max-width: 700px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);  /* Subtle elevation */
}
```

#### Tab Pills
```css
.tabs {
    display: flex;
    gap: calc(var(--spacing) * 2);  /* 8px */
    padding: calc(var(--spacing) * 4) calc(var(--spacing) * 4) 0;  /* 16px 16px 0 */
    background: transparent;
}

.tab {
    /* Typography */
    font-size: 0.6875rem;     /* 11px */
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;

    /* Spacing */
    padding: calc(var(--spacing) * 2.5) calc(var(--spacing) * 5);  /* 10px 20px */

    /* Style */
    background: transparent;
    border: none;
    color: var(--color-base-500);
    border-radius: calc(var(--spacing) * 2);  /* 8px - Pill shape */

    /* Interaction */
    cursor: pointer;
    transition: all 0.15s ease;
}

.tab.active {
    background: #e8e6e3;  /* Muted gray */
    color: var(--color-foreground);
}
```

#### Command Content
```css
.command-content {
    padding: calc(var(--spacing) * 5) calc(var(--spacing) * 6);  /* 20px 24px */
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(var(--spacing) * 4);  /* 16px */
}

.command {
    font-family: var(--font-geist-mono);  /* Monospace */
    font-size: 0.9375rem;  /* 15px */
    color: var(--color-foreground);
    display: flex;
    align-items: center;
    gap: calc(var(--spacing) * 2.5);  /* 10px */
}

.command::before {
    content: '>';
    color: var(--accent-100);  /* Orange */
    font-weight: 600;
}
```

#### Copy Button
```css
.copy-btn {
    background: transparent;
    border: none;
    cursor: pointer;
    padding: calc(var(--spacing) * 2);  /* 8px */
    color: var(--color-base-500);  /* Muted */
    display: flex;
    align-items: center;
    transition: color 0.15s ease;
}

.copy-btn:hover {
    color: var(--color-foreground);
}
```

### Code Preview Card

```css
.code-preview {
    /* Positioning */
    position: absolute;
    right: 120px;
    top: 50%;
    transform: translateY(-50%);

    /* Style */
    background: #1a1a1a;      /* Dark background */
    border: 1px solid #2a2a2a;
    border-radius: calc(var(--spacing) * 3);  /* 12px */

    /* Spacing */
    padding: calc(var(--spacing) * 5) calc(var(--spacing) * 6);  /* 20px 24px */

    /* Typography */
    font-family: var(--font-geist-mono);
    font-size: 0.8125rem;  /* 13px */
    line-height: 1.7;
    color: #a0a0a0;  /* Light gray text */

    /* Elevation */
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
```

### Decorative Elements

#### Dots (Small)
```css
.dot {
    position: absolute;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-base-800);  /* Light gray */
}
```

#### Accent Dots (Large)
```css
.accent-dot {
    position: absolute;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--accent-100);  /* Orange */
}
```

#### Lines
```css
.line {
    position: absolute;
    height: 1px;
    background: var(--color-base-900);  /* Very light gray */
    /* Width varies: 60px, 70px, 80px, 100px */
}
```

#### Star Icon
```css
.star {
    position: absolute;
    font-size: 2.5rem;  /* 40px */
    color: var(--color-foreground);
}
```

### Label with Animated Dot

```css
.label {
    display: flex;
    align-items: center;
    gap: calc(var(--spacing) * 2.5);  /* 10px */
    /* ... typography styles ... */
}

.label::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent-100);  /* Orange */
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

---

## Shadows & Elevation

The design uses subtle shadows for depth without overwhelming the minimal aesthetic.

### Shadow Scale

#### Light Elevation (Command Box)
```css
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
```
- Very subtle
- 2px vertical offset
- 8px blur
- 4% opacity

**Usage:** Elevated surfaces like input boxes, cards

#### Medium Elevation (Code Preview)
```css
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
```
- More pronounced
- 8px vertical offset
- 24px blur
- 12% opacity

**Usage:** Floating elements, tooltips, modals

### Shadow Best Practices

1. **Always use blur:** No hard shadows
2. **Vertical offset only:** No horizontal offset for natural appearance
3. **Low opacity:** Maximum 12% to maintain subtlety
4. **Black shadows only:** No colored shadows

---

## Animations & Transitions

### Pulse Animation (Indicator Dot)

```css
@keyframes pulse {
    0%, 100% {
        opacity: 1;
        transform: scale(1);
    }
    50% {
        opacity: 0.5;
        transform: scale(1.1);
    }
}

.label::before {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

**Characteristics:**
- 2-second duration
- Infinite loop
- Ease-in-out timing
- Fades to 50% opacity
- Scales to 110%

**Usage:** Attention-grabbing indicators (VISION label)

### Transitions

#### Standard Transition (150ms)
```css
transition: all 0.15s ease;
```

**Applied to:**
- Navigation links (color change)
- Buttons (hover effects)
- Tab pills (state change)
- Copy button (color change)

#### Color Transition (Specific)
```css
transition: color 0.15s ease;
```

**Applied to:**
- Text color changes
- Icon color changes

### Hover Effects

#### Button Lift
```css
.btn:hover {
    transform: translateY(-1px);
}
```
- 1px upward movement
- Creates sense of interactivity
- Subtle but noticeable

#### Color Changes
```css
.nav-link:hover {
    color: var(--color-foreground);
}

.copy-btn:hover {
    color: var(--color-foreground);
}
```
- From muted to full color
- Smooth transition

### Interactive Feedback

#### Copy Button Feedback
```javascript
copyBtn.addEventListener('click', () => {
    copyBtn.style.color = 'var(--accent-100)';  // Orange
    setTimeout(() => {
        copyBtn.style.color = '';  // Reset
    }, 1000);
});
```
- Instant visual feedback
- 1-second duration
- Uses accent color

---

## Border Radius

### Border Radius Scale

```css
--radius: .625rem;  /* Base: 10px */

/* Specific values */
calc(var(--spacing) * 1.5)  /* 6px - Buttons */
calc(var(--spacing) * 2)    /* 8px - Tab pills */
calc(var(--spacing) * 3)    /* 12px - Cards, command box, code preview */
```

### Usage by Component

#### Small Radius (6px)
```css
border-radius: calc(var(--spacing) * 1.5);
```
- Buttons (primary and secondary)
- Small interactive elements

#### Medium Radius (8px)
```css
border-radius: calc(var(--spacing) * 2);
```
- Tab pills
- Small cards

#### Large Radius (12px)
```css
border-radius: calc(var(--spacing) * 3);
```
- Command box
- Code preview
- Large cards
- Container elements

#### Full Radius (Circle)
```css
border-radius: 50%;
```
- Dots (decorative and animated)
- Circular icons
- Indicators

---

## Opacity & Transparency

### Opacity Scale

```css
/* Footer logos */
opacity: 0.35;   /* 35% - Very subtle */

/* Pulse animation mid-point */
opacity: 0.5;    /* 50% - Semi-transparent */

/* Shadow opacity */
rgba(0, 0, 0, 0.04)   /* 4% - Subtle shadow */
rgba(0, 0, 0, 0.12)   /* 12% - Medium shadow */
```

### Usage Guidelines

#### Low Opacity (0.35)
```css
.logos {
    opacity: 0.35;
}
```
**Usage:**
- Background elements
- Non-primary content
- Footer logos
- Watermarks

#### Medium Opacity (0.5)
```css
/* In pulse animation */
opacity: 0.5;
```
**Usage:**
- Animation states
- Hover intermediates
- Disabled states

### Transparency in Colors

#### Shadow Transparency
```css
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
```

**Best Practices:**
- Use rgba() for shadows
- Keep shadow opacity very low (≤12%)
- Black shadows only

---

## Layout System

### Max Width & Containment

```css
/* Header and main content */
max-width: 1600px;
margin: 0 auto;

/* Hero content column */
max-width: 720px;

/* Command box */
max-width: 700px;

/* Description text */
max-width: 600px;
```

**Width Strategy:**
- Wide containers (1600px) for modern displays
- Narrower content blocks for readability
- Automatic centering with `margin: 0 auto`

### Grid System

#### Hero Layout
```css
.hero {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;  /* 55% / 45% split */
    gap: calc(var(--spacing) * 20);      /* 80px */
    align-items: center;
    min-height: 520px;
}
```

**Design Notes:**
- Asymmetric grid (1.1:0.9 ratio)
- Content-heavy left column
- Decorative right column
- Large gap for breathing room

### Flexbox Patterns

#### Header
```css
header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
```

#### Navigation
```css
nav {
    display: flex;
    align-items: center;
    gap: calc(var(--spacing) * 1);  /* 4px */
}
```

#### Label with Dot
```css
.label {
    display: flex;
    align-items: center;
    gap: calc(var(--spacing) * 2.5);  /* 10px */
}
```

### Positioning

#### Absolute Positioning (Decorative Elements)
```css
.decorative-elements {
    position: absolute;
    inset: 0;
    pointer-events: none;  /* Don't block clicks */
    overflow: hidden;
}

.dot-1 { top: 15%; left: 55%; }
.accent-dot-1 { top: 25%; right: 35%; }
.star { top: 35%; right: 42%; }
```

#### Absolute Positioning (Code Preview)
```css
.code-preview {
    position: absolute;
    right: 120px;
    top: 50%;
    transform: translateY(-50%);  /* Perfect vertical center */
}
```

---

## Responsive Design

### Breakpoints

```css
/* Desktop: Default (no media query) */
/* Tablet: 1024px and below */
/* Mobile: 768px and below */

@media (max-width: 1024px) { /* Tablet */ }
@media (max-width: 768px) { /* Mobile */ }
```

### Responsive Patterns

#### Layout Changes
```css
/* Desktop: Two columns */
.hero {
    grid-template-columns: 1.1fr 0.9fr;
}

/* Tablet & Mobile: Single column */
@media (max-width: 1024px) {
    .hero {
        grid-template-columns: 1fr;
    }
}
```

#### Spacing Reduction
```css
/* Desktop */
padding: calc(var(--spacing) * 16);  /* 64px */

/* Tablet */
@media (max-width: 1024px) {
    padding: calc(var(--spacing) * 8);  /* 32px */
}

/* Mobile */
@media (max-width: 768px) {
    padding: calc(var(--spacing) * 6);  /* 24px */
}
```

#### Typography Scaling
```css
/* Desktop */
h1 { font-size: 5rem; }      /* 80px */

/* Tablet */
@media (max-width: 1024px) {
    h1 { font-size: 3.5rem; }  /* 56px */
}

/* Mobile */
@media (max-width: 768px) {
    h1 { font-size: 2.75rem; }  /* 44px */
}
```

#### Navigation Stacking
```css
@media (max-width: 768px) {
    header {
        flex-direction: column;
    }

    nav {
        flex-wrap: wrap;
        justify-content: center;
    }
}
```

---

## Common CSS Patterns & Utilities

### Reset & Base Styles

```css
*, ::backdrop, :after, :before {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
}

* {
    border-color: var(--color-base-800);
    outline-color: var(--color-base-800);
}
```

### Text Rendering Optimization

```css
body {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    text-wrap: pretty;
}
```

**Purpose:**
- Smoother font rendering on all browsers
- Better kerning and ligatures
- Intelligent line breaking

### Utility Classes

```css
.flex {
    display: flex;
}

.flex-col {
    flex-direction: column;
}

.gap-y-6 {
    row-gap: calc(var(--spacing) * 6);  /* 24px */
}
```

### Selection Styling

```css
*::selection {
    background-color: var(--color-accent-100);  /* Orange */
    color: var(--color-dark-base-primary);      /* Light */
}
```

---

## Example Component Code

### Complete Button Component

```html
<!-- Primary Button -->
<a href="#" class="btn btn-primary">Log In</a>

<!-- Secondary Button -->
<a href="#" class="btn btn-secondary">Contact Sales</a>
```

```css
.btn {
    font-family: var(--font-geist-sans);
    font-size: 0.8125rem;
    font-weight: 500;
    padding: calc(var(--spacing) * 2.5) calc(var(--spacing) * 5);
    border-radius: calc(var(--spacing) * 1.5);
    cursor: pointer;
    transition: all 0.15s ease;
    text-decoration: none;
    display: inline-block;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.btn-primary {
    background: var(--color-foreground);
    color: var(--color-background);
    border: 1px solid var(--color-foreground);
}

.btn-secondary {
    background: transparent;
    color: var(--color-foreground);
    border: 1px solid var(--color-base-800);
}

.btn:hover {
    transform: translateY(-1px);
}
```

### Complete Command Box Component

```html
<div class="command-box">
    <div class="tabs">
        <button class="tab active">MacOS / Linux</button>
        <button class="tab">Windows</button>
    </div>
    <div class="command-content">
        <div class="command">curl -fsSL https://app.factory.ai/cli | sh</div>
        <button class="copy-btn" aria-label="Copy command">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
        </button>
    </div>
</div>
```

```css
.command-box {
    background: #f8f6f3;
    border: 1px solid var(--color-base-900);
    border-radius: calc(var(--spacing) * 3);
    overflow: hidden;
    max-width: 700px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.tabs {
    display: flex;
    gap: calc(var(--spacing) * 2);
    padding: calc(var(--spacing) * 4) calc(var(--spacing) * 4) 0;
    background: transparent;
}

.tab {
    font-size: 0.6875rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: calc(var(--spacing) * 2.5) calc(var(--spacing) * 5);
    background: transparent;
    border: none;
    color: var(--color-base-500);
    cursor: pointer;
    transition: all 0.15s ease;
    border-radius: calc(var(--spacing) * 2);
}

.tab.active {
    background: #e8e6e3;
    color: var(--color-foreground);
}

.command-content {
    padding: calc(var(--spacing) * 5) calc(var(--spacing) * 6);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(var(--spacing) * 4);
}

.command {
    font-family: var(--font-geist-mono);
    font-size: 0.9375rem;
    color: var(--color-foreground);
    display: flex;
    align-items: center;
    gap: calc(var(--spacing) * 2.5);
}

.command::before {
    content: '>';
    color: var(--accent-100);
    font-weight: 600;
}

.copy-btn {
    background: transparent;
    border: none;
    cursor: pointer;
    padding: calc(var(--spacing) * 2);
    color: var(--color-base-500);
    display: flex;
    align-items: center;
    transition: color 0.15s ease;
}

.copy-btn:hover {
    color: var(--color-foreground);
}
```

```javascript
// Tab switching
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// Copy command
const copyBtn = document.querySelector('.copy-btn');
const command = document.querySelector('.command');
copyBtn.addEventListener('click', () => {
    const text = command.textContent.trim();
    navigator.clipboard.writeText(text).then(() => {
        copyBtn.style.color = 'var(--accent-100)';
        setTimeout(() => {
            copyBtn.style.color = '';
        }, 1000);
    });
});
```

### Complete Label with Animated Dot

```html
<div class="label">Vision</div>
```

```css
.label {
    display: flex;
    align-items: center;
    gap: calc(var(--spacing) * 2.5);
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--color-base-400);
    margin-bottom: calc(var(--spacing) * 7);
}

.label::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent-100);
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
    0%, 100% {
        opacity: 1;
        transform: scale(1);
    }
    50% {
        opacity: 0.5;
        transform: scale(1.1);
    }
}
```

### Complete Hero Section

```html
<div class="hero">
    <div class="hero-content">
        <div class="label">Vision</div>
        <h1>Agent-Native<br>Software<br>Development</h1>
        <p class="subtitle">The only software development agents that work everywhere you do.</p>
        <p class="description">From IDE to CI/CD - delegate complete tasks like refactors, incident response, and migrations to Droids without changing your tools, models, or workflow.</p>
        <!-- Command box here -->
    </div>
    <div class="decorative-elements">
        <!-- Decorative elements here -->
    </div>
</div>
```

```css
.hero {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: calc(var(--spacing) * 20);
    align-items: center;
    position: relative;
    min-height: 520px;
}

.hero-content {
    max-width: 720px;
}

h1 {
    font-family: var(--font-geist-sans);
    font-size: 5rem;
    font-weight: 300;
    line-height: 1;
    letter-spacing: -0.02em;
    margin-bottom: calc(var(--spacing) * 7);
    color: var(--color-foreground);
}

.subtitle {
    font-family: var(--font-geist-mono);
    font-size: 1.25rem;
    line-height: 1.6;
    color: var(--color-foreground);
    margin-bottom: calc(var(--spacing) * 5);
    font-weight: 400;
    word-spacing: -0.05em;
    letter-spacing: -0.02em;
}

.description {
    font-family: var(--font-geist-mono);
    font-size: 1rem;
    line-height: 1.65;
    color: var(--color-base-400);
    margin-bottom: calc(var(--spacing) * 10);
    max-width: 600px;
}

@media (max-width: 1024px) {
    .hero {
        grid-template-columns: 1fr;
    }
    h1 {
        font-size: 3.5rem;
    }
}
```

---

## Design Principles & Best Practices

### 1. Minimal & Clean
- Use whitespace generously
- Avoid clutter and unnecessary elements
- Let content breathe

### 2. Technical & Developer-Focused
- Use monospace fonts for technical content
- Include code snippets and terminal-style elements
- Maintain professional, not playful, tone

### 3. Subtle Interactions
- Keep animations under 200ms
- Use gentle hover effects (1px movements)
- Provide visual feedback without distraction

### 4. Consistent Spacing
- Always use the spacing system multipliers
- Maintain vertical rhythm in typography
- Use consistent gaps throughout

### 5. Typography Hierarchy
- Use font weight and size to create hierarchy
- Limit to 2 font families maximum
- Maintain readability with proper line height

### 6. Color Restraint
- Primarily neutral palette
- Use accent color sparingly
- Maintain high contrast for readability

### 7. Responsive First
- Design for all screen sizes
- Scale typography appropriately
- Adjust spacing for mobile

### 8. Accessibility
- Maintain contrast ratios (WCAG AA minimum)
- Provide focus states
- Use semantic HTML
- Include ARIA labels where needed

---

## CSS Variables Quick Reference

```css
/* Spacing */
--spacing: .25rem;  /* 4px base unit */

/* Colors - Backgrounds */
--color-background: #eee;
--light-base-secondary: #fafafa;

/* Colors - Text */
--color-foreground: #020202;
--color-base-400: #4d4947;  /* Muted text */
--color-base-500: #5c5855;  /* Inactive */

/* Colors - Borders */
--color-base-800: #b8b3b0;  /* Primary borders */
--color-base-900: #ccc9c7;  /* Subtle borders */

/* Colors - Accent */
--accent-100: #ef6f2e;  /* Orange */

/* Fonts */
--font-geist-sans: "Inter", ...;
--font-geist-mono: "SF Mono", "IBM Plex Mono", ...;

/* Radius */
--radius: .625rem;  /* 10px */
```

---

## File Structure Recommendation

```
/project
  /css
    - reset.css         (Box model, margins, padding reset)
    - variables.css     (All CSS custom properties)
    - typography.css    (Font styles, sizes, weights)
    - components.css    (Buttons, cards, inputs)
    - layout.css        (Grid, flex, positioning)
    - utilities.css     (Helper classes)
    - animations.css    (Keyframes, transitions)
  /js
    - interactions.js   (Click handlers, animations)
  /fonts
    - (If self-hosting fonts)
```

---

## Additional Notes

### Browser Support
- Modern browsers (last 2 versions)
- CSS Grid and Flexbox required
- CSS Custom Properties required
- Use PostCSS for vendor prefixes if needed

### Performance Considerations
- Use `font-display: swap` for web fonts
- Minimize CSS file size
- Use CSS containment where applicable
- Optimize images and SVGs

### Maintenance
- Document color changes in variables
- Keep spacing consistent using calc()
- Test responsive breakpoints regularly
- Audit accessibility periodically

---

## Version History

**Version 1.0** - Initial style guide based on Factory AI website clone
- Complete color system
- Dual-font typography system (Inter + SF Mono/IBM Plex Mono)
- 4px spacing system
- Component library
- Animation patterns
- Responsive design patterns

---

*This style guide is a living document and should be updated as the design system evolves.*
