import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, User, Menu, X, Heart } from 'lucide-react';
import { useTheme, animeThemes } from '../contexts/ThemeContext';

const Header = ({ cartCount = 0 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isThemeSelectorOpen, setIsThemeSelectorOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { theme, currentTheme, changeTheme, availableThemes } = useTheme();

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Categories', href: '/categories' },
    { name: 'Featured', href: '/featured' },
    { name: 'New Arrivals', href: '/new' },
    { name: 'Limited Edition', href: '/limited' },
    { name: 'Bundles', href: '/bundles' }
  ];

  return (
    <motion.header
      className="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      style={{
        background: `${theme.cardBg}95`,
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${theme.primary}30`,
      }}
    >
      <div className="header-container">
        {/* Logo */}
        <motion.div
          className="logo"
          whileHover={{ scale: 1.05 }}
          style={{ color: theme.primary }}
        >
          <span className="logo-text">AnimeStore</span>
          <motion.div
            className="logo-glow"
            animate={{
              boxShadow: `0 0 20px ${theme.glow}60`,
            }}
          />
        </motion.div>

        {/* Navigation */}
        <nav className="nav-desktop">
          {navItems.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="nav-link"
              whileHover={{ y: -2 }}
              style={{ color: theme.textPrimary }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {item.name}
            </motion.a>
          ))}
        </nav>

        {/* Search Bar */}
        <motion.div
          className="search-container"
          whileFocus={{ scale: 1.02 }}
          style={{
            background: theme.cardBg,
            border: `1px solid ${theme.primary}40`,
          }}
        >
          <Search size={20} style={{ color: theme.textSecondary }} />
          <input
            type="text"
            placeholder="Search anime merchandise..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
            style={{
              color: theme.textPrimary,
              background: 'transparent',
            }}
          />
        </motion.div>

        {/* Theme Selector */}
        <div className="theme-selector">
          <motion.button
            className="theme-btn"
            onClick={() => setIsThemeSelectorOpen(!isThemeSelectorOpen)}
            whileHover={{ scale: 1.05 }}
            style={{
              background: theme.primary,
              color: theme.textPrimary,
            }}
          >
            {animeThemes[currentTheme].name}
          </motion.button>

          <AnimatePresence>
            {isThemeSelectorOpen && (
              <motion.div
                className="theme-dropdown"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={{
                  background: theme.cardBg,
                  border: `1px solid ${theme.primary}40`,
                }}
              >
                {availableThemes.map((themeName) => (
                  <motion.button
                    key={themeName}
                    className="theme-option"
                    onClick={() => {
                      changeTheme(themeName);
                      setIsThemeSelectorOpen(false);
                    }}
                    whileHover={{ x: 5 }}
                    style={{
                      color: themeName === currentTheme ? theme.primary : theme.textPrimary,
                      background: themeName === currentTheme ? `${theme.primary}20` : 'transparent',
                    }}
                  >
                    {animeThemes[themeName].name}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <div className="header-actions">
          <motion.button
            className="action-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{ color: theme.textPrimary }}
          >
            <Heart size={24} />
          </motion.button>

          <motion.button
            className="action-btn cart-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{ color: theme.textPrimary }}
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <motion.span
                className="cart-count"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                style={{
                  background: theme.accent,
                  color: theme.textPrimary,
                }}
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>

          <motion.button
            className="action-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{ color: theme.textPrimary }}
          >
            <User size={24} />
          </motion.button>

          {/* Mobile Menu Toggle */}
          <motion.button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{ color: theme.textPrimary }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: theme.cardBg,
              borderTop: `1px solid ${theme.primary}30`,
            }}
          >
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="mobile-nav-link"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{ color: theme.textPrimary }}
              >
                {item.name}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;