import { useState } from 'react'
import { blades } from './data/blades'
import Blade from './components/Blade'
import Panel from './components/Panel'
import './App.css'

export default function App() {
  const [activeId, setActiveId] = useState(blades[0].id)
  const active = blades.find((b) => b.id === activeId)

  return (
    <main className="dashboard">
      <Panel blade={active} />
      <nav className="blades">
        {blades.map((b) => (
          <Blade key={b.id} blade={b} active={b.id === activeId} onSelect={setActiveId} />
        ))}
      </nav>
    </main>
  )
}
