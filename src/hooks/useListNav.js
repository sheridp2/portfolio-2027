import { useEffect, useState } from 'react'

// Up/down arrows move a highlight through a list while `enabled` is true.
// Pass a ref to the <ul> to keep the highlighted row scrolled into view.
export default function useListNav(length, enabled, listRef) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!enabled) return
    const onKey = (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      e.preventDefault()
      setIndex((i) => {
        const next = e.key === 'ArrowDown' ? Math.min(i + 1, length - 1) : Math.max(i - 1, 0)
        listRef?.current?.children[next]?.scrollIntoView({ block: 'nearest' })
        return next
      })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enabled, length, listRef])

  return [Math.min(index, length - 1), setIndex]
}
