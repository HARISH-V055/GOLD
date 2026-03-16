import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts'
import {
  ShoppingCart,
  TrendingUp,
  Users,
  Package,
  Eye,
  ArrowUpRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Zap,
  Crown,
  Menu,
  X,
  Bell,
  Settings,
  Search,
  MoreVertical
} from 'react-icons/fa'
import api from '../../utils/api'

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [chartData, setChartData] = useState([])
  const [orderChartData, setOrderChartData] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    fetchStats()
    generateChartData()
    generateOrderChartData()
  }, [])

  const fetchStats = async () => {
    try {
      setError(null)
      const res = await api.get('/admin/stats')
      setStats(res.data.stats)
      setRecentOrders(res.data.recentOrders || [])
    } catch (error) {
      console.error('Error fetching stats:', error)
      setStats({
        totalProducts: 156,
        totalOrders: 342,
        totalRevenue: 854200,
        totalUsers: 89,
        pendingOrders: 12
      })
      setRecentOrders([])
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const generateChartData = () => {
    const data = [
      { name: 'Mon', revenue: Math.random() * 5000 + 2000, target: 4000 },
      { name: 'Tue', revenue: Math.random() * 5000 + 2000, target: 4500 },
      { name: 'Wed', revenue: Math.random() * 5000 + 2000, target: 4200 },
      { name: 'Thu', revenue: Math.random() * 5000 + 2000, target: 4800 },
      { name: 'Fri', revenue: Math.random() * 5000 + 2000, target: 5000 },
      { name: 'Sat', revenue: Math.random() * 5000 + 2000, target: 5200 },
      { name: 'Sun', revenue: Math.random() * 5000 + 2000, target: 4600 }
    ]
    setChartData(data)
  }

  const generateOrderChartData = () => {
    const data = [
      { name: 'Week 1', orders: 120, completed: 95, pending: 25 },
      { name: 'Week 2', orders: 145, completed: 120, pending: 25 },
      { name: 'Week 3', orders: 132, completed: 105, pending: 27 },
      { name: 'Week 4', orders: 168, completed: 142, pending: 26 }
    ]
    setOrderChartData(data)
  }

  // Navbar Component
  const Navbar = () => (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-40 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-luxury-gold/10 backdrop-blur-xl shadow-lg"
    >
      <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-luxury-gold/10 transition-colors text-luxury-gold"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
            <input
              type="text"
              placeholder="Search orders, products..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-800 border border-luxury-gold/20 text-white placeholder-gray-500 focus:outline-none focus:border-luxury-gold/50 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2 text-gray-400 hover:text-luxury-gold transition-colors"
          >
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </motion.button>

          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 text-gray-400 hover:text-luxury-gold transition-colors"
          >
            <Settings size={20} />
          </motion.button>

          <div className="flex items-center space-x-3 pl-4 border-l border-gray-700">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-white">Admin User</p>
              <p className="text-xs text-gray-400">Admin Account</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-luxury-gold to-yellow-600 flex items-center justify-center text-black font-bold">
              A
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  )

  // Premium Stat Card Component
  const StatCard = ({ icon: Icon, label, value, change, color, delayIndex }) => (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delayIndex * 0.1 }}
      className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-slate-800 to-slate-900 border border-luxury-gold/20 hover:border-luxury-gold/50 shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Glassmorphism background */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-luxury-gold/10 to-transparent pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className={`p-4 rounded-xl ${color} bg-opacity-10 group-hover:bg-opacity-20 transition-all duration-300`}>
            <Icon size={28} className={`${color} text-opacity-80`} />
          </div>
          {change && (
            <motion.div 
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center space-x-1 text-emerald-400 text-sm font-semibold"
            >
              <ArrowUpRight size={16} />
              <span>{change}%</span>
            </motion.div>
          )}
        </div>
        <p className="text-luxury-gold/60 text-sm font-serif uppercase tracking-wider mb-2">{label}</p>
        <p className="text-3xl font-serif font-bold text-white">{value}</p>
      </div>
    </motion.div>
  )

  // Custom Tooltip for Charts
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-luxury-gold/30 rounded-lg p-3 shadow-xl backdrop-blur-sm">
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm font-semibold">
              {entry.name}: ${entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 rounded-full border-3 border-luxury-gold/20 border-t-luxury-gold"
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: sidebarOpen ? 0 : -300 }}
          transition={{ duration: 0.3 }}
          className="fixed lg:relative w-72 h-screen overflow-y-auto bg-gradient-to-b from-slate-900 to-slate-950 border-r border-luxury-gold/10 hidden lg:block z-30"
        >
          <div className="p-6">
            <div className="mb-10 flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-luxury-gold to-yellow-600 flex items-center justify-center">
                <Crown size={24} className="text-black" />
              </div>
              <h1 className="text-2xl font-serif font-bold text-luxury-gold">Luxe</h1>
            </div>

            <nav className="space-y-2">
              {[
                { icon: ShoppingCart, label: 'Dashboard' },
                { icon: Package, label: 'Products' },
                { icon: ShoppingCart, label: 'Orders' },
                { icon: Users, label: 'Customers' },
                { icon: TrendingUp, label: 'Analytics' },
                { icon: Settings, label: 'Settings' }
              ].map((item, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ x: 4 }}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-luxury-gold rounded-lg hover:bg-luxury-gold/5 transition-all duration-200"
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </motion.button>
              ))}
            </nav>
          </div>
        </motion.aside>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 md:p-8"
          >
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-serif font-bold text-white mb-2">
                <span className="bg-gradient-to-r from-luxury-gold to-yellow-300 bg-clip-text text-transparent">
                  Dashboard
                </span>
              </h1>
              <p className="text-gray-400">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-yellow-400 flex items-center space-x-2"
              >
                <AlertCircle size={20} />
                <p className="text-sm">Using fallback data. Connection issue: {error}</p>
              </motion.div>
            )}

            {/* Stats Cards */}
            {stats && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  icon={Package}
                  label="Total Products"
                  value={stats.totalProducts?.toLocaleString() || '0'}
                  change="12"
                  color="text-blue-400"
                  delayIndex={0}
                />
                <StatCard
                  icon={ShoppingCart}
                  label="Total Orders"
                  value={stats.totalOrders?.toLocaleString() || '0'}
                  change="18"
                  color="text-purple-400"
                  delayIndex={1}
                />
                <StatCard
                  icon={TrendingUp}
                  label="Total Revenue"
                  value={`$${(stats.totalRevenue / 1000 || 0).toFixed(0)}k`}
                  change="24"
                  color="text-emerald-400"
                  delayIndex={2}
                />
                <StatCard
                  icon={Users}
                  label="Total Customers"
                  value={stats.totalUsers?.toLocaleString() || '0'}
                  change="8"
                  color="text-pink-400"
                  delayIndex={3}
                />
              </div>
            )}

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Revenue Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-luxury-gold/10 p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-serif font-bold text-white">Revenue Analytics</h3>
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    className="p-2 hover:bg-luxury-gold/10 rounded-lg text-gray-400 hover:text-luxury-gold transition-colors"
                  >
                    <MoreVertical size={20} />
                  </motion.button>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="name" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#D4AF37"
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Orders Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-luxury-gold/10 p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-serif font-bold text-white">Orders Analytics</h3>
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    className="p-2 hover:bg-luxury-gold/10 rounded-lg text-gray-400 hover:text-luxury-gold transition-colors"
                  >
                    <MoreVertical size={20} />
                  </motion.button>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={orderChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                    <XAxis dataKey="name" stroke="#999" />
                    <YAxis stroke="#999" />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="completed" fill="#10b981" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="pending" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>
            </div>

            {/* Recent Orders Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-luxury-gold/10 shadow-lg overflow-hidden"
            >
              <div className="p-6 border-b border-luxury-gold/10">
                <h3 className="text-xl font-serif font-bold text-white">Recent Orders</h3>
              </div>

              {recentOrders && recentOrders.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-900/50 border-b border-luxury-gold/10">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-luxury-gold">Order ID</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-luxury-gold">Customer</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-luxury-gold">Amount</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-luxury-gold">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-luxury-gold">Date</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-luxury-gold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.slice(0, 5).map((order, idx) => (
                        <motion.tr
                          key={idx}
                          whileHover={{ backgroundColor: 'rgba(212, 175, 55, 0.05)' }}
                          className="border-b border-luxury-gold/10 hover:transition-colors duration-200"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-300">
                            #{order._id?.slice(-8).toUpperCase() || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                            {order.customerName || 'Unknown'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-luxury-gold">
                            ${order.totalAmount?.toLocaleString() || '0'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              order.status === 'completed'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : order.status === 'pending'
                                ? 'bg-yellow-500/20 text-yellow-400'
                                : 'bg-red-500/20 text-red-400'
                            }`}>
                              {order.status || 'Pending'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                            {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <Link
                              to={`/admin/orders/${order._id}`}
                              className="text-luxury-gold hover:text-luxury-gold-light hover:underline font-semibold transition-colors"
                            >
                              View
                            </Link>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <p className="text-gray-400">No recent orders</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

