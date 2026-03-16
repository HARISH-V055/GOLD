import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Trending2,
  LogOut,
  Menu,
  X,
  Search,
  Bell,
  ChevronDown,
  Sparkles
} from 'react-icons/fa'

const AdminLayout = ({ children }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [profileOpen, setProfileOpen] = useState(false)

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/products', label: 'Products', icon: Package },
    { path: '/admin/orders', label: 'Orders', icon: ShoppingCart },
    { path: '/admin/users', label: 'Users', icon: Users },
    { path: '/admin/gold-rates', label: 'Gold Rates', icon: Trending2 }
  ]

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const sidebarVariants = {
    open: { x: 0 },
    closed: { x: '-100%' }
  }

  return (
    <div className="min-h-screen bg-luxury-black">
      {/* Background gradient accent */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-luxury-gold/3 rounded-full blur-3xl" />
      </div>

      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-6 left-6 z-50 p-2 bg-luxury-black-lighter border border-luxury-gold/20 text-luxury-gold rounded-lg hover:bg-luxury-black-light transition-all"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={sidebarOpen ? 'open' : 'closed'}
        variants={sidebarVariants}
        className="fixed inset-y-0 left-0 w-72 bg-gradient-to-b from-luxury-black-light/80 to-luxury-black/90 backdrop-blur-xl border-r border-luxury-gold/10 z-40 lg:translate-x-0 overflow-y-auto"
      >
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 border-b border-luxury-gold/10"
          >
            <Link to="/admin/dashboard" className="flex items-center space-x-4" onClick={() => setSidebarOpen(false)}>
              <div className="relative w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center text-luxury-black font-bold text-lg shadow-glow">
                <Sparkles size={24} />
              </div>
              <div>
                <div className="text-lg font-serif font-bold text-luxury-gold">Sudha</div>
                <div className="text-xs text-luxury-gold/60 font-serif">Admin</div>
              </div>
            </Link>
          </motion.div>

          {/* Navigation */}
          <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
            {menuItems.map((item, index) => {
              const Icon = item.icon
              const active = isActive(item.path)
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group relative ${
                      active
                        ? 'bg-gradient-gold text-luxury-black shadow-glow'
                        : 'text-luxury-gold/70 hover:text-luxury-gold/100 hover:bg-luxury-gold/5'
                    }`}
                  >
                    <Icon size={20} className="relative z-10" />
                    <span className="font-medium text-sm relative z-10">{item.label}</span>
                    {active && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute inset-0 rounded-xl bg-gradient-gold -z-10"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </Link>
                </motion.div>
              )
            })}
          </nav>

          {/* User Profile Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 border-t border-luxury-gold/10"
          >
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="w-full flex items-center justify-between px-4 py-3 bg-luxury-gold/5 hover:bg-luxury-gold/10 rounded-xl transition-all border border-luxury-gold/10 hover:border-luxury-gold/20"
              >
                <div className="text-left">
                  <div className="text-sm font-medium text-luxury-white truncate">{user?.name}</div>
                  <div className="text-xs text-luxury-gold/60 truncate">{user?.email}</div>
                </div>
                <ChevronDown size={16} className={`text-luxury-gold/70 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
              </button>

              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-full mb-2 w-full bg-luxury-black-light/90 backdrop-blur-lg rounded-xl shadow-card border border-luxury-gold/10 overflow-hidden z-50"
                >
                  <div className="px-4 py-3 border-b border-luxury-gold/10">
                    <div className="text-xs text-luxury-gold/60 font-serif">ROLE</div>
                    <div className="text-sm font-medium text-luxury-gold">
                      {user?.role === 'admin' ? 'Administrator' : 'Staff'}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      handleLogout()
                      setProfileOpen(false)
                    }}
                    className="w-full flex items-center space-x-2 px-4 py-3 text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut size={16} />
                    <span className="font-medium text-sm">Logout</span>
                  </button>
                </motion.div>
              )}
            </div>
            <Link
              to="/"
              className="block mt-3 w-full text-center px-4 py-2 text-xs text-luxury-gold/60 hover:text-luxury-gold transition-colors font-serif"
            >
              ← Back to Website
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="lg:ml-72 relative z-10">
        {/* Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-luxury-black-light/40 backdrop-blur-xl border-b border-luxury-gold/10 sticky top-0 z-30"
        >
          <div className="px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="hidden lg:block">
                <h1 className="text-2xl font-serif font-bold text-luxury-white">
                  {menuItems.find(item => isActive(item.path))?.label || 'Admin Panel'}
                </h1>
                <p className="text-xs text-luxury-gold/60 mt-2 font-serif uppercase tracking-wider">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="hidden md:flex bg-luxury-gold/5 border border-luxury-gold/10 rounded-xl px-4 py-2 items-center space-x-2 hover:bg-luxury-gold/10 transition-all">
                  <Search size={18} className="text-luxury-gold/60" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="bg-transparent text-luxury-white placeholder-luxury-gold/40 outline-none w-40 font-sans"
                  />
                </div>
                <button className="p-2 hover:bg-luxury-gold/10 rounded-lg transition-all relative border border-luxury-gold/10 hover:border-luxury-gold/20">
                  <Bell size={20} className="text-luxury-gold/70 hover:text-luxury-gold" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full shadow-glow" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Page Content */}
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
        />
      )}
    </div>
  )
}

export default AdminLayout

