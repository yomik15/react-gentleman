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

  // render recreate dispatch function ?
  const dispatchRef = useRef(dispatch)

  useEffect(() => {
    console.log(
      "dispatch recreated new function?",
      dispatch !== dispatchRef.current,
    )
    dispatchRef.current = dispatch
  }, [dispatch])

  // funcion definida dentro componente que actualiza estados state's es inestable sin importa que envuelve una funcion estable dispatch() por tanto hace inestable tambien dispatch() envuelta (pierde su condicion estable y se recrea en renders)
  function trackedDispatch(action: Action) {
    // si no esta embebida(envuelta) esta funcion estable no recrea en cada render
    dispatch(action)
  }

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
    </div>
  )
}
