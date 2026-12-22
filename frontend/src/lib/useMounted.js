import { useEffect, useState } from 'react'

/** false during the server render and the first (hydration) render, true right after. */
export default function useMounted() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted
}
