import { useState } from "react"
// import { Counter } from "./zustand/Counter"

import { Counter } from "./context-zustand/Counter.tsx"
import { CountProvider } from "./context-zustand/context-store"

type AppProps = {
  initialCount: number
}

function App({ initialCount }: AppProps) {
  // return <Counter initialCount={10} />
  return (
    <CountProvider initialCount={(initialCount = 100)}>
      <Counter />
    </CountProvider>
  )
}

export default App
