'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { useStore } from '@/lib/store'
import type { Settings } from '@/lib/types'
import { ImageUpload } from './image-upload'

export function AdminSettings() {
  const { settings, saveSettings } = useStore()
  const [draft, setDraft] = useState<Settings>(settings)
  const [saved, setSaved] = useState(false)

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setDraft((d) => ({ ...d, [key]: value }))
    setSaved(false)
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        saveSettings(draft)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
      }}
      className="flex flex-col gap-6"
    >
      <Section title="Negozio">
        <Text label="Nome negozio" value={draft.shopName} onChange={(v) => update('shopName', v)} />
        <Text label="Slogan" value={draft.tagline} onChange={(v) => update('tagline', v)} />
      </Section>

      <Section title="Sezione hero (home)">
        <Text label="Titolo" value={draft.heroTitle} onChange={(v) => update('heroTitle', v)} />
        <Area label="Sottotitolo" value={draft.heroSubtitle} onChange={(v) => update('heroSubtitle', v)} />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Immagine hero</label>
          <ImageUpload value={draft.heroImage} onChange={(v) => update('heroImage', v)} />
        </div>
      </Section>

      <Section title="Chi siamo">
        <Area label="Testo descrittivo" value={draft.aboutText} onChange={(v) => update('aboutText', v)} />
      </Section>

      <Section title="Contatti">
        <div className="grid gap-4 sm:grid-cols-2">
          <Text label="WhatsApp (con prefisso, es. 39...)" value={draft.whatsapp} onChange={(v) => update('whatsapp', v)} />
          <Text label="Telefono" value={draft.phone} onChange={(v) => update('phone', v)} />
          <Text label="Email" value={draft.email} onChange={(v) => update('email', v)} />
          <Text label="Instagram (senza @)" value={draft.instagram} onChange={(v) => update('instagram', v)} />
          <Text label="Indirizzo / zona" value={draft.address} onChange={(v) => update('address', v)} />
        </div>
      </Section>

      <Section title="Pagamenti">
        <div className="grid gap-4 sm:grid-cols-2">
          <Text label="IBAN (bonifico)" value={draft.iban} onChange={(v) => update('iban', v)} />
          <Text label="Intestatario IBAN" value={draft.ibanHolder} onChange={(v) => update('ibanHolder', v)} />
          <Text label="Numero Postepay" value={draft.postepay} onChange={(v) => update('postepay', v)} />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Supplemento contrassegno (€)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={draft.codFee}
              onChange={(e) => update('codFee', Number.parseFloat(e.target.value) || 0)}
              className="rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
            />
          </div>
        </div>
      </Section>

      <div className="sticky bottom-4 flex items-center justify-end gap-3">
        {saved && (
          <span className="flex items-center gap-1.5 text-sm text-primary">
            <Check className="size-4" /> Salvato
          </span>
        )}
        <button
          type="submit"
          className="rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow-lg transition-opacity hover:opacity-90"
        >
          Salva impostazioni
        </button>
      </div>
    </form>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="mb-4 font-serif text-lg text-foreground">{title}</h3>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  )
}

function Text({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
      />
    </div>
  )
}

function Area({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        className="resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
      />
    </div>
  )
}
