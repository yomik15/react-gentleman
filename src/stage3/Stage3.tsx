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
  StateInspector,
} from "./components/index.ts"
import {
  Products,
  type Item,
} from "./data-types/products.ts"

import { type Action } from "./reducers/types/reducer-types.ts"
import { cartReducer } from "./reducers/cartReducer.ts"

import { CartProvider } from "./contexts/contexts.tsx"

// Solo el Provider y el arbol de componentes
export default function Stage3() {
  // // useReducer centraliza el manejo de estados/acciones
  // const [state, dispatch] = useReducer(cartReducer, {
  //   items: [],
  // })
  //
  // // Wrapper para loguear acciones y probar el diagnóstico
  // const [actionLog, dispatchActionLog] = useReducer(
  //   (log, action): Action[] => [...log, action],
  //   [],
  // )
  //
  // // render recreate dispatch function ?
  // const dispatchRef = useRef(dispatch)
  //
  // useEffect(() => {
  //   console.log(
  //     "dispatch recreated new function?",
  //     dispatch !== dispatchRef.current,
  //   )
  //   dispatchRef.current = dispatch
  // }, [dispatch])
  //
  // // useCallback transforma funcion inestable como dependiente de closure dispatch estable(viene de ⬆ scope const[..,dispatch]=useReducer()) y se convierte en estable
  // const trackedDispatch = useCallback(
  //   function (action: Action) {
  //     dispatch(action)
  //     dispatchActionLog(action)
  //   },
  //   [dispatch, dispatchActionLog], // dispatch es estable → misma garantía que [] pero sin mentirle al linter
  // )

  console.log(
    "Stage3/App(Padre) NO re-renderiza (no consumen ningún contexto/estados)",
  )
  return (
    <CartProvider>
      <div style={styles.page}>
        {/* ⚠ qty tiene que bajar como prop */}
        <Navbar
        // qty={state.items.reduce(
        //   (sum, item) => sum + item.qty,
        //   0,
        // )}
        />
        <div style={styles.main}>
          <div>
            <h2 style={styles.sectionTitle}>Productos</h2>
            <div style={styles.grid}>
              {Products.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  // dispatch={trackedDispatch}
                />
              ))}
            </div>
          </div>

          <CartSidebar
          // items={state.items}
          // dispatch={trackedDispatch}
          // onRemove={removeFromCart}
          // onClear={clearCart}
          />
        </div>
        <StateInspector />
      </div>
    </CartProvider>
  )
}
