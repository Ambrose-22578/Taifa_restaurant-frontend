import React, { useState, useMemo } from 'react'
import UserSidebar from '../../../src/componets/Userdashboarddesign/Usersidebar'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store/store'
import { useGetAllOrdersQuery } from '../../Features/Api/OrderApi'
import type { OrderItem } from '../../Features/Api/OrderApi'

type Tab = 'all' | 'pending' | 'completed'

const UserOrders: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('all')

  // Get authenticated user and token from Redux store
  const authUser = useSelector((state: RootState) => state.authslice?.user)
  const token = useSelector((state: RootState) => state.authslice?.token)
  const customerId = authUser?.user_id

  // Fetch ALL orders
  const { data: allOrders, isLoading, error, isError } = useGetAllOrdersQuery()

  // Check different error types
  const isEmptyError = isError && error && 'status' in error && error.status === 404
  const isTokenError = isError && error && 'status' in error && error.status === 403
  const isOtherError = isError && !isEmptyError && !isTokenError

  // Filter orders by customer ID and status
  const filteredOrders: OrderItem[] | undefined = useMemo(() => {
    if (isEmptyError) {
      return []
    }
    
    if (allOrders && customerId) {
      let customerOrders = allOrders.filter(order => order.customer_id === customerId)
      
      if (activeTab === 'pending') {
        return customerOrders.filter(order => {
          const status = order.status?.toLowerCase() || 'pending'
          return status === 'pending'
        })
      }
      if (activeTab === 'completed') {
        return customerOrders.filter(order => {
          const status = order.status?.toLowerCase() || 'pending'
          return status === 'completed'
        })
      }
      return customerOrders
    }
    
    return undefined
  }, [allOrders, customerId, activeTab, isEmptyError])

  const showEmptyState = isEmptyError || (filteredOrders && filteredOrders.length === 0)

  // Helper function to safely get status display
  const getStatusDisplay = (status: string | null) => {
    if (!status) return 'Pending' // Default to Pending for new orders
    
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  // Helper function to get status styling
  const getStatusStyles = (status: string | null) => {
    const statusLower = status?.toLowerCase() || 'pending' // Default to pending
    
    switch (statusLower) {
      case 'completed':
        return 'bg-green-100 text-green-700'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700'
      default:
        return 'bg-yellow-100 text-yellow-700' // Default to pending style
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <UserSidebar />

      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold mb-6">My Orders</h2>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          {(['all', 'pending', 'completed'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab === 'all' && '📋 All'}
              {tab === 'pending' && '⏳ Pending'}
              {tab === 'completed' && '✅ Completed'}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">Loading orders...</span>
          </div>
        )}

        {/* Token Error State */}
        {isTokenError && (
          <div className="text-red-500 bg-red-50 p-4 rounded-lg mb-4">
            <p className="font-semibold">Authentication Error</p>
            <p className="text-sm mt-1">Your session has expired or is invalid.</p>
            <p className="text-sm mt-2">Please log out and log in again.</p>
            <button 
              onClick={() => {
                // Add your logout logic here
                window.location.href = '/login' // or your login route
              }}
              className="mt-3 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
            >
              Go to Login
            </button>
          </div>
        )}

        {/* Other Error State */}
        {isOtherError && (
          <div className="text-red-500 bg-red-50 p-4 rounded-lg mb-4">
            <p className="font-semibold">Failed to load orders.</p>
            <p className="text-sm mt-1">
              {error && 'status' in error ? `Error ${error.status}: ${JSON.stringify(error.data)}` : 'Unknown error occurred'}
            </p>
          </div>
        )}

        {/* No customer ID message */}
        {!customerId && !isLoading && !isTokenError && (
          <div className="text-yellow-600 bg-yellow-50 p-4 rounded-lg mb-4">
            Please log in to view your orders.
          </div>
        )}

        {/* Orders List - Only show if no token error */}
        {!isTokenError && !isLoading && customerId && (
          <div className="grid gap-4">
            {showEmptyState ? (
              <div className="text-center py-12 text-gray-500">
                <div className="text-6xl mb-4">📦</div>
                <p className="text-xl font-semibold mb-2">No orders yet</p>
                <p className="text-sm">You haven't placed any orders yet.</p>
                <p className="text-sm mt-1">Start shopping to see your orders here!</p>
              </div>
            ) : (
              filteredOrders?.map((order) => (
                <div
                  key={order.order_id}
                  className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-bold text-gray-900">Order ID: {order.order_id}</p>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyles(order.status)}`}
                    >
                      {getStatusDisplay(order.status)}
                    </span>
                  </div>

                  <p className="text-gray-700">Total: ${order.total_amount}</p>
                  <p className="text-gray-500 text-sm">
                    Date: {new Date(order.created_at).toLocaleDateString()} at {new Date(order.created_at).toLocaleTimeString()}
                  </p>
                  <p className="text-gray-500 text-sm">
                    Last updated: {new Date(order.updated_at).toLocaleDateString()}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default UserOrders