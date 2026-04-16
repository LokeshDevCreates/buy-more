import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Heart } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../lib/api'
import ProductCard from '../components/ui/ProductCard'
import { pageTransition } from '../animations/variants'

export default function Wishlist() {
  const { user } = useAuth()
  const navigate = useNavigate()
  if (!user) { navigate('/login'); return null }

  const { data: profile, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: () => api.get('/users/profile').then(r => r.data)
  })

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl font-bold mb-8">Wishlist</h1>
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="aspect-[3/4] skeleton rounded-2xl" />)}
        </div>
      ) : !profile?.wishlist?.length ? (
        <div className="flex flex-col items-center py-24 text-center">
          <Heart size={56} className="text-muted mb-4" />
          <h3 className="font-display text-xl font-bold mb-2">Your wishlist is empty</h3>
          <p className="text-muted text-sm mb-6">Save your favourite items here.</p>
          <Link to="/shop" className="btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {profile.wishlist.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </motion.div>
  )
}
