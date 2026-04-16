import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Package, Heart, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { pageTransition } from '../animations/variants'
import api from '../lib/api'
import toast from 'react-hot-toast'

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: user?.name || '' })
  const [loading, setLoading] = useState(false)

  if (!user) { navigate('/login'); return null }

  const handleUpdate = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.put('/users/profile', form)
      toast.success('Profile updated')
    } catch { toast.error('Update failed') }
    finally { setLoading(false) }
  }

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit" className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl font-bold mb-8">My Account</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="space-y-2">
          {[
            { icon: User, label: 'Profile', to: '/profile' },
            { icon: Package, label: 'Orders', to: '/orders' },
            { icon: Heart, label: 'Wishlist', to: '/wishlist' },
          ].map(({ icon: Icon, label, to }) => (
            <Link key={to} to={to} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted hover:text-text hover:bg-surface-2 transition-colors">
              <Icon size={16} /> {label}
            </Link>
          ))}
          <button onClick={() => { logout(); navigate('/') }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted hover:text-accent-2 hover:bg-surface-2 transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </div>
        {/* Main */}
        <div className="md:col-span-2">
          <div className="card p-6">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center text-accent font-bold text-2xl font-display">
                {user.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <h2 className="font-semibold text-lg">{user.name}</h2>
                <p className="text-muted text-sm">{user.email}</p>
                {user.role === 'admin' && <span className="tag text-accent text-[10px] mt-1">Admin</span>}
              </div>
            </div>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="text-xs text-muted mb-1.5 block">Full Name</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input" />
              </div>
              <div>
                <label className="text-xs text-muted mb-1.5 block">Email</label>
                <input value={user.email} disabled className="input opacity-50 cursor-not-allowed" />
              </div>
              <button type="submit" disabled={loading} className="btn-primary disabled:opacity-60">
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
