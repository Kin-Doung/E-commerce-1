import React from 'react';

const UserView = ({ user, setUser }) => {
  return (
    <div className="min-h-screen py-8 bg-gray-50">
      <div className="max-w-2xl px-4 mx-auto sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">User Profile</h1>
        <div className="p-8 bg-white rounded-lg shadow-md">
          <p className="text-gray-600">User profile management would be here.</p>
        </div>
      </div>
    </div>
  );
};

export default UserView;