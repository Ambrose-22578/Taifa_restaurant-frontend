export default function AdminSidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-900 text-white flex flex-col">
      <h1 className="text-2xl font-bold text-center py-6 border-b border-gray-700">
        Admin
      </h1>

      <nav className="flex-1 p-4 space-y-3">
        <a className="block px-4 py-2 rounded-md bg-gray-800" href="/admin/dashboard">
          📊 Dashboard
        </a>

        <a className="block px-4 py-2 rounded-md hover:bg-gray-800" href="/admin/menu-items">
          🍽️ Menu Items
        </a>

        <a className="block px-4 py-2 rounded-md hover:bg-gray-800" href="/admin/orders">
          📦 Orders
        </a>

        <a className="block px-4 py-2 rounded-md hover:bg-gray-800" href="/admin/customers">
          👥 Customers
        </a>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <a className="block px-4 py-2 rounded-md hover:bg-red-800 text-red-400" href="/menu">
          🚪 Back to Menu
        </a>
      </div>
    </aside>
  );
}
