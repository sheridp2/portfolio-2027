import { useEffect, useState } from 'react'
import { blades, startBlade } from './data/blades'
import Blade from './components/Blade'
import './App.css'

// URL hash is "#blade" or "#blade/param", e.g. #contact or #projects/rei
function readHash() {
  const [id, param = null] = window.location.hash.slice(1).split('/')
  return { index: blades.findIndex((b) => b.id === id), param }
}

export default function App() {
  const [route, setRoute] = useState(() => {
    const { index, param } = readHash()
    return index === -1 ? { index: startBlade, param: null } : { index, param }
  })
  const active = route.index

  // Switching blades by tab or arrow key drops any param
  const setActive = (update) =>
    setRoute((r) => {
      const index = typeof update === 'function' ? update(r.index) : update
      return index === r.index ? r : { index, param: null }
    })

  useEffect(() => {
    const hash = `#${blades[route.index].id}${route.param ? `/${route.param}` : ''}`
    if (window.location.hash !== hash) history.replaceState(null, '', hash)
  }, [route])

  // In-page links like <a href="#contact"> or "#projects/rei" switch blades
  useEffect(() => {
    const onHash = () => {
      const { index, param } = readHash()
      if (index !== -1) setRoute({ index, param })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Left/right arrows step through blades
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setActive((a) => Math.min(a + 1, blades.length - 1))
      if (e.key === 'ArrowLeft') setActive((a) => Math.max(a - 1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <main className="stage" style={{ '--n': blades.length }}>
      {blades.map((b, i) => (
        <Blade
          key={b.id}
          blade={b}
          index={i}
          active={active}
          param={i === active ? route.param : null}
          onSelect={setActive}
        />
      ))}
    </main>
  )
}
