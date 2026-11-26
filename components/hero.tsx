'use client'

import { useStore } from '@/lib/store'

export function Hero() {
  const { settings } = useStore()
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-secondary-foreground">
            Fatto a mano con amore
          </span>
          <h1 className="text-balance font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl">
            {settings.heroTitle}
          </h1>
          <p className="max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            {settings.heroSubtitle}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#prodotti"
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Scopri i prodotti
            </a>
            <a
              href="#contatti"
              className="rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
            >
              Contattaci
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
          <img
            src={settings.heroImage || '/placeholder.svg'}
            alt="Creazioni artigianali Mystic Rose"
            className="aspect-square w-full rounded-3xl object-cover shadow-xl"
          />
        </div>
      </div>
    </section>
  )
}
