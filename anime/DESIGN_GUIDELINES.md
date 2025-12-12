# 🎨 AnimeStore Design Guidelines

## 📝 Overview
This document outlines the comprehensive design system for AnimeStore, a dark-themed anime merchandise e-commerce website inspired by Epic Games Store.

## 🎨 Color System

### Theme Structure
Each anime theme follows a consistent structure with 8 core colors:

```javascript
{
  primary: '#COLOR',      // Main brand color, CTAs, links
  secondary: '#COLOR',    // Supporting elements, borders
  accent: '#COLOR',       // Highlights, badges, success states
  background: 'gradient', // Main background gradient
  cardBg: 'rgba(...)',   // Card backgrounds with transparency
  textPrimary: '#COLOR', // Main text color
  textSecondary: '#COLOR', // Secondary text, descriptions
  particles: '#COLOR',   // 3D particle system color
  glow: '#COLOR'         // Glow effects and shadows
}
```

### Color Palettes

#### 🌙 Default Dark Theme
```css
--primary: #8B5CF6;     /* Purple - Modern, premium */
--secondary: #06B6D4;   /* Cyan - Tech, digital */
--accent: #F59E0B;      /* Amber - Attention, success */
--background: linear-gradient(135deg, #0F0F23 0%, #1A1A2E 50%, #16213E 100%);
--text-primary: #FFFFFF;
--text-secondary: #B8BCC8;
```

#### ⚔️ Demon Slayer Theme
```css
--primary: #00FF88;     /* Neon Green - Tanjiro's blade */
--secondary: #FF6B6B;   /* Red - Demon blood */
--accent: #FFD93D;      /* Yellow - Sun breathing */
--background: linear-gradient(135deg, #0A0A0A 0%, #1A2F1A 50%, #0F2A0F 100%);
--particles: #00FF88;   /* Green particles like breathing effects */
```

#### 🔮 Jujutsu Kaisen Theme
```css
--primary: #FF3366;     /* Pink Red - Sukuna's power */
--secondary: #6366F1;   /* Indigo - Cursed energy */
--accent: #F59E0B;      /* Amber - Domain expansion */
--background: linear-gradient(135deg, #1A0A1A 0%, #2D1B2D 50%, #1F0F1F 100%);
--particles: #FF3366;   /* Red particles like cursed energy */
```

#### 🍃 Naruto Theme
```css
--primary: #FF8C00;     /* Orange - Naruto's jumpsuit */
--secondary: #4169E1;   /* Royal Blue - Sasuke's chakra */
--accent: #FFD700;      /* Gold - Hokage elements */
--background: linear-gradient(135deg, #1A1A0A 0%, #2D2A1B 50%, #1F1F0F 100%);
--particles: #FF8C00;   /* Orange particles like chakra */
```

#### 🏴‍☠️ One Piece Theme
```css
--primary: #FF4444;     /* Red - Luffy's vest */
--secondary: #4A90E2;   /* Blue - Ocean waves */
--accent: #FFD700;      /* Gold - Treasure */
--background: linear-gradient(135deg, #0A1A2A 0%, #1B2D3D 50%, #0F1F2F 100%);
--particles: #FF4444;   /* Red particles like Gear effects */
```

#### 🗡️ Attack on Titan Theme
```css
--primary: #8B4513;     /* Brown - Military uniform */
--secondary: #DC143C;   /* Crimson - Titan blood */
--accent: #DAA520;      /* Goldenrod - Survey Corps */
--background: linear-gradient(135deg, #2A1A0A 0%, #3D2D1B 50%, #2F1F0F 100%);
--particles: #8B4513;   /* Brown particles like dust */
```

## 🔤 Typography

### Font Stack
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
```

### Font Weights & Usage
- **300 (Light)**: Subtle text, captions
- **400 (Regular)**: Body text, descriptions
- **500 (Medium)**: Navigation, buttons
- **600 (Semi-Bold)**: Subheadings, labels
- **700 (Bold)**: Section titles
- **800 (Extra-Bold)**: Page headings
- **900 (Black)**: Hero titles, brand name

### Typography Scale
```css
/* Hero Title */
font-size: 3.5rem;
font-weight: 900;
line-height: 1.1;

/* Page Title */
font-size: 2.5rem;
font-weight: 800;
line-height: 1.2;

/* Section Title */
font-size: 2rem;
font-weight: 700;
line-height: 1.3;

/* Card Title */
font-size: 1.25rem;
font-weight: 700;
line-height: 1.3;

/* Body Large */
font-size: 1.1rem;
font-weight: 400;
line-height: 1.6;

/* Body Regular */
font-size: 1rem;
font-weight: 400;
line-height: 1.6;

/* Body Small */
font-size: 0.9rem;
font-weight: 400;
line-height: 1.5;

/* Caption */
font-size: 0.8rem;
font-weight: 500;
line-height: 1.4;
```

### Text Effects
```css
/* Gradient Text */
background: linear-gradient(45deg, var(--primary), var(--secondary));
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;

/* Glow Effect */
text-shadow: 0 0 20px var(--glow)60;

/* Subtle Shadow */
text-shadow: 0 2px 4px rgba(0,0,0,0.3);
```

## 🎭 Animation System

### Duration Standards
```css
/* Micro-interactions */
--duration-fast: 0.15s;

/* Standard interactions */
--duration-normal: 0.3s;

/* Page transitions */
--duration-slow: 0.8s;

/* Hero animations */
--duration-hero: 1.2s;
```

### Easing Functions
```css
/* Standard easing */
--ease-standard: cubic-bezier(0.4, 0.0, 0.2, 1);

/* Smooth easing */
--ease-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94);

/* Bounce easing */
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);

/* Sharp easing */
--ease-sharp: cubic-bezier(0.4, 0.0, 0.6, 1);
```

### Framer Motion Variants
```javascript
// Page transitions
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

// Stagger children
const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Hover effects
const hoverVariants = {
  hover: {
    scale: 1.05,
    y: -5,
    transition: { duration: 0.3 }
  }
};

// 3D card rotation
const cardVariants = {
  hover: {
    rotateY: 5,
    scale: 1.02,
    transition: { duration: 0.3 }
  }
};
```

### CSS Animations
```css
/* Floating animation */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

/* Pulse glow */
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px var(--glow)40; }
  50% { box-shadow: 0 0 40px var(--glow)80; }
}

/* Particle drift */
@keyframes particle-drift {
  0% { transform: translateY(0) rotate(0deg); opacity: 0.3; }
  50% { opacity: 0.8; }
  100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
}

/* Shimmer effect */
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
```

## 📐 Layout System

### Grid System
```css
/* Container max-widths */
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-2xl: 1400px;

/* Grid gaps */
--gap-xs: 0.5rem;
--gap-sm: 1rem;
--gap-md: 1.5rem;
--gap-lg: 2rem;
--gap-xl: 3rem;
--gap-2xl: 4rem;
```

### Spacing Scale
```css
/* Based on 8px grid */
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-10: 2.5rem;  /* 40px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-20: 5rem;    /* 80px */
--space-24: 6rem;    /* 96px */
```

### Border Radius
```css
--radius-sm: 6px;    /* Small elements */
--radius-md: 8px;    /* Buttons, inputs */
--radius-lg: 12px;   /* Cards, modals */
--radius-xl: 16px;   /* Large cards */
--radius-2xl: 20px;  /* Hero sections */
--radius-3xl: 24px;  /* Special elements */
--radius-full: 9999px; /* Pills, circles */
```

## 🎨 Component Specifications

### Product Cards
```css
/* Dimensions */
min-width: 300px;
aspect-ratio: 3/4;
padding: 1.5rem;

/* Effects */
backdrop-filter: blur(10px);
border: 1px solid var(--primary)20;
border-radius: var(--radius-xl);

/* Hover state */
transform: translateY(-10px);
box-shadow: 0 20px 40px rgba(0,0,0,0.3);
```

### Buttons
```css
/* Primary Button */
padding: 0.75rem 2rem;
border-radius: var(--radius-md);
background: linear-gradient(45deg, var(--primary), var(--secondary));
font-weight: 600;
transition: all 0.3s ease;

/* Secondary Button */
background: transparent;
border: 2px solid var(--primary);
color: var(--primary);

/* Icon Button */
width: 50px;
height: 50px;
border-radius: var(--radius-md);
background: var(--card-bg);
backdrop-filter: blur(10px);
```

### Navigation
```css
/* Header */
position: fixed;
top: 0;
backdrop-filter: blur(20px);
background: var(--card-bg)95;
border-bottom: 1px solid var(--primary)30;

/* Nav Links */
font-weight: 500;
transition: all 0.3s ease;
position: relative;

/* Underline effect */
&::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--primary);
  transition: width 0.3s ease;
}

&:hover::after {
  width: 100%;
}
```

## 🌟 Effects & Interactions

### Glow Effects
```css
/* Card glow */
.card-glow {
  position: absolute;
  inset: -2px;
  background: radial-gradient(circle, var(--glow)40, transparent);
  border-radius: inherit;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card:hover .card-glow {
  opacity: 0.6;
}
```

### Glass Morphism
```css
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}
```

### Particle System
```javascript
// Three.js particle configuration
const particleConfig = {
  count: 5000,
  size: 0.002,
  color: theme.particles,
  speed: 0.01,
  radius: 1.5,
  opacity: 0.6
};
```

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile first approach */
@media (min-width: 480px) { /* Mobile Large */ }
@media (min-width: 768px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1280px) { /* Large Desktop */ }
@media (min-width: 1536px) { /* Extra Large */ }
```

### Mobile Optimizations
- Touch-friendly button sizes (min 44px)
- Simplified navigation with hamburger menu
- Stacked layouts for better readability
- Reduced animation complexity
- Optimized image sizes

## 🎯 Accessibility

### Color Contrast
- Minimum 4.5:1 ratio for normal text
- Minimum 3:1 ratio for large text
- Focus indicators with 2px outline
- High contrast mode support

### Interactive Elements
```css
/* Focus states */
:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 🚀 Performance Guidelines

### Animation Performance
- Use `transform` and `opacity` for animations
- Avoid animating `width`, `height`, `top`, `left`
- Use `will-change` sparingly
- Implement `IntersectionObserver` for scroll animations

### Image Optimization
- WebP format with fallbacks
- Responsive images with `srcset`
- Lazy loading for below-fold content
- Placeholder blur effects

### Code Splitting
- Route-based code splitting
- Component lazy loading
- Dynamic imports for heavy libraries

## 🎨 Brand Guidelines

### Logo Usage
- Minimum size: 120px width
- Clear space: 1x logo height on all sides
- Dark backgrounds only
- Gradient text treatment allowed

### Voice & Tone
- **Enthusiastic** but not overwhelming
- **Knowledgeable** about anime culture
- **Premium** quality focus
- **Inclusive** and welcoming
- **Playful** with anime references

### Imagery Style
- High contrast, vibrant colors
- Dark, moody backgrounds
- Authentic anime artwork
- Product photography with dramatic lighting
- Consistent filter/treatment across all images

---

*This design system ensures consistency, accessibility, and premium user experience across the entire AnimeStore platform.*