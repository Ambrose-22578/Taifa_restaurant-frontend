import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../Store/store';
import AdminSidebar from '../../Compnents/Dashboarddesign/adminsidebar';
import { 
  useGetDashboardStatsQuery,
} from '../../Features/Api/AdminApi';

const MyAdminDashboard: React.FC = () => {
  
  const authUser = useSelector((state: RootState) => state.auth?.user);

  // Use the React hooks - they handle loading, error, and data automatically
  const { 
    data: stats,
    isLoading: statsLoading,
    error: statsError,
    refetch: refetchStats
  } = useGetDashboardStatsQuery();

  const isLoading = statsLoading;
  const error = statsError;

  // Stats cards configuration - using only data from API response
  const statCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers ?? 0,
      icon: '👥',
      color: 'bg-blue-500',
      link: '/admin/customers',
      description: 'Registered customers'
    },
    {
      title: 'Total Bookings',
      value: stats?.totalBookings ?? 0,
      icon: '📋',
      color: 'bg-green-500',
      link: '/admin/bookings',
      description: 'All-time bookings'
    },
    {
      title: 'Total Revenue',
      value: `$${(stats?.totalRevenue ?? 0).toLocaleString()}`,
      icon: '💰',
      color: 'bg-purple-500',
      link: '/admin/payments',
      description: 'Total earnings'
    },
    {
      title: 'Pending Payments',
      value: stats?.pendingPayments ?? 0,
      icon: '⏳',
      color: 'bg-yellow-500',
      link: '/admin/payments',
      description: 'Awaiting processing'
    },
    {
      title: 'Active Vehicles',
      value: stats?.activeVehicles ?? 0,
      icon: '🚗',
      color: 'bg-indigo-500',
      link: '/admin/vehicles',
      description: 'Available for booking'
    },
    {
      title: 'Support Tickets',
      value: stats?.supportTickets ?? 0,
      icon: '🛟',
      color: 'bg-red-500',
      link: '/admin/customer-support',
      description: 'Open tickets'
    }
  ];

  // Error state
  if (error && !isLoading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Unable to Load Dashboard</h2>
            <p className="text-gray-600 mb-4">Failed to load dashboard data. Please try again.</p>
            <button
              onClick={() => {
                refetchStats();
              }}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      
      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
              <p className="text-gray-600 mt-2">
                Welcome back, {authUser?.name || 'Admin'}! Here's what's happening.
              </p>
            </div>
            
            <div className="flex gap-2 bg-white rounded-lg p-1 shadow-sm">
              <p className="text-gray-600 text-sm">Showing all dashboard data</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {statCards.map((card, index) => (
            <Link
              key={index}
              to={card.link}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 hover:border-blue-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-800 mb-2">{card.value}</p>
                  <p className="text-gray-500 text-sm">{card.description}</p>
                </div>
                <div className={`w-16 h-16 ${card.color} rounded-xl flex items-center justify-center`}>
                  <span className="text-white text-2xl">{card.icon}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/admin/vehicles"
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all group"
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">🚗</div>
                <h3 className="font-semibold text-gray-800">Manage Vehicles</h3>
                <p className="text-gray-600 text-sm mt-1">Add or edit vehicles</p>
              </Link>
              
              <Link
                to="/admin/customer-support"
                className="p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all group"
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">🛟</div>
                <h3 className="font-semibold text-gray-800">Support Tickets</h3>
                <p className="text-gray-600 text-sm mt-1">Handle customer issues</p>
              </Link>
              
              <Link
                to="/admin/payments"
                className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-all group"
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">💰</div>
                <h3 className="font-semibold text-gray-800">Payment Management</h3>
                <p className="text-gray-600 text-sm mt-1">Process payments</p>
              </Link>
              
              <Link
                to="/admin/customers"
                className="p-4 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-all group"
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">👥</div>
                <h3 className="font-semibold text-gray-800">Customer Management</h3>
                <p className="text-gray-600 text-sm mt-1">View all customers</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyAdminDashboard;