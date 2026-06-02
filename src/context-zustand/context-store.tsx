import {
  createContext,
  useContext,
  useState,
  type PropsWithChildren,
} from "react"
import { useStore, type StoreApi, createStore } from "zustand"

type CountStore = {
  count: number
  inc: () => void
}

const CounterContext = createContext<StoreApi<CountStore> | null>(null)

type CountProviderProps = PropsWithChildren & {
  initialCount: number
}

export function CountProvider({ children, initialCount }: CountProviderProps) {
  const storeProvider = createStore<CountStore>((set) => ({
    count: initialCount, // instead count:1
    inc: () => set((state) => ({ count: state.count + 1 })),
  }))

  const [store] = useState(() => storeProvider)

  return (
    <CounterContext.Provider value={store}>{children}</CounterContext.Provider>
  )
}

export function useCountStore<T>(selector: (state: CountStore) => T) {
  const context = useContext(CounterContext)
  if (!context) {
    throw new Error("CounterContext.Provider no esta definido")
  }
  return useStore(context, selector)
}
