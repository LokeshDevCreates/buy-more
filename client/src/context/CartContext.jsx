import { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('buymore_cart') || '[]')
    } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('buymore_cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product, size, color, qty = 1) => {
    setCart(prev => {
      const key = `${product._id}-${size}-${color}`
      const existing = prev.find(i => `${i._id}-${i.size}-${i.color}` === key)
      if (existing) {
        toast.success('Cart updated')
        return prev.map(i => `${i._id}-${i.size}-${i.color}` === key ? { ...i, qty: i.qty + qty } : i)
      }
      toast.success('Added to cart')
      return [...prev, { ...product, size, color, qty }]
    })
  }

  const removeFromCart = (id, size, color) => {
    setCart(prev => prev.filter(i => !(i._id === id && i.size === size && i.color === color)))
    toast.success('Removed from cart')
  }

  const updateQty = (id, size, color, qty) => {
    if (qty < 1) return removeFromCart(id, size, color)
    setCart(prev => prev.map(i => i._id === id && i.size === size && i.color === color ? { ...i, qty } : i))
  }

  const clearCart = () => setCart([])

  const cartCount = cart.reduce((acc, i) => acc + i.qty, 0)
  const cartTotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
