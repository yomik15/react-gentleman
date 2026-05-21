import { useStateCartCtx } from "../contexts/contexts"
import { styles } from "../../styles/styles"
// ─── Diagnóstico: muestra el estado global en tiempo real ─
export function StateInspector() {
  const state = useStateCartCtx()
  return (
    <div style={styles.debug}>
      <strong>🔍 Estado global (via useStateCart):</strong>
      <pre style={styles.pre}>
        {JSON.stringify(state, null, 2)}
      </pre>
      <div style={styles.grid2}>
        <div style={styles.infoBox}>
          <strong>¿Por qué dos contextos?</strong>
          <p>
            Si ProductCard solo usa dispatch y pones ambos
            en un solo contexto, re-renderiza cada vez que
            el estado cambia — aunque no le importe. Con
            DispatchCartCtx separado, dispatch nunca cambia
            y ProductCard no re-renderiza.
          </p>
        </div>
        <div style={styles.infoBox}>
          <strong>¿Dónde está el límite?</strong>
          <strong>¿A quien les afecta realmente?</strong>
          <p>
            "Context re-renderiza TODOS los consumidores de
            CartStateCtx cuando state cambia" ¿Quiénes son
            consumidores de CartStateCtx? → Navbar ✅
            re-renderiza (correcto, muestra items.length) →
            CartSidebar ✅ re-renderiza (correcto, muestra
            la lista) → ProductCard ❌ NO re-renderiza —
            consume CartDispatchCtx, no CartStateCtx
            Entonces el límite aplica a Navbar y
            CartSidebar, no a ProductCard.
          </p>
          <p>
            Y agregas correctamente que React.memo en
            ProductCard es irrelevante para este análisis —
            ProductCard ya no re-renderiza porque no
            suscribe a CartStateCtx, no por el memo. El memo
            lo protegería si le pasaras props desde un padre
            que re-renderiza, pero en Stage 3 no recibe
            props de estado — todo viene del context.
          </p>
          <p>
            Navbar y CartSidebar son los candidatos a migrar
            a Zustand si el estado se actualiza muy
            frecuentemente — no ProductCard, que ya está
            aislado por el contexto separado
          </p>
        </div>
      </div>
    </div>
  )
}
