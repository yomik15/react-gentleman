import { useRef } from "react"
// import { CounterProvider, useCounter } from "./context/CounterContext"

// import { useCounterStore } from "./hooks/useCounterStoreOld2.ts"
import { useCounterStore } from "./hooks/useCounterStore.ts"

import { useFlash } from "./hooks/useFlash"

import { increment, decrement, reset } from "./hooks/useCounterStore.ts"

import { useShallow } from "zustand/shallow"

export function Counter() {
  return (
    <>
      <CountDisplay />
      <CountControls />
    </>
  )
}

export function CountDisplay() {
  // const { count } = useCounterStore()
  const count = useCounterStore((state) => state.count)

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
  // const { increment,decrement,reset } = useCounterStore()
  // const increment = useCounterStore((state) => state.increment)
  // const decrement = useCounterStore((state) => state.decrement)
  // const reset = useCounterStore((state) => state.reset)
  // const { increment, decrement, reset } = useCounterStore(
  //   useShallow((state) => ({
  //     increment: state.increment,
  //     decrement: state.decrement,
  //     reset: state.reset,
  //   })),
  // )
  // const { increment, decrement, reset } = useCounterStore(
  //   (state) => state.actions,
  // )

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
      <button
        className="control-btn"
        // onClick={() => incrementOutsideReact(increment)}
        onClick={incrementOutsideReact}
      >
        Outside + 1
      </button>

      <p className="render-count">Renders: {renders}</p>
    </div>
  )
}
// function incrementOutsideReactOld(increment: () => void) {
//   console.log("depends of pass in entire function")
//   increment()
// }

function incrementOutsideReact() {
  console.log("direct store :independt of pass in react function")
  // useCounterStore.setState({ count: 100 })
  // useCounterStore.getState().increment()
  // useCounterStore.getState().actions.increment()
  increment()
}
