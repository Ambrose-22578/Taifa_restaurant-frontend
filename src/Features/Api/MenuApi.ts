import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../../store/store'

export interface MenuItem {
  menu_item_id: number
  name: string
  description: string
  price: number
  is_available: boolean
  image_url: string
  restaurant_id: number
  category_id: number
  restaurant_name?: string
  restaurant_description?: string
  restaurant_address?: string
  restaurant_city?: string
  restaurant_phone_number?: string
  restaurant_email?: string
  restaurant_opening_time?: string
  restaurant_closing_time?: string
  restaurant_cuisine_type?: string
  category_name?: string
  category_description?: string
}

export const menuItemApi = createApi({
    reducerPath: 'menuItemApi',
    baseQuery: fetchBaseQuery({
      baseUrl: 'http://localhost:3000/api',
      prepareHeaders: (headers, { getState }) => {
        // Get the auth token from Redux store
        const state = getState() as RootState
        const token = state.authslice?.token

        if (token) {
          headers.set('Authorization', `Bearer ${token}`)
        }

        return headers
      },
    }),
    tagTypes: ['MenuItems'],
    endpoints: (builder) => ({

       // Fetch all Menu Items with restaurant and category details
        getAllMenuItems: builder.query<MenuItem[], void>({
            query: () => '/menuitems',
            transformResponse: (response: any) => {
                console.log('Raw API Response:', response)
                
                // If it's already an array, return it
                if (Array.isArray(response)) {
                    return response
                }
                
                // Check common response wrapper patterns
                if (response?.data && Array.isArray(response.data)) {
                    return response.data
                }
                if (response?.menuitems && Array.isArray(response.menuitems)) {
                    return response.menuitems
                }
                if (response?.items && Array.isArray(response.items)) {
                    return response.items
                }
                if (response?.results && Array.isArray(response.results)) {
                    return response.results
                }
                
                // Fallback: return empty array
                console.warn('Could not parse menu items from response:', response)
                return []
            },
            providesTags: ['MenuItems'],
        }),

        //get all restaurants
        getAllRestaurants: builder.query<any[], void>({
            query: () => '/restaurants',
            providesTags: ['MenuItems'],
        }),

        //get all categories
        getAllCategories: builder.query<any[], void>({
            query: () => '/categories',
            providesTags: ['MenuItems'],
        }),
        getMenuItemById: builder.query<MenuItem, number>({
            query: (id) => `/menuitems/${id}`,
            providesTags:['MenuItems'],
        }),

        //add new menu item
        addMenuItem: builder.mutation<{ message: string }, { name: string; description: string; price: number; is_available: boolean; image_url: string }>({
            query: (newItem) => ({
                url: '/menuitems',
                method: 'POST',
                body: newItem,
            }),
            invalidatesTags: ['MenuItems'],
        }),
        //update menu item
        updateMenuItem: builder.mutation<{ message: string }, { menu_item_id: number; name?: string; description?: string; price?: number; is_available?: boolean; image_url?: string }>({
            query: (updatedItem) => ({  
                url: `/menuitems/${updatedItem.menu_item_id}`,
                method: 'PUT',
                body: updatedItem,
            }),
            invalidatesTags: ['MenuItems'],
        }),
        //delete menu item
        deleteMenuItem: builder.mutation<{ message: string }, number>({
            query: (id) => ({
                url: `/menuitems/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['MenuItems'],
        }), 
    }),
})

// ✅ ADD ALL EXPORTS HERE
export const {
  useGetAllMenuItemsQuery,
  useGetAllRestaurantsQuery,
  useGetAllCategoriesQuery,
  useGetMenuItemByIdQuery,
  useAddMenuItemMutation,
  useUpdateMenuItemMutation,
  useDeleteMenuItemMutation,
} = menuItemApi

export default menuItemApi