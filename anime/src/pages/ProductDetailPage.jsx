import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, 
  Heart, 
  Share2, 
  Star, 
  Truck, 
  Shield, 
  RotateCcw,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ProductDetailPage = ({ productId = 1 }) => {
  const { theme, changeTheme } = useTheme();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  // Sample product data
  const sampleProduct = {
    id: 1,
    name: 'Tanjiro Kamado Premium Keychain',
    category: 'Keychains',
    anime: 'Demon Slayer',
    price: 12.99,
    originalPrice: 15.99,
    images: [
      '/api/placeholder/600/600',
      '/api/placeholder/600/600',
      '/api/placeholder/600/600',
      '/api/placeholder/600/600'
    ],
    rating: 4.8,
    reviews: 128,
    badge: 'Best Seller',
    description: 'High-quality metal keychain featuring Tanjiro Kamado in his iconic Water Breathing pose. Crafted with premium materials and attention to detail, this keychain is perfect for any Demon Slayer fan.',
    features: [
      'Premium zinc alloy construction',
      'Vibrant enamel colors',
      'Durable key ring attachment',
      'Official licensed merchandise',
      'Perfect size for keys or bags'
    ],
    variants: [
      { name: 'Tanjiro', price: 12.99, image: '/api/placeholder/600/600' },
      { name: 'Nezuko', price: 12.99, image: '/api/placeholder/600/600' },
      { name: 'Zenitsu', price: 12.99, image: '/api/placeholder/600/600' },
      { name: 'Inosuke', price: 14.99, image: '/api/placeholder/600/600' }
    ],
    specifications: {
      'Material': 'Zinc Alloy + Enamel',
      'Dimensions': '2.5" x 1.8"',
      'Weight': '25g',
      'Color': 'Multi-color',
      'Origin': 'Japan',
      'License': 'Official Demon Slayer'
    },
    shipping: {
      standard: { price: 4.99, time: '5-7 business days' },
      express: { price: 9.99, time: '2-3 business days' },
      overnight: { price: 19.99, time: '1 business day' }
    },
    inStock: true,
    stockCount: 47
  };

  const relatedProducts = [
    {
      id: 2,
      name: 'Nezuko Phone Case',
      price: 24.99,
      image: '/api/placeholder/300/300',
      rating: 4.5
    },
    {
      id: 3,
      name: 'Demon Slayer Sticker Set',
      price: 8.99,
      image: '/api/placeholder/300/300',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Tanjiro Sword Replica',
      price: 89.99,
      image: '/api/placeholder/300/300',
      rating: 4.9
    }
  ];

  useEffect(() => {
    setProduct(sampleProduct);
    // Change theme based on anime
    if (sampleProduct.anime === 'Demon Slayer') {
      changeTheme('demon-slayer');
    }
  }, [productId]);

  const handleAddToCart = () => {
    console.log('Added to cart:', {
      product,
      variant: product.variants[selectedVariant],
      quantity
    });
  };

  const handleImageChange = (direction) => {
    if (direction === 'next') {
      setSelectedImage((prev) => (prev + 1) % product.images.length);
    } else {
      setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
    }
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <motion.nav
          className="breadcrumb"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <a href="/" style={{ color: theme.textSecondary }}>Home</a>
          <span style={{ color: theme.textSecondary }}>/</span>
          <a href="/products" style={{ color: theme.textSecondary }}>{product.category}</a>
          <span style={{ color: theme.textSecondary }}>/</span>
          <span style={{ color: theme.primary }}>{product.name}</span>
        </motion.nav>

        <div className="product-detail-content">
          {/* Product Images */}
          <motion.div
            className="product-images"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="main-image-container">
              <motion.img
                key={selectedImage}
                src={product.images[selectedImage]}
                alt={product.name}
                className="main-image"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              
              <button
                className="image-nav prev"
                onClick={() => handleImageChange('prev')}
                style={{
                  background: `${theme.cardBg}90`,
                  color: theme.textPrimary,
                  border: `1px solid ${theme.primary}40`
                }}
              >
                <ChevronLeft size={24} />
              </button>
              
              <button
                className="image-nav next"
                onClick={() => handleImageChange('next')}
                style={{
                  background: `${theme.cardBg}90`,
                  color: theme.textPrimary,
                  border: `1px solid ${theme.primary}40`
                }}
              >
                <ChevronRight size={24} />
              </button>

              {product.badge && (
                <div
                  className="product-badge"
                  style={{
                    background: `linear-gradient(45deg, ${theme.primary}, ${theme.secondary})`
                  }}
                >
                  {product.badge}
                </div>
              )}
            </div>

            <div className="image-thumbnails">
              {product.images.map((image, index) => (
                <motion.button
                  key={index}
                  className={`thumbnail ${index === selectedImage ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                  whileHover={{ scale: 1.05 }}
                  style={{
                    border: index === selectedImage 
                      ? `2px solid ${theme.primary}` 
                      : `1px solid ${theme.primary}40`
                  }}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            className="product-info"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="product-header">
              <div className="product-category" style={{ color: theme.secondary }}>
                {product.category} • {product.anime}
              </div>
              
              <h1 className="product-title" style={{ color: theme.textPrimary }}>
                {product.name}
              </h1>

              <div className="product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      fill={i < Math.floor(product.rating) ? theme.accent : 'none'}
                      color={i < Math.floor(product.rating) ? theme.accent : theme.textSecondary}
                    />
                  ))}
                </div>
                <span className="rating-text" style={{ color: theme.textSecondary }}>
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              <div className="product-price">
                {product.originalPrice && (
                  <span className="original-price" style={{ color: theme.textSecondary }}>
                    ${product.originalPrice}
                  </span>
                )}
                <span className="current-price" style={{ color: theme.primary }}>
                  ${product.variants[selectedVariant].price}
                </span>
                {product.originalPrice && (
                  <span className="discount" style={{ color: theme.accent }}>
                    Save ${(product.originalPrice - product.variants[selectedVariant].price).toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Variants */}
            <div className="product-variants">
              <h3 style={{ color: theme.textPrimary }}>Character Variant</h3>
              <div className="variant-options">
                {product.variants.map((variant, index) => (
                  <motion.button
                    key={index}
                    className={`variant-option ${index === selectedVariant ? 'active' : ''}`}
                    onClick={() => setSelectedVariant(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      background: index === selectedVariant ? theme.primary : theme.cardBg,
                      color: index === selectedVariant ? theme.textPrimary : theme.textSecondary,
                      border: `1px solid ${theme.primary}40`
                    }}
                  >
                    <img src={variant.image} alt={variant.name} />
                    <span>{variant.name}</span>
                    <span>${variant.price}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="product-actions">
              <div className="quantity-selector">
                <label style={{ color: theme.textPrimary }}>Quantity</label>
                <div className="quantity-controls">
                  <motion.button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    style={{
                      background: theme.cardBg,
                      color: theme.textPrimary,
                      border: `1px solid ${theme.primary}40`
                    }}
                  >
                    <Minus size={16} />
                  </motion.button>
                  
                  <span className="quantity-display" style={{ color: theme.textPrimary }}>
                    {quantity}
                  </span>
                  
                  <motion.button
                    onClick={() => setQuantity(quantity + 1)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    style={{
                      background: theme.cardBg,
                      color: theme.textPrimary,
                      border: `1px solid ${theme.primary}40`
                    }}
                  >
                    <Plus size={16} />
                  </motion.button>
                </div>
              </div>

              <div className="action-buttons">
                <motion.button
                  className="add-to-cart-btn primary"
                  onClick={handleAddToCart}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: `linear-gradient(45deg, ${theme.primary}, ${theme.secondary})`,
                    color: theme.textPrimary
                  }}
                >
                  <ShoppingCart size={20} />
                  Add to Cart - ${(product.variants[selectedVariant].price * quantity).toFixed(2)}
                </motion.button>

                <motion.button
                  className="wishlist-btn"
                  onClick={() => setIsLiked(!isLiked)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    background: isLiked ? theme.accent : theme.cardBg,
                    color: isLiked ? theme.textPrimary : theme.textSecondary,
                    border: `1px solid ${theme.primary}40`
                  }}
                >
                  <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
                </motion.button>

                <motion.button
                  className="share-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    background: theme.cardBg,
                    color: theme.textSecondary,
                    border: `1px solid ${theme.primary}40`
                  }}
                >
                  <Share2 size={20} />
                </motion.button>
              </div>
            </div>

            {/* Stock Status */}
            <div className="stock-status">
              {product.inStock ? (
                <span className="in-stock" style={{ color: theme.accent }}>
                  ✓ In Stock ({product.stockCount} available)
                </span>
              ) : (
                <span className="out-of-stock" style={{ color: '#ef4444' }}>
                  ✗ Out of Stock
                </span>
              )}
            </div>

            {/* Features */}
            <div className="product-features">
              <div className="feature-item">
                <Truck size={20} style={{ color: theme.primary }} />
                <span style={{ color: theme.textPrimary }}>Free shipping on orders over $50</span>
              </div>
              <div className="feature-item">
                <Shield size={20} style={{ color: theme.primary }} />
                <span style={{ color: theme.textPrimary }}>Authentic licensed merchandise</span>
              </div>
              <div className="feature-item">
                <RotateCcw size={20} style={{ color: theme.primary }} />
                <span style={{ color: theme.textPrimary }}>30-day return policy</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <motion.div
          className="product-tabs"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="tab-headers">
            {['description', 'specifications', 'reviews', 'shipping'].map((tab) => (
              <motion.button
                key={tab}
                className={`tab-header ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
                whileHover={{ y: -2 }}
                style={{
                  color: activeTab === tab ? theme.primary : theme.textSecondary,
                  borderBottom: activeTab === tab ? `2px solid ${theme.primary}` : 'none'
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="tab-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              style={{
                background: theme.cardBg,
                border: `1px solid ${theme.primary}40`
              }}
            >
              {activeTab === 'description' && (
                <div className="description-content">
                  <p style={{ color: theme.textPrimary }}>{product.description}</p>
                  <h4 style={{ color: theme.primary }}>Key Features:</h4>
                  <ul>
                    {product.features.map((feature, index) => (
                      <li key={index} style={{ color: theme.textSecondary }}>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="specifications-content">
                  <table>
                    <tbody>
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <tr key={key}>
                          <td style={{ color: theme.textSecondary }}>{key}</td>
                          <td style={{ color: theme.textPrimary }}>{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="reviews-content">
                  <div className="reviews-summary">
                    <div className="rating-overview">
                      <span className="rating-score" style={{ color: theme.primary }}>
                        {product.rating}
                      </span>
                      <div className="rating-stars">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            fill={i < Math.floor(product.rating) ? theme.accent : 'none'}
                            color={theme.accent}
                          />
                        ))}
                      </div>
                      <span style={{ color: theme.textSecondary }}>
                        Based on {product.reviews} reviews
                      </span>
                    </div>
                  </div>
                  <p style={{ color: theme.textSecondary }}>
                    Reviews feature coming soon...
                  </p>
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="shipping-content">
                  <h4 style={{ color: theme.primary }}>Shipping Options:</h4>
                  {Object.entries(product.shipping).map(([key, option]) => (
                    <div key={key} className="shipping-option">
                      <strong style={{ color: theme.textPrimary }}>
                        {key.charAt(0).toUpperCase() + key.slice(1)} Shipping
                      </strong>
                      <span style={{ color: theme.textSecondary }}>
                        ${option.price} - {option.time}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Related Products */}
        <motion.section
          className="related-products"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 style={{ color: theme.textPrimary }}>You Might Also Like</h2>
          <div className="related-grid">
            {relatedProducts.map((relatedProduct, index) => (
              <motion.div
                key={relatedProduct.id}
                className="related-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -5 }}
                style={{
                  background: theme.cardBg,
                  border: `1px solid ${theme.primary}40`
                }}
              >
                <img src={relatedProduct.image} alt={relatedProduct.name} />
                <h4 style={{ color: theme.textPrimary }}>{relatedProduct.name}</h4>
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < Math.floor(relatedProduct.rating) ? theme.accent : 'none'}
                      color={theme.accent}
                    />
                  ))}
                </div>
                <span className="price" style={{ color: theme.primary }}>
                  ${relatedProduct.price}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default ProductDetailPage;