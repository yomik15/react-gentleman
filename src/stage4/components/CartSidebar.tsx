import { styles } from "../../styles/styles"
// import { useCartStore } from "../store/cartStore02.ts"
import {
  useCartStore,
  add,
  rest,
  remove,
  clear,
} from "../store/cartStore03.ts"
import { useShallow } from "zustand/shallow"

// interface Props {
//   items: Item[]
//   dispatch: (action: Action) => void
//   //   onRemove: (id: number) => void
//   //   onClear: () => void
// }
// export function CartSidebar({ items, dispatch }: Props) {
export function CartSidebar() {
  // No recibe state,dispatch props consume state y despacha acciones directamente
  // const { items } = useStateCartCtx()
  const items = useCartStore((state) => state.items)

  // const dispatch = useDispatchCartCtx()
  // const { add, rest, remove, clear } = useCartStore(
  //   // useShallow compara las propiedades del objeto en lugar de la referencia completa
  //   // prevent loop for reference {} udpate re-renders
  //   useShallow((state) => ({
  //     add: state.add,
  //     rest: state.rest,
  //     remove: state.remove,
  //     clear: state.clear,
  //   })),
  // )

  // const { add, rest, remove, clear } = useCartStore(
  //   (state) => state.actions,
  // )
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
              onClick={() => rest(item.id)}
            >
              ➖
            </button>
            <span>x{item.qty}</span>
            <button
              style={styles.qtyBtn}
              onClick={() => add(item)}
            >
              ➕
            </button>
            <button
              style={styles.removeBtn}
              onClick={() => remove(item.id)}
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
            onClick={() => clear()}
          >
            Limpiar carrito
          </button>
        </>
      )}
    </aside>
  )
}
