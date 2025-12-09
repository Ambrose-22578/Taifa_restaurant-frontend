import React, { useState, useMemo } from 'react'
import { menuItemApi } from '../Features/Api/MenuApi'
import { orderApi } from '../Features/Api/OrderApi'
import { useSelector } from 'react-redux'
import { toast } from 'sonner'

const Menu: React.FC = () => {
  const { data, isLoading, error } = menuItemApi.useGetAllMenuItemsQuery()
  const { data: restaurantsData } = menuItemApi.useGetAllRestaurantsQuery()
  const { data: categoriesData } = menuItemApi.useGetAllCategoriesQuery()
  
  // Get current user from Redux store
  const user = useSelector((state: any) => state.authslice?.user)
  
  // Order creation mutation
  const [createOrder, { isLoading: isCreatingOrder }] = orderApi.useAddNewOrderMutation()

  // Debug logging
  console.log('=== MENU DEBUG ===')
  console.log('API Response:', data)
  console.log('Is Loading:', isLoading)
  console.log('Error:', error)
  console.log('Restaurants Data:', restaurantsData)
  console.log('Categories Data:', categoriesData)
  console.log('Current User:', user)
  if (data && Array.isArray(data) && data.length > 0) {
    console.log('First item structure:', JSON.stringify(data[0], null, 2))
  }

  const [activeRestaurant, setActiveRestaurant] = useState<number | 'all'>('all')
  const [activeCategory, setActiveCategory] = useState<number | 'all'>('all')
  const [cart, setCart] = useState<{ [key: number]: number }>({})

  // Safely handle data
  const menuItems = useMemo(() => {
    if (!data) return []
    if (!Array.isArray(data)) {
      console.error('Data is not an array:', data)
      return []
    }
    return data
  }, [data])

  console.log('Menu Items Count:', menuItems.length)

  // Group menu items by restaurant and category
  const groupedItems = useMemo(() => {
    if (menuItems.length === 0) {
      return { restaurants: [], categories: [] }
    }

    // Get unique restaurant IDs and map to names
    const restaurantMap = new Map<number, string>()
    const categoryMap = new Map<number, string>()

    // First, try to get names from menu items if they have them
    menuItems.forEach(item => {
      if (item.restaurant_id && item.restaurant_name) {
        restaurantMap.set(item.restaurant_id, item.restaurant_name)
      }
      if (item.category_id && item.category_name) {
        categoryMap.set(item.category_id, item.category_name)
      }
    })

    // Then, enhance with separate API data if available
    if (restaurantsData && Array.isArray(restaurantsData)) {
      restaurantsData.forEach((rest: any) => {
        if (rest.restaurant_id) {
          restaurantMap.set(rest.restaurant_id, rest.name || rest.restaurant_name)
        }
      })
    }

    if (categoriesData && Array.isArray(categoriesData)) {
      categoriesData.forEach((cat: any) => {
        if (cat.category_id) {
          categoryMap.set(cat.category_id, cat.name || cat.category_name)
        }
      })
    }

    // Get unique IDs from menu items for sorting
    const restaurantIds = Array.from(new Set(menuItems.map(item => item.restaurant_id)))
    const categoryIds = Array.from(new Set(menuItems.map(item => item.category_id)))

    return {
      restaurants: restaurantIds.map(id => ({
        id,
        name: restaurantMap.get(id) || `Restaurant ${id}`
      })),
      categories: categoryIds.map(id => ({
        id,
        name: categoryMap.get(id) || `Category ${id}`
      }))
    }
  }, [menuItems, restaurantsData, categoriesData])

  console.log('Grouped Restaurants:', groupedItems.restaurants)
  console.log('Grouped Categories:', groupedItems.categories)

  // Filter items
  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const restaurantMatch = activeRestaurant === 'all' || item.restaurant_id === activeRestaurant
      const categoryMatch = activeCategory === 'all' || item.category_id === activeCategory
      return restaurantMatch && categoryMatch
    })
  }, [menuItems, activeRestaurant, activeCategory])

  const addToCart = (itemId: number) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }))
    toast.success('Item added to cart!')
  }

  const removeFromCart = (itemId: number) => {
    setCart(prev => {
      const newCart = { ...prev }
      if (newCart[itemId] > 1) {
        newCart[itemId] -= 1
      } else {
        delete newCart[itemId]
      }
      return newCart
    })
  }

  const clearCart = () => {
    setCart({})
    toast.info('Cart cleared!')
  }

  // Create order function
  const handleCreateOrder = async () => {
    if (!user) {
      toast.error('Please login to place an order')
      return
    }

    if (totalItems === 0) {
      toast.error('Your cart is empty')
      return
    }

    try {
      // Get the first restaurant from cart items (assuming single restaurant order)
      const cartItems = Object.entries(cart).map(([itemId, quantity]) => {
        const item = menuItems.find(mi => mi.menu_item_id === Number(itemId))
        return {
          menu_item_id: Number(itemId),
          quantity,
          price: item?.price || 0
        }
      })

      // Determine restaurant_id from cart items
      const restaurantId = menuItems.find(item => cart[item.menu_item_id])?.restaurant_id
      
      if (!restaurantId) {
        toast.error('Could not determine restaurant')
        return
      }

      const orderData = {
        restaurant_id: restaurantId,
        customer_id: user.user_id,
        order_type: 'delivery', // or 'pickup' based on your requirements
        items: cartItems,
        total_amount: totalPrice
      }

      console.log('Creating order with data:', orderData)

      const result = await createOrder(orderData).unwrap()
      
      toast.success(`Order created successfully! ${result.message}`)
      
      // Clear cart after successful order
      setCart({})
      
    } catch (error: any) {
      console.error('Failed to create order:', error)
      toast.error(error?.data?.message || 'Failed to create order')
    }
  }

  const formatPrice = (price: number) => `KSh ${price.toFixed(2)}`

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0)
  const totalPrice = Object.entries(cart).reduce((total, [itemId, q]) => {
    const item = menuItems.find(mi => mi.menu_item_id === Number(itemId))
    return total + (item ? item.price * q : 0)
  }, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50">
      {/* HEADER */}
      <header className="w-full bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">🍽️ TasteBite Menu</h1>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Explore dishes from various restaurants with fresh ingredients and authentic taste.
          </p>
        </div>
      </header>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        {/* LOADING STATE */}
        {isLoading && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">⏳</div>
            <h3 className="text-2xl font-bold text-gray-900">Loading menu...</h3>
            <p className="text-gray-600">Please wait while we fetch your menu items</p>
          </div>
        )}

        {/* EMPTY DATA STATE */}
        {!isLoading && !error && menuItems.length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center mb-8">
            <h3 className="text-xl font-bold text-yellow-800 mb-2">No Menu Items Found</h3>
            <p className="text-yellow-700">Check browser console for debugging information.</p>
          </div>
        )}

        {/* ERROR STATE */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center mb-8">
            <h3 className="text-xl font-bold text-red-800 mb-2">Error Loading Menu</h3>
            <p className="text-red-700">Failed to load menu items from the server.</p>
            {error && (
              <p className="text-red-600 text-sm mt-2">Error: {JSON.stringify(error)}</p>
            )}
          </div>
        )}

        {/* MENU CONTENT */}
        {!isLoading && !error && menuItems.length > 0 && (
          <>
            {/* RESTAURANT FILTER */}
            <div className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 mb-4">🏪 Select Restaurant</h2>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setActiveRestaurant('all')}
                  className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 border ${
                    activeRestaurant === 'all'
                      ? 'bg-green-600 text-white shadow-md scale-105 border-green-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  All Restaurants
                </button>
                {groupedItems.restaurants.map(restaurant => (
                  <button
                    key={restaurant.id}
                    onClick={() => setActiveRestaurant(restaurant.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 border ${
                      activeRestaurant === restaurant.id
                        ? 'bg-green-600 text-white shadow-md scale-105 border-green-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {restaurant.name}
                  </button>
                ))}
              </div>
            </div>

            {/* CATEGORY FILTER */}
            <div className="mb-10">
              <h2 className="text-xl font-bold text-gray-900 mb-4">📂 Select Category</h2>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setActiveCategory('all')}
                  className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 border ${
                    activeCategory === 'all'
                      ? 'bg-blue-600 text-white shadow-md scale-105 border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  All Categories
                </button>
                {groupedItems.categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 border ${
                      activeCategory === category.id
                        ? 'bg-blue-600 text-white shadow-md scale-105 border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            {/* ACTIVE FILTER DISPLAY */}
            <div className="text-center mb-10">
              <span className="inline-block px-6 py-3 bg-green-100 border border-green-300 rounded-full text-green-800 font-semibold">
                {activeRestaurant !== 'all' 
                  ? groupedItems.restaurants.find(r => r.id === activeRestaurant)?.name 
                  : 'All Restaurants'} 
                {' - '}
                {activeCategory !== 'all' 
                  ? groupedItems.categories.find(c => c.id === activeCategory)?.name 
                  : 'All Categories'}
                <span className="ml-2 text-green-700">({filteredItems.length} items)</span>
              </span>
            </div>

            {/* MENU GRID */}
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredItems.map(item => (
                  <div 
                    key={item.menu_item_id}
                    className="bg-white shadow-md rounded-2xl border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition duration-300 overflow-hidden"
                  >
                    <img 
                      src={item.image_url}
                      className="w-full h-48 object-cover"
                      alt={item.name}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=No+Image'
                      }}
                    />

                    <div className="p-5">
                      <div className="mb-2">
                        <h2 className="text-lg font-semibold text-gray-900">{item.name}</h2>
                        <p className="text-xs text-gray-500">📍 {item.restaurant_name || `Restaurant ${item.restaurant_id}`}</p>
                        {item.restaurant_city && (
                          <p className="text-xs text-gray-400">{item.restaurant_city}</p>
                        )}
                      </div>

                      <p className="text-gray-600 text-sm line-clamp-2 mb-2">{item.description}</p>
                      
                      <p className="text-xs text-blue-600 font-medium mb-3">📂 {item.category_name || `Category ${item.category_id}`}</p>

                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-blue-600">{formatPrice(item.price)}</span>

                        <button 
                          onClick={() => addToCart(item.menu_item_id)}
                          disabled={!item.is_available}
                          className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1 transition-all duration-300 ${
                            item.is_available
                              ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          {item.is_available ? '🛒 Order' : '❌ Unavailable'}
                          {cart[item.menu_item_id] && (
                            <span className="ml-1 px-2 py-1 bg-gray-900 text-white text-xs rounded-full">
                              {cart[item.menu_item_id]}
                            </span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-600">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="text-2xl font-bold text-gray-900">No items found</h3>
                <p>Try selecting different restaurant or category</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* CART SUMMARY */}
      {totalItems > 0 && (
        <div className="fixed bottom-6 right-6 bg-white shadow-xl border border-gray-300 rounded-2xl p-4 backdrop-blur-xl min-w-[250px] z-50">
          <div className="flex justify-between items-center mb-3">
            <p className="font-semibold text-gray-900">🛒 Order Summary</p>
            <button 
              onClick={clearCart}
              className="text-xs text-red-600 hover:text-red-800"
            >
              Clear
            </button>
          </div>
          
          {/* Cart Items List */}
          <div className="max-h-32 overflow-y-auto mb-3">
            {Object.entries(cart).map(([itemId, quantity]) => {
              const item = menuItems.find(mi => mi.menu_item_id === Number(itemId))
              return item ? (
                <div key={itemId} className="flex justify-between items-center text-sm py-1">
                  <span className="truncate flex-1">{item.name}</span>
                  <div className="flex items-center gap-2 ml-2">
                    <button 
                      onClick={() => removeFromCart(Number(itemId))}
                      className="w-5 h-5 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center text-xs"
                    >
                      -
                    </button>
                    <span className="font-medium">{quantity}</span>
                    <button 
                      onClick={() => addToCart(Number(itemId))}
                      className="w-5 h-5 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center text-xs"
                    >
                      +
                    </button>
                  </div>
                </div>
              ) : null
            })}
          </div>
          
          <div className="border-t pt-2">
            <p className="text-sm text-gray-600">Items: <strong>{totalItems}</strong></p>
            <p className="mt-1 text-lg font-bold text-blue-700">Total: {formatPrice(totalPrice)}</p>
            <button 
              onClick={handleCreateOrder}
              disabled={isCreatingOrder || !user}
              className={`w-full mt-3 py-2 rounded-lg font-medium transition-all duration-300 ${
                isCreatingOrder || !user
                  ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700 cursor-pointer'
              }`}
            >
              {isCreatingOrder ? 'Creating Order...' : !user ? 'Login to Order' : 'Place Order'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Menu