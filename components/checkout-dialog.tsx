'use client'

import { useMemo, useState } from 'react'
import { MessageCircle, Mail, CheckCircle2, Landmark, CreditCard, Truck } from 'lucide-react'
import { useStore } from '@/lib/store'
import { formatPrice } from '@/lib/format'
import { Modal } from './overlay'

type PaymentMethod = 'bonifico' | 'postepay' | 'contrassegno'

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  bonifico: 'Bonifico bancario',
  postepay: 'Ricarica Postepay',
  contrassegno: 'Contrassegno (alla consegna)',
}

export function CheckoutDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { cart, products, settings, cartTotal, clearCart } = useStore()
  const [form, setForm] = useState({ name: '', email: '', address: '', note: '' })
  const [payment, setPayment] = useState<PaymentMethod>('bonifico')
  const [sent, setSent] = useState(false)

  const lines = useMemo(() => {
    return cart.map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return { item, product }
    })
  }, [cart, products])

  const codFee = payment === 'contrassegno' && cartTotal > 0 ? settings.codFee : 0
  const finalTotal = cartTotal + codFee

  const orderText = useMemo(() => {
    const rows = lines
      .map(({ item, product }) => {
        if (!product) return ''
        const price = product.onRequest
          ? 'su richiesta'
          : formatPrice(product.price * item.qty)
        return `• ${product.name} x${item.qty} — ${price}`
      })
      .filter(Boolean)
      .join('\n')
    const totalLines = cartTotal > 0
      ? [
          `\nSubtotale: ${formatPrice(cartTotal)}`,
          codFee > 0 ? `Supplemento contrassegno: ${formatPrice(codFee)}` : '',
          `Totale: ${formatPrice(finalTotal)}`,
        ]
          .filter(Boolean)
          .join('\n')
      : ''
    const payLine = `\nPagamento: ${PAYMENT_LABELS[payment]}`
    const customer = [
      form.name && `Nome: ${form.name}`,
      form.email && `Email: ${form.email}`,
      form.address && `Indirizzo: ${form.address}`,
      form.note && `Note: ${form.note}`,
    ]
      .filter(Boolean)
      .join('\n')
    return `Nuovo ordine da ${settings.shopName}:\n\n${rows}${totalLines}${payLine}\n\n${customer}`.trim()
  }, [lines, cartTotal, codFee, finalTotal, payment, form, settings.shopName])

  const waLink = `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(orderText)}`
  const mailLink = `mailto:${settings.email}?subject=${encodeURIComponent(
    `Ordine da ${settings.shopName}`,
  )}&body=${encodeURIComponent(orderText)}`

  function handleSend(kind: 'wa' | 'mail') {
    window.open(kind === 'wa' ? waLink : mailLink, '_blank')
    setSent(true)
  }

  function handleClose() {
    setSent(false)
    onClose()
  }

  return (
    <Modal open={open} onClose={handleClose} title="Completa l'ordine" wide>
      {sent ? (
        <div className="flex flex-col items-center gap-4 py-8 text-center">
          <CheckCircle2 className="size-14 text-primary" />
          <h3 className="font-serif text-2xl text-foreground">Ordine inviato!</h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            Ti abbiamo aperto il messaggio con il riepilogo. Ti risponderemo al più presto per
            confermare disponibilità, personalizzazioni e modalità di pagamento.
          </p>
          <button
            onClick={() => {
              clearCart()
              handleClose()
            }}
            className="mt-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Svuota carrello e chiudi
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          <div className="rounded-lg bg-muted/60 p-4">
            <h3 className="mb-2 text-sm font-semibold text-foreground">Riepilogo</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {lines.map(({ item, product }) =>
                product ? (
                  <li key={item.productId} className="flex justify-between gap-4">
                    <span>
                      {product.name} <span className="text-xs">x{item.qty}</span>
                    </span>
                    <span className="tabular-nums">
                      {product.onRequest ? 'Su richiesta' : formatPrice(product.price * item.qty)}
                    </span>
                  </li>
                ) : null,
              )}
            </ul>
            {cartTotal > 0 && (
              <div className="mt-3 space-y-1 border-t border-border pt-3 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotale</span>
                  <span className="tabular-nums">{formatPrice(cartTotal)}</span>
                </div>
                {codFee > 0 && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>Supplemento contrassegno</span>
                    <span className="tabular-nums">+{formatPrice(codFee)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-1 font-semibold text-foreground">
                  <span>Totale</span>
                  <span className="tabular-nums">{formatPrice(finalTotal)}</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">Metodo di pagamento</span>
            <div className="grid gap-2 sm:grid-cols-3">
              <PaymentOption
                active={payment === 'bonifico'}
                onClick={() => setPayment('bonifico')}
                icon={<Landmark className="size-4" />}
                label="Bonifico"
              />
              <PaymentOption
                active={payment === 'postepay'}
                onClick={() => setPayment('postepay')}
                icon={<CreditCard className="size-4" />}
                label="Postepay"
              />
              <PaymentOption
                active={payment === 'contrassegno'}
                onClick={() => setPayment('contrassegno')}
                icon={<Truck className="size-4" />}
                label="Contrassegno"
              />
            </div>
            {payment === 'bonifico' && (
              <div className="rounded-lg border border-border bg-background p-3 text-sm text-muted-foreground">
                <p>Effettua un bonifico intestato a <span className="font-medium text-foreground">{settings.ibanHolder}</span></p>
                <p className="mt-1">IBAN: <span className="font-medium text-foreground">{settings.iban}</span></p>
                <p className="mt-1 text-xs">Indica il tuo nome nella causale. Spediamo alla ricezione del pagamento.</p>
              </div>
            )}
            {payment === 'postepay' && (
              <div className="rounded-lg border border-border bg-background p-3 text-sm text-muted-foreground">
                <p>Ricarica la Postepay intestata a <span className="font-medium text-foreground">{settings.ibanHolder}</span></p>
                <p className="mt-1">Numero carta: <span className="font-medium text-foreground">{settings.postepay}</span></p>
                <p className="mt-1 text-xs">Inviaci la ricevuta della ricarica per confermare l&apos;ordine.</p>
              </div>
            )}
            {payment === 'contrassegno' && (
              <div className="rounded-lg border border-border bg-background p-3 text-sm text-muted-foreground">
                <p>Paghi in contanti al corriere alla consegna.</p>
                <p className="mt-1 text-xs">
                  Al totale viene aggiunto un supplemento di{' '}
                  <span className="font-medium text-foreground">{formatPrice(settings.codFee)}</span> per il servizio.
                </p>
              </div>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Nome e cognome" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          </div>
          <Field label="Indirizzo di spedizione" value={form.address} onChange={(v) => setForm({ ...form, address: v })} />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Note / personalizzazioni</label>
            <textarea
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              rows={3}
              className="resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/30"
              placeholder="Es. incisione, colori, data evento..."
            />
          </div>

          <p className="text-xs text-muted-foreground">
            Invia l&apos;ordine tramite WhatsApp o Email con il metodo di pagamento scelto: confermeremo
            disponibilità e i dettagli finali.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              onClick={() => handleSend('wa')}
              disabled={cart.length === 0}
              className="flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <MessageCircle className="size-4" /> Ordina su WhatsApp
            </button>
            <button
              onClick={() => handleSend('mail')}
              disabled={cart.length === 0}
              className="flex items-center justify-center gap-2 rounded-full border border-primary px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10 disabled:opacity-50"
            >
              <Mail className="size-4" /> Ordina via Email
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}

function PaymentOption({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
        active
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-border bg-background text-muted-foreground hover:border-primary/50'
      }`}
    >
      {icon} {label}
    </button>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/30"
      />
    </div>
  )
}
