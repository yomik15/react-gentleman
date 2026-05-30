import { create } from "zustand"

type CounterState = {
  count: number
  actions: CounterActions
}

type CounterActions = {
  increment: () => void
  decrement: () => void
  reset: () => void
}
// store descentralizado solo state default
export const useCounterStore = create<CounterState>((set) => {
  return {
    count: 0,

    actions: {
      increment() {
        // {...state,count:state.count+1} merge de props(useReducer)
        set((state) => ({ count: state.count + 1 }))
      },

      decrement() {
        set((state) => ({ count: state.count - 1 }))
      },
      reset() {
        set({ count: 0 })
      },
    },
  }
})
