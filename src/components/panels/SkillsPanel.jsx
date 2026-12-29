import { useRef } from 'react'
import { allSkills, learning, skillGroups, topSkill } from '../../data/skills'
import useListNav from '../../hooks/useListNav'
import Icon from '../Icon'

const stats = [
  { label: 'Skills', value: allSkills.length },
  { label: 'Categories', value: skillGroups.length },
  { label: 'Most used', value: topSkill.name },
]

// Category menu on the left; the highlighted category's skills on the right,
// shown as achievement-style tiles. Reuses the .about* styles in App.css.
export default function SkillsPanel({ isOpen }) {
  const listRef = useRef(null)
  const [index, setIndex] = useListNav(skillGroups.length, isOpen, listRef)
  const group = skillGroups[index]

  return (
    <div className="about skills">
      <div className="about__menu">
        <div className="profile-card">
          <span className="profile-card__name">Skills</span>
          <div className="profile-card__row">
            <span className="profile-card__badge"><Icon name="star" size={52} /></span>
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
          {skillGroups.map((g, i) => (
            <li key={g.id}>
              <button
                className={`menu__item ${g === group ? 'menu__item--on' : ''}`}
                onMouseEnter={() => setIndex(i)}
                onFocus={() => setIndex(i)}
                onClick={() => setIndex(i)}
              >
                <Icon name={g.icon} size={34} />
                <strong>{g.label}</strong>
                <small className="menu__meta">{g.skills.length}</small>
              </button>
            </li>
          ))}
        </ul>

        <div className="banner banner--dark">
          <span className="banner__rings" aria-hidden="true" />
          <span className="duotone duotone--small">
            <span>Now learning</span>
            <span>{learning}</span>
          </span>
        </div>
      </div>

      <div className="about__detail">
        <div className="about__text" key={group.id}>
          <div className="duotone duotone--fit" aria-hidden="true">
            <span>{group.skills.length} skills</span>
            <span>{group.label}</span>
          </div>
          <hr className="rule" />
          <ul className="achievements">
            {group.skills.map((s) => <Achievement key={s.name} skill={s} />)}
          </ul>
        </div>
      </div>

      <a className="tray" href="#contact">
        <span className="tray__knob" aria-hidden="true">‹‹</span>
        Get in touch
      </a>
    </div>
  )
}

function Achievement({ skill: s }) {
  const meta = [
    s.since && `At work since ${s.since}`,
    s.projectCount > 0 && `${s.projectCount} project${s.projectCount > 1 ? 's' : ''}`,
  ].filter(Boolean).join(' · ')

  const body = (
    <>
      <span className="achievement__badge" aria-hidden="true">{s.abbr}</span>
      <span className="achievement__text">
        <strong>{s.name}</strong>
        <span>{s.blurb}</span>
        {meta && <small>{meta}</small>}
      </span>
    </>
  )

  // Skills used in projects link to Projects filtered by that skill
  return (
    <li>
      {s.projectCount > 0
        ? <a className="achievement achievement--link" href={`#projects/${s.filter}`}>{body}</a>
        : <div className="achievement">{body}</div>}
    </li>
  )
}
