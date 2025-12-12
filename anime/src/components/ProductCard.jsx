import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ProductCard = ({ product, onAddToCart, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const { theme } = useTheme();

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{
        background: theme.cardBg,
        backdropFilter: 'blur(10px)',
        border: `1px solid ${theme.primary}20`,
      }}
    >
      <div className="product-image-container">
        <motion.img
          src={product.image}
          alt={product.name}
          className="product-image"
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotateY: isHovered ? 5 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
        
        {product.badge && (
          <motion.div
            className="product-badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{
              background: `linear-gradient(45deg, ${theme.primary}, ${theme.secondary})`,
            }}
          >
            {product.badge}
          </motion.div>
        )}

        <motion.div
          className="product-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.button
            className="overlay-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onQuickView(product)}
            style={{ color: theme.primary }}
          >
            <Eye size={20} />
          </motion.button>
          
          <motion.button
            className="overlay-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsLiked(!isLiked)}
            style={{ color: isLiked ? theme.accent : theme.textSecondary }}
          >
            <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
          </motion.button>
        </motion.div>
      </div>

      <div className="product-info">
        <div className="product-category" style={{ color: theme.secondary }}>
          {product.category}
        </div>
        
        <h3 className="product-name" style={{ color: theme.textPrimary }}>
          {product.name}
        </h3>
        
        <div className="product-anime" style={{ color: theme.primary }}>
          {product.anime}
        </div>

        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`star ${i < product.rating ? 'filled' : ''}`}
              style={{ color: i < product.rating ? theme.accent : theme.textSecondary }}
            >
              ★
            </span>
          ))}
          <span className="rating-count" style={{ color: theme.textSecondary }}>
            ({product.reviews})
          </span>
        </div>

        <div className="product-price">
          {product.originalPrice && (
            <span className="original-price" style={{ color: theme.textSecondary }}>
              ${product.originalPrice}
            </span>
          )}
          <span className="current-price" style={{ color: theme.primary }}>
            ${product.price}
          </span>
        </div>

        <motion.button
          className="add-to-cart-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onAddToCart(product)}
          style={{
            background: `linear-gradient(45deg, ${theme.primary}, ${theme.secondary})`,
            color: theme.textPrimary,
          }}
        >
          <ShoppingCart size={18} />
          Add to Cart
        </motion.button>
      </div>

      <motion.div
        className="card-glow"
        animate={{
          opacity: isHovered ? 0.6 : 0,
          scale: isHovered ? 1.05 : 1,
        }}
        style={{
          background: `radial-gradient(circle, ${theme.glow}40, transparent)`,
        }}
      />
    </motion.div>
  );
};

export default ProductCard;