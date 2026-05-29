import { useEffect, useRef, type RefObject } from "react"

export function useFlash(ref: RefObject<HTMLElement | null>) {
  // useRef para no causar re-renders al incrementar
  const renders = useRef(0)
  renders.current += 1

  // despues de cada render se añade flash visual
  useEffect(() => {
    const refEl = ref.current
    if (!refEl) return

    // anade la clase css: flash visual
    refEl.classList.add("flash")

    const timeout = setTimeout(() => refEl.classList.remove("flash"), 300)

    // cleanup external API browser method
    return () => clearTimeout(timeout)
  })

  return renders.current
}
