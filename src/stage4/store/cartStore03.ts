import { create } from "zustand"

export type Product = {
  id: number
  name: string
  emoji: string
  price: number
}

export type Item = Product & {
  qty: number
}

// Datos de ejemplo
export const Products: Product[] = [
  {
    id: 1,
    name: "Teclado Mecánico",
    price: 89,
    emoji: "⌨️",
  },
  { id: 2, name: "Hub USB-C", price: 45, emoji: "🔌" },
  { id: 3, name: "Webcam HD", price: 67, emoji: "📷" },
  {
    id: 4,
    name: "Lámpara de Escritorio",
    price: 34,
    emoji: "💡",
  },
]

type CartState = {
  items: Item[]
}

export const useCartStore = create<CartState>(() => ({
  items: [],
}))

export function add(product: Product) {
  useCartStore.setState((state) => {
    const existing = state.items.find(
      (i) => i.id === product.id,
    )
    // override items[] in ... state copy (state inmutable)
    return {
      // ...state,  {items,add} keys 1er nivel no anidadas {cart: {item,product},...} 2do nivel+
      items: existing
        ? state.items.map((i) =>
            i.id === product.id
              ? { ...i, qty: i.qty + 1 }
              : i,
          )
        : [...state.items, { ...product, qty: 1 }],
    }
  })
}
export function rest(id: number) {
  useCartStore.setState((state) => {
    const item = state.items.find((i) => i.id === id)
    if (!item || item.qty <= 1) {
      return {
        // ...state, {items,add,...} 1er nivel props no {cart {items,product},...}
        items: state.items.filter((i) => i.id !== id),
      }
    }
    return {
      // ...state,
      items: state.items.map((i) =>
        i.id === id ? { ...i, qty: i.qty - 1 } : i,
      ),
    }
  })
}
export function remove(id: number) {
  useCartStore.setState((state) => ({
    // ...state, // {items,...} 1er nivel no anidados {cart:{items,product},...}
    items: state.items.filter((i) => i.id !== id),
  }))
}
export function clear() {
  useCartStore.setState({ items: [] })
}
