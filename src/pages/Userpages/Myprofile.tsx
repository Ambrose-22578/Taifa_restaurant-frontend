import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import UserSidebar from '../../componets/Userdashboarddesign/Usersidebar'
import { toast } from 'sonner'
import { useGetUserProfileQuery, useUpdateUserProfileMutation } from '../../Features/Api/userprofileApi'
import type { RootState } from '../../store/store'
import { updateUser } from '../../Features/Slice/Authslice' // Import the new action

interface ProfileFormData {
  first_name: string
  last_name: string
  email: string
  phone: string
}

const UserProfile: React.FC = () => {
  const dispatch = useDispatch()
  const auth = useSelector((state: RootState) => state.authslice)
  const user = auth?.user
  const userId = user?.user_id

  const [isEditing, setIsEditing] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState<string>('')

  // Fetch user profile data
  const { data: profileData, isLoading: isProfileLoading, refetch } = useGetUserProfileQuery(userId!, {
    skip: !userId,
  })

  // Update profile mutation
  const [updateProfile, { isLoading: isUpdating }] = useUpdateUserProfileMutation()

  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm<ProfileFormData>({
    defaultValues: {
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    },
  })

  // Update form when profile data loads or when user changes
  useEffect(() => {
    reset({
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    })
  }, [user, reset])

  const onSubmit = async (data: ProfileFormData) => {
    if (!userId) {
      toast.error('User not found')
      return
    }

    try {
      // Call the update profile API
      const result = await updateProfile({
        user_id: userId,
        profileData: data
      }).unwrap()

      // Update Redux store with new user data
      dispatch(updateUser({
        first_name: result.first_name,
        last_name: result.last_name,
        email: result.email,
        phone: result.phone,
      }))

      toast.success('Profile updated successfully!')
      setIsEditing(false)
      
      // Refetch profile data to ensure everything is synced
      refetch()
    } catch (error: any) {
      console.error('Profile update error:', error)
      const errorMessage = error?.data?.message || error?.data?.error || 'Failed to update profile'
      toast.error(errorMessage)
    }
  }

  const handleCancel = () => {
    // Reset form to current user data
    reset({
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    })
    setIsEditing(false)
  }

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setAvatarPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)

      // TODO: Upload avatar to server using uploadAvatar mutation
      toast.info('Avatar upload feature coming soon!')
    }
  }

  // Format member since date
  const formatMemberSince = () => {
    if (profileData?.created_at) {
      return new Date(profileData.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long'
      })
    }
    return 'January 2024' // Fallback
  }

  if (isProfileLoading) {
    return (
      <div className="flex gap-6 min-h-screen bg-gray-50 pt-20 lg:pt-0">
        <UserSidebar />
        <main className="flex-1 p-6 pb-20 lg:pb-6 max-w-2xl flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex gap-6 min-h-screen bg-gray-50 pt-20 lg:pt-0">
      <UserSidebar />

      <main className="flex-1 p-6 pb-20 lg:pb-6 max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">My Profile</h1>

        {/* Profile Header */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              {/* Avatar with upload option */}
              <div className="relative">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {avatarPreview ? (
                    <img 
                      src={avatarPreview} 
                      alt="Profile" 
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    `${user?.first_name?.[0]?.toUpperCase()}${user?.last_name?.[0]?.toUpperCase()}`
                  )}
                </div>
                {isEditing && (
                  <label className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition-colors shadow-lg">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                    <span className="text-sm">📷</span>
                  </label>
                )}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {user?.first_name} {user?.last_name}
                </h2>
                <p className="text-gray-600">{user?.email}</p>
                {user?.phone && <p className="text-gray-500 text-sm">{user.phone}</p>}
                <p className="text-gray-500 text-sm capitalize">{user?.user_type}</p>
              </div>
            </div>
            <button
              onClick={() => {
                if (isEditing) {
                  handleCancel()
                } else {
                  setIsEditing(true)
                }
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400"
              disabled={isUpdating || isProfileLoading}
            >
              {isEditing ? 'Cancel' : '✏️ Edit Profile'}
            </button>
          </div>

          {/* Member Since */}
          <div className="pt-6 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              Member since <span className="font-semibold text-gray-900">{formatMemberSince()}</span>
            </p>
          </div>
        </div>

        {/* Edit Profile Form */}
        {isEditing && (
          <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Profile Information</h3>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name *
                  </label>
                  <input
                    {...register('first_name', { 
                      required: 'First name is required',
                      minLength: {
                        value: 2,
                        message: 'First name must be at least 2 characters'
                      }
                    })}
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter your first name"
                  />
                  {errors.first_name && (
                    <span className="text-red-500 text-sm mt-1">{errors.first_name.message}</span>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    {...register('last_name', { 
                      required: 'Last name is required',
                      minLength: {
                        value: 2,
                        message: 'Last name must be at least 2 characters'
                      }
                    })}
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter your last name"
                  />
                  {errors.last_name && (
                    <span className="text-red-500 text-sm mt-1">{errors.last_name.message}</span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  type="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="Enter your email address"
                />
                {errors.email && (
                  <span className="text-red-500 text-sm mt-1">{errors.email.message}</span>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  {...register('phone')}
                  type="tel"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="Enter your phone number"
                />
                <p className="text-gray-500 text-xs mt-1">Optional</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isUpdating ? (
                    <span className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Saving...
                    </span>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Profile Information (Read-only view) */}
        {!isEditing && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Profile Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <p className="text-gray-900 text-lg">{user?.first_name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <p className="text-gray-900 text-lg">{user?.last_name}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <p className="text-gray-900 text-lg">{user?.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <p className="text-gray-900 text-lg">{user?.phone || 'Not provided'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Account Type</label>
                <p className="text-gray-900 text-lg capitalize">{user?.user_type}</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default UserProfile