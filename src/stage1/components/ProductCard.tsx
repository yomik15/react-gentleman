import { useEffect, memo } from "react"
import { styles } from "../../styles/styles"
import type { Product } from "../Stage1"
interface Props {
  // key: number
  product: Product
  addToCart: (product: Product) => void
}
export const ProductCard = memo(function ProductCard({
  product,
  addToCart,
}: Props) {
  console.log(
    "ProductCard rendering could be include CartSidebar/Navbar setItem() updates ...",
  )

  useEffect(() => {
    console.log("ProductCard rendering by addToCart ")
  }, [addToCart])
  useEffect(() => {
    console.log("ProductCard rendering by product ")
  }, [product])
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
})
