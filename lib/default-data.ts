import type { StoreData } from './types'

export const DEFAULT_DATA: StoreData = {
  settings: {
    shopName: 'Mystic Rose',
    tagline: 'Gioielli & creazioni artigianali',
    heroTitle: 'Creazioni fatte a mano, uniche come te',
    heroSubtitle:
      'Gioielli, personalizzazioni creative e regali su misura. Ogni pezzo nasce con cura, passione e un tocco di magia.',
    heroImage: '/images/hero.png',
    aboutText:
      'Mystic Rose nasce dalla passione per il fatto a mano. Realizziamo gioielli, tazze e maglie personalizzate, bomboniere, creazioni in resina, stampe, borse dipinte a mano, torte scenografiche e prodotti per capelli. Ogni creazione è pensata e personalizzabile secondo i tuoi desideri.',
    whatsapp: '393000000000',
    email: 'info@mysticrose.it',
    phone: '+39 300 000 0000',
    instagram: 'mystic.rose',
    address: 'Italia',
    iban: 'IT00 A000 0000 0000 0000 0000 000',
    ibanHolder: 'Mystic Rose',
    postepay: '0000 0000 0000 0000',
    codFee: 4.5,
  },
  categories: [
    { id: 'gioielli', name: 'Gioielli', icon: 'Gem' },
    { id: 'tazze', name: 'Tazze', icon: 'Coffee' },
    { id: 'maglie', name: 'Maglie', icon: 'Shirt' },
    { id: 'bomboniere', name: 'Bomboniere', icon: 'Gift' },
    { id: 'resina', name: 'Resina', icon: 'Sparkles' },
    { id: 'stampe', name: 'Stampe', icon: 'Palette' },
    { id: 'borse', name: 'Borse dipinte', icon: 'ShoppingBag' },
    { id: 'torte', name: 'Torte scenografiche', icon: 'Cake' },
    { id: 'capelli', name: 'Prodotti capelli', icon: 'Droplet' },
  ],
  products: [
    {
      id: 'p-gioielli-1',
      name: 'Collana Rosa Dorata',
      description:
        'Collana artigianale con ciondolo a forma di rosa, placcata oro. Personalizzabile con incisione.',
      price: 29.9,
      image: '/images/gioielli.png',
      categoryId: 'gioielli',
      featured: true,
      onRequest: false,
    },
    {
      id: 'p-tazze-1',
      name: 'Tazza Personalizzata',
      description:
        'Tazza in ceramica con nome e design a scelta. Perfetta come regalo unico.',
      price: 14.9,
      image: '/images/tazza.png',
      categoryId: 'tazze',
      featured: true,
      onRequest: false,
    },
    {
      id: 'p-resina-1',
      name: 'Set Resina con Fiori',
      description:
        'Portachiavi e sottobicchieri in resina con fiori essiccati e foglia oro.',
      price: 19.9,
      image: '/images/resina.png',
      categoryId: 'resina',
      featured: true,
      onRequest: false,
    },
    {
      id: 'p-maglie-1',
      name: 'Maglia Stampata Custom',
      description:
        'T-shirt in cotone con stampa personalizzata: frase, foto o design creativo.',
      price: 22.0,
      image: '/images/maglia.png',
      categoryId: 'maglie',
      featured: false,
      onRequest: false,
    },
    {
      id: 'p-borse-1',
      name: 'Borsa Dipinta a Mano',
      description:
        'Tote bag in tela dipinta a mano con motivi floreali. Ogni pezzo è unico.',
      price: 27.5,
      image: '/images/borsa.png',
      categoryId: 'borse',
      featured: true,
      onRequest: false,
    },
    {
      id: 'p-torte-1',
      name: 'Torta Scenografica',
      description:
        'Torta decorata su misura per eventi e ricorrenze. Prezzo su preventivo in base al progetto.',
      price: 0,
      image: '/images/torta.png',
      categoryId: 'torte',
      featured: true,
      onRequest: true,
    },
    {
      id: 'p-bomboniere-1',
      name: 'Bomboniera Artigianale',
      description:
        'Bomboniere fatte a mano con pizzo, fiori secchi e charm in ceramica. Su richiesta.',
      price: 6.5,
      image: '/images/bomboniera.png',
      categoryId: 'bomboniere',
      featured: false,
      onRequest: false,
    },
  ],
}
