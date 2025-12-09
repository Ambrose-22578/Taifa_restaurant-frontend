// Features/Api/ProfileApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../../store/store'

export interface UserProfile {
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  avatar?: string;
  created_at?: string;
}

export interface UpdateProfileRequest {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
}

export const profileApi = createApi({
  reducerPath: 'profileApi',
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
  tagTypes: ['Profile'],
  endpoints: (builder) => ({
    // Get user profile
    getUserProfile: builder.query<UserProfile, number>({
      query: (user_id) => `/users/${user_id}/profile`,
      providesTags: ['Profile'],
    }),

    // Update user profile
    updateUserProfile: builder.mutation<UserProfile, { user_id: number; profileData: UpdateProfileRequest }>({
      query: ({ user_id, profileData }) => ({
        url: `/users/${user_id}/profile`,
        method: 'PUT',
        body: profileData,
      }),
      invalidatesTags: ['Profile'],
    }),

    // Upload avatar
    uploadAvatar: builder.mutation<{ avatar_url: string }, { user_id: number; formData: FormData }>({
      query: ({ user_id, formData }) => ({
        url: `/users/${user_id}/avatar`,
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Profile'],
    }),
  }),
})

export const {
  useGetUserProfileQuery,
  useUpdateUserProfileMutation,
  useUploadAvatarMutation,
} = profileApi