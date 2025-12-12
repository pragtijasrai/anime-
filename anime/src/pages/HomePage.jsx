import React, { useState } from 'react';
import { motion } from 'framer-motion';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import ThemeShowcase from '../components/ThemeShowcase';
import { useTheme } from '../contexts/ThemeContext';
import { Flame, Star, Clock, Gift, Package, Zap } from 'lucide-react';

const HomePage = () => {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample product data
  const featuredProducts = [
    {
      id: 1,
      name: 'Tanjiro Kamado Keychain',
      category: 'Keychains',
      anime: 'Demon Slayer',
      price: 12.99,
      originalPrice: 15.99,
      image: '/api/placeholder/300/300',
      rating: 5,
      reviews: 128,
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'Gojo Satoru Phone Case',
      category: 'Phone Covers',
      anime: 'Jujutsu Kaisen',
      price: 24.99,
      image: '/api/placeholder/300/300',
      rating: 4,
      reviews: 89,
      badge: 'Limited'
    },
    {
      id: 3,
      name: 'Naruto Laptop Stickers Set',
      category: 'Laptop Stickers',
      anime: 'Naruto',
      price: 8.99,
      originalPrice: 12.99,
      image: '/api/placeholder/300/300',
      rating: 5,
      reviews: 256,
      badge: 'Sale'
    },
    {
      id: 4,
      name: 'Luffy Wireless Charger',
      category: 'Charging Accessories',
      anime: 'One Piece',
      price: 34.99,
      image: '/api/placeholder/300/300',
      rating: 4,
      reviews: 67,
      badge: 'New'
    },
    {
      id: 5,
      name: 'Kawaii Totoro Plushie',
      category: 'Kawaii Items',
      anime: 'My Neighbor Totoro',
      price: 19.99,
      image: '/api/placeholder/300/300',
      rating: 5,
      reviews: 342,
      badge: 'Popular'
    },
    {
      id: 6,
      name: 'Attack on Titan Hoodie',
      category: 'Apparel',
      anime: 'Attack on Titan',
      price: 49.99,
      originalPrice: 59.99,
      image: '/api/placeholder/300/300',
      rating: 4,
      reviews: 156,
      badge: 'Limited'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', icon: Package },
    { id: 'keychains', name: 'Keychains', icon: Star },
    { id: 'phone-covers', name: 'Phone Covers', icon: Package },
    { id: 'laptop-stickers', name: 'Laptop Stickers', icon: Star },
    { id: 'charging', name: 'Charging', icon: Zap },
    { id: 'kawaii', name: 'Kawaii Items', icon: Gift },
  ];

  const sections = [
    {
      title: 'Featured Anime',
      subtitle: 'Trending series and collections',
      icon: Flame,
      products: featuredProducts.slice(0, 4)
    },
    {
      title: 'New Arrivals',
      subtitle: 'Fresh drops from your favorite series',
      icon: Clock,
      products: featuredProducts.slice(2, 6)
    },
    {
      title: 'Limited Editions',
      subtitle: 'Exclusive items - limited stock',
      icon: Star,
      products: featuredProducts.filter(p => p.badge === 'Limited')
    }
  ];

  const handleAddToCart = (product) => {
    console.log('Added to cart:', product);
    // Add cart logic here
  };

  const handleQuickView = (product) => {
    console.log('Quick view:', product);
    // Add quick view modal logic here
  };

  return (
    <div className="homepage">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Category Filter */}
      <section className="category-section">
        <div className="container">
          <motion.div
            className="category-filter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <motion.button
                  key={category.id}
                  className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  style={{
                    background: selectedCategory === category.id 
                      ? `linear-gradient(45deg, ${theme.primary}, ${theme.secondary})`
                      : theme.cardBg,
                    color: selectedCategory === category.id ? theme.textPrimary : theme.textSecondary,
                    border: `1px solid ${theme.primary}40`,
                  }}
                >
                  <IconComponent size={20} />
                  {category.name}
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Product Sections */}
      {sections.map((section, sectionIndex) => {
        const IconComponent = section.icon;
        return (
          <section key={section.title} className="product-section">
            <div className="container">
              <motion.div
                className="section-header"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: sectionIndex * 0.2 }}
              >
                <div className="section-title-wrapper">
                  <IconComponent 
                    size={32} 
                    style={{ color: theme.primary }} 
                  />
                  <div>
                    <h2 className="section-title" style={{ color: theme.textPrimary }}>
                      {section.title}
                    </h2>
                    <p className="section-subtitle" style={{ color: theme.textSecondary }}>
                      {section.subtitle}
                    </p>
                  </div>
                </div>
                
                <motion.button
                  className="view-all-btn"
                  whileHover={{ scale: 1.05 }}
                  style={{
                    color: theme.primary,
                    border: `1px solid ${theme.primary}`,
                  }}
                >
                  View All
                </motion.button>
              </motion.div>

              <motion.div
                className="products-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: sectionIndex * 0.2 + 0.3 }}
              >
                {section.products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: sectionIndex * 0.2 + index * 0.1 }}
                  >
                    <ProductCard
                      product={product}
                      onAddToCart={handleAddToCart}
                      onQuickView={handleQuickView}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        );
      })}

      {/* Theme Showcase */}
      <ThemeShowcase />

      {/* Promotional Banner */}
      <section className="promo-section">
        <div className="container">
          <motion.div
            className="promo-banner"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              background: `linear-gradient(135deg, ${theme.primary}20, ${theme.secondary}20)`,
              border: `1px solid ${theme.primary}40`,
            }}
          >
            <div className="promo-content">
              <h3 style={{ color: theme.textPrimary }}>
                Join the Anime Merchandise Revolution!
              </h3>
              <p style={{ color: theme.textSecondary }}>
                Get exclusive access to limited drops, early releases, and member-only discounts.
              </p>
              <motion.button
                className="promo-cta"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background: `linear-gradient(45deg, ${theme.primary}, ${theme.secondary})`,
                  color: theme.textPrimary,
                }}
              >
                Sign Up Now
              </motion.button>
            </div>
            
            <motion.div
              className="promo-decoration"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                background: `conic-gradient(${theme.primary}, ${theme.secondary}, ${theme.accent}, ${theme.primary})`,
              }}
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;