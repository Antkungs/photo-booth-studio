// แถบเลือกสไตล์ย่อย (variant) ของ template ที่กำลังเลือกอยู่
export default function VariantPicker({ variants, variantId, onSelect }) {
  if (!variants || variants.length <= 1) return null
  return (
    <div className="filters">
      {variants.map((v) => (
        <button key={v.id} className={`chip ${v.id === variantId ? 'active' : ''}`} onClick={() => onSelect(v)}>
          {v.name}
        </button>
      ))}
    </div>
  )
}
