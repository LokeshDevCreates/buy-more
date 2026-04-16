import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Heart, User, Search, Menu, X, LogOut, Package } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import Logo from '../ui/Logo'

const navLinks = [
  // { label: 'Shop', to: '/shop' },
  { label: 'New In', to: '/shop?newArrival=true' },
  { label: 'Men', to: '/shop/men' },
  { label: 'Women', to: '/shop/women' },
  { label: 'Kids', to: '/shop/kids' },
  { label: 'Accessories', to: '/shop/accessories' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const { cartCount } = useCart()
  const navigate = useNavigate()
  const location = useLocation() // 👈 added
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  // 👇 Custom active check per link
  const isLinkActive = (to) => {
    const [path, query] = to.split('?')
    const currentPath = location.pathname
    const currentSearch = location.search

    if (query) {
      // For links with query params (e.g. New In),
      // only active if BOTH pathname and query match exactly
      return currentPath === path && currentSearch === `?${query}`
    }

    // For normal path links, exact match
    return currentPath === path
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-bg/95 backdrop-blur-md border-b border-border' : 'bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <Logo size="md" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.to}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isLinkActive(link.to) ? 'text-accent' : 'text-muted hover:text-text'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <button onClick={() => setSearchOpen(true)} className="btn-ghost p-2">
              <Search size={18} />
            </button>

            <Link to="/wishlist" className="btn-ghost p-2 hidden md:flex">
              <Heart size={18} />
            </Link>

            <Link to="/cart" className="btn-ghost p-2 relative">
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-accent text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </motion.span>
              )}
            </Link>

            {user ? (
              <div className="relative">
                <button onClick={() => setUserMenuOpen(v => !v)} className="btn-ghost p-2 hidden md:flex items-center gap-1">
                  <User size={18} />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-48 bg-surface border border-border rounded-xl overflow-hidden shadow-2xl"
                      onMouseLeave={() => setUserMenuOpen(false)}
                    >
                      <div className="px-4 py-3 border-b border-border">
                        <p className="text-sm font-medium text-text truncate">{user.name}</p>
                        <p className="text-xs text-muted truncate">{user.email}</p>
                      </div>
                      <Link to="/profile" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-muted hover:text-text hover:bg-surface-2 transition-colors">
                        <User size={14} /> Profile
                      </Link>
                      <Link to="/orders" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-muted hover:text-text hover:bg-surface-2 transition-colors">
                        <Package size={14} /> My Orders
                      </Link>
                      <button onClick={() => { logout(); setUserMenuOpen(false) }} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-muted hover:text-accent hover:bg-surface-2 transition-colors">
                        <LogOut size={14} /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="hidden md:flex btn-primary py-2 px-4 text-xs">
                Sign In
              </Link>
            )}

            {/* Mobile menu */}
            <button onClick={() => setMenuOpen(v => !v)} className="btn-ghost p-2 md:hidden">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-40 bg-bg flex flex-col pt-20 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 mt-8">
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`font-display text-3xl font-bold transition-colors ${
                    isLinkActive(link.to) ? 'text-accent' : 'text-text hover:text-accent'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-auto mb-8 flex flex-col gap-3">
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setMenuOpen(false)} className="btn-outline w-full">Profile</Link>
                  <Link to="/orders" onClick={() => setMenuOpen(false)} className="btn-outline w-full">My Orders</Link>
                  <button onClick={() => { logout(); setMenuOpen(false) }} className="btn-ghost w-full text-muted">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-primary w-full">Sign In</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-outline w-full">Create Account</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-bg/95 backdrop-blur-md flex items-start justify-center pt-32 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="w-full max-w-2xl"
              onClick={e => e.stopPropagation()}
            >
              <form onSubmit={handleSearch} className="relative">
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search products, brands..."
                  className="w-full bg-surface border border-border rounded-2xl px-6 py-4 pr-14 text-lg text-text placeholder:text-muted focus:outline-none focus:border-accent"
                />
                <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-accent">
                  <Search size={22} />
                </button>
              </form>
              <p className="text-center text-muted text-sm mt-4">Press ESC or click outside to close</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}