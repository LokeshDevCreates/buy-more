import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import api from '../lib/api'
import toast from 'react-hot-toast'
import { pageTransition } from '../animations/variants'

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: user?.name || '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '' })
  const [paymentMethod, setPaymentMethod] = useState('COD')
  const [orderId, setOrderId] = useState(null)

  const shipping = cartTotal >= 999 ? 0 : 99
  const total = cartTotal + shipping

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handlePlaceOrder = async () => {
    if (!user) { toast.error('Please sign in to place order'); navigate('/login'); return }
    setLoading(true)
    try {
      const res = await api.post('/orders', {
        items: cart.map(i => ({ product: i._id, name: i.name, image: i.images?.[0], price: i.price, size: i.size, color: i.color, qty: i.qty })),
        shippingAddress: form,
        paymentMethod,
        itemsPrice: cartTotal,
        shippingPrice: shipping,
        totalPrice: total
      })
      setOrderId(res.data._id)
      clearCart()
      setStep(3)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0 && step !== 3) return (
    <div className="flex flex-col items-center justify-center py-32 text-center">
      <p className="text-muted mb-4">Your cart is empty</p>
      <Link to="/shop" className="btn-primary">Continue Shopping</Link>
    </div>
  )

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit" className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Steps */}
      {step < 3 && (
        <div className="flex items-center gap-2 mb-10">
          {['Shipping', 'Review & Pay'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step > i + 1 ? 'bg-accent text-black' : step === i + 1 ? 'bg-accent text-black' : 'bg-surface border border-border text-muted'}`}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span className={`text-sm font-medium ${step === i + 1 ? 'text-text' : 'text-muted'}`}>{s}</span>
              {i < 1 && <div className={`flex-1 h-[1px] w-12 ${step > 1 ? 'bg-accent' : 'bg-border'}`} />}
            </div>
          ))}
        </div>
      )}

      {/* Step 1: Shipping */}
      {step === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h2 className="font-display text-2xl font-bold mb-6">Shipping Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="text-xs text-muted mb-1.5 block">Full Name *</label><input name="name" value={form.name} onChange={handleChange} className="input" placeholder="John Doe" /></div>
              <div><label className="text-xs text-muted mb-1.5 block">Phone *</label><input name="phone" value={form.phone} onChange={handleChange} className="input" placeholder="+91 XXXXX XXXXX" /></div>
              <div className="sm:col-span-2"><label className="text-xs text-muted mb-1.5 block">Address Line 1 *</label><input name="line1" value={form.line1} onChange={handleChange} className="input" placeholder="House/Flat no, Street" /></div>
              <div className="sm:col-span-2"><label className="text-xs text-muted mb-1.5 block">Address Line 2</label><input name="line2" value={form.line2} onChange={handleChange} className="input" placeholder="Landmark, Area (optional)" /></div>
              <div><label className="text-xs text-muted mb-1.5 block">City *</label><input name="city" value={form.city} onChange={handleChange} className="input" placeholder="Mumbai" /></div>
              <div><label className="text-xs text-muted mb-1.5 block">State *</label><input name="state" value={form.state} onChange={handleChange} className="input" placeholder="Maharashtra" /></div>
              <div><label className="text-xs text-muted mb-1.5 block">Pincode *</label><input name="pincode" value={form.pincode} onChange={handleChange} className="input" placeholder="400001" /></div>
            </div>
            <button
              onClick={() => {
                if (!form.name || !form.phone || !form.line1 || !form.city || !form.state || !form.pincode) { toast.error('Please fill all required fields'); return }
                setStep(2)
              }}
              className="btn-primary mt-6 w-full py-3.5"
            >
              Continue to Review
            </button>
          </div>
          <OrderSummary cart={cart} cartTotal={cartTotal} shipping={shipping} total={total} />
        </div>
      )}

      {/* Step 2: Review */}
      {step === 2 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-6">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-display text-2xl font-bold">Review & Pay</h2>
                <button onClick={() => setStep(1)} className="btn-ghost text-xs gap-1"><ArrowLeft size={12} />Edit Address</button>
              </div>
              <div className="card p-4 text-sm">
                <p className="font-medium mb-1">{form.name} · {form.phone}</p>
                <p className="text-muted">{form.line1}{form.line2 ? `, ${form.line2}` : ''}</p>
                <p className="text-muted">{form.city}, {form.state} — {form.pincode}</p>
              </div>
            </div>

            {/* Payment */}
            <div>
              <h3 className="font-semibold mb-4">Payment Method</h3>
              <div className="space-y-3">
                {[{ value: 'COD', label: 'Cash on Delivery', desc: 'Pay when you receive your order' }, { value: 'Online', label: 'Online Payment', desc: 'UPI, Cards, Net Banking (Demo)' }].map(m => (
                  <label key={m.value} className={`flex items-center gap-4 card p-4 cursor-pointer transition-colors ${paymentMethod === m.value ? 'border-accent' : ''}`}>
                    <input type="radio" name="payment" value={m.value} checked={paymentMethod === m.value} onChange={() => setPaymentMethod(m.value)} className="accent-yellow-400" />
                    <div>
                      <p className="font-medium text-sm">{m.label}</p>
                      <p className="text-muted text-xs">{m.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button onClick={handlePlaceOrder} disabled={loading} className="btn-primary w-full py-4 text-base disabled:opacity-60">
              {loading ? 'Placing Order...' : `Place Order · ₹${total.toLocaleString()}`}
            </button>
          </div>
          <OrderSummary cart={cart} cartTotal={cartTotal} shipping={shipping} total={total} />
        </div>
      )}

      {/* Step 3: Success */}
      {step === 3 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
            <CheckCircle size={72} className="text-accent mb-6" />
          </motion.div>
          <h2 className="font-display text-4xl font-bold mb-3">Order Placed! 🎉</h2>
          <p className="text-muted mb-2">Thank you for shopping with BuyMore.</p>
          <p className="text-muted text-sm mb-8">Order ID: <span className="text-accent font-mono text-xs">{orderId}</span></p>
          <div className="flex gap-4">
            <Link to="/orders" className="btn-primary">View Orders</Link>
            <Link to="/shop" className="btn-outline">Continue Shopping</Link>
          </div>
        </div>
      )}
    </motion.div>
  )
}

function OrderSummary({ cart, cartTotal, shipping, total }) {
  return (
    <div className="card p-5">
      <h3 className="font-display font-bold mb-4">Order Summary</h3>
      <div className="space-y-3 mb-4">
        {cart.map(item => (
          <div key={`${item._id}-${item.size}`} className="flex gap-3">
            <img src={item.images?.[0]} alt={item.name} className="w-12 h-14 object-cover rounded-lg bg-surface-2" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{item.name}</p>
              <p className="text-[10px] text-muted">{item.size} · Qty {item.qty}</p>
              <p className="text-xs font-semibold mt-0.5">₹{(item.price * item.qty).toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-border pt-3 space-y-2 text-xs">
        <div className="flex justify-between text-muted"><span>Subtotal</span><span className="text-text">₹{cartTotal.toLocaleString()}</span></div>
        <div className="flex justify-between text-muted"><span>Shipping</span><span className={shipping === 0 ? 'text-accent' : 'text-text'}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
        <div className="flex justify-between font-bold text-sm pt-1 border-t border-border"><span>Total</span><span>₹{total.toLocaleString()}</span></div>
      </div>
    </div>
  )
}
