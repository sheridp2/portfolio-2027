import Panel from './Panel'
import { profile } from '../data/profile'

// Every blade is a full-size card. Blades up to the active one stack on the
// left with only their tab edge showing; later blades wait on the right edge.
// Moving `left` between those two positions creates the slide.
export default function Blade({ blade, index, active, param, onSelect }) {
  const isOpen = index === active
  const side = index <= active ? 'left' : 'right'

  return (
    <section
      className={`blade blade--${side} ${isOpen ? 'blade--open' : ''}`}
      style={{ '--i': index, '--blade-color': blade.color }}
      aria-label={blade.title}
    >
      <button
        className="blade__tab"
        onClick={() => onSelect(index)}
        aria-current={isOpen ? 'page' : undefined}
        tabIndex={isOpen ? -1 : 0}
      >
        <span>{blade.label}</span>
      </button>

      <div className="face" inert={!isOpen}>
        <header className="face__head">
          <h1>{blade.title}</h1>
          <span className="face__owner">{profile.name} · {profile.role}</span>
        </header>
        <div className="face__body">
          <Panel blade={blade} isOpen={isOpen} param={param} />
        </div>
        <footer className="face__foot">
          <span className="face__foot-left"><kbd>←</kbd><kbd>→</kbd> Blades</span>
          <span><kbd>↑</kbd><kbd>↓</kbd> Browse</span>
          <span><kbd>Enter</kbd> Select</span>
        </footer>
      </div>
    </section>
  )
}
