import { styles } from "../styles/styles.ts"
import {
  Navbar,
  CartSidebar,
  ProductCard,
  StateInspector,
} from "./components/index.ts"

import { Products, type Item } from "./store/cartStore03.ts"

export default function Stage4() {
  console.log(
    "Stage4/App(Padre) NO re-renderiza (no consumen ningún contexto/estados)",
  )
  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.main}>
        <div>
          <h2 style={styles.sectionTitle}>Productos</h2>
          <div style={styles.grid}>
            {Products.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                // dispatch={trackedDispatch}
              />
            ))}
          </div>
        </div>

        <CartSidebar
        // items={state.items}
        // dispatch={trackedDispatch}
        />
      </div>
      <StateInspector />
    </div>
  )
}
