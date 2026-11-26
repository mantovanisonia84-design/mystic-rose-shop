'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import { getIcon } from '@/lib/icons'
import { ProductCard } from './product-card'

export function ProductGrid() {
  const { products, categories, isLoaded } = useStore()
  const [active, setActive] = useState<string>('all')

  const filtered =
    active === 'all' ? products : products.filter((p) => p.categoryId === active)

  return (
    <section id="prodotti" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
      <div className="mb-8 text-center">
        <h2 className="font-serif text-3xl text-foreground sm:text-4xl">Le nostre creazioni</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
          Filtra per categoria e scopri tutti i prodotti personalizzabili.
        </p>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        <CategoryChip label="Tutti" icon={null} active={active === 'all'} onClick={() => setActive('all')} />
        {categories.map((cat) => {
          const Icon = getIcon(cat.icon)
          return (
            <CategoryChip
              key={cat.id}
              label={cat.name}
              icon={<Icon className="size-4" />}
              active={active === cat.id}
              onClick={() => setActive(cat.id)}
            />
          )
        })}
      </div>

      {isLoaded && filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted-foreground">
          Nessun prodotto in questa categoria.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

function CategoryChip({
  label,
  icon,
  active,
  onClick,
}: {
  label: string
  icon: React.ReactNode
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-foreground hover:border-primary/50 hover:text-primary'
      }`}
    >
      {icon}
      {label}
    </button>
  )
}
