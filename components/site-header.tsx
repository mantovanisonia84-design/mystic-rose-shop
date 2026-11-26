'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingBag, Settings } from 'lucide-react'
import { useStore } from '@/lib/store'
import { CartSheet } from './cart-sheet'

export function SiteHeader() {
  const { settings, cartCount, isLoaded } = useStore()
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-serif text-2xl tracking-tight text-primary">{settings.shopName}</span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {settings.tagline}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-foreground md:flex">
            <a href="#prodotti" className="transition-colors hover:text-primary">
              Prodotti
            </a>
            <a href="#chi-siamo" className="transition-colors hover:text-primary">
              Chi siamo
            </a>
            <a href="#contatti" className="transition-colors hover:text-primary">
              Contatti
            </a>
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/admin"
              className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Pannello admin"
            >
              <Settings className="size-4" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              aria-label="Apri carrello"
            >
              <ShoppingBag className="size-4" />
              <span className="hidden sm:inline">Carrello</span>
              {isLoaded && cartCount > 0 && (
                <span className="flex min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-semibold text-accent-foreground">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
      <CartSheet open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
