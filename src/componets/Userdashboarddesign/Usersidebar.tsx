export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-900 text-white flex flex-col">
      <h1 className="text-2xl font-bold text-center py-6 border-b border-gray-700">
        UserdDashboard
      </h1>

      <nav className="flex-1 p-4 space-y-3">
        <a className="block px-4 py-2 rounded-md bg-gray-800" href="/user/dashboard">
          Dashboard
        </a>

        <a className="block px-4 py-2 rounded-md hover:bg-gray-800" href="/user/profile">
          Profile
        </a>

        <a className="block px-4 py-2 rounded-md hover:bg-gray-800" href="/user/orders">
          Orders
        </a>

      </nav>
    </aside>
  );
}
