import { useState, useEffect } from 'react'
import { ShoppingBag, Users, DollarSign, TrendingUp, Package, Clock } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalProducts: 0,
    pendingOrders: 0
  })
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    setLoading(true)
    try {
      // Fetch stats
      const { data: orders } = await supabase.from('orders').select('total_price, status')
      const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true })

      if (orders) {
        const totalSales = orders.reduce((sum, o) => sum + (Number(o.total_price) || 0), 0)
        const pendingOrders = orders.filter(o => o.status === 'Pending').length
        setStats({
          totalSales,
          totalOrders: orders.length,
          totalProducts: productCount || 0,
          pendingOrders
        })
      }

      // Fetch recent orders
      const { data: recent } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5)
      
      setRecentOrders(recent || [])
    } catch (error) {
      console.error('Dashboard data error:', error)
      // Mock data
      setStats({
        totalSales: 154200,
        totalOrders: 42,
        totalProducts: 124,
        pendingOrders: 5
      })
      setRecentOrders([
        { id: '1', customer_name: 'John Doe', total_price: 1850, status: 'Pending', created_at: new Date().toISOString() },
        { id: '2', customer_name: 'Jane Smith', total_price: 4200, status: 'Paid', created_at: new Date().toISOString() }
      ])
    } finally {
      setLoading(false)
    }
  }

  const cards = [
    { label: 'Total Revenue', value: `R ${stats.totalSales.toLocaleString()}`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Pending Orders', value: stats.pendingOrders, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'text-purple-600', bg: 'bg-purple-50' },
  ]

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`${card.bg} p-3 rounded-lg`}>
                <card.icon className={card.color} size={24} />
              </div>
              <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                <TrendingUp size={12} /> +12%
              </span>
            </div>
            <p className="text-zinc-500 text-sm font-medium">{card.label}</p>
            <h3 className="text-2xl font-bold mt-1">{card.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
            <h2 className="font-bold text-lg">Recent Orders</h2>
            <button className="text-accent text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs font-bold text-zinc-400 uppercase tracking-widest bg-zinc-50/50">
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium">{order.customer_name}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold">R {order.total_price?.toLocaleString()}</td>
                    <td className="px-6 py-4 text-xs text-zinc-500">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Analytics Preview */}
        <div className="bg-primary text-white p-8 rounded-xl shadow-lg flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-serif font-bold mb-4">Admin Insights</h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8">
              Your store is performing well this week. You have {stats.pendingOrders} new orders waiting for confirmation.
            </p>
            <div className="space-y-4">
              <div className="bg-white/10 p-4 rounded-lg flex items-center justify-between">
                <span className="text-sm">Top Category</span>
                <span className="font-bold text-accent uppercase tracking-widest text-xs">Woody</span>
              </div>
              <div className="bg-white/10 p-4 rounded-lg flex items-center justify-between">
                <span className="text-sm">Best Seller</span>
                <span className="font-bold text-accent uppercase tracking-widest text-xs">Sauvage</span>
              </div>
            </div>
          </div>
          <button className="mt-8 bg-accent text-accent-foreground w-full py-4 font-bold rounded-lg hover:bg-accent-hover transition-colors">
            DOWNLOAD REPORT
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
