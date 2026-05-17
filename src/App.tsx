import { useState } from "react"
import { ToggleApp } from "./toggleApp/toggleApp"
import {
  toggleReducer,
  customToggleReducer,
} from "./toggleApp/reducers/toggleReducer"

function App() {
  return (
    <>
      <ToggleApp reducer={toggleReducer} />
      <ToggleApp reducer={customToggleReducer} />
    </>
  )
}

export default App
