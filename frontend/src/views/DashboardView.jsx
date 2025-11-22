import React from 'react';

const DashboardView = ({ products, categories }) => {
  // Calculate dashboard statistics
  const totalProducts = products.length;
  const totalCategories = categories.length;
  const totalStock = products.reduce((sum, product) => sum + (product.stock || 0), 0);
  const outOfStockProducts = products.filter(product => (product.stock || 0) === 0).length;
  
  // Calculate total inventory value
  const totalInventoryValue = products.reduce((sum, product) => 
    sum + (product.price || 0) * (product.stock || 0), 0
  );

  // Get recent products (last 5)
  const recentProducts = products.slice(-5);

  // Function to get product image URL
  const getProductImage = (product) => {
    if (product.image_url) return product.image_url;
    if (product.image) {
      if (product.image.startsWith('http')) {
        return product.image;
      }
      return `http://localhost:8000/storage/${product.image}`;
    }
    return null;
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome to your e-commerce administration panel</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="p-6 bg-white border-l-4 border-blue-500 rounded-lg shadow-md">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-600">Total Products</h3>
              <p className="text-2xl font-bold text-gray-900">{totalProducts}</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white border-l-4 border-green-500 rounded-lg shadow-md">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-600">Categories</h3>
              <p className="text-2xl font-bold text-gray-900">{totalCategories}</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white border-l-4 border-yellow-500 rounded-lg shadow-md">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-600">Total Stock</h3>
              <p className="text-2xl font-bold text-gray-900">{totalStock}</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white border-l-4 border-red-500 rounded-lg shadow-md">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-lg">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-600">Out of Stock</h3>
              <p className="text-2xl font-bold text-gray-900">{outOfStockProducts}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Value */}
      <div className="p-6 mb-8 bg-white rounded-lg shadow-md">
        <h3 className="mb-4 text-lg font-semibold text-gray-800">Inventory Value</h3>
        <div className="text-3xl font-bold text-indigo-600">
          ${totalInventoryValue.toFixed(2)}
        </div>
        <p className="mt-2 text-gray-600">Total value of all products in stock</p>
      </div>

      {/* Recent Products */}
      <div className="overflow-hidden bg-white rounded-lg shadow-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Recent Products</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Product
                </th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Price
                </th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Stock
                </th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentProducts.map(product => {
                const productImage = getProductImage(product);
                return (
                  <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {productImage && (
                          <img 
                            src={productImage} 
                            alt={product.name}
                            className="object-cover w-10 h-10 mr-3 rounded-lg"
                          />
                        )}
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {product.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {product.category?.name || product.category}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">
                      ${parseFloat(product.price || 0).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">
                      {product.stock || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        (product.stock || 0) > 0 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {(product.stock || 0) > 0 ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {recentProducts.length === 0 && (
          <div className="py-8 text-center">
            <p className="text-gray-500">No products found</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-6 mt-8 md:grid-cols-3">
        <div className="p-6 text-center bg-white rounded-lg shadow-md">
          <h4 className="mb-2 text-lg font-semibold text-gray-800">Manage Products</h4>
          <p className="mb-4 text-gray-600">Add, edit, or remove products from your store</p>
          <a 
            href="/admin/products" 
            className="inline-block px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600"
          >
            Go to Products
          </a>
        </div>

        <div className="p-6 text-center bg-white rounded-lg shadow-md">
          <h4 className="mb-2 text-lg font-semibold text-gray-800">Manage Categories</h4>
          <p className="mb-4 text-gray-600">Organize your products with categories</p>
          <a 
            href="/admin/categories" 
            className="inline-block px-4 py-2 text-white bg-green-500 rounded-md hover:bg-green-600"
          >
            Go to Categories
          </a>
        </div>

        <div className="p-6 text-center bg-white rounded-lg shadow-md">
          <h4 className="mb-2 text-lg font-semibold text-gray-800">Point of Sale</h4>
          <p className="mb-4 text-gray-600">Process sales and manage orders</p>
          <a 
            href="/admin/pos" 
            className="inline-block px-4 py-2 text-white bg-purple-500 rounded-md hover:bg-purple-600"
          >
            Go to POS
          </a>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;