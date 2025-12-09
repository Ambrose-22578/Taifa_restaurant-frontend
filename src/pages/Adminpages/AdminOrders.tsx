import React, { useState } from 'react'
import AdminSidebar from '../../componets/Userdashboarddesign/Adminsiderbar'
import { useGetAllOrdersQuery, useUpdateOrderStatusMutation } from '../../Features/Api/OrderApi'
import { toast } from 'sonner'

const AdminOrders: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'in_progress' | 'completed' | 'cancelled'>('all')
  
  const { data: orders, isLoading, error, refetch } = useGetAllOrdersQuery()
  const [updateOrderStatus, { isLoading: isUpdating }] = useUpdateOrderStatusMutation()

  // Filter orders client-side with null safety
  const filteredOrders = orders?.filter(order => {
    if (!order) return false
    if (filter === 'all') return true
    return order.status === filter
  }) || []

  const handleStatusUpdate = async (orderId: number, newStatus: string) => {
    try {
      const result = await updateOrderStatus({ 
        order_id: orderId, 
        status: newStatus 
      }).unwrap()
      
      toast.success(result.message || 'Order status updated successfully!')
      refetch()
      
    } catch (error: any) {
      console.error('Update order status error:', error)
      toast.error(error?.data?.message || 'Failed to update order status')
    }
  }

  // FIXED: Add null safety to formatStatus
  const formatStatus = (status: string | null) => {
    if (!status) return 'Unknown'
    
    const statusMap: { [key: string]: string } = {
      pending: 'Pending',
      in_progress: 'In Progress',
      completed: 'Completed',
      cancelled: 'Cancelled'
    }
    return statusMap[status] || status.charAt(0).toUpperCase() + status.slice(1)
  }

  // FIXED: Add null safety to getStatusColor
  const getStatusColor = (status: string | null) => {
    if (!status) return 'bg-gray-100 text-gray-700'
    
    const colorMap: { [key: string]: string } = {
      completed: 'bg-green-100 text-green-700',
      in_progress: 'bg-blue-100 text-blue-700',
      pending: 'bg-yellow-100 text-yellow-700',
      cancelled: 'bg-red-100 text-red-700'
    }
    return colorMap[status] || 'bg-gray-100 text-gray-700'
  }

  // FIXED: Add null safety to formatDate
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (isLoading) {
    return (
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-8 bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Loading orders...</span>
        </main>
      </div>
    )
  }

  if (error) {
    console.error('Orders error:', error)
    return (
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-8 bg-gray-50">
          <div className="text-red-500 bg-red-50 p-4 rounded-lg">
            <p className="font-semibold">Failed to load orders</p>
            <p className="text-sm mt-1">
              Error: {error && 'status' in error ? `Status ${error.status}` : 'Unknown error'}
            </p>
            <p className="text-sm mt-1">
              {error && 'data' in error && JSON.stringify(error.data)}
            </p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex">
      <AdminSidebar />
      
      <main className="flex-1 p-8 bg-gray-50">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Orders Management</h1>

        {/* Debug Info */}
        <div className="mb-4 p-3 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-600">
            Total Orders: {orders?.length || 0} | Showing: {filteredOrders?.length || 0} | Filter: {filter}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Status updates are reflected in real-time for customers
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {(['all', 'pending', 'in_progress', 'completed', 'cancelled'] as const).map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {status === 'all' ? 'All' : formatStatus(status)}
            </button>
          ))}
        </div>

        {/* Orders Table */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Order ID</th>
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Customer ID</th>
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Total Amount</th>
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Date</th>
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders?.map(order => (
                  <tr key={order.order_id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-gray-900">#{order.order_id}</td>
                    <td className="py-3 px-4 text-gray-700">Customer {order.customer_id}</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">${order.total_amount}</td>
                    <td className="py-3 px-4 text-gray-600">{formatDate(order.created_at)}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {formatStatus(order.status)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={order.status || ''}
                        onChange={(e) => handleStatusUpdate(order.order_id, e.target.value)}
                        disabled={isUpdating}
                        className="px-2 py-1 border border-gray-300 rounded text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      {isUpdating && (
                        <span className="ml-2 text-xs text-gray-500">Updating...</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {(!filteredOrders || filteredOrders.length === 0) && (
            <div className="text-center py-8 text-gray-500">
              <p className="text-lg">No orders found</p>
              <p className="text-sm mt-1">
                {filter === 'all' 
                  ? 'No orders in the system yet' 
                  : `No ${filter} orders found`
                }
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default AdminOrders