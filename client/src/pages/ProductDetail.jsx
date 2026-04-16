import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { ShoppingBag, Heart, Star, ChevronLeft, Minus, Plus, Package, RefreshCw, Shield } from 'lucide-react'
import api from '../lib/api'
import { useCart } from '../context/CartContext'
import { pageTransition } from '../animations/variants'
import ProductCard from '../components/ui/ProductCard'
import toast from 'react-hot-toast'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [qty, setQty] = useState(1)
  const [imgIdx, setImgIdx] = useState(0)
  const [activeTab, setActiveTab] = useState('description')

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => api.get(`/products/${id}`).then(r => r.data)
  })
  const { data: reviews } = useQuery({
    queryKey: ['reviews', id],
    queryFn: () => api.get(`/reviews/${id}`).then(r => r.data)
  })
  const { data: related } = useQuery({
    queryKey: ['related', product?.category],
    queryFn: () => api.get(`/products?category=${product.category}&limit=4`).then(r => r.data),
    enabled: !!product?.category
  })

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes?.length > 0) { toast.error('Please select a size'); return }
    addToCart(product, selectedSize || 'Free Size', selectedColor || product.colors?.[0]?.name || 'Default', qty)
  }

  if (isLoading) return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-square skeleton rounded-3xl" />
        <div className="space-y-4">
          {[80, 60, 40, 100, 60].map((w, i) => (
            <div key={i} className={`skeleton h-6 rounded-full`} style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  )

  if (!product) return <div className="text-center py-24 text-muted">Product not found</div>

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-muted mb-8">
          <Link to="/" className="hover:text-accent">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-accent">Shop</Link>
          <span>/</span>
          <Link to={`/shop/${product.category}`} className="hover:text-accent capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-text truncate max-w-xs">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <div className="space-y-4">
            <motion.div
              key={imgIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-square bg-surface-2 rounded-3xl overflow-hidden"
            >
              <img
                src={product.images?.[imgIdx]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
            {product.images?.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIdx(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${imgIdx === i ? 'border-accent' : 'border-transparent'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                {product.newArrival && <span className="tag text-accent border-accent/30">New Arrival</span>}
                {product.trending && <span className="tag text-accent-2 border-accent-2/30">Trending</span>}
                <span className="tag capitalize">{product.category}</span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-text mb-3">{product.name}</h1>
              <div className="flex items-center gap-3">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.round(product.rating) ? '#E8C547' : 'none'} stroke={i < Math.round(product.rating) ? 'none' : '#888'} />
                  ))}
                </div>
                <span className="text-muted text-sm">{product.rating} ({product.numReviews} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="font-display text-4xl font-bold text-text">₹{product.price.toLocaleString()}</span>
              {product.originalPrice > 0 && (
                <>
                  <span className="text-xl text-muted line-through">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="bg-accent-2/10 text-accent-2 text-sm font-semibold px-3 py-1 rounded-full">{discount}% OFF</span>
                </>
              )}
            </div>

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-3">Color: <span className="text-muted">{selectedColor || product.colors[0].name}</span></p>
                <div className="flex gap-2">
                  {product.colors.map(c => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === c.name || (!selectedColor && c === product.colors[0]) ? 'border-accent scale-110' : 'border-border'}`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-3">Size:</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`w-12 h-12 rounded-xl text-sm font-medium border transition-all ${selectedSize === s ? 'border-accent bg-accent/10 text-accent' : 'border-border text-muted hover:border-accent/50'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty */}
            <div className="flex items-center gap-4">
              <p className="text-sm font-medium">Quantity:</p>
              <div className="flex items-center border border-border rounded-xl overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-2 text-muted hover:text-text hover:bg-surface-2 transition-colors">
                  <Minus size={14} />
                </button>
                <span className="px-4 py-2 text-sm font-medium min-w-[3rem] text-center">{qty}</span>
                <button onClick={() => setQty(q => Math.min(10, q + 1))} className="px-4 py-2 text-muted hover:text-text hover:bg-surface-2 transition-colors">
                  <Plus size={14} />
                </button>
              </div>
              <span className="text-muted text-xs">{product.stock} in stock</span>
            </div>

            {/* CTA */}
            <div className="flex gap-3">
              <button onClick={handleAddToCart} className="btn-primary flex-1 py-4 text-base">
                <ShoppingBag size={18} /> Add to Cart
              </button>
              <button className="btn-outline px-4 py-4">
                <Heart size={18} />
              </button>
            </div>

            {/* Perks */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              {[
                { icon: Package, text: 'Free shipping above ₹999' },
                { icon: RefreshCw, text: '30-day easy returns' },
                { icon: Shield, text: '100% genuine product' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center text-center gap-2 p-3 rounded-xl bg-surface border border-border">
                  <Icon size={16} className="text-accent" />
                  <span className="text-[10px] text-muted">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16 border-t border-border pt-10">
          <div className="flex gap-8 border-b border-border mb-8">
            {['description', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-medium capitalize transition-colors border-b-2 -mb-[1px] ${activeTab === tab ? 'border-accent text-accent' : 'border-transparent text-muted hover:text-text'}`}
              >
                {tab} {tab === 'reviews' && `(${reviews?.length || 0})`}
              </button>
            ))}
          </div>
          {activeTab === 'description' && (
            <p className="text-muted leading-relaxed max-w-2xl">{product.description}</p>
          )}
          {activeTab === 'reviews' && (
            <div className="space-y-6 max-w-2xl">
              {!reviews?.length ? (
                <p className="text-muted text-sm">No reviews yet. Be the first!</p>
              ) : reviews.map(r => (
                <div key={r._id} className="card p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-sm">
                      {r.user?.name?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{r.user?.name}</p>
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={10} fill={i < r.rating ? '#E8C547' : 'none'} stroke={i < r.rating ? 'none' : '#888'} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="font-medium text-sm mb-1">{r.title}</p>
                  <p className="text-muted text-sm">{r.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related */}
        {related?.products?.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display text-2xl font-bold mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.products.filter(p => p._id !== id).slice(0, 4).map(p => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
