import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../../store/store'

export interface OrderItem {
  order_id: number;
  customer_id: number;
  total_amount: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export const orderApi = createApi({
  reducerPath: 'orderApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/api',
    prepareHeaders: (headers, { getState }) => {
      const state = getState() as RootState
      const token = state.authslice?.token

      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }

      return headers
    },
  }),

  tagTypes: ['Orders'],

  endpoints: (builder) => ({

    // GET ALL ORDERS
    getAllOrders: builder.query<OrderItem[], void>({
      query: () => '/orders',
      providesTags: ['Orders'],
    }),

    // GET ORDERS BY CUSTOMER ID
    getAllOrderByCustomerId: builder.query<OrderItem[], number>({
      query: (customer_id) => `/orders/customer/${customer_id}`,
      providesTags: ['Orders'],
    }),

    // GET ORDER BY ID
    getOrderById: builder.query<OrderItem, number>({
      query: (order_id) => `/orders/${order_id}`,
      providesTags: ['Orders'],
    }),

    // ADD NEW ORDER
    addNewOrder: builder.mutation<{ message: string }, any>({
      query: (newOrder) => ({
        url: '/orders',
        method: 'POST',
        body: newOrder,
      }),
      invalidatesTags: ['Orders'],
    }),

    // UPDATE ORDER STATUS - FIXED: Changed from PATCH to PUT
    updateOrderStatus: builder.mutation<{ message: string }, { order_id: number; status: string }>({
      query: ({ order_id, status }) => ({
        url: `/orders/${order_id}`,
        method: 'PUT', // ✅ Changed from PATCH to PUT to match backend
        body: { status },
      }),
      invalidatesTags: ['Orders'],
    }),

    // DELETE ORDER
    deleteOrder: builder.mutation<{ message: string }, number>({
      query: (id) => ({
        url: `/orders/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Orders'],
    }),

  }),
})

export const {
  useGetAllOrdersQuery,
  useGetAllOrderByCustomerIdQuery,
  useGetOrderByIdQuery,
  useAddNewOrderMutation,
  useUpdateOrderStatusMutation,
  useDeleteOrderMutation,
} = orderApi