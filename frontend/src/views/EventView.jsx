// src/pages/Events.jsx
import React from 'react';

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Summer Sale Festival",
      date: "2024-07-15",
      time: "10:00 AM - 6:00 PM",
      location: "Online Event",
      description: "Biggest summer sale with up to 50% off on all products!",
      image: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=500&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Product Launch Event",
      date: "2024-08-01",
      time: "2:00 PM - 4:00 PM",
      location: "Main Store",
      description: "Launch of our new product line with live demonstrations.",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=500&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Customer Appreciation Day",
      date: "2024-08-20",
      time: "9:00 AM - 8:00 PM",
      location: "All Stores",
      description: "Special discounts and gifts for our loyal customers.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Events</h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-600">
            Join us for exciting events, promotions, and product launches throughout the year.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div key={event.id} className="overflow-hidden transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg">
              <img 
                src={event.image} 
                alt={event.title}
                className="object-cover w-full h-48"
              />
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold text-gray-900">{event.title}</h3>
                <div className="mb-4 space-y-2">
                  <div className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{event.location}</span>
                  </div>
                </div>
                <p className="mb-4 text-gray-700">{event.description}</p>
                <button className="w-full px-4 py-2 text-white transition-colors bg-indigo-600 rounded-md hover:bg-indigo-700">
                  Register for Event
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Events Notice */}
        <div className="p-6 mt-12 text-center rounded-lg bg-indigo-50">
          <h2 className="mb-2 text-2xl font-semibold text-indigo-900">Stay Updated</h2>
          <p className="mb-4 text-indigo-700">
            Subscribe to our newsletter to get notified about upcoming events and promotions.
          </p>
          <div className="flex max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button className="px-6 py-2 text-white transition-colors bg-indigo-600 rounded-r-md hover:bg-indigo-700">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;