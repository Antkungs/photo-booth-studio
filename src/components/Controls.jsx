import { FILTERS } from '../lib/config'
import Icon from './Icon'

const FRAME_SWATCHES = ['#111111', '#ffffff', '#ff4d6d', '#3a86ff', '#8338ec', '#ffbe0b', '#06d6a0', '#f5f1e6']

export default function Controls({
  template, filterId, setFilterId, frameColor, setFrameColor,
  onOpenCam, onUpload, onDownload, onReset, downloading,
}) {
  const showFrame = ['strip', 'polaroid', 'grid'].includes(template.id)
  return (
    <>
      <section className="block">
        <h2 className="block-title">ใส่รูป · ต้องการ {template.slots} รูป</h2>
        <div className="source-buttons">
          <button className="btn" onClick={onOpenCam}><Icon name="camera" /> ถ่ายจากกล้อง</button>
          <label className="btn btn-outline">
            <Icon name="upload" /> อัปโหลด{template.slots > 1 ? ` (${template.slots} รูป)` : ''}
            <input type="file" accept="image/*" multiple={template.slots > 1} hidden onChange={onUpload} />
          </label>
        </div>
      </section>

      <section className="block">
        <h2 className="block-title">ฟิลเตอร์</h2>
        <div className="filters">
          {FILTERS.map((f) => (
            <button key={f.id} className={`chip ${f.id === filterId ? 'active' : ''}`} onClick={() => setFilterId(f.id)}>
              {f.name}
            </button>
          ))}
        </div>
      </section>

      {showFrame && (
        <section className="block">
          <h2 className="block-title">สีกรอบ</h2>
          <div className="swatches">
            {FRAME_SWATCHES.map((c) => (
              <button key={c} className={`sw ${c === frameColor ? 'active' : ''}`} style={{ background: c }}
                onClick={() => setFrameColor(c)} aria-label={c} />
            ))}
          </div>
        </section>
      )}

      <section className="block actions">
        <button className="btn btn-primary" onClick={onDownload} disabled={downloading}>
          <Icon name="download" /> {downloading ? 'กำลังสร้าง…' : 'ดาวน์โหลด'}
        </button>
        <button className="btn btn-ghost" onClick={onReset}><Icon name="refresh" /> ล้างรูป</button>
      </section>
    </>
  )
}
