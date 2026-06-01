import { styles } from "../../styles/styles.ts"
// import { useCartStore } from "../store/cartStore02.ts"
import { useCartStore } from "../store/cartStore03.ts"
// Children Components receive all for props

// export function Navbar({ qty }: { qty: number }) {
// No recibe state(qty(items)) props consume ctx directamente
export function Navbar() {
  // const { items } = useStateCartCtx()
  const items = useCartStore((state) => state.items)
  console.log("Navbar rendering ...")

  const qty = items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <nav style={styles.nav}>
      <div style={styles.navBrand}>〽Mi Tienda</div>
      {/* qty llega como prop desde App -- prop drilling */}
      <span style={styles.cartBadge}>🛒 {qty}</span>
    </nav>
  )
}
