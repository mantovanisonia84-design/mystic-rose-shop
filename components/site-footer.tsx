'use client'

import Link from 'next/link'
import { useStore } from '@/lib/store'

export function SiteFooter() {
  const { settings } = useStore()
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center sm:px-6">
        <span className="font-serif text-xl text-primary">{settings.shopName}</span>
        <p className="text-xs text-muted-foreground">{settings.tagline}</p>
        <div className="flex gap-4 text-xs text-muted-foreground">
          <a href="#prodotti" className="hover:text-primary">Prodotti</a>
          <a href="#contatti" className="hover:text-primary">Contatti</a>
          <Link href="/admin" className="hover:text-primary">Admin</Link>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {settings.shopName}. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  )
}
