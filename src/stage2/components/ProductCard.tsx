import { useEffect, memo } from "react"
import { styles } from "../../styles/styles"
import type { Product } from "../data-types/products.ts"
import type { Action } from "../reducers/types/reducer-types.ts"
interface Props {
  // key: number
  product: Product
  dispatch: (action: Action) => void
}
export const ProductCard = memo(function ProductCard({
  product,
  dispatch,
}: Props) {
  console.log(
    "ProductCard rendering could be include CartSidebar updates {...state,items:...} updates ...",
  )

  useEffect(() => {
    console.log("ProductCard rendering by dispatch ")
  }, [dispatch])
  useEffect(() => {
    console.log("ProductCard rendering by product ")
  }, [product])
  return (
    <div style={styles.card}>
      <span style={{ fontSize: 32 }}>{product.emoji}</span>
      <p style={styles.cardName}>{product.name}</p>
      <p style={styles.cardPrice}>$ {product.price}</p>
      {/* addToCart llega como prop drilling in */}
      <button
        style={styles.btn}
        onClick={() => dispatch({ type: "ADD", product })}
      >
        Agregar +
      </button>
    </div>
  )
})
