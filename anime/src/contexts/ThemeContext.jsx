import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Anime theme configurations
export const animeThemes = {
  default: {
    name: 'Default Dark',
    primary: '#8B5CF6',
    secondary: '#06B6D4',
    accent: '#F59E0B',
    background: 'linear-gradient(135deg, #0F0F23 0%, #1A1A2E 50%, #16213E 100%)',
    cardBg: 'rgba(15, 15, 35, 0.8)',
    textPrimary: '#FFFFFF',
    textSecondary: '#B8BCC8',
    particles: '#8B5CF6',
    glow: '#8B5CF6'
  },
  'demon-slayer': {
    name: 'Demon Slayer',
    primary: '#00FF88',
    secondary: '#FF6B6B',
    accent: '#FFD93D',
    background: 'linear-gradient(135deg, #0A0A0A 0%, #1A2F1A 50%, #0F2A0F 100%)',
    cardBg: 'rgba(10, 47, 26, 0.8)',
    textPrimary: '#FFFFFF',
    textSecondary: '#A8E6A3',
    particles: '#00FF88',
    glow: '#00FF88'
  },
  'jujutsu-kaisen': {
    name: 'Jujutsu Kaisen',
    primary: '#FF3366',
    secondary: '#6366F1',
    accent: '#F59E0B',
    background: 'linear-gradient(135deg, #1A0A1A 0%, #2D1B2D 50%, #1F0F1F 100%)',
    cardBg: 'rgba(45, 27, 45, 0.8)',
    textPrimary: '#FFFFFF',
    textSecondary: '#E8B4CB',
    particles: '#FF3366',
    glow: '#FF3366'
  },
  'naruto': {
    name: 'Naruto',
    primary: '#FF8C00',
    secondary: '#4169E1',
    accent: '#FFD700',
    background: 'linear-gradient(135deg, #1A1A0A 0%, #2D2A1B 50%, #1F1F0F 100%)',
    cardBg: 'rgba(45, 42, 27, 0.8)',
    textPrimary: '#FFFFFF',
    textSecondary: '#F4E4BC',
    particles: '#FF8C00',
    glow: '#FF8C00'
  },
  'one-piece': {
    name: 'One Piece',
    primary: '#FF4444',
    secondary: '#4A90E2',
    accent: '#FFD700',
    background: 'linear-gradient(135deg, #0A1A2A 0%, #1B2D3D 50%, #0F1F2F 100%)',
    cardBg: 'rgba(27, 45, 61, 0.8)',
    textPrimary: '#FFFFFF',
    textSecondary: '#B4D4F4',
    particles: '#FF4444',
    glow: '#FF4444'
  },
  'attack-on-titan': {
    name: 'Attack on Titan',
    primary: '#8B4513',
    secondary: '#DC143C',
    accent: '#DAA520',
    background: 'linear-gradient(135deg, #2A1A0A 0%, #3D2D1B 50%, #2F1F0F 100%)',
    cardBg: 'rgba(61, 45, 27, 0.8)',
    textPrimary: '#FFFFFF',
    textSecondary: '#E4D4B4',
    particles: '#8B4513',
    glow: '#8B4513'
  }
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('default');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const changeTheme = async (themeName) => {
    if (themeName === currentTheme) return;
    
    setIsTransitioning(true);
    
    // Add transition effect
    setTimeout(() => {
      setCurrentTheme(themeName);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 500);
    }, 200);
  };

  const theme = animeThemes[currentTheme] || animeThemes.default;

  useEffect(() => {
    // Apply CSS custom properties for theme
    const root = document.documentElement;
    Object.entries(theme).forEach(([key, value]) => {
      if (key !== 'name') {
        root.style.setProperty(`--theme-${key}`, value);
      }
    });
  }, [theme]);

  const value = {
    currentTheme,
    theme,
    changeTheme,
    isTransitioning,
    availableThemes: Object.keys(animeThemes)
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};