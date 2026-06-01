import { useEffect, memo } from "react"
import { styles } from "../../styles/styles"
import {
  useCartStore,
  type Product,
  add,
} from "../store/cartStore03.ts"

// interface Props {
//   // key: number
//   product: Product
//   dispatch: (action: Action) => void
// }
// export const ProductCard = memo(function ProductCard({
//   product,
//   dispatch,
// }: Props) {
export function ProductCard({
  //No recibe dispatch props, despacha acciones directamente
  product,
}: {
  product: Product
}) {
  // const dispatch = useDispatchCartCtx()
  // const add = useCartStore((state) => state.add)
  // const add = useCartStore((state) => state.actions.add)
  console.log(
    "ProductCard rendering could be include CartSidebar updates {...} updates ...",
  )

  useEffect(() => {
    console.log("ProductCard rendering by add ")
  }, [add])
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
        onClick={() => add(product)}
      >
        Agregar +
      </button>
    </div>
  )
}
