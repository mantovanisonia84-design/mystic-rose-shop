'use client'

import { useState } from 'react'
import { Plus, Check } from 'lucide-react'
import type { Product } from '@/lib/types'
import { useStore } from '@/lib/store'
import { formatPrice } from '@/lib/format'

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, settings } = useStore()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addToCart(product.id)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  const contactText = `Ciao! Sono interessata/o a: ${product.name}`
  const waLink = `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(contactText)}`

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent-foreground">
            In evidenza
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-serif text-lg leading-tight text-foreground">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="text-lg font-semibold text-primary">
            {product.onRequest ? 'Su richiesta' : formatPrice(product.price)}
          </span>
          {product.onRequest ? (
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Richiedi
            </a>
          ) : (
            <button
              onClick={handleAdd}
              className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {added ? <Check className="size-4" /> : <Plus className="size-4" />}
              {added ? 'Aggiunto' : 'Aggiungi'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
