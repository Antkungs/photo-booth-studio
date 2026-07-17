import { TEMPLATES } from '../lib/config'

export default function TemplatePicker({ activeId, onSelect }) {
  return (
    <div className="templates">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          className={`tpl ${t.id === activeId ? 'active' : ''}`}
          style={{ '--accent': t.accent }}
          onClick={() => onSelect(t.id)}
        >
          <div className={`tpl-preview pv-${t.id}`} aria-hidden="true"></div>
          <div className="tpl-name">{t.name}</div>
          <div className="tpl-sub">{t.sub}</div>
        </button>
      ))}
    </div>
  )
}
