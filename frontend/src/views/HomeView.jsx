import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const HomeView = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products from Laravel backend
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      // Update this URL to match your Laravel backend
      const response = await axios.get('http://localhost:8000/api/products');
      
      // Transform the data to ensure consistent structure
      const transformedProducts = response.data.map(product => ({
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        // Use image_url if available from your controller, otherwise construct the URL
        image: product.image_url || `http://localhost:8000/storage/${product.image}`,
        category: product.category
      }));
      
      setProducts(transformedProducts);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const featuredProducts = products.slice(0, 4);

  // Function to handle image loading errors
  const handleImageError = (e) => {
    e.target.src = '/images/placeholder-product.jpg';
    e.target.alt = 'Product image not available';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading products...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 text-white bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold md:text-6xl">Welcome to E-Shop</h1>
          <p className="mb-8 text-xl">Discover amazing products at great prices</p>
          <Link
            to="/products"
            className="inline-block px-8 py-3 font-semibold text-indigo-600 bg-white rounded-lg hover:bg-gray-100"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center text-gray-900">Featured Products</h2>
          
          {featuredProducts.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-lg text-gray-500">No featured products available.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className="overflow-hidden transition-shadow duration-300 bg-white rounded-lg shadow-md hover:shadow-lg"
                >
                  <div className="relative h-48 bg-gray-200">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="object-cover w-full h-full"
                      onError={handleImageError}
                      loading="lazy"
                    />
                    {product.stock === 0 && (
                      <div className="absolute px-2 py-1 text-sm text-white bg-red-500 rounded top-2 right-2">
                        Out of Stock
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 text-lg font-semibold text-gray-900 truncate">
                      {product.name}
                    </h3>
                    <p className="mb-2 text-sm text-gray-600 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-2xl font-bold text-indigo-600">${product.price}</p>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                      className={`w-full px-4 py-2 rounded-md font-semibold ${
                        product.stock === 0
                          ? 'bg-gray-400 cursor-not-allowed'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      }`}
                    >
                      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomeView;