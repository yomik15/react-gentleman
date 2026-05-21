import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
} from "react"
import { cartReducer } from "../reducers/cartReducer"
import type { Item } from "../data-types/products"
import type { Action } from "../reducers/types/reducer-types"

// 👇🏻 Dos contextos separados - patron oficial de React docs
// CartStateCtx -> solo el estado (re-renderiza cuando state cambia)
// CartDispatchCtx -> solo dispatch (NUNCA cambia -> no causa re-renders)

type StateType = {
  items: Item[]
}
type DispatchType = (action: Action) => void

const StateCartCtx = createContext<StateType>({
  items: [],
})
const DispatchCartCtx = createContext<DispatchType>(
  () => {},
)
// Provider encapsula useReducer() + los dos contextos
// Usalo en App.jsx: <CartProvider><App/></CartProvider>

interface Children {
  children: ReactNode
}

export function CartProvider({ children }: Children) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
  })

  return (
    <StateCartCtx.Provider value={state}>
      <DispatchCartCtx.Provider value={dispatch}>
        {children}
      </DispatchCartCtx.Provider>
    </StateCartCtx.Provider>
  )
}

// Consumers Custom hooks con guard clause
// -> si los usas fuera del provider, el error es claro

export function useStateCartCtx() {
  const ctx = useContext(StateCartCtx)
  if (!ctx) {
    throw new Error(
      "useStateCartCtx debe usarse dentro de <CartProvider>",
    )
  }

  return ctx
}

export function useDispatchCartCtx() {
  const ctx = useContext(DispatchCartCtx)
  if (!ctx) {
    throw new Error(
      "useDispatchCartCtx debe usarse dentro de <CartProvider>",
    )
  }
  return ctx
}
