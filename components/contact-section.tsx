'use client'

import { MessageCircle, Mail, Phone, AtSign, MapPin } from 'lucide-react'
import { useStore } from '@/lib/store'

export function ContactSection() {
  const { settings } = useStore()

  const waLink = `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`

  return (
    <section id="contatti" className="scroll-mt-20 bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
        <div id="chi-siamo" className="scroll-mt-20">
          <h2 className="font-serif text-3xl text-foreground sm:text-4xl">Contattaci</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">{settings.aboutText}</p>

          <div className="mt-8 space-y-3">
            {settings.phone && (
              <ContactRow icon={<Phone className="size-4" />} label={settings.phone} href={`tel:${settings.phone.replace(/\s/g, '')}`} />
            )}
            {settings.email && (
              <ContactRow icon={<Mail className="size-4" />} label={settings.email} href={`mailto:${settings.email}`} />
            )}
            {settings.instagram && (
              <ContactRow
                icon={<AtSign className="size-4" />}
                label={`@${settings.instagram}`}
                href={`https://instagram.com/${settings.instagram}`}
              />
            )}
            {settings.address && (
              <ContactRow icon={<MapPin className="size-4" />} label={settings.address} />
            )}
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4 rounded-2xl border border-border bg-card p-8">
          <h3 className="font-serif text-2xl text-foreground">Richiedi info o un preventivo</h3>
          <p className="text-sm text-muted-foreground">
            Scrivici su WhatsApp o via email per personalizzazioni, ordini speciali e collaborazioni.
            Rispondiamo il prima possibile.
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <MessageCircle className="size-4" /> Scrivici su WhatsApp
          </a>
          <a
            href={`mailto:${settings.email}`}
            className="flex items-center justify-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
          >
            <Mail className="size-4" /> Inviaci una email
          </a>
        </div>
      </div>
    </section>
  )
}

function ContactRow({
  icon,
  label,
  href,
}: {
  icon: React.ReactNode
  label: string
  href?: string
}) {
  const content = (
    <span className="flex items-center gap-3 text-sm text-foreground">
      <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-primary">
        {icon}
      </span>
      {label}
    </span>
  )
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block transition-opacity hover:opacity-75">
      {content}
    </a>
  ) : (
    <div>{content}</div>
  )
}
