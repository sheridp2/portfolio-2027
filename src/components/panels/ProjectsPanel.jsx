import { useRef, useState } from 'react'
import { filterLabel, matchesFilter, projects } from '../../data/projects'
import { allSkills } from '../../data/skills'
import useListNav from '../../hooks/useListNav'

// Prefer a skill's own name ("HTML & CSS") over the raw tech list
const labelFor = (param) => allSkills.find((s) => s.filter === param)?.name ?? filterLabel(param)

const filters = [
  { id: 'all', label: 'All' },
  { id: 'work', label: 'Work' },
  { id: 'personal', label: 'Personal' },
]

// Menu list on the left, preview of the highlighted project on the right.
// `param` (from #projects/<company or tech>) narrows the list; see matchesFilter.
export default function ProjectsPanel({ isOpen, param }) {
  const [filter, setFilter] = useState('all')
  const listRef = useRef(null)

  const linked = param && projects.filter((p) => matchesFilter(p, param))
  const shown = linked?.length
    ? linked
    : filter === 'all' ? projects : projects.filter((p) => p.type === filter)
  const [index, setIndex] = useListNav(shown.length, isOpen, listRef)
  const current = shown[index]

  const links = [
    { href: current.live, label: 'View live' },
    { href: current.frontendRepo, label: current.backendRepo ? 'Frontend repo' : 'Repo' },
    { href: current.backendRepo, label: 'Backend repo' },
  ].filter((l) => l.href)

  return (
    <div className="split">
      <div className="split__menu">
        <div className="chips" role="group" aria-label="Filter projects">
          {linked?.length ? (
            <a className="chip chip--on" href="#projects" aria-label={`Clear ${labelFor(param)} filter`}>
              {labelFor(param)} ✕
            </a>
          ) : filters.map((f) => (
            <button
              key={f.id}
              className={`chip ${filter === f.id ? 'chip--on' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => { setFilter(f.id); setIndex(0) }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className="menu" ref={listRef}>
          {shown.map((p, i) => (
            <li key={p.id}>
              <button
                className={`menu__item ${p === current ? 'menu__item--on' : ''}`}
                onMouseEnter={() => setIndex(i)}
                onFocus={() => setIndex(i)}
                onClick={() => setIndex(i)}
              >
                <img src={p.image} alt="" loading="lazy" />
                <span>
                  <strong>{p.name}</strong>
                  <small>{p.company}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="split__preview" key={current.id}>
        <img className="preview__shot" src={current.image} alt={`Screenshot of ${current.name}`} />
        <h2>{current.name}</h2>
        <p>{current.description}</p>
        <ul className="tech">
          {current.tech.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="preview__links">
          {links.map((l) => (
            <a key={l.label} className="btn" href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
