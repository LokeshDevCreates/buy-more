import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { pageTransition } from '../animations/variants'

export default function NotFound() {
  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit"
      className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="font-display text-9xl font-extrabold gradient-text mb-4">404</h1>
      <h2 className="font-display text-3xl font-bold mb-3">Page not found</h2>
      <p className="text-muted mb-8">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </motion.div>
  )
}
