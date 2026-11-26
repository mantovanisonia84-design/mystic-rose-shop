'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { CartItem, Category, Product, Settings, StoreData } from './types'
import { DEFAULT_DATA } from './default-data'

const DATA_KEY = 'mysticrose:data:v1'
const CART_KEY = 'mysticrose:cart:v1'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  ''

async function loadFromSupabase(): Promise<StoreData | null> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/store_data?id=eq.1&select=data`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
      cache: 'no-store',
    })
    if (!res.ok) return null
    const rows = await res.json()
    if (Array.isArray(rows) && rows.length > 0 && rows[0]?.data) {
      return rows[0].data as StoreData
    }
    return null
  } catch {
    return null
  }
}

async function saveToSupabase(next: StoreData): Promise<void> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/store_data?on_conflict=id`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        id: 1,
        data: next,
        updated_at: new Date().toISOString(),
      }),
    })
  } catch {
    // ignore network error
  }
}

type StoreContextValue = {
  isLoaded: boolean
  categories: Category[]
  products: Product[]
  settings: Settings
  saveProduct: (product: Product) => void
  deleteProduct: (id: string) => void
  saveCategory: (category: Category) => void
  deleteCategory: (id: string) => void
  saveSettings: (settings: Settings) => void
  resetAll: () => void
  cart: CartItem[]
  addToCart: (productId: string, qty?: number) => void
  removeFromCart: (productId: string) => void
  updateQty: (productId: string, qty: number) => void
  clearCart: () => void
  cartCount: number
  cartTotal: number
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [data, setData] = useState<StoreData>(DEFAULT_DATA)
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    let active = true
    async function init() {
      try {
        const rawCart = localStorage.getItem(CART_KEY)
        if (rawCart && active) setCart(JSON.parse(rawCart))
      } catch {}

      const remote = await loadFromSupabase()
      if (remote && active) {
        setData({
          categories: remote.categories ?? DEFAULT_DATA.categories,
          products: remote.products ?? DEFAULT_DATA.products,
          settings: { ...DEFAULT_DATA.settings, ...(remote.settings ?? {}) },
        })
        try {
          localStorage.setItem(DATA_KEY, JSON.stringify(remote))
        } catch {}
      } else {
        try {
          const rawData = localStorage.getItem(DATA_KEY)
          if (rawData && active) {
            const parsed = JSON.parse(rawData)
            setData({
              categories: parsed.categories ?? DEFAULT_DATA.categories,
              products: parsed.products ?? DEFAULT_DATA.products,
              settings: { ...DEFAULT_DATA.settings, ...(parsed.settings ?? {}) },
            })
          }
        } catch {}
      }
      if (active) setIsLoaded(true)
    }
    init()
    return () => {
      active = false
    }
  }, [])

  const persistData = useCallback((updater: (prev: StoreData) => StoreData) => {
    setData((prev) => {
      const next = updater(prev)
      try {
        localStorage.setItem(DATA_KEY, JSON.stringify(next))
      } catch {}
      void saveToSupabase(next)
      return next
    })
  }, [])

  const persistCart = useCallback((updater: (prev: CartItem[]) => CartItem[]) => {
    setCart((prev) => {
      const next = updater(prev)
      try {
        localStorage.setItem(CART_KEY, JSON.stringify(next))
      } catch {}
      return next
    })
  }, [])

  const saveProduct = useCallback(
    (product: Product) => {
      persistData((prev) => {
        const exists = prev.products.some((p) => p.id === product.id)
        const products = exists
          ? prev.products.map((p) => (p.id === product.id ? product : p))
          : [product, ...prev.products]
        return { ...prev, products }
      })
    },
    [persistData]
  )

  const deleteProduct = useCallback(
    (id: string) => {
      persistData((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== id),
      }))
    },
    [persistData]
  )

  const saveCategory = useCallback(
    (category: Category) => {
      persistData((prev) => {
        const exists = prev.categories.some((c) => c.id === category.id)
        const categories = exists
          ? prev.categories.map((c) => (c.id === category.id ? category : c))
          : [...prev.categories, category]
        return { ...prev, categories }
      })
    },
    [persistData]
  )

  const deleteCategory = useCallback(
    (id: string) => {
      persistData((prev) => ({
        ...prev,
        categories: prev.categories.filter((c) => c.id !== id),
      }))
    },
    [persistData]
  )

  const saveSettings = useCallback(
    (settings: Settings) => {
      persistData((prev) => ({ ...prev, settings }))
    },
    [persistData]
  )

  const resetAll = useCallback(() => {
    persistData(() => DEFAULT_DATA)
  }, [persistData])

  const addToCart = useCallback(
    (productId: string, qty = 1) => {
      persistCart((prev) => {
        const found = prev.find((item) => item.productId === productId)
        if (found) {
          return prev.map((item) =>
            item.productId === productId ? { ...item, qty: item.qty + qty } : item
          )
        }
        return [...prev, { productId, qty }]
      })
    },
    [persistCart]
  )

  const removeFromCart = useCallback(
    (productId: string) => {
      persistCart((prev) => prev.filter((item) => item.productId !== productId))
    },
    [persistCart]
  )

  const updateQty = useCallback(
    (productId: string, qty: number) => {
      if (qty <= 0) {
        removeFromCart(productId)
        return
      }
      persistCart((prev) =>
        prev.map((item) => (item.productId === productId ? { ...item, qty } : item))
      )
    },
    [persistCart, removeFromCart]
  )

  const clearCart = useCallback(() => {
    persistCart(() => [])
  }, [persistCart])

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.qty, 0),
    [cart]
  )

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const prod = data.products.find((p) => p.id === item.productId)
      return acc + (prod ? prod.price * item.qty : 0)
    }, 0)
  }, [cart, data.products])

  const value: StoreContextValue = {
    isLoaded,
    categories: data.categories,
    products: data.products,
    settings: data.settings,
    saveProduct,
    deleteProduct,
    saveCategory,
    deleteCategory,
    saveSettings,
    resetAll,
    cart,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    cartCount,
    cartTotal,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore deve essere usato dentro StoreProvider')
  return ctx
}
