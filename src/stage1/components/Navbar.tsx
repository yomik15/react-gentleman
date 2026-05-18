import { styles } from "../../styles/styles.ts"
// Children Components receive all for props

// Problema: si Navbar tuviese 3 niveles mas arriba,
// necesitarias pasar qty por cada nivel intermedio
export function Navbar({ qty }: { qty: number }) {
  console.log("Navbar rendering ...")
  return (
    <nav style={styles.nav}>
      <div style={styles.navBrand}>〽Mi Tienda</div>
      {/* qty llega como prop desde App -- prop drilling */}
      <span style={styles.cartBadge}>🛒 {qty}</span>
    </nav>
  )
}
