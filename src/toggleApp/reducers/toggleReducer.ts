export interface State {
  on: boolean
  clicks: number
}

export type Action = { type: "toggle" }

export function toggleReducer(prevState: State, action: Action) {
  if (action.type === "toggle") {
    return {
      on: !prevState.on,
      clicks: (prevState.clicks += 1),
    }
  }
  return prevState
}

export function customToggleReducer(prevState: State, action: Action) {
  if (action.type === "toggle") {
    if (prevState.clicks >= 3) return prevState

    return {
      on: !prevState.on,
      clicks: (prevState.clicks += 1),
    }
  }
  return prevState
}
