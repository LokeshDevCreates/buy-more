import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, Sparkles, Zap, Shield } from 'lucide-react'
import api from '../lib/api'
import ProductCard from '../components/ui/ProductCard'
import { ProductCardSkeleton } from '../components/ui/Skeleton'
import { fadeUp, staggerContainer, pageTransition } from '../animations/variants'

const categories = [
  { label: 'Men', slug: 'men', img: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80', desc: 'Bold & Refined' },
  { label: 'Women', slug: 'women', img: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=80', desc: 'Elegant & Free' },
  { label: 'Kids', slug: 'kids', img: 'https://images.unsplash.com/photo-1519278409-1f56fdda7fe5?w=600&q=80', desc: 'Playful & Comfy' },
  { label: 'Accessories', slug: 'accessories', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80', desc: 'Finish the Look' },
]

function AnimatedSection({ children, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const { data: featuredData, isLoading: featuredLoading } = useQuery({
    queryKey: ['featured'],
    queryFn: () => api.get('/products/featured').then(r => r.data)
  })
  const { data: newData, isLoading: newLoading } = useQuery({
    queryKey: ['new-arrivals'],
    queryFn: () => api.get('/products?newArrival=true&limit=4').then(r => r.data)
  })
  const { data: trendingData } = useQuery({
    queryKey: ['trending'],
    queryFn: () => api.get('/products?trending=true&limit=4').then(r => r.data)
  })

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit">
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-[92vh] flex items-center overflow-hidden">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=90"
            alt="BuyMore Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-24">
          <motion.div
            variants={staggerContainer(0.12, 0.2)}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 tag mb-6">
              <Sparkles size={12} className="text-accent" />
              <span>New Season — SS25 Collection</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="font-display text-6xl md:text-8xl font-extrabold leading-[0.9] tracking-tight mb-6">
              WEAR<br />
              <span className="gradient-text">YOUR</span><br />
              STORY
            </motion.h1>

            <motion.p variants={fadeUp} className="text-muted text-lg max-w-md mb-8 leading-relaxed">
              Discover modern fashion that speaks your language. From streetwear to elegance — BuyMore has it all.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary text-base px-8 py-3.5 group">
                Shop Now
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/shop?newArrival=true" className="btn-outline text-base px-8 py-3.5">
                New Arrivals
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="flex gap-8 mt-12">
              {[['10K+', 'Happy Customers'], ['500+', 'Products'], ['Free', 'Returns']].map(([num, label]) => (
                <div key={label}>
                  <p className="font-display text-2xl font-bold text-accent">{num}</p>
                  <p className="text-muted text-xs mt-0.5">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-muted" />
          <span className="text-[10px] text-muted uppercase tracking-widest">Scroll</span>
        </motion.div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div className="border-y border-border overflow-hidden py-4 bg-surface">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="flex gap-12 whitespace-nowrap"
        >
          {Array.from({ length: 6 }).flatMap(() =>
            ['FREE SHIPPING ABOVE ₹999', '★ EASY RETURNS', 'NEW ARRIVALS WEEKLY', '★ GENUINE PRODUCTS', 'SECURE CHECKOUT']
          ).map((t, i) => (
            <span key={i} className="text-muted text-xs font-medium uppercase tracking-widest">{t}</span>
          ))}
        </motion.div>
      </div>

      {/* ── CATEGORIES ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24">
        <AnimatedSection className="flex items-end justify-between mb-10">
          <div>
            <p className="text-accent text-xs font-semibold uppercase tracking-widest mb-2">Browse</p>
            <h2 className="section-title">Shop by Category</h2>
          </div>
          <Link to="/shop" className="btn-ghost hidden md:flex gap-1 text-muted">
            View all <ArrowRight size={15} />
          </Link>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link to={`/shop/${cat.slug}`} className="group relative block aspect-[3/4] rounded-[var(--radius-lg)] overflow-hidden">
                <img src={cat.img} alt={cat.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-muted text-xs mb-1">{cat.desc}</p>
                  <p className="font-display text-xl font-bold text-text">{cat.label}</p>
                  <motion.div
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    className="h-[1px] bg-accent mt-2"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURED ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <AnimatedSection className="flex items-end justify-between mb-10">
          <div>
            <p className="text-accent text-xs font-semibold uppercase tracking-widest mb-2">Handpicked</p>
            <h2 className="section-title">Featured Products</h2>
          </div>
          <Link to="/shop" className="btn-ghost hidden md:flex gap-1 text-muted">
            View all <ArrowRight size={15} />
          </Link>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featuredLoading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : featuredData?.slice(0, 8).map(p => <ProductCard key={p._id} product={p} />)
          }
        </div>
      </section>

      {/* ── BANNER ── */}
      <section className="mx-4 sm:mx-6 md:mx-8 mb-24 rounded-3xl overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=80"
          alt="Sale Banner"
          className="w-full h-72 md:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/95 via-bg/60 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-8 md:px-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-accent-2 font-semibold text-sm uppercase tracking-widest mb-3">Limited Time</p>
              <h3 className="font-display text-4xl md:text-6xl font-extrabold mb-4">
                UP TO <span className="gradient-text">50% OFF</span>
              </h3>
              <p className="text-muted text-base mb-6">On selected items. Don't miss out!</p>
              <Link to="/shop" className="btn-primary">Shop the Sale <ArrowRight size={15} /></Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <AnimatedSection className="flex items-end justify-between mb-10">
          <div>
            <p className="text-accent text-xs font-semibold uppercase tracking-widest mb-2">Just In</p>
            <h2 className="section-title">New Arrivals</h2>
          </div>
          <Link to="/shop?newArrival=true" className="btn-ghost hidden md:flex gap-1 text-muted">
            View all <ArrowRight size={15} />
          </Link>
        </AnimatedSection>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {newLoading
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : newData?.products?.slice(0, 4).map(p => <ProductCard key={p._id} product={p} />)
          }
        </div>
      </section>

      {/* ── WHY BUYMORE ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <AnimatedSection className="text-center mb-14">
          <p className="text-accent text-xs font-semibold uppercase tracking-widest mb-2">Why Us</p>
          <h2 className="section-title">The BuyMore Promise</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Zap, title: 'Lightning Fast Delivery', desc: 'Get your order in 2-4 business days. Express delivery available.', color: '#E8C547' },
            { icon: Shield, title: '100% Genuine Products', desc: 'Every item is quality-checked and guaranteed authentic.', color: '#FF6B35' },
            { icon: Sparkles, title: 'Easy Returns', desc: 'Not happy? Return within 30 days, no questions asked.', color: '#6C63FF' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="card p-8 hover:border-accent/30 transition-colors group"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6" style={{ background: item.color + '20' }}>
                <item.icon size={22} style={{ color: item.color }} />
              </div>
              <h3 className="font-display text-xl font-bold mb-3 text-text">{item.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TRENDING ── */}
      {trendingData?.products?.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
          <AnimatedSection className="flex items-end justify-between mb-10">
            <div>
              <p className="text-accent text-xs font-semibold uppercase tracking-widest mb-2">Hot Right Now</p>
              <h2 className="section-title">Trending</h2>
            </div>
            <Link to="/shop?trending=true" className="btn-ghost hidden md:flex gap-1 text-muted">
              View all <ArrowRight size={15} />
            </Link>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trendingData.products.slice(0, 4).map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}
    </motion.div>
  )
}
