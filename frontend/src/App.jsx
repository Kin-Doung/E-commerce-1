import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import api from './api/api.js';

// === User Views ===
import HomeView from './views/HomeView.jsx';
import AboutView from './views/AboutView.jsx';
import ProductView from './views/ProductView.jsx';
import CartView from './views/CartView.jsx';
import OrderView from './views/OrderView.jsx';
import UserView from './views/UserView.jsx';
import DashboardView from './views/DashboardView.jsx';
import ReviewView from './views/ReviewView.jsx';
import EventView from './views/EventView.jsx';
import Careers from './views/CareerView.jsx';
import Contact from './views/ContactView.jsx';

import LoginView from './views/LoginView.jsx';
import RegisterView from './views/RegisterView.jsx';

// === Admin Views & Layout ===
import AdminLayout from './views/AdminLayout.jsx';
import POSView from './views/admin/POSView.jsx';
import ProductsView from './views/admin/ProductsView.jsx';
import CategoriesView from './views/admin/CategoriesView.jsx';

// === Shared Components ===
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

// Debug component
const AuthDebug = ({ user, isLoading }) => {
  useEffect(() => {
    console.log('=== AUTH DEBUG ===');
    console.log('LocalStorage token:', localStorage.getItem('token'));
    console.log('LocalStorage user:', localStorage.getItem('user'));
    console.log('React user state:', user);
    console.log('Loading state:', isLoading);
    console.log('==================');
  }, [user, isLoading]);

  return null;
};

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Real Login Function
  const login = async (email, password) => {
    try {
      console.log('Attempting login with:', email);
      const response = await api.post('/login', {
        email,
        password
      });

      console.log('Login response:', response.data);

      // Your backend returns access_token, not token
      const { access_token, user: userData } = response.data;

      if (!access_token) {
        throw new Error('No access token received from server');
      }

      // Store token and user data
      localStorage.setItem('token', access_token);
      localStorage.setItem('user', JSON.stringify(userData));

      // Update axios default headers
      api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;

      setUser(userData);
      return { success: true, user: userData };

    } catch (error) {
      console.error('Login error:', error);
      console.error('Error response:', error.response?.data);
      
      let errorMessage = 'Login failed. Please try again.';
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.status === 401) {
        errorMessage = 'Invalid email or password';
      } else if (error.response?.status === 422) {
        const errors = error.response.data.errors;
        errorMessage = Object.values(errors)[0]?.[0] || 'Validation error';
      } else if (error.request) {
        errorMessage = 'No response from server. Please check if backend is running.';
      }

      return { success: false, error: errorMessage };
    }
  };

  // Function to handle user state after registration
  const handleUserLogin = (userData) => {
    setUser(userData);
  };

  // Real Logout Function
  const logout = async () => {
    try {
      // Call logout API if user is authenticated
      if (user) {
        await api.post('/logout');
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local storage and state
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      delete api.defaults.headers.common['Authorization'];
      setUser(null);
      setCart([]);
    }
  };

  // Check if user is already authenticated
  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    console.log('Auth check - Token exists:', !!token, 'User exists:', !!savedUser);

    if (token && savedUser) {
      try {
        // Set axios header first
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        // Verify token is still valid by fetching user data
        console.log('Verifying token with /me API...');
        const response = await api.get('/me');
        console.log('User API response:', response.data);
        
        const userData = response.data;
        setUser(userData);
        
        // Update localStorage with fresh user data
        localStorage.setItem('user', JSON.stringify(userData));
        console.log('Auth successful, user:', userData);
        
      } catch (error) {
        console.error('Auth check failed:', error);
        console.error('Error details:', error.response?.data);
        // Token is invalid, clear everything
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete api.defaults.headers.common['Authorization'];
        setUser(null);
      }
    } else {
      console.log('No token or user found in localStorage');
      setUser(null);
    }
    
    setIsLoading(false);
  };

  // Cart Functions
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));

  const updateCartQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCart(cart.map(item => item.id === id ? { ...item, quantity } : item));
    }
  };

  const clearCart = () => setCart([]);

  // Fetch real products from API
  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Fallback to mock products if API fails
      const mockProducts = [
        { id: 1, name: 'Wireless Headphones', price: 29.99, category: 'Electronics', stock: 15, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', description: 'High-quality wireless headphones' },
        { id: 2, name: 'Smart Watch', price: 49.99, category: 'Electronics', stock: 8, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', description: 'Feature-rich smartwatch' },
        { id: 3, name: 'Running Shoes', price: 19.99, category: 'Fashion', stock: 20, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', description: 'Comfortable running shoes' },
        { id: 4, name: 'Coffee Maker', price: 39.99, category: 'Home', stock: 12, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', description: 'Automatic coffee maker' },
        { id: 5, name: 'Laptop Backpack', price: 24.99, category: 'Accessories', stock: 25, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', description: 'Durable backpack' },
        { id: 6, name: 'Desk Lamp', price: 15.99, category: 'Home', stock: 30, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', description: 'Modern LED lamp' },
      ];
      setProducts(mockProducts);
    }
  };

  // Fetch categories for dashboard
  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([]);
    }
  };

  useEffect(() => {
    checkAuth();
    fetchProducts();
    fetchCategories();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-32 h-32 border-b-4 border-indigo-600 rounded-full animate-spin"></div>
        <p className="ml-4 text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <Router>
      <AuthDebug user={user} isLoading={isLoading} />
      
      {user && user.role === 'admin' ? (
        // Admin Routes
        <Routes>
          <Route path="/admin" element={<AdminLayout user={user} logout={logout} />}>
            <Route index element={<DashboardView products={products} categories={categories} />} />
            <Route path="pos" element={<POSView products={products} addToCart={addToCart} cart={cart} clearCart={clearCart} />} />
            <Route path="products" element={<ProductsView products={products} setProducts={setProducts} />} />
            <Route path="categories" element={<CategoriesView />} />
          </Route>
          {/* Redirect any other routes to /admin for admin users */}
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      ) : (
        // User Routes
        <div className="flex flex-col min-h-screen bg-gray-50">
          <Header user={user} logout={logout} cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />

          <main className="flex-grow pt-16">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomeView products={products} addToCart={addToCart} />} />
              <Route path="/about" element={<AboutView />} />
              <Route path="/products" element={<ProductView addToCart={addToCart} />} />
              <Route path="/reviews" element={<ReviewView />} />
              <Route path="/events" element={<EventView />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/register" element={<RegisterView />} />
              <Route path="/login" element={user ? <Navigate to="/" /> : <LoginView login={login} />} />
              
              {/* Protected Routes */}
              <Route path="/cart" element={<CartView cart={cart} removeFromCart={removeFromCart} updateCartQuantity={updateCartQuantity} clearCart={clearCart} />} />
              <Route path="/orders" element={user ? <OrderView user={user} /> : <Navigate to="/login" />} />
              <Route path="/profile" element={user ? <UserView user={user} setUser={setUser} /> : <Navigate to="/login" />} />

              {/* Prevent access to /admin for non-admin users */}
              <Route path="/admin/*" element={<Navigate to="/login" />} />

              {/* Catch all route */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

          <Footer />
        </div>
      )}
    </Router>
  );
}

export default App;