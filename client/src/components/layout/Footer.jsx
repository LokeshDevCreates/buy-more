import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Instagram, Twitter, Youtube, Mail } from 'lucide-react'
import Logo from '../ui/Logo'

export default function Footer() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <Logo size="md" />
            <p className="text-muted text-sm mt-4 leading-relaxed">
              Wear your story. BuyMore brings you modern fashion for every occasion.
            </p>
            <div className="flex gap-4 mt-6">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <motion.a key={i} href="#" whileHover={{ y: -2, color: '#E8C547' }} className="text-muted transition-colors">
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-text text-sm mb-4">Shop</h4>
            <ul className="space-y-2">
              {['New Arrivals', 'Men', 'Women', 'Kids', 'Accessories', 'Sale'].map(item => (
                <li key={item}>
                  <Link to="/shop" className="text-muted text-sm hover:text-accent transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text text-sm mb-4">Help</h4>
            <ul className="space-y-2">
              {['Track Order', 'Returns & Exchange', 'Shipping Info', 'Size Guide', 'FAQ', 'Contact Us'].map(item => (
                <li key={item}>
                  <a href="#" className="text-muted text-sm hover:text-accent transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text text-sm mb-4">Newsletter</h4>
            <p className="text-muted text-sm mb-4">Get 10% off your first order & stay updated.</p>
            <form className="flex flex-col gap-2" onSubmit={e => e.preventDefault()}>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input type="email" placeholder="your@email.com" className="input pl-9 text-xs" />
              </div>
              <button type="submit" className="btn-primary w-full text-xs py-2.5">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs">© 2025 BuyMore. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <a key={item} href="#" className="text-muted text-xs hover:text-accent transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
