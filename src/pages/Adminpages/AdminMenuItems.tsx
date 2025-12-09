import React, { useState } from 'react'
import AdminSidebar from '../../componets/Userdashboarddesign/Adminsiderbar'
import { 
  useGetAllMenuItemsQuery, 
  useAddMenuItemMutation, 
  useUpdateMenuItemMutation, 
  useDeleteMenuItemMutation 
} from '../../Features/Api/MenuApi' // ✅ Import from menuItemApi, not AdminApi
import { toast } from 'sonner'

interface MenuItemForm {
  name: string
  description: string
  price: number
  category: string
  restaurant_id: number
  is_available: boolean
  image_url: string
}

const AdminMenuItems: React.FC = () => {
  // Use the correct hooks from menuItemApi
  const { data: menuItems, isLoading, error, refetch } = useGetAllMenuItemsQuery()
  const [addMenuItem] = useAddMenuItemMutation()
  const [updateMenuItem] = useUpdateMenuItemMutation()
  const [deleteMenuItem] = useDeleteMenuItemMutation()

  const [showForm, setShowForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<MenuItemForm>({
    name: '',
    description: '',
    price: 0,
    category: '',
    restaurant_id: 1, // Default restaurant
    is_available: true,
    image_url: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : 
               type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
               value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await addMenuItem(formData).unwrap()
      toast.success('Menu item created successfully!')
      setShowForm(false)
      setFormData({
        name: '',
        description: '',
        price: 0,
        category: '',
        restaurant_id: 1,
        is_available: true,
        image_url: ''
      })
      refetch()
    } catch (error: any) {
      console.error('Create menu item error:', error)
      toast.error(error?.data?.message || 'Failed to create menu item')
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleAvailability = async (id: number, currentStatus: boolean) => {
    try {
      await updateMenuItem({ 
        menu_item_id: id, // ✅ Use correct parameter name
        is_available: !currentStatus 
      }).unwrap()
      toast.success('Menu item updated successfully!')
      refetch()
    } catch (error: any) {
      console.error('Update menu item error:', error)
      toast.error(error?.data?.message || 'Failed to update menu item')
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this menu item?')) return

    try {
      await deleteMenuItem(id).unwrap()
      toast.success('Menu item deleted successfully!')
      refetch()
    } catch (error: any) {
      console.error('Delete menu item error:', error)
      toast.error(error?.data?.message || 'Failed to delete menu item')
    }
  }

  if (isLoading) {
    return (
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-8 bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Loading menu items...</span>
        </main>
      </div>
    )
  }

  if (error) {
    console.error('Menu items error:', error)
    return (
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-8 bg-gray-50">
          <div className="text-red-500 bg-red-50 p-4 rounded-lg">
            <p className="font-semibold">Failed to load menu items</p>
            <p className="text-sm mt-1">
              Error: {error && 'status' in error ? `Status ${error.status}` : 'Unknown error'}
            </p>
            <p className="text-sm mt-1">Please check if the backend server is running.</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex">
      <AdminSidebar />
      
      <main className="flex-1 p-8 bg-gray-50">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Menu Items</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            + Add Menu Item
          </button>
        </div>

        {/* Debug Info */}
        <div className="mb-4 p-3 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-600">
            Total Menu Items: {menuItems?.length || 0}
          </p>
        </div>

        {/* Add Menu Item Form */}
        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Add New Menu Item</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Item Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter item name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter price"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter item description"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter category"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                  <input
                    type="text"
                    name="image_url"
                    value={formData.image_url}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter image URL"
                  />
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="is_available"
                  checked={formData.is_available}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <label className="text-sm font-medium text-gray-700">Available</label>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:bg-gray-400"
                >
                  {isSubmitting ? 'Adding...' : 'Add Item'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-300 text-gray-900 px-6 py-2 rounded-lg font-medium hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Menu Items Table */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">ID</th>
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Item Name</th>
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Description</th>
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Price</th>
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-gray-600 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {menuItems?.map(item => (
                  <tr key={item.menu_item_id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">#{item.menu_item_id}</td>
                    <td className="py-3 px-4 font-medium text-gray-900">
                      <div className="flex items-center">
                        {item.image_url && (
                          <img 
                            src={item.image_url} 
                            alt={item.name}
                            className="w-10 h-10 rounded-lg object-cover mr-3"
                          />
                        )}
                        {item.name}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700 max-w-xs truncate">{item.description}</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">${item.price}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => toggleAvailability(item.menu_item_id, item.is_available)}
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          item.is_available
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                        }`}
                      >
                        {item.is_available ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="py-3 px-4 space-x-2">
                      <button className="text-blue-600 hover:text-blue-900 font-medium">Edit</button>
                      <button
                        onClick={() => handleDelete(item.menu_item_id)}
                        className="text-red-600 hover:text-red-900 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {(!menuItems || menuItems.length === 0) && (
            <div className="text-center py-8 text-gray-500">
              <p className="text-lg">No menu items found</p>
              <p className="text-sm mt-1">Add your first menu item using the button above</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default AdminMenuItems