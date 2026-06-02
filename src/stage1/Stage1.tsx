import { styles } from "../styles/styles.ts"
import {
  Navbar,
  CartSidebar,
  ProductCard,
  StateInspector,
} from "./components/index.ts"

import { Products } from "./store/cartStore01.ts"

export default function Stage1() {
  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.main}>
        <div>
          <h2 style={styles.sectionTitle}>Productos</h2>
          <div style={styles.grid}>
            {Products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        <CartSidebar />
      </div>
      {/* <StateInspector /> */}
    </div>
  )
}
