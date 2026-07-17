import Icon from './Icon'

// รูปหนึ่งช่อง — ว่าง = placeholder, มีรูป = คลิกเพื่อถ่าย/เลือกใหม่
export default function Photo({ src, filterCss, index, onClear, className = '' }) {
  if (!src) {
    return (
      <div className={`photo-empty ${className}`}>
        <Icon name="image" size={26} />
        {typeof index === 'number' && <span className="slot-no">{index + 1}</span>}
      </div>
    )
  }
  return (
    <div className={`photo-wrap ${className}`}>
      <img className="photo" src={src} alt="" style={{ filter: filterCss }} />
      {onClear && (
        <button className="photo-clear" title="ล้างรูปนี้" onClick={() => onClear(index)}>
          <Icon name="x" size={14} />
        </button>
      )}
    </div>
  )
}
