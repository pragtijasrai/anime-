import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Grid, List, SortAsc, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useTheme } from '../contexts/ThemeContext';

const ProductListingPage = () => {
  const { theme } = useTheme();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [filters, setFilters] = useState({
    category: 'all',
    anime: 'all',
    priceRange: [0, 100],
    rating: 0
  });
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Sample product data
  const sampleProducts = [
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
      badge: 'Best Seller',
      description: 'High-quality metal keychain featuring Tanjiro in his iconic pose.'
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
      badge: 'Limited',
      description: 'Premium silicone case with stunning Gojo artwork.'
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
      badge: 'Sale',
      description: 'Waterproof vinyl stickers featuring all your favorite characters.'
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
      badge: 'New',
      description: '15W fast wireless charger with LED animation effects.'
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
      badge: 'Popular',
      description: 'Super soft and cuddly Totoro plushie, perfect for any age.'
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
      badge: 'Limited',
      description: 'Premium cotton hoodie with embroidered Survey Corps logo.'
    }
  ];

  const categories = ['all', 'Keychains', 'Phone Covers', 'Laptop Stickers', 'Charging Accessories', 'Kawaii Items', 'Apparel'];
  const animes = ['all', 'Demon Slayer', 'Jujutsu Kaisen', 'Naruto', 'One Piece', 'My Neighbor Totoro', 'Attack on Titan'];
  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest First' }
  ];

  useEffect(() => {
    setProducts(sampleProducts);
    setFilteredProducts(sampleProducts);
  }, []);

  useEffect(() => {
    let filtered = [...products];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.anime.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    // Apply anime filter
    if (filters.anime !== 'all') {
      filtered = filtered.filter(product => product.anime === filters.anime);
    }

    // Apply price range filter
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );

    // Apply rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.rating);
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        // Featured - keep original order
        break;
    }

    setFilteredProducts(filtered);
  }, [products, filters, sortBy, searchQuery]);

  const handleAddToCart = (product) => {
    console.log('Added to cart:', product);
  };

  const handleQuickView = (product) => {
    console.log('Quick view:', product);
  };

  return (
    <div className="product-listing-page">
      <div className="container">
        {/* Page Header */}
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="header-content">
            <h1 style={{ color: theme.textPrimary }}>Anime Merchandise</h1>
            <p style={{ color: theme.textSecondary }}>
              Discover amazing products from your favorite anime series
            </p>
          </div>
          
          <div className="header-stats">
            <span style={{ color: theme.primary }}>
              {filteredProducts.length} Products Found
            </span>
          </div>
        </motion.div>

        {/* Search and Controls */}
        <motion.div
          className="listing-controls"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="search-section">
            <div className="search-bar" style={{ background: theme.cardBg, border: `1px solid ${theme.primary}40` }}>
              <Search size={20} style={{ color: theme.textSecondary }} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ color: theme.textPrimary, background: 'transparent' }}
              />
            </div>
          </div>

          <div className="control-buttons">
            <motion.button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
              whileHover={{ scale: 1.05 }}
              style={{
                background: showFilters ? theme.primary : theme.cardBg,
                color: showFilters ? theme.textPrimary : theme.textSecondary,
                border: `1px solid ${theme.primary}40`
              }}
            >
              <Filter size={18} />
              Filters
            </motion.button>

            <div className="view-controls">
              <motion.button
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                whileHover={{ scale: 1.05 }}
                style={{
                  background: viewMode === 'grid' ? theme.primary : theme.cardBg,
                  color: viewMode === 'grid' ? theme.textPrimary : theme.textSecondary,
                  border: `1px solid ${theme.primary}40`
                }}
              >
                <Grid size={18} />
              </motion.button>
              
              <motion.button
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                whileHover={{ scale: 1.05 }}
                style={{
                  background: viewMode === 'list' ? theme.primary : theme.cardBg,
                  color: viewMode === 'list' ? theme.textPrimary : theme.textSecondary,
                  border: `1px solid ${theme.primary}40`
                }}
              >
                <List size={18} />
              </motion.button>
            </div>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                background: theme.cardBg,
                color: theme.textPrimary,
                border: `1px solid ${theme.primary}40`
              }}
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        <div className="listing-content">
          {/* Filters Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                className="filters-sidebar"
                initial={{ opacity: 0, x: -300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                style={{
                  background: theme.cardBg,
                  border: `1px solid ${theme.primary}40`
                }}
              >
                <h3 style={{ color: theme.textPrimary }}>Filters</h3>

                {/* Category Filter */}
                <div className="filter-group">
                  <h4 style={{ color: theme.textSecondary }}>Category</h4>
                  {categories.map(category => (
                    <label key={category} className="filter-option">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={filters.category === category}
                        onChange={(e) => setFilters({...filters, category: e.target.value})}
                      />
                      <span style={{ color: theme.textPrimary }}>
                        {category === 'all' ? 'All Categories' : category}
                      </span>
                    </label>
                  ))}
                </div>

                {/* Anime Filter */}
                <div className="filter-group">
                  <h4 style={{ color: theme.textSecondary }}>Anime Series</h4>
                  {animes.map(anime => (
                    <label key={anime} className="filter-option">
                      <input
                        type="radio"
                        name="anime"
                        value={anime}
                        checked={filters.anime === anime}
                        onChange={(e) => setFilters({...filters, anime: e.target.value})}
                      />
                      <span style={{ color: theme.textPrimary }}>
                        {anime === 'all' ? 'All Series' : anime}
                      </span>
                    </label>
                  ))}
                </div>

                {/* Price Range */}
                <div className="filter-group">
                  <h4 style={{ color: theme.textSecondary }}>Price Range</h4>
                  <div className="price-range">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={filters.priceRange[1]}
                      onChange={(e) => setFilters({
                        ...filters,
                        priceRange: [0, parseInt(e.target.value)]
                      })}
                      style={{ accentColor: theme.primary }}
                    />
                    <span style={{ color: theme.textPrimary }}>
                      $0 - ${filters.priceRange[1]}
                    </span>
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="filter-group">
                  <h4 style={{ color: theme.textSecondary }}>Minimum Rating</h4>
                  <div className="rating-filter">
                    {[0, 1, 2, 3, 4, 5].map(rating => (
                      <label key={rating} className="filter-option">
                        <input
                          type="radio"
                          name="rating"
                          value={rating}
                          checked={filters.rating === rating}
                          onChange={(e) => setFilters({...filters, rating: parseInt(e.target.value)})}
                        />
                        <span style={{ color: theme.textPrimary }}>
                          {rating === 0 ? 'Any Rating' : `${rating}+ Stars`}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products Grid/List */}
          <div className="products-container">
            <motion.div
              className={`products-${viewMode}`}
              layout
            >
              <AnimatePresence>
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ProductCard
                      product={product}
                      onAddToCart={handleAddToCart}
                      onQuickView={handleQuickView}
                      viewMode={viewMode}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProducts.length === 0 && (
              <motion.div
                className="no-results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ color: theme.textSecondary }}
              >
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListingPage;