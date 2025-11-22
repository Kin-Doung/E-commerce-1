import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

export default function AdminLayout({ user, logout }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  const navigationItems = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/pos', label: 'POS System', icon: '💳' },
    { path: '/admin/products', label: 'Products', icon: '📦' },
    { path: '/admin/categories', label: 'Categories', icon: '📑' },
    { path: '/admin/orders', label: 'Orders', icon: '🛒' },
    { path: '/admin/customers', label: 'Customers', icon: '👥' },
    { path: '/admin/inventory', label: 'Inventory', icon: '📋' },
    { path: '/admin/analytics', label: 'Analytics', icon: '📈' },
    { path: '/admin/promotions', label: 'Promotions', icon: '🎯' },
    { path: '/admin/settings', label: 'Settings', icon: '⚙️' },
  ];

  const isActiveLink = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-indigo-900 to-purple-900 text-white transition-all duration-300 ease-in-out`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            {isSidebarOpen && (
              <div>
                <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-white to-indigo-200 bg-clip-text">
                  Admin Panel
                </h2>
                <p className="mt-1 text-sm text-indigo-200">Welcome, {user?.name}</p>
              </div>
            )}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 transition-colors rounded-lg hover:bg-indigo-800"
            >
              {isSidebarOpen ? '←' : '→'}
            </button>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActiveLink(item.path)
                    ? 'bg-white text-indigo-700 shadow-lg'
                    : 'text-indigo-100 hover:bg-indigo-800 hover:text-white'
                }`}
              >
                <span className="mr-3 text-xl">{item.icon}</span>
                {isSidebarOpen && (
                  <span className="font-medium">{item.label}</span>
                )}
                {!isSidebarOpen && (
                  <div className="absolute z-50 px-2 py-1 ml-2 text-sm text-white transition-opacity bg-gray-900 rounded opacity-0 left-20 group-hover:opacity-100 whitespace-nowrap">
                    {item.label}
                  </div>
                )}
              </Link>
            ))}
          </nav>

          {/* Logout Button */}
          <button
            onClick={logout}
            className={`flex items-center w-full mt-8 px-4 py-3 rounded-xl text-red-300 hover:bg-red-800 hover:text-white transition-all duration-200 group ${
              !isSidebarOpen && 'justify-center'
            }`}
          >
            <span className="text-xl">🚪</span>
            {isSidebarOpen && (
              <span className="ml-3 font-medium">Logout</span>
            )}
            {!isSidebarOpen && (
              <div className="absolute z-50 px-2 py-1 ml-2 text-sm text-white transition-opacity bg-gray-900 rounded opacity-0 left-20 group-hover:opacity-100 whitespace-nowrap">
                Logout
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-8 py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {navigationItems.find(item => isActiveLink(item.path))?.label || 'Admin'}
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Manage your store efficiently
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative p-2 text-gray-600 rounded-lg hover:text-indigo-600 hover:bg-gray-100">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM10.5 3.75a6 6 0 0 0-6 6v2.25l-2.47 2.47a.75.75 0 0 0 .53 1.28h15.88a.75.75 0 0 0 .53-1.28L16.5 12V9.75a6 6 0 0 0-6-6z" />
                </svg>
                <span className="absolute w-2 h-2 bg-red-500 rounded-full top-1 right-1"></span>
              </button>

              {/* User Profile */}
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 font-semibold text-white rounded-full bg-gradient-to-r from-indigo-500 to-purple-600">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                {isSidebarOpen && (
                  <div className="hidden md:block">
                    <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-8 overflow-auto">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="px-8 py-4 bg-white border-t border-gray-200">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <p>© 2024 E-Shop Admin Panel. All rights reserved.</p>
            <div className="flex space-x-4">
              <span>v1.0.0</span>
              <span>•</span>
              <span>Last login: Today</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}   