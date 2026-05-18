import { styles } from "../../styles/styles"
import type { Product } from "../Stage1"
interface Props {
  // key: number
  product: Product
  addToCart: (product: Product) => void
}
export function ProductCard({ product, addToCart }: Props) {
  console.log("ProductCard rendering ...")
  return (
    <div style={styles.card}>
      <span style={{ fontSize: 32 }}>{product.emoji}</span>
      <p style={styles.cardName}>{product.name}</p>
      <p style={styles.cardPrice}>$ {product.price}</p>
      {/* addToCart llega como prop drilling in */}
      <button style={styles.btn} onClick={() => addToCart(product)}>
        Agregar +
      </button>
    </div>
  )
}
