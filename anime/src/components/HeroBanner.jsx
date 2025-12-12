import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { theme, changeTheme } = useTheme();

  const heroSlides = [
    {
      id: 1,
      title: 'Demon Slayer Collection',
      subtitle: 'Breathe and become one with the blade',
      description: 'Exclusive Tanjiro and Nezuko merchandise featuring authentic designs from the hit anime series.',
      image: '/api/placeholder/800/600',
      theme: 'demon-slayer',
      cta: 'Explore Collection',
      price: 'Starting at $12.99'
    },
    {
      id: 2,
      title: 'Jujutsu Kaisen Specials',
      subtitle: 'Domain Expansion: Infinite Merchandise',
      description: 'Limited edition Gojo, Yuji, and Sukuna items that will curse you with their awesomeness.',
      image: '/api/placeholder/800/600',
      theme: 'jujutsu-kaisen',
      cta: 'Shop Now',
      price: 'From $15.99'
    },
    {
      id: 3,
      title: 'Naruto Legacy',
      subtitle: 'Believe it! The ultimate ninja gear',
      description: 'Hokage-approved merchandise featuring your favorite characters from the Hidden Leaf Village.',
      image: '/api/placeholder/800/600',
      theme: 'naruto',
      cta: 'Discover More',
      price: 'Starting $9.99'
    },
    {
      id: 4,
      title: 'One Piece Treasures',
      subtitle: 'Set sail for the Grand Line of merchandise',
      description: 'Pirate King worthy collectibles from the Straw Hat crew and beyond.',
      image: '/api/placeholder/800/600',
      theme: 'one-piece',
      cta: 'Join the Crew',
      price: 'From $11.99'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const currentHero = heroSlides[currentSlide];

  return (
    <div className="hero-banner">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="hero-slide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            background: `linear-gradient(135deg, ${theme.background}), url(${currentHero.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay',
          }}
        >
          <div className="hero-content">
            <motion.div
              className="hero-text"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <motion.h1
                className="hero-title"
                style={{ color: theme.textPrimary }}
              >
                {currentHero.title}
              </motion.h1>
              
              <motion.p
                className="hero-subtitle"
                style={{ color: theme.primary }}
              >
                {currentHero.subtitle}
              </motion.p>
              
              <motion.p
                className="hero-description"
                style={{ color: theme.textSecondary }}
              >
                {currentHero.description}
              </motion.p>

              <motion.div
                className="hero-price"
                style={{ color: theme.accent }}
              >
                {currentHero.price}
              </motion.div>

              <div className="hero-actions">
                <motion.button
                  className="hero-cta primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => changeTheme(currentHero.theme)}
                  style={{
                    background: `linear-gradient(45deg, ${theme.primary}, ${theme.secondary})`,
                    color: theme.textPrimary,
                  }}
                >
                  {currentHero.cta}
                </motion.button>

                <motion.button
                  className="hero-cta secondary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    border: `2px solid ${theme.primary}`,
                    color: theme.primary,
                  }}
                >
                  <Play size={20} />
                  Watch Trailer
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              className="hero-image"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <motion.img
                src={currentHero.image}
                alt={currentHero.title}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ duration: 0.3 }}
              />
              
              <motion.div
                className="image-glow"
                animate={{
                  boxShadow: `0 0 60px ${theme.glow}60`,
                }}
              />
            </motion.div>
          </div>

          {/* Navigation Controls */}
          <div className="hero-controls">
            <motion.button
              className="hero-nav prev"
              onClick={prevSlide}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{
                background: `${theme.cardBg}80`,
                color: theme.textPrimary,
                border: `1px solid ${theme.primary}40`,
              }}
            >
              <ChevronLeft size={24} />
            </motion.button>

            <motion.button
              className="hero-nav next"
              onClick={nextSlide}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{
                background: `${theme.cardBg}80`,
                color: theme.textPrimary,
                border: `1px solid ${theme.primary}40`,
              }}
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>

          {/* Slide Indicators */}
          <div className="hero-indicators">
            {heroSlides.map((_, index) => (
              <motion.button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                whileHover={{ scale: 1.2 }}
                style={{
                  background: index === currentSlide ? theme.primary : `${theme.textSecondary}40`,
                }}
              />
            ))}
          </div>

          {/* Floating Elements */}
          <motion.div
            className="floating-elements"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="floating-particle"
                style={{
                  background: theme.particles,
                  left: `${20 + i * 15}%`,
                  animationDelay: `${i * 0.5}s`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default HeroBanner;