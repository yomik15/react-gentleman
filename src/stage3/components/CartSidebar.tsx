import { styles } from "../../styles/styles"
import type { Action } from "../reducers/types/reducer-types"
import type { Item } from "../data-types/products.ts"
import {
  useDispatchCartCtx,
  useStateCartCtx,
} from "../contexts/contexts.tsx"

// interface Props {
//   items: Item[]
//   dispatch: (action: Action) => void
//   //   onRemove: (id: number) => void
//   //   onClear: () => void
// }
// export function CartSidebar({ items, dispatch }: Props) {
export function CartSidebar() {
  // No recibe state,dispatch props consume state y despacha acciones directamente
  const { items } = useStateCartCtx()

  const dispatch = useDispatchCartCtx()

  const total = items.reduce(
    (total, item) => total + item.price * item.qty,
    0,
  )

  console.log("CartSidebar rendering ...")
  return (
    <aside style={styles.sidebar}>
      <h3 style={styles.sidebarTitle}>
        Carrito ({items.length})
      </h3>
      {items.length === 0 && (
        <p style={styles.empty}>Vacio. Agrega productos</p>
      )}
      {items.map((item) => (
        <div key={item.id} style={styles.cartItem}>
          <span>
            {item.emoji}
            {item.name}
          </span>
          <span>${item.price * item.qty}</span>
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              gap: 4,
              alignItems: "center",
            }}
          >
            <button
              style={styles.qtyBtn}
              onClick={() =>
                dispatch({ type: "REST", id: item.id })
              }
            >
              ➖
            </button>
            <span>x{item.qty}</span>
            <button
              style={styles.qtyBtn}
              onClick={() =>
                dispatch({ type: "ADD", product: item })
              }
            >
              ➕
            </button>
            <button
              style={styles.removeBtn}
              onClick={() =>
                dispatch({ type: "REMOVE", id: item.id })
              }
            >
              ❌
            </button>
          </div>
        </div>
      ))}

      {items.length > 0 && (
        <>
          <hr style={styles.divider} />
          <div style={styles.total}>
            Total: <strong>$ {total}</strong>
          </div>
          <button
            style={styles.clearBtn}
            onClick={() => dispatch({ type: "CLEAR" })}
          >
            Limpiar carrito
          </button>
        </>
      )}
    </aside>
  )
}
