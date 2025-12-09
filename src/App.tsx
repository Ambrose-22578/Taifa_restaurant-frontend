import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './componets/Navbar'
import Footer from './componets/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Menu from './pages/Menu'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import UserDashboard from './pages/Userpages/Mydashboard'
import UserOrders from './pages/Userpages/Myorder'
import UserProfile from './pages/Userpages/Myprofile'
import AdminDashboard from './pages/Adminpages/AdminDashboard'
import AdminMenuItems from './pages/Adminpages/AdminMenuItems'
import AdminOrders from './pages/Adminpages/AdminOrders'
import AdminCustomers from './pages/Adminpages/AdminCustomers'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans m-0 p-0">
        <Navbar />
        <main className="flex-1 p-0 m-0">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            
            {/* User Routes */}
            <Route path="/user/dashboard" element={<UserDashboard />} />
            <Route path="/user/orders" element={<UserOrders />} />
            <Route path="/user/profile" element={<UserProfile />} />
      
            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/admin/menu-items" element={<AdminMenuItems />} />
            <Route path="/admin/customers" element={<AdminCustomers />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App