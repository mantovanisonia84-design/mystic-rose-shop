'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useStore } from '@/lib/store'
import type { Product } from '@/lib/types'
import { formatPrice } from '@/lib/format'
import { Modal } from '@/components/overlay'
import { ImageUpload } from './image-upload'

function emptyProduct(categoryId: string): Product {
  return {
    id: `p-${Date.now()}`,
    name: '',
    description: '',
    price: 0,
    image: '',
    categoryId,
    featured: false,
    onRequest: false,
  }
}

export function AdminProducts() {
  const { products, categories, saveProduct, deleteProduct } = useStore()
  const [editing, setEditing] = useState<Product | null>(null)

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-medium text-muted-foreground">
          {products.length} prodotti
        </h2>
        <button
          onClick={() => setEditing(emptyProduct(categories[0]?.id ?? ''))}
          className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="size-4" /> Nuovo prodotto
        </button>
      </div>

      <div className="grid gap-3">
        {products.map((p) => {
          const cat = categories.find((c) => c.id === p.categoryId)
          return (
            <div
              key={p.id}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-3"
            >
              <img
                src={p.image || '/placeholder.svg'}
                alt={p.name}
                className="size-16 flex-shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-foreground">{p.name || 'Senza nome'}</p>
                  {p.featured && (
                    <span className="rounded-full bg-accent/30 px-2 py-0.5 text-[10px] font-semibold uppercase text-accent-foreground">
                      Evidenza
                    </span>
                  )}
                </div>
                <p className="truncate text-xs text-muted-foreground">{cat?.name ?? 'Senza categoria'}</p>
              </div>
              <span className="text-sm font-semibold text-primary">
                {p.onRequest ? 'Su richiesta' : formatPrice(p.price)}
              </span>
              <div className="flex gap-1">
                <button
                  onClick={() => setEditing(p)}
                  className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Modifica"
                >
                  <Pencil className="size-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Eliminare "${p.name}"?`)) deleteProduct(p.id)
                  }}
                  className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  aria-label="Elimina"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {editing && (
        <ProductEditor
          product={editing}
          onClose={() => setEditing(null)}
          onSave={(p) => {
            saveProduct(p)
            setEditing(null)
          }}
        />
      )}
    </div>
  )
}

function ProductEditor({
  product,
  onClose,
  onSave,
}: {
  product: Product
  onClose: () => void
  onSave: (p: Product) => void
}) {
  const { categories } = useStore()
  const [draft, setDraft] = useState<Product>(product)

  function update<K extends keyof Product>(key: K, value: Product[K]) {
    setDraft((d) => ({ ...d, [key]: value }))
  }

  return (
    <Modal open onClose={onClose} title={product.name ? 'Modifica prodotto' : 'Nuovo prodotto'} wide>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSave(draft)
        }}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Immagine</label>
          <ImageUpload value={draft.image} onChange={(v) => update('image', v)} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Nome</label>
          <input
            required
            value={draft.name}
            onChange={(e) => update('name', e.target.value)}
            className="rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Descrizione</label>
          <textarea
            value={draft.description}
            onChange={(e) => update('description', e.target.value)}
            rows={3}
            className="resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Prezzo (€)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={draft.price}
              onChange={(e) => update('price', Number(e.target.value))}
              disabled={draft.onRequest}
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30 disabled:opacity-50"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Categoria</label>
            <select
              value={draft.categoryId}
              onChange={(e) => update('categoryId', e.target.value)}
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={draft.featured}
              onChange={(e) => update('featured', e.target.checked)}
              className="size-4 accent-[var(--primary)]"
            />
            In evidenza
          </label>
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={draft.onRequest}
              onChange={(e) => update('onRequest', e.target.checked)}
              className="size-4 accent-[var(--primary)]"
            />
            Prezzo su richiesta
          </label>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Annulla
          </button>
          <button
            type="submit"
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Salva
          </button>
        </div>
      </form>
    </Modal>
  )
}
