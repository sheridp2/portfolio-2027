export default function Blade({ blade, active, onSelect }) {
  return (
    <button
      className={`blade ${active ? 'blade--active' : ''}`}
      style={{ '--blade-color': blade.color }}
      onClick={() => onSelect(blade.id)}
    >
      <span className="blade__label">{blade.label}</span>
    </button>
  )
}
