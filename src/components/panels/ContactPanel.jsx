import { useRef } from 'react'
import { profile } from '../../data/profile'
import useListNav from '../../hooks/useListNav'
import Icon from '../Icon'

export default function ContactPanel({ isOpen }) {
  const listRef = useRef(null)
  const items = profile.contact
  const [index, setIndex] = useListNav(items.length, isOpen, listRef)
  const current = items[index]
  const external = (href) => href.startsWith('http') || href.endsWith('.pdf')

  return (
    <div className="split">
      <ul className="menu menu--big" ref={listRef}>
        {items.map((c, i) => (
          <li key={c.id}>
            <a
              className={`menu__item ${c === current ? 'menu__item--on' : ''}`}
              href={c.href}
              {...(external(c.href) && { target: '_blank', rel: 'noreferrer' })}
              onMouseEnter={() => setIndex(i)}
              onFocus={() => setIndex(i)}
            >
              <span className="menu__icon"><Icon name={c.id} size={26} /></span>
              <span>
                <strong>{c.label}</strong>
                <small>{c.value}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="split__preview contact__preview" key={current.id}>
        <span className="contact__glyph"><Icon name={current.id} size={72} /></span>
        <h2>{current.label}</h2>
        <p>{current.blurb}</p>
        <a
          className="btn"
          href={current.href}
          {...(external(current.href) && { target: '_blank', rel: 'noreferrer' })}
        >
          {current.action}
        </a>
      </div>
    </div>
  )
}
