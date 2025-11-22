import React, { useState, useEffect } from "react";
import api from "../api/api";

const ProductView = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products and categories from API
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get("/products");
      console.log("🛒 USER SIDE - Products API response:", response.data);

      // Log detailed info about first few products
      if (response.data && response.data.length > 0) {
        console.log("📸 USER SIDE - First product details:", {
          id: response.data[0].id,
          name: response.data[0].name,
          image: response.data[0].image,
          image_url: response.data[0].image_url,
          category: response.data[0].category,
          category_id: response.data[0].category_id,
          fullObject: response.data[0],
        });
      }

      const productsData = Array.isArray(response.data) ? response.data : [];
      setProducts(productsData);
    } catch (error) {
      console.error("Error fetching products:", error);
      setError("Failed to load products. Please try again later.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get("/categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setCategories([]);
    }
  };

  // Enhanced image URL function with multiple fallbacks
  const getImageUrl = (product) => {
    console.log(`🖼️ Processing image for product: ${product.name}`, {
      image: product.image,
      image_url: product.image_url,
      category: product.category,
    });

    // 1. First try image_url if provided by API
    if (product.image_url) {
      console.log("✅ Using image_url:", product.image_url);
      return product.image_url;
    }

    // 2. If image is already a full URL, use it directly
    if (product.image && product.image.startsWith("http")) {
      console.log("✅ Using direct HTTP URL:", product.image);
      return product.image;
    }

    // 3. For Laravel storage paths
    if (product.image) {
      // Try different possible URL constructions
      const possibilities = [
        `${window.location.origin}/storage/${product.image.replace(/^\//, "")}`,
        `${window.location.origin}${product.image}`,
        `http://127.0.0.1:8000/storage/${product.image.replace(/^\//, "")}`,
        `http://localhost:8000/storage/${product.image.replace(/^\//, "")}`,
      ];

      console.log("🔍 Trying image URLs:", possibilities);

      // Return the first pattern (you can test others if this fails)
      return possibilities[0];
    }

    // 4. Fallback placeholder
    console.log("❌ No image found, using placeholder");
    return "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop";
  };

  // Get unique categories from products for the filter
  const availableCategories = [
    "all",
    ...new Set(
      products.map(
        (product) =>
          product.category?.name || product.category || "Uncategorized"
      )
    ),
  ];

  // Filter products based on selected category
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(
          (product) =>
            product.category?.name === selectedCategory ||
            product.category === selectedCategory
        );

  if (loading) {
    return (
      <div className="min-h-screen py-8 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h1 className="mb-8 text-3xl font-bold text-center text-gray-900">
            Our Products
          </h1>
          <div className="flex justify-center">
            <div className="w-32 h-32 border-b-4 border-indigo-600 rounded-full animate-spin"></div>
          </div>
          <p className="mt-4 text-center text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen py-8 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h1 className="mb-8 text-3xl font-bold text-center text-gray-900">
            Our Products
          </h1>
          <div className="p-4 text-center bg-red-100 border border-red-400 rounded-md">
            <p className="text-red-700">{error}</p>
            <button
              onClick={fetchProducts}
              className="px-4 py-2 mt-4 text-white bg-red-600 rounded-md hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-center text-gray-900">
          Our Products
        </h1>

        {/* Category Filter */}
        <div className="flex justify-center mb-8">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {availableCategories.map((category) => (
              <option key={category} value={category}>
                {category === "all" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>

        {/* Products Count */}
        <div className="mb-6 text-center">
          <p className="text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
            {selectedCategory !== "all" && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-12 text-center">
            <div className="mb-4 text-lg text-gray-500">No products found</div>
            {selectedCategory !== "all" && (
              <button
                onClick={() => setSelectedCategory("all")}
                className="px-4 py-2 text-indigo-600 border border-indigo-600 rounded-md hover:bg-indigo-50"
              >
                Show All Products
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden transition-shadow duration-300 bg-white rounded-lg shadow-md hover:shadow-lg"
              >
                <div className="relative">
                  <img
                    src={getImageUrl(product)}
                    alt={product.name}
                    className="object-cover w-full h-48"
                    onError={(e) => {
                      console.error(
                        `❌ Image failed to load for ${product.name}:`,
                        {
                          imagePath: product.image,
                          constructedUrl: getImageUrl(product),
                          product: product,
                        }
                      );
                      e.target.src =
                        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop";
                      e.target.onerror = null;
                    }}
                    onLoad={() =>
                      console.log(
                        `✅ Image loaded successfully: ${product.name}`
                      )
                    }
                  />
                  {product.stock === 0 && (
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-1 text-xs text-white bg-red-500 rounded-full">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {product.name}
                    </h3>
                    <span className="px-2 py-1 text-xs text-indigo-800 bg-indigo-100 rounded-full">
                      {product.category?.name ||
                        product.category ||
                        "Uncategorized"}
                    </span>
                  </div>
                  <p className="mb-4 text-sm text-gray-600 line-clamp-2">
                    {product.description || "No description available"}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-2xl font-bold text-indigo-600">
                        ${parseFloat(product.price).toFixed(2)}
                      </p>
                      <p
                        className={`text-sm ${
                          product.stock > 10
                            ? "text-green-600"
                            : product.stock > 0
                            ? "text-yellow-600"
                            : "text-red-600"
                        }`}
                      >
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className="w-full px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductView;
