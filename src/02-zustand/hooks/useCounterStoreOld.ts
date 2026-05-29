import { create } from "zustand"

type CounterState = {
  count: number
  increment: () => void
  decrement: () => void
  reset: () => void
}

export const useCounterStore = create<CounterState>((set) => {
  return {
    count: 0,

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
  }
})
