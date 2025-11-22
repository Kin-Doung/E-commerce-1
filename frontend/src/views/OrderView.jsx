// src/pages/Orders.jsx
import React, { useState } from 'react';

const Orders = () => {
  const [activeTab, setActiveTab] = useState('all');

  const orders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 149.99,
      items: [
        { name: 'Wireless Headphones', quantity: 1, price: 149.99 }
      ],
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '2024-01-18'
    },
    {
      id: 'ORD-002',
      date: '2024-01-12',
      status: 'shipped',
      total: 299.97,
      items: [
        { name: 'Smart Watch', quantity: 1, price: 199.99 },
        { name: 'Phone Case', quantity: 2, price: 49.99 }
      ],
      trackingNumber: 'TRK987654321',
      estimatedDelivery: '2024-01-20'
    },
    {
      id: 'ORD-003',
      date: '2024-01-10',
      status: 'processing',
      total: 89.99,
      items: [
        { name: 'Bluetooth Speaker', quantity: 1, price: 89.99 }
      ],
      trackingNumber: null,
      estimatedDelivery: null
    },
    {
      id: 'ORD-004',
      date: '2024-01-05',
      status: 'cancelled',
      total: 199.99,
      items: [
        { name: 'Tablet Stand', quantity: 1, price: 199.99 }
      ],
      trackingNumber: null,
      estimatedDelivery: null
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      delivered: 'bg-green-100 text-green-800',
      shipped: 'bg-blue-100 text-blue-800',
      processing: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(order => order.status === activeTab);

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">My Orders</h1>
          <p className="text-xl text-gray-600">Track and manage your orders</p>
        </div>

        {/* Order Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8 md:grid-cols-4">
          <div className="p-6 text-center bg-white rounded-lg shadow">
            <div className="mb-2 text-2xl font-bold text-indigo-600">{orders.length}</div>
            <div className="text-gray-600">Total Orders</div>
          </div>
          <div className="p-6 text-center bg-white rounded-lg shadow">
            <div className="mb-2 text-2xl font-bold text-green-600">
              {orders.filter(o => o.status === 'delivered').length}
            </div>
            <div className="text-gray-600">Delivered</div>
          </div>
          <div className="p-6 text-center bg-white rounded-lg shadow">
            <div className="mb-2 text-2xl font-bold text-blue-600">
              {orders.filter(o => o.status === 'shipped').length}
            </div>
            <div className="text-gray-600">Shipped</div>
          </div>
          <div className="p-6 text-center bg-white rounded-lg shadow">
            <div className="mb-2 text-2xl font-bold text-yellow-600">
              {orders.filter(o => o.status === 'processing').length}
            </div>
            <div className="text-gray-600">Processing</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8 bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              {['all', 'processing', 'shipped', 'delivered', 'cancelled'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-6 text-center border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div key={order.id} className="overflow-hidden bg-white rounded-lg shadow-md">
              {/* Order Header */}
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Order {order.id}</h3>
                    <p className="text-gray-600">Placed on {order.date}</p>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="px-6 py-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <div className="flex items-center justify-center w-16 h-16 mr-4 bg-gray-200 rounded-md">
                        <span className="text-sm text-gray-500">Image</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{item.name}</h4>
                        <p className="text-gray-600">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              <div className="px-6 py-4 bg-gray-50">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="mb-4 md:mb-0">
                    {order.trackingNumber && (
                      <p className="text-sm text-gray-600">
                        Tracking: <span className="font-medium">{order.trackingNumber}</span>
                      </p>
                    )}
                    {order.estimatedDelivery && (
                      <p className="text-sm text-gray-600">
                        Estimated Delivery: <span className="font-medium">{order.estimatedDelivery}</span>
                      </p>
                    )}
                  </div>
                  <div className="flex items-center space-x-4">
                    <p className="text-lg font-bold text-gray-900">Total: ${order.total}</p>
                    <div className="space-x-2">
                      <button className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50">
                        View Details
                      </button>
                      {order.status === 'delivered' && (
                        <button className="px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700">
                          Buy Again
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredOrders.length === 0 && (
          <div className="py-12 text-center">
            <svg className="w-24 h-24 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h3 className="mt-4 text-xl font-medium text-gray-900">No orders found</h3>
            <p className="mt-2 text-gray-600">No orders match your current filter.</p>
            <button 
              onClick={() => setActiveTab('all')}
              className="px-6 py-2 mt-4 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
            >
              View All Orders
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;