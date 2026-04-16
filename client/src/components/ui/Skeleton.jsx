export function ProductCardSkeleton() {
  return (
    <div className="group">
      <div className="aspect-[3/4] skeleton rounded-[var(--radius-lg)] mb-3" />
      <div className="px-1 space-y-2">
        <div className="skeleton h-4 w-3/4 rounded-full" />
        <div className="skeleton h-3 w-1/2 rounded-full" />
      </div>
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-8 p-8">
      <div className="skeleton h-12 w-1/3 rounded-xl" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
      </div>
    </div>
  )
}
