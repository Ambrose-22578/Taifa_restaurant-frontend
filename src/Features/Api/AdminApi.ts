// Features/Api/AdminApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../../store/store'

// Types
export interface AdminDashboardStats {
  total_orders: number
  total_revenue: number
  total_customers: number
  total_menu_items: number
}

export interface UserDashboardStats {
  totalOrders: number
  favoriteItems: number
  totalSpent: number
  loyaltyPoints: number
}

export interface AdminOrder {
  order_id: number
  restaurant_id: number
  customer_id: number
  order_type: string
  status: string
  total_amount: number
  created_at: string
}

export interface AdminMenuItem {
  menu_item_id: number
  name: string
  description: string
  price: number
  category: string
  restaurant_id: number
  restaurant_name: string
  is_available: boolean
  image_url?: string
  created_at: string
}

export interface AdminCustomer {
  user_id: number
  first_name: string
  last_name: string
  email: string
  phone?: string
  total_orders: number
  total_spent: number
  created_at: string
  last_order_date?: string
}

export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/api',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).authslice?.token
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      headers.set('Content-Type', 'application/json')
      return headers
    },
  }),
  tagTypes: ['AdminStats', 'AdminOrders', 'AdminMenuItems', 'AdminCustomers'],
  endpoints: (builder) => ({
    // Dashboard Stats - Using your actual endpoint
    getAdminDashboardStats: builder.query<AdminDashboardStats, void>({
      query: () => '/admin-dashboard',
      providesTags: ['AdminStats'],
    }),

    // User Dashboard Stats - Using your actual endpoint
    getUserDashboardStats: builder.query<UserDashboardStats, number>({
      query: (user_id) => `/dashboard/${user_id}`,
      providesTags: ['AdminStats'],
    }),

    // Recent Orders - Using existing orders endpoint
    getRecentOrders: builder.query<AdminOrder[], void>({
      query: () => '/orders',
      transformResponse: (orders: any[]) => {
        if (!orders || !Array.isArray(orders)) {
          return []
        }
        return orders
          .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
          .slice(0, 5)
      },
      providesTags: ['AdminOrders'],
    }),

    // All Orders - Using existing orders endpoint
    getAllOrders: builder.query<AdminOrder[], void>({
      query: () => '/orders',
      providesTags: ['AdminOrders'],
    }),

    // Update Order Status - Using existing orders endpoint
    updateOrderStatus: builder.mutation<{ message: string }, { order_id: number; status: string }>({
      query: ({ order_id, status }) => ({
        url: `/orders/${order_id}`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: ['AdminOrders', 'AdminStats'],
    }),

    // Menu Items - Return empty array for now since endpoint doesn't exist
    getMenuItems: builder.query<AdminMenuItem[], void>({
      queryFn: async (_args, _api, _extraOptions, baseQuery) => {
        try {
          const result = await baseQuery('/menu-items')
          if (result.data && Array.isArray(result.data)) {
            const menuItems = result.data as any[]
            return {
              data: menuItems.map((item: any) => ({
                menu_item_id: item.id || item.menu_item_id,
                name: item.name,
                description: item.description || 'No description',
                price: item.price,
                category: item.category || 'Uncategorized',
                restaurant_id: item.restaurant_id || 1,
                restaurant_name: item.restaurant_name || 'Restaurant',
                is_available: item.is_available !== false,
                image_url: item.image_url,
                created_at: item.created_at || new Date().toISOString()
              }))
            }
          }
        } catch (error) {
          console.log('Menu items endpoint not available, using empty array')
        }
        return { data: [] }
      },
      providesTags: ['AdminMenuItems'],
    }),

    // Create Menu Item - Mock implementation
    createMenuItem: builder.mutation<AdminMenuItem, Partial<AdminMenuItem>>({
      queryFn: async (menuItem) => {
        console.log('Would create menu item:', menuItem)
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const newItem: AdminMenuItem = {
          menu_item_id: Date.now(),
          name: menuItem.name || 'New Item',
          description: menuItem.description || 'Description',
          price: menuItem.price || 0,
          category: menuItem.category || 'Uncategorized',
          restaurant_id: menuItem.restaurant_id || 1,
          restaurant_name: 'Restaurant',
          is_available: true,
          created_at: new Date().toISOString()
        }
        
        return { data: newItem }
      },
      invalidatesTags: ['AdminMenuItems'],
    }),

    // Update Menu Item - Mock implementation
    updateMenuItem: builder.mutation<AdminMenuItem, { id: number; data: Partial<AdminMenuItem> }>({
      queryFn: async ({ id, data }) => {
        console.log('Would update menu item:', id, data)
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const updatedItem: AdminMenuItem = {
          menu_item_id: id,
          name: data.name || 'Updated Item',
          description: data.description || 'Description',
          price: data.price || 0,
          category: data.category || 'Uncategorized',
          restaurant_id: data.restaurant_id || 1,
          restaurant_name: 'Restaurant',
          is_available: data.is_available !== false,
          created_at: new Date().toISOString()
        }
        
        return { data: updatedItem }
      },
      invalidatesTags: ['AdminMenuItems'],
    }),

    // Delete Menu Item - Mock implementation
    deleteMenuItem: builder.mutation<{ message: string }, number>({
      queryFn: async (id) => {
        console.log('Would delete menu item:', id)
        await new Promise(resolve => setTimeout(resolve, 500))
        return { data: { message: 'Menu item deleted successfully' } }
      },
      invalidatesTags: ['AdminMenuItems'],
    }),

    // Customers - Calculate from orders data
    getCustomers: builder.query<AdminCustomer[], void>({
      query: () => '/orders',
      transformResponse: (orders: any[]) => {
        if (!orders || !Array.isArray(orders)) {
          return []
        }
        const customerMap = new Map()
        
        orders.forEach(order => {
          if (!customerMap.has(order.customer_id)) {
            customerMap.set(order.customer_id, {
              user_id: order.customer_id,
              first_name: `User${order.customer_id}`,
              last_name: '',
              email: `user${order.customer_id}@example.com`,
              total_orders: 0,
              total_spent: 0,
              created_at: order.created_at,
              last_order_date: order.created_at
            })
          }
          
          const customer = customerMap.get(order.customer_id)
          customer.total_orders += 1
          customer.total_spent += (order.total_amount || 0)
          
          if (new Date(order.created_at) > new Date(customer.last_order_date)) {
            customer.last_order_date = order.created_at
          }
        })
        
        return Array.from(customerMap.values())
      },
      providesTags: ['AdminCustomers'],
    }),

    // Search Customers - Client-side filtering
    searchCustomers: builder.query<AdminCustomer[], string>({
      queryFn: async (searchTerm, _api, _extraOptions, baseQuery) => {
        const result = await baseQuery('/orders')
        if (result.error || !result.data || !Array.isArray(result.data)) {
          return { data: [] }
        }
        
        const orders = result.data as any[]
        const customerMap = new Map()
        
        orders.forEach(order => {
          if (!customerMap.has(order.customer_id)) {
            customerMap.set(order.customer_id, {
              user_id: order.customer_id,
              first_name: `User${order.customer_id}`,
              last_name: '',
              email: `user${order.customer_id}@example.com`,
              total_orders: 0,
              total_spent: 0,
              created_at: order.created_at,
              last_order_date: order.created_at
            })
          }
          
          const customer = customerMap.get(order.customer_id)
          customer.total_orders += 1
          customer.total_spent += (order.total_amount || 0)
        })
        
        const allCustomers = Array.from(customerMap.values())
        const filteredCustomers = allCustomers.filter(customer =>
          customer.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          customer.email.toLowerCase().includes(searchTerm.toLowerCase())
        )
        
        return { data: filteredCustomers }
      },
      providesTags: ['AdminCustomers'],
    }),
  }),
})

export const {
  useGetAdminDashboardStatsQuery,
  useGetUserDashboardStatsQuery,
  useGetRecentOrdersQuery,
  useGetAllOrdersQuery,
  useUpdateOrderStatusMutation,
  useGetMenuItemsQuery,
  useCreateMenuItemMutation,
  useUpdateMenuItemMutation,
  useDeleteMenuItemMutation, 
  useGetCustomersQuery,
  useSearchCustomersQuery,
} = adminApi

export default adminApi