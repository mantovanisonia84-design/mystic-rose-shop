'use client'

import { useState } from 'react'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useStore } from '@/lib/store'
import { formatPrice } from '@/lib/format'
import { Drawer } from './overlay'
import { CheckoutDialog } from './checkout-dialog'

export function CartSheet({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { cart, products, updateQty, removeFromCart, cartTotal } = useStore()
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const items = cart
    .map((item) => ({ item, product: products.find((p) => p.id === item.productId) }))
    .filter((x) => x.product)

  return (
    <>
      <Drawer
        open={open}
        onClose={onClose}
        title="Il tuo carrello"
        footer={
          items.length > 0 ? (
            <div className="space-y-3">
              <div className="flex justify-between text-base font-semibold text-foreground">
                <span>Totale</span>
                <span className="tabular-nums">{formatPrice(cartTotal)}</span>
              </div>
              {cartTotal === 0 && (
                <p className="text-xs text-muted-foreground">
                  Il carrello contiene articoli su richiesta: il prezzo verrà definito con un preventivo.
                </p>
              )}
              <button
                onClick={() => setCheckoutOpen(true)}
                className="w-full rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Procedi all&apos;ordine
              </button>
            </div>
          ) : null
        }
      >
        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <ShoppingBag className="size-12 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">Il tuo carrello è vuoto.</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {items.map(({ item, product }) => (
              <li key={item.productId} className="flex gap-3">
                <img
                  src={product!.image || '/placeholder.svg'}
                  alt={product!.name}
                  className="size-20 flex-shrink-0 rounded-lg object-cover"
                />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-tight text-foreground">{product!.name}</p>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-muted-foreground transition-colors hover:text-destructive"
                      aria-label={`Rimuovi ${product!.name}`}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                  <p className="mt-0.5 text-sm text-primary">
                    {product!.onRequest ? 'Su richiesta' : formatPrice(product!.price)}
                  </p>
                  <div className="mt-auto flex items-center gap-2 pt-2">
                    <button
                      onClick={() => updateQty(item.productId, item.qty - 1)}
                      className="flex size-7 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
                      aria-label="Diminuisci quantità"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm tabular-nums">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.productId, item.qty + 1)}
                      className="flex size-7 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
                      aria-label="Aumenta quantità"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Drawer>
      <CheckoutDialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  )
}
