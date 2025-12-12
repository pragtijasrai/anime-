import React from 'react';
import { motion } from 'framer-motion';
import { useTheme, animeThemes } from '../contexts/ThemeContext';
import { Palette, Sparkles } from 'lucide-react';

const ThemeShowcase = () => {
  const { theme, currentTheme, changeTheme, isTransitioning } = useTheme();

  const themeCards = Object.entries(animeThemes).map(([key, themeData]) => ({
    key,
    ...themeData,
    preview: {
      'default': '🌙',
      'demon-slayer': '⚔️',
      'jujutsu-kaisen': '🔮',
      'naruto': '🍃',
      'one-piece': '🏴‍☠️',
      'attack-on-titan': '🗡️'
    }[key] || '🎨'
  }));

  return (
    <section className="theme-showcase">
      <div className="container">
        <motion.div
          className="showcase-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="header-content">
            <Palette size={32} style={{ color: theme.primary }} />
            <div>
              <h2 style={{ color: theme.textPrimary }}>
                Dynamic Anime Themes
              </h2>
              <p style={{ color: theme.textSecondary }}>
                Experience your favorite anime with immersive themes that transform the entire website
              </p>
            </div>
          </div>
          
          <motion.div
            className="current-theme-indicator"
            animate={{
              boxShadow: `0 0 30px ${theme.glow}60`,
            }}
            style={{
              background: `linear-gradient(45deg, ${theme.primary}, ${theme.secondary})`,
              color: theme.textPrimary
            }}
          >
            <Sparkles size={20} />
            Currently: {theme.name}
          </motion.div>
        </motion.div>

        <div className="theme-grid">
          {themeCards.map((themeCard, index) => (
            <motion.div
              key={themeCard.key}
              className={`theme-card ${currentTheme === themeCard.key ? 'active' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
              }}
              onClick={() => changeTheme(themeCard.key)}
              style={{
                background: currentTheme === themeCard.key 
                  ? `linear-gradient(135deg, ${themeCard.primary}20, ${themeCard.secondary}20)`
                  : theme.cardBg,
                border: currentTheme === themeCard.key 
                  ? `2px solid ${themeCard.primary}`
                  : `1px solid ${theme.primary}20`,
                cursor: 'pointer'
              }}
            >
              <div className="theme-preview">
                <div 
                  className="preview-gradient"
                  style={{
                    background: themeCard.background
                  }}
                />
                <div className="preview-emoji">
                  {themeCard.preview}
                </div>
              </div>

              <div className="theme-info">
                <h3 style={{ 
                  color: currentTheme === themeCard.key ? themeCard.primary : theme.textPrimary 
                }}>
                  {themeCard.name}
                </h3>
                
                <div className="color-palette">
                  <div 
                    className="color-dot"
                    style={{ background: themeCard.primary }}
                    title="Primary Color"
                  />
                  <div 
                    className="color-dot"
                    style={{ background: themeCard.secondary }}
                    title="Secondary Color"
                  />
                  <div 
                    className="color-dot"
                    style={{ background: themeCard.accent }}
                    title="Accent Color"
                  />
                </div>

                {currentTheme === themeCard.key && (
                  <motion.div
                    className="active-indicator"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{ color: themeCard.primary }}
                  >
                    ✓ Active Theme
                  </motion.div>
                )}
              </div>

              <motion.div
                className="theme-glow"
                animate={{
                  opacity: currentTheme === themeCard.key ? 0.6 : 0,
                  scale: currentTheme === themeCard.key ? 1.05 : 1,
                }}
                style={{
                  background: `radial-gradient(circle, ${themeCard.glow}40, transparent)`,
                }}
              />
            </motion.div>
          ))}
        </div>

        {isTransitioning && (
          <motion.div
            className="transition-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              background: `radial-gradient(circle, ${theme.primary}20, transparent)`,
            }}
          >
            <div className="transition-content">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                style={{ color: theme.primary }}
              >
                <Sparkles size={40} />
              </motion.div>
              <p style={{ color: theme.textPrimary }}>
                Switching to {animeThemes[currentTheme]?.name}...
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ThemeShowcase;