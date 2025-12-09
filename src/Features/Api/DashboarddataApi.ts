import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define your types
export interface UserStats {
  user_id: number;
  total_orders: number;
  pending_orders: number;
  completed_orders: number;
  total_spent: number;
  favorite_restaurant?: string;
  last_order_date?: string;
}

export interface AdminDashboardStats {
  total_users: number;
  total_orders: number;
  total_revenue: number;
  pending_orders: number;
}

export const dashboardDataApi = createApi({
  reducerPath: 'dashboardDataApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'http://localhost:3000/api', // or your apiDomain
    prepareHeaders: (headers, { getState }) => {
      // Add auth headers if needed
      const token = (getState() as any).authslice?.token
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      return headers
    }
  }),
  tagTypes: ['DashboardData'],
  endpoints: (builder) => ({
    // Fetch admin data
    getAdminDashboardData: builder.query<AdminDashboardStats, void>({
      query: () => '/admin-dashboard',
      providesTags: ['DashboardData'],
    }),

    // Get user data by user_id
    getUserDashboardById: builder.query<UserStats, number>({
      query: (user_id) => `/dashboard/${user_id}`,
      providesTags: ['DashboardData'],
    }),
  }),
})

// Export hooks for usage in components
export const {
  useGetAdminDashboardDataQuery,
  useGetUserDashboardByIdQuery,
} = dashboardDataApi