import { styles } from "../../styles/styles"
import { useCartStore } from "../store/cartStore01.ts"

export function CartSidebar() {
  const items = useCartStore((state) => state.items)
  const add = useCartStore((state) => state.add)
  const rest = useCartStore((state) => state.rest)
  const remove = useCartStore((state) => state.remove)
  const clear = useCartStore((state) => state.clear)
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

  // const total = items.reduce(
  //   (total, item) => total + item.price * item.qty,
  //   0,
  // )

  const total = 9999999999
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
