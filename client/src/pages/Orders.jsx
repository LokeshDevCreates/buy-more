import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Package } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../lib/api'
import { pageTransition } from '../animations/variants'

const STATUS_COLORS = { placed: 'text-yellow-400', confirmed: 'text-blue-400', shipped: 'text-purple-400', delivered: 'text-green-400', cancelled: 'text-red-400' }

export default function Orders() {
  const { user } = useAuth()
  const navigate = useNavigate()
  if (!user) { navigate('/login'); return null }

  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get('/orders/mine').then(r => r.data)
  })

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit" className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl font-bold mb-8">My Orders</h1>
      {isLoading ? (
        <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}</div>
      ) : !orders?.length ? (
        <div className="flex flex-col items-center py-24 text-center">
          <Package size={56} className="text-muted mb-4" />
          <h3 className="font-display text-xl font-bold mb-2">No orders yet</h3>
          <p className="text-muted text-sm mb-6">Your orders will appear here once you shop.</p>
          <Link to="/shop" className="btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="card p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs text-muted font-mono">#{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-sm text-muted mt-0.5">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs font-semibold capitalize ${STATUS_COLORS[order.orderStatus] || 'text-muted'}`}>{order.orderStatus}</span>
                  <span className="font-semibold">₹{order.totalPrice.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-1">
                {order.items.map(item => (
                  <div key={item._id} className="flex-shrink-0 flex items-center gap-2">
                    <img src={item.image} alt={item.name} className="w-12 h-14 object-cover rounded-lg bg-surface-2" />
                    <div className="text-xs hidden sm:block">
                      <p className="font-medium max-w-[100px] truncate">{item.name}</p>
                      <p className="text-muted">Qty: {item.qty}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  )
}
