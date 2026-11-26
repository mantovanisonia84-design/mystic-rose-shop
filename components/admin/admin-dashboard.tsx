'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Package, Tags, SlidersHorizontal, RotateCcw } from 'lucide-react'
import { useStore } from '@/lib/store'
import { AdminProducts } from './admin-products'
import { AdminCategories } from './admin-categories'
import { AdminSettings } from './admin-settings'

type Tab = 'products' | 'categories' | 'settings'

export function AdminDashboard() {
  const { isLoaded, resetAll } = useStore()
  const [tab, setTab] = useState<Tab>('products')

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'products', label: 'Prodotti', icon: <Package className="size-4" /> },
    { id: 'categories', label: 'Categorie', icon: <Tags className="size-4" /> },
    { id: 'settings', label: 'Impostazioni', icon: <SlidersHorizontal className="size-4" /> },
  ]

  return (
    <div className="min-h-dvh bg-muted/30">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Torna al sito"
            >
              <ArrowLeft className="size-4" />
            </Link>
            <div>
              <h1 className="font-serif text-xl text-foreground">Pannello di gestione</h1>
              <p className="text-xs text-muted-foreground">Modifica prodotti, prezzi, immagini e icone</p>
            </div>
          </div>
          <button
            onClick={() => {
              if (confirm('Ripristinare tutti i dati iniziali? Le modifiche andranno perse.')) resetAll()
            }}
            className="flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <RotateCcw className="size-3.5" /> Ripristina
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex gap-2 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                tab === t.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-foreground hover:bg-muted'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {!isLoaded ? (
          <p className="py-16 text-center text-sm text-muted-foreground">Caricamento...</p>
        ) : (
          <>
            {tab === 'products' && <AdminProducts />}
            {tab === 'categories' && <AdminCategories />}
            {tab === 'settings' && <AdminSettings />}
          </>
        )}
      </div>
    </div>
  )
}
