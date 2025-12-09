import React, { useMemo } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store/store'
import { useGetAllOrdersQuery } from '../../Features/Api/OrderApi'
import UserSidebar from '../../../src/componets/Userdashboarddesign/Usersidebar'

interface UserStats {
  total_orders: number
  pending_orders: number
  completed_orders: number
  total_spent: number
  last_order_date?: string
}

const UserDashboard: React.FC = () => {
  const authUser = useSelector((state: RootState) => state.authslice?.user)
  const userId = authUser?.user_id

  // Use your existing orders API
  const { data: allOrders, isLoading, error } = useGetAllOrdersQuery()

  // Calculate dashboard stats from orders data
  const dashboardData: UserStats = useMemo(() => {
    if (!allOrders || !userId) {
      return {
        total_orders: 0,
        pending_orders: 0,
        completed_orders: 0,
        total_spent: 0
      }
    }

    // Filter orders for current user with null safety
    const userOrders = allOrders.filter(order => 
      order && order.customer_id === userId
    )
    
    // Calculate stats with null safety
    const total_orders = userOrders.length
    const pending_orders = userOrders.filter(order => 
      order && order.status && order.status.toLowerCase() === 'pending'
    ).length
    const completed_orders = userOrders.filter(order => 
      order && order.status && order.status.toLowerCase() === 'completed'
    ).length
    const total_spent = userOrders.reduce((sum, order) => 
      sum + (order?.total_amount || 0), 0
    )
    
    // Get most recent order date with null safety
    const last_order_date = userOrders.length > 0 
      ? userOrders.reduce((latest, order) => {
          if (!order || !order.created_at) return latest
          const orderDate = new Date(order.created_at)
          const latestDate = new Date(latest)
          return orderDate > latestDate ? order.created_at : latest
        }, userOrders[0]?.created_at || '')
      : undefined

    return {
      total_orders,
      pending_orders,
      completed_orders,
      total_spent,
      last_order_date
    }
  }, [allOrders, userId])

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <UserSidebar />
        <div className="flex-1 p-6 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <UserSidebar />
        <div className="flex-1 p-6">
          <div className="text-red-500 bg-red-50 p-4 rounded-lg">
            <p className="font-semibold">Failed to load dashboard data</p>
            <p className="text-sm mt-1">
              {error && 'status' in error ? `Error ${error.status}` : 'Please try again later'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <UserSidebar />
      
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
        
        {/* Welcome Message */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
          <h2 className="text-xl font-semibold text-gray-900">
            Welcome back, {authUser?.first_name || 'User'}!
          </h2>
          <p className="text-gray-600 mt-2">
            Here's your order summary and statistics.
          </p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Orders Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <span className="text-2xl">📦</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">
                  {dashboardData.total_orders}
                </p>
              </div>
            </div>
          </div>

          {/* Pending Orders Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <span className="text-2xl">⏳</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending Orders</p>
                <p className="text-2xl font-bold text-gray-900">
                  {dashboardData.pending_orders}
                </p>
              </div>
            </div>
          </div>

          {/* Completed Orders Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <span className="text-2xl">✅</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed Orders</p>
                <p className="text-2xl font-bold text-gray-900">
                  {dashboardData.completed_orders}
                </p>
              </div>
            </div>
          </div>

          {/* Total Spent Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <span className="text-2xl">💰</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Spent</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${dashboardData.total_spent.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            {dashboardData.last_order_date ? (
              <div>
                <p className="text-gray-700">
                  <span className="font-semibold">Last Order:</span>{' '}
                  {new Date(dashboardData.last_order_date).toLocaleDateString()} at{' '}
                  {new Date(dashboardData.last_order_date).toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  You have {dashboardData.pending_orders} order(s) currently being processed.
                </p>
              </div>
            ) : (
              <p className="text-gray-500">No orders yet. Start shopping to see your activity here!</p>
            )}
          </div>

          {/* Quick Stats */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Completion Rate</span>
                <span className="font-semibold">
                  {dashboardData.total_orders > 0 
                    ? `${((dashboardData.completed_orders / dashboardData.total_orders) * 100).toFixed(1)}%`
                    : '0%'
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Average Order Value</span>
                <span className="font-semibold">
                  ${dashboardData.total_orders > 0 
                    ? (dashboardData.total_spent / dashboardData.total_orders).toFixed(2)
                    : '0.00'
                  }
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="flex space-x-4">
            <button 
              onClick={() => window.location.href = '/menu'}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Place New Order
            </button>
            <button 
              onClick={() => window.location.href = '/user/orders'}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              View Order History
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard