import { useState } from "react"
import Stage1 from "./stage1/Stage1"
import Stage2 from "./stage2/Stage2"
import Stage3 from "./stage3/Stage3"
import { CartProvider } from "./stage3/contexts/contexts"
import Stage4 from "./stage4/Stage4"
function App() {
  return (
    <>
      {/* <Stage1 /> */}
      {/* <Stage2 /> */}
      {/* <Stage3 /> */}
      <Stage4 />
    </>
  )
}

export default App
