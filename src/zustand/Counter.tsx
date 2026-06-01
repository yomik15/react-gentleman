import { useEffect } from "react"
import { useCountStore } from "./counterStore"

type Props = {
  initialCount: number
}

export function Counter({ initialCount }: Props) {
  const { count, inc } = useCountStore()

  useEffect(
    () =>
      useCountStore.setState((state) => {
        console.log(`init count: ${state.count} (outside react)`)

        return {
          // ...state {count,inc} 1er nivel props no {store:{count,...}}  props anidadas
          count: initialCount,
        }
      }),
    [],
  )

  return (
    <div>
      <span>{count}</span>
      <button onClick={inc}>one up</button>
      <div>
        <strong>
          Count re-renders x2 : store fuera de react, react actualiza el valor
          inicial
        </strong>
        <p>Problems?</p>
        <p>
          {
            "1. react app sobreescribe y no inicializa el estado inicial que esta fuera en el store con create((set)=>{}) hook"
          }
        </p>
        <p>
          2. define global store for components and all subtree components
          aunque hijos no necesiten usarlo
        </p>
      </div>
    </div>
  )
}
