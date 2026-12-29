import { useEffect, useRef } from 'react'
import { careerStats, education, jobs } from '../../data/experience'
import { matchesFilter, projects } from '../../data/projects'
import useListNav from '../../hooks/useListNav'
import Icon from '../Icon'

const entries = [...jobs, ...education]
const projectCount = (param) => projects.filter((p) => matchesFilter(p, param)).length

// Same layout as About: summary card, job menu and banner on the left,
// the highlighted job on the right, tray bar across the bottom.
// Reuses the .about* styles in App.css.
export default function ExperiencePanel({ isOpen }) {
  const listRef = useRef(null)
  const [index, setIndex] = useListNav(entries.length, isOpen, listRef)
  const current = entries[index]
  const related = current.projects && `#projects/${current.projects}`

  // Enter on a highlighted job jumps to its projects
  useEffect(() => {
    if (!isOpen || !related) return
    const onKey = (e) => {
      const el = document.activeElement
      if (e.key === 'Enter' && (el === document.body || el?.classList.contains('menu__item'))) {
        e.preventDefault()
        window.location.hash = related
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, related])

  return (
    <div className="about experience">
      <div className="about__menu">
        <div className="profile-card">
          <span className="profile-card__name">Career</span>
          <div className="profile-card__row">
            <span className="profile-card__badge"><Icon name="briefcase" size={52} /></span>
            <dl className="profile-card__stats">
              {careerStats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <ul className="menu about__list" ref={listRef}>
          {entries.map((e, i) => (
            <li key={e.id}>
              {e === education[0] && <span className="menu__group">Education</span>}
              <button
                className={`menu__item ${e === current ? 'menu__item--on' : ''}`}
                onMouseEnter={() => setIndex(i)}
                onFocus={() => setIndex(i)}
                onClick={() => setIndex(i)}
              >
                <Icon name={e.icon} size={34} />
                <strong>{e.short}</strong>
                <small className="menu__meta">{e.years}</small>
              </button>
            </li>
          ))}
        </ul>

        <button className="banner banner--dark" onClick={() => setIndex(0)}>
          <span className="banner__rings" aria-hidden="true" />
          <span className="duotone duotone--small">
            <span>Now at</span>
            <span>{jobs[0].short}</span>
          </span>
        </button>
      </div>

      <div className="about__detail">
        <div className="about__text" key={current.id}>
          <div className="duotone duotone--fit" aria-hidden="true">
            <span>{current.years}</span>
            <span>{current.short}</span>
          </div>
          <p className="job__meta">
            <strong>{current.role}</strong>
            <span>{current.company}{current.location && ` · ${current.location}`} · {current.dates}</span>
          </p>
          <hr className="rule" />
          <ul className="job__highlights">
            {current.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          {current.tech && (
            <ul className="tech">
              {current.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
          {related && (
            <a className="btn" href={related}>
              See {current.short} projects ({projectCount(current.projects)})
            </a>
          )}
        </div>
      </div>

      <a className="tray" href="#projects">
        <span className="tray__knob" aria-hidden="true">‹‹</span>
        See the work
      </a>
    </div>
  )
}
