import type { Action } from "./types/reducer-types"
import type { Item } from "../data-types/products.ts"

export function cartReducer(
  state: { items: Item[] },
  action: Action,
) {
  switch (action.type) {
    // ver Actualizar Array vs Object ../docs/array-vs-object-update.ts
    case "ADD": {
      const existing = state.items.find(
        (i) => i.id === action.product.id,
      )
      // override items[] in ... state copy (state inmutable)
      return {
        ...state,
        items: existing
          ? state.items.map((i) =>
              i.id === action.product.id
                ? { ...i, qty: i.qty + 1 }
                : i,
            )
          : [...state.items, { ...action.product, qty: 1 }],
      }
    }

    case "REST": {
      const item = state.items.find(
        (i) => i.id === action.id,
      )
      if (!item || item.qty <= 1) {
        return {
          ...state,
          items: state.items.filter(
            (i) => i.id !== action.id,
          ),
        }
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, qty: i.qty - 1 } : i,
        ),
      }
    }
    case "REMOVE":
      return {
        ...state,
        items: state.items.filter(
          (i) => i.id !== action.id,
        ),
      }
    case "CLEAR":
      return { ...state, items: [] }

    default:
      return state
  }
}
