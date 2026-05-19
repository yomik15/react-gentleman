import { useEffect, useRef, useState, useCallback } from "react"
import { styles } from "../styles/styles.ts"
import { Navbar, CartSidebar, ProductCard } from "./components"
export interface Product {
  id: number
  name: string
  price: number
  emoji: string
}

// ============================================================
//  STAGE 1 — useState
//  Cómo probar: importa este componente en App.jsx y úsalo
//  como <Stage1 />
//
//  QUÉ OBSERVAR:
//  ✅ El carrito funciona correctamente
//  ❌ LIMITACIÓN: pasa qty y addToCart como props
//     Si agregas un componente Navbar más arriba,
//     tendría que recibir qty como prop también
//     Eso es "prop drilling"
// ============================================================

// Datos de ejemplo
const Products: Product[] = [
  { id: 1, name: "Teclado Mecánico", price: 89, emoji: "⌨️" },
  { id: 2, name: "Hub USB-C", price: 45, emoji: "🔌" },
  { id: 3, name: "Webcam HD", price: 67, emoji: "📷" },
  { id: 4, name: "Lámpara de Escritorio", price: 34, emoji: "💡" },
]

export interface Item extends Product {
  qty: number
}
// COMPONENTE PRINCIPAL
// Todo el estado vive aqui y baja como props
export default function Stage1() {
  // Estado local - solo accesible aqui y en hijos via props
  const [items, setItems] = useState<Item[]>([])

  // Si la funcion addToCart nunca va cambiar podemos memoizar la funcion para evitar recrearse en cada render
  const addToCart = useCallback(function (product: Product) {
    setItems((prev) => {
      // const existing = prev.filter((item) => item.id === product.id)
      const existing = prev.find((item) => item.id === product.id)

      if (existing) {
        // === if(existing!==undefined){}
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }, [])

  const addToCartRef = useRef(addToCart)

  // render recreate all functions props again not equality reference persist
  useEffect(() => {
    // addToCart:render auto update ,
    console.log(
      "addToCart recreated new function ?",
      addToCart !== addToCartRef.current,
    )
    // addToCartRef:manual post render update
    addToCartRef.current = addToCart
  }, [addToCart])
  // Logica de agregar -  mezcla de UI y logica de negocio

  // Otros funciones Handler
  function removeFromCart(id: number) {
    return setItems((prev) => prev.filter((item) => item.id !== id))
    // return items.filter((item)=>item.id!==id)
  }

  function clearCart() {
    return setItems([])
  }

  return (
    <div style={styles.page}>
      {/* ⚠ qty tiene que bajar como prop */}
      <Navbar qty={items.reduce((sum, item) => sum + item.qty, 0)} />
      <div style={styles.main}>
        <div>
          <h2 style={styles.sectionTitle}>Productos</h2>
          <div style={styles.grid}>
            {Products.map((p) => (
              <ProductCard key={p.id} product={p} addToCart={addToCart} />
            ))}
          </div>
        </div>

        <CartSidebar
          items={items}
          onRemove={removeFromCart}
          onClear={clearCart}
        />
      </div>
      {/* Diagnostico visible en pantalla */}
      <div style={styles.debug}>
        <strong>🔍 Estado actual: (useState)</strong>
        <pre>{JSON.stringify(items, null, 2)}</pre>
        <p style={styles.warning}>
          ⚠ Prueba agregar un componente entre App y Navbar.Tendrias que pasar
          qty por cada nivel intermedio
        </p>
      </div>
    </div>
  )
}
