import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { clearCredentials } from '../Features/Slice/Authslice'
import { toast } from 'sonner'
import { LogOut, CircleUserRound } from 'lucide-react'

const Navbar: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  
  // Get authentication state from Redux
  const auth = useSelector((state: any) => state.authslice)
  const isAuthenticated = auth?.isAuthenticated
  const user = auth?.user

  const getLinkClasses = (path: string) => {
    const baseClasses = "text-white no-underline transition-all duration-300 ease-in-out px-4 py-2 rounded-lg font-normal"
    const activeClasses = location.pathname === path 
      ? "text-blue-400 font-bold" 
      : "text-white hover:text-blue-400 hover:italic hover:bg-blue-400 hover:bg-opacity-10"
    
    return `${baseClasses} ${activeClasses}`
  }

  // Handle logout
  const handleLogout = () => {
    dispatch(clearCredentials())
    toast.success('Logged out successfully')
    setIsDropdownOpen(false)
    navigate('/login')
  }

  // Toggle dropdown
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }

  return (
    <nav className="bg-gray-800 py-4 shadow-lg m-0 w-full">
      <div className="max-w-6xl mx-auto px-5 flex justify-between items-center">
        <Link to="/" className="text-white text-xl font-bold no-underline flex items-center gap-2">
          <span className="text-2xl">🍽️</span>
          TasteBite
        </Link>
        <ul className="flex gap-8 list-none m-0 p-0 items-center">
          <li>
            <Link to="/" className={getLinkClasses('/')}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/menu" className={getLinkClasses('/menu')}>
              Menu
            </Link>
          </li>
          <li>
            <Link to="/about" className={getLinkClasses('/about')}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className={getLinkClasses('/contact')}>
              Contact
            </Link>
          </li>

          {isAuthenticated ? (
            <li className="relative">
              <button
                onClick={toggleDropdown}
                className="text-white no-underline transition-all duration-300 ease-in-out px-4 py-2 rounded-lg font-normal bg-green-600 hover:bg-green-700 cursor-pointer border-none text-sm flex items-center gap-2"
              >
                <CircleUserRound color="#18219a" /> {user?.first_name} {user?.last_name}
                <span className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              
              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                  <div className="px-4 py-2 text-gray-700 text-sm border-b">
                    <p className="font-semibold">{user?.first_name} {user?.last_name}</p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 text-sm border-t transition-colors cursor-pointer border-none bg-transparent flex items-center gap-2"
                  >
                    <LogOut color="#d01616" /> Logout
                  </button>

                  <Link
                  to={user?.user_type.toLowerCase() === "admin" ? "/admin/dashboard" : "/user/dashboard"}
                    // to="user/dashboard"
                    className="w-full block text-left px-4 py-2 text-gray-700 hover:bg-red-100 text-sm"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                </div>
              )}
            </li>
          ) : (
            <li>
              <Link to="/login" className={getLinkClasses('/login')}>
                Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
