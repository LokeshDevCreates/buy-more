import { useState, useEffect } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import api from '../lib/api'
import ProductCard from '../components/ui/ProductCard'
import { ProductCardSkeleton } from '../components/ui/Skeleton'
import { pageTransition } from '../animations/variants'

const CATEGORIES = ['men', 'women', 'kids', 'accessories']
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

export default function Shop() {
  const { category } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [page, setPage] = useState(1)

  const activeCategory = category || searchParams.get('category') || ''
  const search = searchParams.get('search') || ''
  const sort = searchParams.get('sort') || 'newest'
  const newArrival = searchParams.get('newArrival') || ''
  const trending = searchParams.get('trending') || ''
  const [priceRange, setPriceRange] = useState([0, 10000])

  const buildParams = (overrides = {}) => ({
    ...(activeCategory && { category: activeCategory }),
    ...(search && { search }),
    sort,
    ...(newArrival && { newArrival }),
    ...(trending && { trending }),
    minPrice: priceRange[0],
    maxPrice: priceRange[1],
    page,
    limit: 12,
    ...overrides,
  })

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['products', activeCategory, search, sort, newArrival, trending, priceRange, page],
    queryFn: () => api.get('/products', { params: buildParams() }).then(r => r.data),
    keepPreviousData: true,
  })

  const setSort = (val) => { const p = new URLSearchParams(searchParams); p.set('sort', val); setSearchParams(p); setPage(1) }

  const pageTitle = activeCategory
    ? activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)
    : search ? `Results for "${search}"` : newArrival ? 'New Arrivals' : trending ? 'Trending' : 'All Products'

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-bold">{pageTitle}</h1>
          {data && <p className="text-muted text-sm mt-1">{data.total} products</p>}
        </div>
        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="relative hidden md:block">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="input pr-8 py-2 text-xs appearance-none cursor-pointer w-44"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          </div>
          <button onClick={() => setFiltersOpen(v => !v)} className="btn-outline py-2 px-4 flex items-center gap-2 text-xs">
            <SlidersHorizontal size={14} /> Filters
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <AnimatePresence>
          {filtersOpen && (
            <motion.aside
              initial={{ opacity: 0, x: -20, width: 0 }}
              animate={{ opacity: 1, x: 0, width: 240 }}
              exit={{ opacity: 0, x: -20, width: 0 }}
              transition={{ duration: 0.25 }}
              className="flex-shrink-0 overflow-hidden"
            >
              <div className="w-60 space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm">Filters</h3>
                  <button onClick={() => setFiltersOpen(false)} className="text-muted hover:text-text">
                    <X size={16} />
                  </button>
                </div>

                {/* Category */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted mb-3">Category</h4>
                  <div className="flex flex-col gap-2">
                    <Link
                      to="/shop"
                      className={`text-sm py-1.5 px-3 rounded-lg transition-colors ${!activeCategory ? 'bg-accent/10 text-accent' : 'text-muted hover:text-text'}`}
                    >
                      All
                    </Link>
                    {CATEGORIES.map(c => (
                      <Link
                        key={c}
                        to={`/shop/${c}`}
                        className={`text-sm py-1.5 px-3 rounded-lg transition-colors capitalize ${activeCategory === c ? 'bg-accent/10 text-accent' : 'text-muted hover:text-text'}`}
                      >
                        {c}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted mb-3">Price Range</h4>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="100"
                      value={priceRange[1]}
                      onChange={e => setPriceRange([0, +e.target.value])}
                      className="w-full accent-yellow-400"
                    />
                    <div className="flex justify-between text-xs text-muted">
                      <span>₹0</span>
                      <span>₹{priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Sort mobile */}
                <div className="md:hidden">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted mb-3">Sort By</h4>
                  <div className="flex flex-col gap-2">
                    {SORT_OPTIONS.map(o => (
                      <button
                        key={o.value}
                        onClick={() => setSort(o.value)}
                        className={`text-sm py-1.5 px-3 rounded-lg text-left transition-colors ${sort === o.value ? 'bg-accent/10 text-accent' : 'text-muted hover:text-text'}`}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 12 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : data?.products?.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <p className="text-6xl mb-4">🛍️</p>
              <h3 className="font-display text-2xl font-bold mb-2">No products found</h3>
              <p className="text-muted text-sm mb-6">Try adjusting your filters or browse all products.</p>
              <Link to="/shop" className="btn-primary">Browse All</Link>
            </div>
          ) : (
            <>
              <div className={`grid grid-cols-2 ${filtersOpen ? 'md:grid-cols-3' : 'md:grid-cols-3 lg:grid-cols-4'} gap-6 ${isFetching ? 'opacity-70' : ''} transition-opacity`}>
                {data?.products?.map(p => <ProductCard key={p._id} product={p} />)}
              </div>

              {/* Pagination */}
              {data?.pages > 1 && (
                <div className="flex justify-center gap-2 mt-12">
                  {Array.from({ length: data.pages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-9 h-9 rounded-full text-sm font-medium transition-all ${page === i + 1 ? 'bg-accent text-black' : 'border border-border text-muted hover:border-accent hover:text-accent'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}
