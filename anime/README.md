# 🌟 AnimeStore - Dark Themed Anime E-commerce Website

A stunning, dark-themed anime merchandise e-commerce website inspired by Epic Games Store, featuring dynamic anime-based themes, 3D effects, and smooth animations.

## ✨ Features

### 🎨 Dynamic Theme System
- **6 Anime-Based Themes**: Default Dark, Demon Slayer, Jujutsu Kaisen, Naruto, One Piece, Attack on Titan
- **Automatic Theme Switching**: Background, colors, and UI elements change based on selected anime
- **Smooth Transitions**: Seamless theme transitions with visual effects

### 🛍️ E-commerce Functionality
- **Product Categories**: Keychains, Phone Covers, Laptop Stickers, Charging Accessories, Kawaii Items, Apparel
- **Advanced Filtering**: By category, anime series, price range, and ratings
- **Product Search**: Real-time search across products and anime series
- **Shopping Cart**: Add to cart with quantity selection and variant options

### 🎭 Premium UI/UX
- **3D Effects**: Hover cards with rotation and depth effects
- **Particle Background**: Dynamic 3D particle system using Three.js
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Responsive Design**: Optimized for all screen sizes

### 📱 Pages Included
- **Homepage**: Hero banner, featured products, category sections
- **Product Listing**: Advanced filtering, sorting, grid/list views
- **Product Detail**: Image gallery, variants, specifications, reviews
- **Theme Switcher**: Dynamic anime-based theme selection

## 🎨 Color Palettes & Themes

### Default Dark Theme
```css
Primary: #8B5CF6 (Purple)
Secondary: #06B6D4 (Cyan)
Accent: #F59E0B (Amber)
Background: Linear gradient from #0F0F23 to #16213E
```

### Demon Slayer Theme
```css
Primary: #00FF88 (Neon Green)
Secondary: #FF6B6B (Red)
Accent: #FFD93D (Yellow)
Background: Dark forest gradient with green tints
```

### Jujutsu Kaisen Theme
```css
Primary: #FF3366 (Pink Red)
Secondary: #6366F1 (Indigo)
Accent: #F59E0B (Amber)
Background: Dark purple gradient
```

### Naruto Theme
```css
Primary: #FF8C00 (Orange)
Secondary: #4169E1 (Royal Blue)
Accent: #FFD700 (Gold)
Background: Warm orange-brown gradient
```

### One Piece Theme
```css
Primary: #FF4444 (Red)
Secondary: #4A90E2 (Blue)
Accent: #FFD700 (Gold)
Background: Ocean blue gradient
```

### Attack on Titan Theme
```css
Primary: #8B4513 (Brown)
Secondary: #DC143C (Crimson)
Accent: #DAA520 (Goldenrod)
Background: Earth tone gradient
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd anime-store
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

## 🛠️ Tech Stack

### Core Technologies
- **React 19.2.0**: Modern React with hooks and context
- **Vite**: Fast build tool and development server
- **React Router DOM**: Client-side routing

### Animation & 3D
- **Framer Motion**: Smooth animations and transitions
- **Three.js**: 3D graphics and particle systems
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers for Three.js

### UI & Icons
- **Lucide React**: Beautiful, customizable icons
- **CSS Custom Properties**: Dynamic theming system

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.jsx       # Navigation with theme switcher
│   ├── HeroBanner.jsx   # Animated hero section
│   ├── ProductCard.jsx  # 3D product cards
│   └── ParticleBackground.jsx # 3D particle system
├── contexts/            # React contexts
│   └── ThemeContext.jsx # Theme management system
├── pages/              # Main application pages
│   ├── HomePage.jsx    # Landing page
│   ├── ProductListingPage.jsx # Product catalog
│   └── ProductDetailPage.jsx  # Product details
├── App.jsx             # Main application component
├── App.css             # Global styles and animations
└── main.jsx            # Application entry point
```

## 🎯 Key Components

### ThemeContext
Manages dynamic anime-based themes with smooth transitions:
- Theme switching with visual effects
- CSS custom properties for dynamic styling
- Anime-specific color palettes and backgrounds

### ProductCard
3D animated product cards featuring:
- Hover effects with rotation and scaling
- Overlay actions (quick view, wishlist)
- Dynamic pricing and rating display
- Smooth animations and glow effects

### HeroBanner
Epic Games Store inspired hero section:
- Auto-rotating slides with anime themes
- Parallax effects and floating particles
- Call-to-action buttons with theme switching
- Responsive image galleries

### ParticleBackground
Three.js powered particle system:
- Dynamic 3D particles matching theme colors
- Smooth rotation and movement
- Performance optimized rendering

## 🎨 Design Guidelines

### Typography
- **Primary Font**: Inter (clean, modern)
- **Headings**: 900 weight for impact
- **Body**: 400-600 weight for readability
- **Accent Text**: Gradient text effects

### Spacing & Layout
- **Grid System**: CSS Grid with responsive breakpoints
- **Spacing Scale**: 0.5rem increments (8px base)
- **Border Radius**: 8px-24px for modern feel
- **Max Width**: 1400px for content containers

### Animation Principles
- **Duration**: 0.3s for micro-interactions, 0.8s for page transitions
- **Easing**: Smooth ease-in-out curves
- **Stagger**: 0.1s delays for list animations
- **Hover States**: Subtle scale and position changes

### Color Usage
- **Primary**: Main brand color, CTAs, links
- **Secondary**: Supporting elements, borders
- **Accent**: Highlights, badges, success states
- **Background**: Gradients for depth and atmosphere

## 📱 Responsive Breakpoints

```css
/* Desktop First Approach */
@media (max-width: 1024px) { /* Tablet */ }
@media (max-width: 768px)  { /* Mobile Large */ }
@media (max-width: 480px)  { /* Mobile Small */ }
```

## 🔧 Customization

### Adding New Themes
1. Add theme configuration to `animeThemes` in `ThemeContext.jsx`
2. Include color palette and background gradients
3. Update theme selector in `Header.jsx`

### Adding New Product Categories
1. Update category arrays in components
2. Add category-specific filtering logic
3. Include category icons from Lucide React

### Modifying Animations
1. Adjust Framer Motion variants in components
2. Update CSS transition durations
3. Customize Three.js particle parameters

## 🚀 Deployment

### Build Optimization
```bash
npm run build
npm run preview  # Preview production build
```

### Environment Variables
Create `.env` file for configuration:
```env
VITE_API_URL=your_api_endpoint
VITE_STRIPE_KEY=your_stripe_key
```

## 🎮 Epic Games Store Inspiration

This project draws inspiration from Epic Games Store's:
- **Dark aesthetic** with premium feel
- **Card-based layouts** with hover effects
- **Smooth animations** and transitions
- **Category-based navigation**
- **Hero banners** with rotating content
- **Modern typography** and spacing

## 🌟 Future Enhancements

- [ ] User authentication and profiles
- [ ] Shopping cart persistence
- [ ] Payment integration (Stripe)
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced search with filters
- [ ] Mobile app version
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Order tracking

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

**Built with ❤️ for anime fans worldwide** 🌸