import { createContext, useContext, useState, type ReactNode } from "react"

type CounterState = {
  count: number
  increment: () => void
  decrement: () => void
  reset: () => void
}

const CounterContext = createContext<null | CounterState>(null)

export function CounterProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0)

  function increment() {
    setCount((c) => c + 1)
  }

  function decrement() {
    setCount((c) => c - 1)
  }
  function reset() {
    setCount(0)
  }
  return (
    <CounterContext value={{ count, increment, decrement, reset }}>
      {children}
    </CounterContext>
  )
}

export function useCounter() {
  const value = useContext(CounterContext)
  if (value === null) {
    throw new Error("value mustbe contains states or actions")
  }
  return value
}
