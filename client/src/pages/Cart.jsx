import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { pageTransition } from '../animations/variants'

export default function Cart() {
  const { cart, removeFromCart, updateQty, cartTotal, clearCart } = useCart()

  const shipping = cartTotal >= 999 ? 0 : 99
  const total = cartTotal + shipping

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl md:text-4xl font-bold mb-8">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
            <ShoppingBag size={64} className="text-muted mb-6" />
          </motion.div>
          <h2 className="font-display text-2xl font-bold mb-3">Your cart is empty</h2>
          <p className="text-muted text-sm mb-8">Looks like you haven't added anything yet.</p>
          <Link to="/shop" className="btn-primary">Start Shopping <ArrowRight size={15} /></Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center mb-2">
              <p className="text-muted text-sm">{cart.length} item{cart.length > 1 ? 's' : ''}</p>
              <button onClick={clearCart} className="text-muted text-xs hover:text-accent-2 transition-colors">Clear all</button>
            </div>
            <AnimatePresence>
              {cart.map(item => (
                <motion.div
                  key={`${item._id}-${item.size}-${item.color}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  className="card p-4 flex gap-4"
                >
                  <Link to={`/product/${item._id}`} className="w-20 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-surface-2">
                    <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <Link to={`/product/${item._id}`} className="font-medium text-sm hover:text-accent transition-colors truncate">{item.name}</Link>
                      <button onClick={() => removeFromCart(item._id, item.size, item.color)} className="text-muted hover:text-accent-2 flex-shrink-0">
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="flex gap-2 mt-1 mb-3">
                      {item.size && <span className="tag text-[10px] py-0.5">Size: {item.size}</span>}
                      {item.color && <span className="tag text-[10px] py-0.5">{item.color}</span>}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-border rounded-lg overflow-hidden">
                        <button onClick={() => updateQty(item._id, item.size, item.color, item.qty - 1)} className="px-3 py-1.5 text-muted hover:text-text hover:bg-surface-2">
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-sm font-medium">{item.qty}</span>
                        <button onClick={() => updateQty(item._id, item.size, item.color, item.qty + 1)} className="px-3 py-1.5 text-muted hover:text-text hover:bg-surface-2">
                          <Plus size={12} />
                        </button>
                      </div>
                      <p className="font-semibold">₹{(item.price * item.qty).toLocaleString()}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h3 className="font-display text-xl font-bold mb-6">Order Summary</h3>
              <div className="space-y-3 text-sm border-b border-border pb-4 mb-4">
                <div className="flex justify-between text-muted">
                  <span>Subtotal ({cart.length} items)</span>
                  <span className="text-text">₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-accent' : 'text-text'}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-muted">Add ₹{(999 - cartTotal).toLocaleString()} more for free shipping</p>
                )}
              </div>
              <div className="flex justify-between font-bold text-lg mb-6">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
              <Link to="/checkout" className="btn-primary w-full py-4 text-base justify-center">
                Proceed to Checkout <ArrowRight size={16} />
              </Link>
              <Link to="/shop" className="btn-ghost w-full justify-center mt-3 text-muted text-sm">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}
