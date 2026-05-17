import { useEffect, useReducer } from "react"
import type { State, Action } from "./reducers/toggleReducer.ts"
type Reducer = {
  reducer: (prevState: State, action: Action) => State
}

export function ToggleApp({ reducer }: Reducer) {
  const [state, dispatch] = useReducer(reducer, { on: false, clicks: 0 })

  const { on, clicks } = state

  function handleClicks() {
    dispatch({ type: "toggle" })
  }

  useEffect(() => {
    console.log("toggleApp rendered")
  })

  return (
    <button
      onClick={handleClicks}
      className={`px-4 py-2 rounded-md text-white cursor-pointer ${on ? "bg-green-600" : "bg-red-500"}`}
    >
      {on ? "ON" : "OFF"} ( Clicks: {clicks})
    </button>
  )
}
