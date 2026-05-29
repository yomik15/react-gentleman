import { useRef } from "react"
import { CounterProvider, useCounter } from "./context/CounterContext"
import { useFlash } from "./hooks/useFlash"

export function Counter() {
  return (
    <CounterProvider>
      <CountDisplay />
      <CountControls />
    </CounterProvider>
  )
}

export function CountDisplay() {
  const { count } = useCounter()
  const cardRef = useRef<HTMLDivElement>(null)
  const renders = useFlash(cardRef)
  return (
    <div className="card" ref={cardRef}>
      <p className="count-display">{count}</p>
      <p className="render-count">Renders: {renders}</p>
    </div>
  )
}
export function CountControls() {
  const { increment, decrement, reset } = useCounter()
  const cardRef = useRef<HTMLDivElement>(null)
  const renders = useFlash(cardRef)
  return (
    <div className="card" ref={cardRef}>
      <button className="control-btn" onClick={decrement}>
        - 1
      </button>
      <button className="control-btn" onClick={reset}>
        Reset{" "}
      </button>
      <button className="control-btn" onClick={increment}>
        + 1
      </button>
      <button className="control-btn">Outside + 1</button>
      <p className="render-count">Renders: {renders}</p>
    </div>
  )
}
