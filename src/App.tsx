import { useState } from "react"
import { Counter } from "./zustand/Counter"

function App() {
  const initialCount = 10
  return <Counter initialCount={initialCount} />
}

export default App
