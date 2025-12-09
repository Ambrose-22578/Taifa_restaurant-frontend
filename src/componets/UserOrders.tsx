import React, { useState, useEffect } from "react";
import UserSidebar from "../../src/componets/Userdashboarddesign/Usersidebar";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../src/store/store";
import { fetchUserOrders, selectOrders } from "../../src/Features/Slice/Ordersslice";
import type { Order } from "../../src/Features/Slice/Ordersslice";

const UserOrders: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"all" | "active" | "completed">("all");

  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.authslice);
  const { orders, loading, error } = useSelector(selectOrders);

  const userId = auth?.user?.user_id;

  // Fetch user orders from the database
  useEffect(() => {
    if (userId) {
      dispatch(fetchUserOrders(userId));
    }
  }, [dispatch, userId]);

  // Filter orders based on tab
  const filteredOrders = orders.filter((order: Order) => {
    if (activeTab === "active") return order.status === "In Progress";
    if (activeTab === "completed") return order.status === "Delivered";
    return true;
  });

  return (
    <div className="flex gap-6 min-h-screen bg-gray-50 pt-20 lg:pt-0">
      <UserSidebar />

      <main className="flex-1 p-6 pb-20 lg:pb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">My Orders</h1>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          {(["all", "active", "completed"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab === "all" && "📋 All Orders"}
              {tab === "active" && "⏳ Active"}
              {tab === "completed" && "✅ Completed"}
            </button>
          ))}
        </div>

        {/* Loading/Error states */}
        {loading && <p>Loading orders...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map((order: Order) => (
            <div
              key={order.order_id}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{order.restaurant_name}</h3>
                  <p className="text-sm text-gray-600">#{order.order_id}</p>
                  <p className="text-gray-600 text-sm">{order.menu_item_name}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    order.status === "Delivered"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-gray-900">${order.total_amount}</p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredOrders.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No orders found</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default UserOrders;
