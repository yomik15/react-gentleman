export interface Product {
  id: number
  name: string
  price: number
  emoji: string
}

// Datos de ejemplo
export const Products: Product[] = [
  { id: 1, name: "Teclado Mecánico", price: 89, emoji: "⌨️" },
  { id: 2, name: "Hub USB-C", price: 45, emoji: "🔌" },
  { id: 3, name: "Webcam HD", price: 67, emoji: "📷" },
  { id: 4, name: "Lámpara de Escritorio", price: 34, emoji: "💡" },
]

export interface Item extends Product {
  qty: number
}
