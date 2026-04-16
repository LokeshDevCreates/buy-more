import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import api from '../../lib/api'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const [wishlisted, setWishlisted] = useState(false)
  const [imgError, setImgError] = useState(false)

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const handleWishlist = async (e) => {
    e.preventDefault()
    if (!user) { toast.error('Please sign in'); return }
    try {
      await api.put(`/users/wishlist/${product._id}`)
      setWishlisted(v => !v)
      toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist')
    } catch { toast.error('Error updating wishlist') }
  }

  const handleQuickAdd = (e) => {
    e.preventDefault()
    addToCart(product, product.sizes?.[0] || 'Free Size', product.colors?.[0]?.name || 'Default')
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative"
    >
      <Link to={`/product/${product._id}`} className="block">
        {/* Image */}
        <div className="relative aspect-[3/4] bg-surface-2 rounded-[var(--radius-lg)] overflow-hidden mb-3">
          {!imgError ? (
            <img
              src={product.images?.[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted text-xs">No Image</div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {discount > 0 && (
              <span className="bg-accent-2 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-{discount}%</span>
            )}
            {product.newArrival && (
              <span className="bg-accent text-black text-[10px] font-bold px-2 py-0.5 rounded-full">NEW</span>
            )}
          </div>

          {/* Actions overlay */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleWishlist}
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm border ${wishlisted ? 'bg-accent/10 border-accent text-accent' : 'bg-surface/80 border-border text-muted hover:text-text'} transition-colors`}
            >
              <Heart size={14} fill={wishlisted ? 'currentColor' : 'none'} />
            </motion.button>
          </div>

          {/* Quick add */}
          <motion.div
            initial={{ y: '100%' }}
            whileHover={{ y: 0 }}
            className="absolute bottom-0 left-0 right-0 bg-bg/90 backdrop-blur-sm"
            style={{ y: '100%' }}
          >
            <div className="group-hover:[&]:translate-y-0 translate-y-full transition-transform duration-300">
              {/* handled via parent hover */}
            </div>
          </motion.div>

          <button
            onClick={handleQuickAdd}
            className="absolute bottom-3 left-3 right-3 bg-bg/90 backdrop-blur-sm border border-border text-text text-xs font-medium py-2 rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <ShoppingBag size={13} /> Quick Add
          </button>
        </div>

        {/* Info */}
        <div className="px-1">
          <h3 className="text-sm font-medium text-text truncate">{product.name}</h3>
          <div className="flex items-center justify-between mt-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-text">₹{product.price.toLocaleString()}</span>
              {product.originalPrice > 0 && (
                <span className="text-xs text-muted line-through">₹{product.originalPrice.toLocaleString()}</span>
              )}
            </div>
            {product.rating > 0 && (
              <div className="flex items-center gap-0.5">
                <Star size={10} fill="#E8C547" stroke="none" />
                <span className="text-[10px] text-muted">{product.rating}</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
