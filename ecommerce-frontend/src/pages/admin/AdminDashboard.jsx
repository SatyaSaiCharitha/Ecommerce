import React from 'react';
import { Package, Users, DollarSign, ShoppingBag } from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import MetricCard from '../../components/admin/MetricCard';
import ChartComponent from '../../components/admin/ChartComponent';

const AdminDashboard = () => {
  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Sidebar Navigation */}
      <AdminSidebar />

      {/* Main Dashboard Content */}
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>
        
        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard title="Total Sales" value="$24,500" icon={DollarSign} colorClass="bg-green-500" />
          <MetricCard title="Total Orders" value="156" icon={ShoppingBag} colorClass="bg-blue-500" />
          <MetricCard title="Products" value="43" icon={Package} colorClass="bg-purple-500" />
          <MetricCard title="Total Users" value="89" icon={Users} colorClass="bg-orange-500" />
        </div>

        {/* Sales Chart (Standout Feature) */}
        <ChartComponent />
      </div>
    </div>
  );
};

export default AdminDashboard;