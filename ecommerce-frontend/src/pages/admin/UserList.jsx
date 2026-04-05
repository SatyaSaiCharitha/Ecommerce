import React from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';

const UserList = () => {
  return (
    <div className="flex flex-col md:flex-row gap-6">
      <AdminSidebar />
      <div className="flex-1 bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">Users Management</h1>
        <p className="text-gray-600">List of registered users will go here.</p>
      </div>
    </div>
  );
};

export default UserList;