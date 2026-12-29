import { useRef } from 'react'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import useListNav from '../../hooks/useListNav'
import Icon from '../Icon'

const yearsBuilding = new Date().getFullYear() - profile.startYear

// Layout: profile card + menu + banner on the left, wordmark and the
// highlighted section's text on the right, and a tray bar across the bottom.
export default function AboutPanel({ isOpen }) {
  const listRef = useRef(null)
  const sections = profile.about
  const [index, setIndex] = useListNav(sections.length, isOpen, listRef)
  const current = sections[index]
  const [first, ...rest] = profile.name.split(' ')

  const stats = [
    { label: 'Years building', value: yearsBuilding },
    { label: 'Projects', value: projects.length },
    { label: 'Companies', value: profile.companies },
  ]

  return (
    <div className="about">
      <div className="about__menu">
        <div className="profile-card">
          <span className="profile-card__name">{profile.name}</span>
          <div className="profile-card__row">
            <img src={profile.photo} alt={profile.name} />
            <dl className="profile-card__stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <ul className="menu about__list" ref={listRef}>
          {sections.map((s, i) => (
            <li key={s.id}>
              <button
                className={`menu__item ${s === current ? 'menu__item--on' : ''}`}
                onMouseEnter={() => setIndex(i)}
                onFocus={() => setIndex(i)}
                onClick={() => setIndex(i)}
              >
                <Icon name={s.icon} size={34} />
                <strong>{s.label}</strong>
              </button>
            </li>
          ))}
        </ul>

        <a className="banner" href={profile.resume} target="_blank" rel="noreferrer">
          <span className="banner__rings" aria-hidden="true" />
          <span className="duotone duotone--small">
            <span>My</span>
            <span>Resume</span>
          </span>
        </a>
      </div>

      <div className="about__detail">
        <div className="duotone" aria-hidden="true">
          <span>{first}</span>
          <span>{rest.join(' ')}</span>
        </div>
        <hr className="rule" />
        <div className="about__text" key={current.id}>
          <h2>{current.title}</h2>
          {current.text.map((t) => <p key={t}>{t}</p>)}
        </div>
      </div>

      <a className="tray" href={profile.tray.href}>
        <span className="tray__knob" aria-hidden="true">‹‹</span>
        {profile.tray.label}
      </a>
    </div>
  )
}
