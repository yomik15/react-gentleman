import { create } from "zustand"

type CounterState = {
  count: number
}
// store descentralizado solo state default
export const useCounterStore = create<CounterState>(() => {
  return {
    count: 0,
  }
})
// descentraliza encapsula el uso directo  de las acciones fuera del store inicial para state
export function increment() {
  // {...state,count:state.count+1} merge de props(useReducer)
  useCounterStore.setState((state) => ({ count: state.count + 1 }))
}

export function decrement() {
  useCounterStore.setState((state) => ({ count: state.count - 1 }))
}
export function reset() {
  useCounterStore.setState({ count: 0 })
}
