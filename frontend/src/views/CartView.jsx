import React from 'react';
import { Link } from 'react-router-dom';

const CartView = ({ cart, removeFromCart, updateCartQuantity, clearCart }) => {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen py-8 bg-gray-50">
        <div className="max-w-4xl px-4 mx-auto text-center">
          <h1 className="mb-4 text-3xl font-bold">Your Cart is Empty</h1>
          <p className="mb-8 text-gray-600">Add some products to your cart to see them here.</p>
          <Link to="/products" className="inline-block px-6 py-3 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 bg-gray-50">
      <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md">
              {cart.map(item => (
                <div key={item.id} className="flex items-center p-6 border-b border-gray-200 last:border-b-0">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="object-cover w-20 h-20 rounded-md"
                  />
                  
                  <div className="flex-grow ml-6">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-gray-600">${item.price}</p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="flex items-center justify-center w-8 h-8 border border-gray-300 rounded-full hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="w-12 font-semibold text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="flex items-center justify-center w-8 h-8 border border-gray-300 rounded-full hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="ml-6 text-right">
                    <p className="text-lg font-semibold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="mt-1 text-sm text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h3 className="mb-6 text-xl font-semibold text-gray-900">Order Summary</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({cart.reduce((total, item) => total + item.quantity, 0)} items):</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping:</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                
                <div className="pt-3 mt-3 border-t border-gray-200">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <button className="w-full px-4 py-3 mt-6 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700">
                Proceed to Checkout
              </button>
              
              <button 
                onClick={clearCart}
                className="w-full px-4 py-3 mt-3 font-semibold text-gray-800 bg-gray-200 rounded-md hover:bg-gray-300"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartView;