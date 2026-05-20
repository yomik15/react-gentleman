import {
  useEffect,
  useRef,
  useReducer,
  useCallback,
} from "react"
import { styles } from "../styles/styles.ts"
import {
  Navbar,
  CartSidebar,
  ProductCard,
  ActionLog,
} from "./components"
import {
  Products,
  type Item,
} from "./data-types/products.ts"

import { type Action } from "./reducers/types/reducer-types.ts"
import { cartReducer } from "./reducers/cartReducer.ts"

// ============================================================
//  STAGE 2 — useReducer
//  QUÉ CAMBIA vs Stage 1:
//  ✅ Lógica centralizada en cartReducer (sin setItems sueltos)
//  ✅ Acciones explícitas: ADD / REMOVE / DEC / CLEAR
//  ✅ Más fácil de testear (reducer es una función pura)
//  ❌ LIMITACIÓN: state y dispatch siguen siendo locales
//     Navbar, ProductCard y CartSidebar siguen recibiendo props
//     El prop drilling no desapareció
//
//  EJERCICIO: abre DevTools → React DevTools
//  Observa que dispatch es estable entre renders
// ============================================================

// COMPONENTE PRINCIPAL
// centraliza el manejo de estados con acciones explicitas pero props siguen bajando a hijos
export default function Stage2() {
  // useReducer centraliza el manejo de estados/acciones
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
  })

  // Wrapper para loguear acciones y probar el diagnóstico
  const [actionLog, dispatchActionLog] = useReducer(
    (log, action): Action[] => [...log, action],
    [],
  )

  // render recreate dispatch function ?
  const dispatchRef = useRef(dispatch)

  useEffect(() => {
    console.log(
      "dispatch recreated new function?",
      dispatch !== dispatchRef.current,
    )
    dispatchRef.current = dispatch
  }, [dispatch])

  // useCallback transforma funcion inestable como dependiente de closure dispatch estable(viene de ⬆ scope const[..,dispatch]=useReducer()) y se convierte en estable
  const trackedDispatch = useCallback(
    function (action: Action) {
      dispatch(action)
      dispatchActionLog(action)
    },
    [dispatch, dispatchActionLog], // dispatch es estable → misma garantía que [] pero sin mentirle al linter
  )

  return (
    <div style={styles.page}>
      {/* ⚠ qty tiene que bajar como prop */}
      <Navbar
        qty={state.items.reduce(
          (sum, item) => sum + item.qty,
          0,
        )}
      />
      <div style={styles.main}>
        <div>
          <h2 style={styles.sectionTitle}>Productos</h2>
          <div style={styles.grid}>
            {Products.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                dispatch={trackedDispatch}
              />
            ))}
          </div>
        </div>

        <CartSidebar
          items={state.items}
          dispatch={trackedDispatch}
          // onRemove={removeFromCart}
          // onClear={clearCart}
        />
      </div>

      <ActionLog log={actionLog} />
    </div>
  )
}
