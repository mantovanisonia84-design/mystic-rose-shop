import {
  Gem,
  Coffee,
  Shirt,
  Gift,
  Sparkles,
  Palette,
  ShoppingBag,
  Cake,
  Scissors,
  Heart,
  Star,
  Flower,
  Crown,
  Brush,
  Package,
  Droplet,
  type LucideIcon,
} from 'lucide-react'

/** Icone disponibili per le categorie nel pannello admin */
export const ICONS: Record<string, LucideIcon> = {
  Gem,
  Coffee,
  Shirt,
  Gift,
  Sparkles,
  Palette,
  ShoppingBag,
  Cake,
  Scissors,
  Heart,
  Star,
  Flower,
  Crown,
  Brush,
  Package,
  Droplet,
}

export const ICON_NAMES = Object.keys(ICONS)

export function getIcon(name: string): LucideIcon {
  return ICONS[name] ?? Sparkles
}
