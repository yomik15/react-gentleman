import { useState } from "react"
import Stage1 from "./stage1/Stage1"
import Stage2 from "./stage2/Stage2"
import Stage3 from "./stage3/Stage3"
import { CartProvider } from "./stage3/contexts/contexts"
function App() {
  return (
    <>
      {/* <Stage1 /> */}
      {/* <Stage2 /> */}
      <CartProvider>
        <Stage3 />
      </CartProvider>
    </>
  )
}

export default App
