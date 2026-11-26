export type Category = {
  id: string
  name: string
  /** nome icona lucide, vedi lib/icons.ts */
  icon: string
}

export type Product = {
  id: string
  name: string
  description: string
  /** prezzo in euro */
  price: number
  /** url pubblico oppure data URL (base64) caricato dall'admin */
  image: string
  categoryId: string
  featured: boolean
  /** prodotto su richiesta / preventivo: nasconde il prezzo fisso */
  onRequest: boolean
}

export type Settings = {
  shopName: string
  tagline: string
  heroTitle: string
  heroSubtitle: string
  heroImage: string
  aboutText: string
  whatsapp: string
  email: string
  phone: string
  instagram: string
  address: string
  /** dati per pagamento tramite bonifico bancario */
  iban: string
  ibanHolder: string
  /** numero / intestatario carta Postepay */
  postepay: string
  /** supplemento in euro per pagamento in contrassegno */
  codFee: number
}

export type CartItem = {
  productId: string
  qty: number
}

export type StoreData = {
  categories: Category[]
  products: Product[]
  settings: Settings
}
