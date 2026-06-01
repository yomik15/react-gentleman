import { styles } from "../../styles/styles"
import { useCartStore } from "../store/cartStore03"
// ─── Diagnóstico: muestra el estado global en tiempo real ─
export function StateInspector() {
  // const state = useStateCartCtx()
  const state = useCartStore((state) => state)
  return (
    <div style={styles.debug}>
      <strong>🔍 Estado global (via useStateCart):</strong>
      <pre style={styles.pre}>
        {JSON.stringify(state, null, 2)}
      </pre>
      <div style={styles.grid2}>
        <div style={styles.infoBox}>
          <strong>¿que hace zustand?</strong>
          <p>"llenar"</p>
        </div>
      </div>
    </div>
  )
}
