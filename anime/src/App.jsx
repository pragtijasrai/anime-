import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import './App.css';

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <ThemeProvider>
      <Router>
        <div className="app">
          <ParticleBackground />
          <Header cartCount={cartCount} />
          
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductListingPage />} />
              <Route path="/categories" element={<ProductListingPage />} />
              <Route path="/featured" element={<ProductListingPage />} />
              <Route path="/new" element={<ProductListingPage />} />
              <Route path="/limited" element={<ProductListingPage />} />
              <Route path="/bundles" element={<ProductListingPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
            </Routes>
          </main>
          
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
