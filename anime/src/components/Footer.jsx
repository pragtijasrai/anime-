import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Footer = () => {
  const { theme } = useTheme();

  const footerSections = [
    {
      title: 'Shop',
      links: [
        { name: 'Keychains', href: '/categories/keychains' },
        { name: 'Phone Covers', href: '/categories/phone-covers' },
        { name: 'Laptop Stickers', href: '/categories/stickers' },
        { name: 'Charging Accessories', href: '/categories/charging' },
        { name: 'Kawaii Items', href: '/categories/kawaii' },
        { name: 'Limited Edition', href: '/limited' }
      ]
    },
    {
      title: 'Anime Series',
      links: [
        { name: 'Demon Slayer', href: '/anime/demon-slayer' },
        { name: 'Jujutsu Kaisen', href: '/anime/jujutsu-kaisen' },
        { name: 'Naruto', href: '/anime/naruto' },
        { name: 'One Piece', href: '/anime/one-piece' },
        { name: 'Attack on Titan', href: '/anime/attack-on-titan' },
        { name: 'My Hero Academia', href: '/anime/my-hero-academia' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', href: '/help' },
        { name: 'Shipping Info', href: '/shipping' },
        { name: 'Returns', href: '/returns' },
        { name: 'Size Guide', href: '/size-guide' },
        { name: 'Track Order', href: '/track' },
        { name: 'Contact Us', href: '/contact' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press', href: '/press' },
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Affiliate Program', href: '/affiliate' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer 
      className="footer"
      style={{
        background: `linear-gradient(135deg, ${theme.cardBg}95, ${theme.background}95)`,
        borderTop: `1px solid ${theme.primary}30`
      }}
    >
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Brand Section */}
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="brand-logo">
              <span 
                className="brand-text"
                style={{
                  background: `linear-gradient(45deg, ${theme.primary}, ${theme.secondary})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                AnimeStore
              </span>
            </div>
            
            <p style={{ color: theme.textSecondary }}>
              Your ultimate destination for premium anime merchandise. 
              Discover authentic products from your favorite series with 
              worldwide shipping and premium quality guarantee.
            </p>

            <div className="contact-info">
              <div className="contact-item">
                <Mail size={16} style={{ color: theme.primary }} />
                <span style={{ color: theme.textSecondary }}>support@animestore.com</span>
              </div>
              <div className="contact-item">
                <Phone size={16} style={{ color: theme.primary }} />
                <span style={{ color: theme.textSecondary }}>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} style={{ color: theme.primary }} />
                <span style={{ color: theme.textSecondary }}>Tokyo, Japan</span>
              </div>
            </div>

            <div className="social-links">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="social-link"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    style={{
                      background: `${theme.primary}20`,
                      color: theme.primary,
                      border: `1px solid ${theme.primary}40`
                    }}
                    aria-label={social.label}
                  >
                    <IconComponent size={20} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          <div className="footer-links">
            {footerSections.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                className="footer-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + sectionIndex * 0.1 }}
              >
                <h3 style={{ color: theme.textPrimary }}>{section.title}</h3>
                <ul>
                  {section.links.map((link, linkIndex) => (
                    <motion.li
                      key={link.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + sectionIndex * 0.1 + linkIndex * 0.05 }}
                    >
                      <motion.a
                        href={link.href}
                        whileHover={{ x: 5, color: theme.primary }}
                        style={{ color: theme.textSecondary }}
                      >
                        {link.name}
                      </motion.a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <motion.div
          className="newsletter-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            background: `linear-gradient(45deg, ${theme.primary}20, ${theme.secondary}20)`,
            border: `1px solid ${theme.primary}40`
          }}
        >
          <div className="newsletter-content">
            <h3 style={{ color: theme.textPrimary }}>
              Stay Updated with Latest Drops
            </h3>
            <p style={{ color: theme.textSecondary }}>
              Get exclusive access to new arrivals, limited editions, and special offers.
            </p>
          </div>
          
          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              className="newsletter-input"
              style={{
                background: theme.cardBg,
                color: theme.textPrimary,
                border: `1px solid ${theme.primary}40`
              }}
            />
            <motion.button
              className="newsletter-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: `linear-gradient(45deg, ${theme.primary}, ${theme.secondary})`,
                color: theme.textPrimary
              }}
            >
              Subscribe
            </motion.button>
          </div>
        </motion.div>

        {/* Footer Bottom */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{ borderTop: `1px solid ${theme.primary}20` }}
        >
          <div className="footer-bottom-content">
            <p style={{ color: theme.textSecondary }}>
              © 2024 AnimeStore. All rights reserved. Made with{' '}
              <Heart size={16} style={{ color: theme.accent, display: 'inline' }} />{' '}
              for anime fans worldwide.
            </p>
            
            <div className="payment-methods">
              <span style={{ color: theme.textSecondary }}>We Accept:</span>
              <div className="payment-icons">
                {['Visa', 'Mastercard', 'PayPal', 'Apple Pay'].map((method) => (
                  <div
                    key={method}
                    className="payment-icon"
                    style={{
                      background: theme.cardBg,
                      color: theme.textSecondary,
                      border: `1px solid ${theme.primary}20`
                    }}
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated Background Elements */}
      <div className="footer-bg-elements">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="bg-element"
            style={{
              background: `radial-gradient(circle, ${theme.particles}20, transparent)`,
              left: `${20 + i * 20}%`,
              top: `${30 + (i % 2) * 40}%`
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </footer>
  );
};

export default Footer;