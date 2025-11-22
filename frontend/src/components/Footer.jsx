import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="text-white bg-gray-800">
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Company Info */}
          <div className="col-span-1">
            <h3 className="mb-4 text-xl font-bold">E-Shop</h3>
            <p className="text-gray-300">
              Your one-stop destination for all your shopping needs. Quality products at affordable prices.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 transition duration-150 hover:text-white">Home</Link></li>
              <li><Link to="/products" className="text-gray-300 transition duration-150 hover:text-white">Products</Link></li>
              <li><Link to="/about" className="text-gray-300 transition duration-150 hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 transition duration-150 hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="col-span-1">
            <h4 className="mb-4 text-lg font-semibold">Customer Service</h4>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-gray-300 transition duration-150 hover:text-white">Help Center</Link></li>
              <li><Link to="/orders" className="text-gray-300 transition duration-150 hover:text-white">Track Order</Link></li>
              <li><Link to="/returns" className="text-gray-300 transition duration-150 hover:text-white">Returns</Link></li>
              <li><Link to="/shipping" className="text-gray-300 transition duration-150 hover:text-white">Shipping Info</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h4 className="mb-4 text-lg font-semibold">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p>Email: support@eshop.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Address: 123 Commerce St, City, State 12345</p>
            </div>
          </div>
        </div>

        <div className="pt-8 mt-8 text-center text-gray-300 border-t border-gray-700">
          <p>&copy; {new Date().getFullYear()} E-Shop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;