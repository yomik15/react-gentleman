import { styles } from "../../styles/styles"
import type { Item } from "../Stage1"

interface Props {
  items: Item[]
  onRemove: (id: number) => void
  onClear: () => void
}
export function CartSidebar({ items, onRemove, onClear }: Props) {
  const total = items.reduce((total, item) => total + item.price * item.qty, 0)

  console.log("CartSidebar rendering ...")
  return (
    <aside style={styles.sidebar}>
      <h3 style={styles.sidebarTitle}>Carrito ({items.length})</h3>
      {items.length === 0 && (
        <p style={styles.empty}>Vacio. Agrega productos</p>
      )}
      {items.map((item) => (
        <div key={item.id} style={styles.cartItem}>
          <span>
            {item.emoji}
            {item.name}
          </span>
          <span>x{item.qty}</span>
          <span>${item.price * item.qty}</span>
          <button style={styles.removeBtn} onClick={() => onRemove(item.id)}>
            ❌
          </button>
        </div>
      ))}

      {items.length > 0 && (
        <>
          <hr style={styles.divider} />
          <div style={styles.total}>
            Total: <strong>$ {total}</strong>
          </div>
          <button style={styles.clearBtn} onClick={onClear}>
            Limpiar carrito
          </button>
        </>
      )}
    </aside>
  )
}
