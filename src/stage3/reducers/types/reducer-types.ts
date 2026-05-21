import type {
  Product,
  Item,
} from "../../data-types/products"

export type Action =
  | { type: "ADD"; product: Product }
  | { type: "REST"; id: number }
  | { type: "REMOVE"; id: number }
  | { type: "CLEAR" }
