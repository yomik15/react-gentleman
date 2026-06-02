import { useEffect, useRef } from "react"
import { useCountStore } from "./context-store"

// type Props = {
//   initialCount: number
// }

export function Counter() {
  return (
    <>
      <CounterDisplay />
      <CounterControls />
    </>
  )
}

function CounterDisplay() {
  const count = useCountStore((state) => state.count)

  useEffect(() => {
    console.log(`count: ${count} (inside react context store)`)
  })

  return (
    <div>
      <span>{count}</span>
    </div>
  )
}

function CounterControls() {
  const inc = useCountStore((state) => state.inc)

  const actionDispatches = useRef(0)
  useEffect(() => {
    let dispatches = actionDispatches.current
    if (dispatches > 0) {
      console.log(
        `# actions dispatches: ${actionDispatches.current} (inside react context store)`,
      )
    }
    dispatches++
  })

  return (
    <div>
      <button onClick={inc}>one up</button>
      <div>
        <strong>
          Count re-renders x2 : store fuera de react, react actualiza el valor
          inicial
        </strong>
        <p>Solve Problems?</p>
        <p>Store se crea y se inizializa dentro del Contexto Provider </p>
        <p>
          y se define el context hook para consumirlo en cualquier lugar de la
          aplicacion sin pasar por componentes intermedios
        </p>
      </div>
    </div>
  )
}
