import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export interface User {
  user_id: number
  first_name: string
  last_name: string
  email: string
  phone_number: string
  password?: string
  user_type: 'admin' | 'user'
  created_at: string
  updated_at: string
}

export interface CreateUserRequest {
  first_name: string
  last_name: string
  email: string
  phone_number: string
  password: string
  user_type?: 'admin' | 'user'
}

export interface UpdateUserRequest {
  first_name?: string
  last_name?: string
  email?: string
  phone_number?: string
  password?: string
  user_type?: 'admin' | 'user'
}

// Update the RootState interface to match your actual store structure
interface RootState {
  authslice: {  // ✅ Changed from 'auth' to 'authslice'
    token: string
    isAuthenticated: boolean
    user: User | null
    isLoading: boolean
  }
}

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/api/', 
    prepareHeaders: (headers, { getState }) => {
      const state = getState() as RootState
      const token = state.authslice?.token  // ✅ Changed from state.auth.token to state.authslice.token
      
      console.log('🔄 Preparing headers with token:', {
        hasToken: !!token,
        tokenLength: token?.length,
        tokenPreview: token ? token.substring(0, 20) + '...' : 'No token',
        stateKeys: Object.keys(state)
      })
      
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
        console.log('✅ Authorization header set')
      } else {
        console.log('❌ No token available for authorization')
      }
      
      return headers
    },
  }),
  tagTypes: ['User'],
  endpoints: (builder) => ({
    // Get all users
    getAllUsers: builder.query<User[], void>({
      query: () => ({
        url: 'users',
        method: 'GET'
      }),
      providesTags: ['User'],
    }),
    
    // Get user by ID
    getUserById: builder.query<User, number>({
      query: (id) => ({
        url: `users/${id}`,
        method: 'GET'
      }),
      providesTags: ['User'],
    }),
    
    // Create new user
    createUser: builder.mutation<User, CreateUserRequest>({
      query: (userData) => ({
        url: 'users',
        method: 'POST',
        body: userData,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Update user
    updateUser: builder.mutation<User, { id: number; updates: UpdateUserRequest }>({
      query: ({ id, updates }) => ({
        url: `users/${id}`,
        method: 'PUT',
        body: updates,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Delete user
    deleteUser: builder.mutation<void, number>({
      query: (id) => ({
        url: `users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),

    // Get current user profile
    getCurrentUser: builder.query<User, void>({
      query: () => ({
        url: 'users/me',
        method: 'GET'
      }),
      providesTags: ['User'],
    }),
    
    // Update current user profile
    updateCurrentUser: builder.mutation<User, UpdateUserRequest>({
      query: (updates) => ({
        url: 'users/me',
        method: 'PUT',
        body: updates,
      }),
      invalidatesTags: ['User'],
    }),
  }),
})

export const {
  useGetAllUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetCurrentUserQuery,
  useUpdateCurrentUserMutation,
} = userApi