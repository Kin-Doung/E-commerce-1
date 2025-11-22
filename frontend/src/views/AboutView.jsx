import React from 'react';

const AboutView = () => {
  return (
    <div className="min-h-screen py-8 bg-gray-50">
      <div className="max-w-4xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="overflow-hidden bg-white rounded-lg shadow-md">
          <div className="px-6 py-12 text-center text-white bg-gradient-to-r from-indigo-600 to-purple-600">
            <h1 className="mb-4 text-4xl font-bold">About E-Shop</h1>
            <p className="text-xl opacity-90">Your trusted partner in online shopping</p>
          </div>
          
          <div className="p-8">
            <div className="prose max-w-none">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">Our Story</h2>
              <p className="mb-6 text-gray-600">
                Founded in 2020, E-Shop has been at the forefront of revolutionizing the online shopping experience. 
                We started with a simple mission: to make quality products accessible to everyone at affordable prices.
              </p>
              
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">Our Mission</h2>
              <p className="mb-6 text-gray-600">
                We believe that everyone deserves access to high-quality products without breaking the bank. 
                Our team works tirelessly to curate the best products and provide exceptional customer service.
              </p>
              
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">Why Choose Us?</h2>
              <ul className="mb-6 space-y-2 text-gray-600 list-disc list-inside">
                <li>Wide selection of quality products</li>
                <li>Competitive prices and regular discounts</li>
                <li>Fast and reliable shipping</li>
                <li>Excellent customer support</li>
                <li>Secure payment options</li>
                <li>Easy returns and exchanges</li>
              </ul>
              
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">Our Values</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="p-4 rounded-lg bg-gray-50">
                  <h3 className="mb-2 text-lg font-semibold text-indigo-600">Customer First</h3>
                  <p className="text-gray-600">Our customers are at the heart of everything we do.</p>
                </div>
                <div className="p-4 rounded-lg bg-gray-50">
                  <h3 className="mb-2 text-lg font-semibold text-indigo-600">Quality Assurance</h3>
                  <p className="text-gray-600">We ensure every product meets our high standards.</p>
                </div>
                <div className="p-4 rounded-lg bg-gray-50">
                  <h3 className="mb-2 text-lg font-semibold text-indigo-600">Innovation</h3>
                  <p className="text-gray-600">We continuously improve our services and offerings.</p>
                </div>
                <div className="p-4 rounded-lg bg-gray-50">
                  <h3 className="mb-2 text-lg font-semibold text-indigo-600">Sustainability</h3>
                  <p className="text-gray-600">We're committed to environmentally responsible practices.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutView;