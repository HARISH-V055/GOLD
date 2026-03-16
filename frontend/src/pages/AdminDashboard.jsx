import React, { useState } from 'react';
import Sidebar from '../components/admin/Sidebar';
import Navbar from '../components/admin/Navbar';
import StatCards from '../components/admin/StatCards';
import RevenueChart from '../components/admin/RevenueChart';
import OrdersChart from '../components/admin/OrdersChart';
import RecentOrders from '../components/admin/RecentOrders';
import ProductManagement from '../components/admin/ProductManagement';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <main className="flex-1 overflow-auto">
        <Navbar />
        
        <div className="p-6 md:p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-black">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="text-gray-400">Welcome back, Admin</p>
            </div>

            {/* Stat Cards */}
            <StatCards />

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RevenueChart />
              <OrdersChart />
            </div>

            {/* Recent Orders */}
            <RecentOrders />

            {/* Product Management */}
            <ProductManagement />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
