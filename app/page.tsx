import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { ProductGrid } from '@/components/product-grid'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <ProductGrid />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
