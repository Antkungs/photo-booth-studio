import { useState, useRef } from 'react'
import { TEMPLATES, filterCss } from './lib/config'
import { exportNode } from './lib/download'
import { renderTemplate } from './components/templates'
import TemplatePicker from './components/TemplatePicker'
import VariantPicker from './components/VariantPicker'
import Controls from './components/Controls'
import CameraModal from './components/CameraModal'
import Icon from './components/Icon'

export default function App() {
  const [activeId, setActiveId] = useState(TEMPLATES[0].id)
  const template = TEMPLATES.find((t) => t.id === activeId)
  const [photos, setPhotos] = useState(Array(template.slots).fill(null))
  const [filterId, setFilterId] = useState(template.filter)
  const [frameColor, setFrameColor] = useState(template.variants[0].frame ?? template.frame)
  const [variantId, setVariantId] = useState(template.variants[0].id)
  const [camOpen, setCamOpen] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const captureRef = useRef(null)

  function selectTemplate(id) {
    const t = TEMPLATES.find((x) => x.id === id)
    setActiveId(id)
    setPhotos(Array(t.slots).fill(null))
    setFilterId(t.filter)
    setVariantId(t.variants[0].id)
    setFrameColor(t.variants[0].frame ?? t.frame)
  }

  function selectVariant(v) {
    setVariantId(v.id)
    if (v.frame) setFrameColor(v.frame)
  }

  function addPhoto(dataUrl) {
    setPhotos((prev) => {
      const i = prev.indexOf(null)
      if (i < 0) return prev
      const next = [...prev]
      next[i] = dataUrl
      return next
    })
  }

  function clearSlot(i) {
    setPhotos((prev) => { const n = [...prev]; n[i] = null; return n })
  }

  async function onUpload(e) {
    const files = [...e.target.files].slice(0, template.slots)
    if (!files.length) return
    const urls = await Promise.all(files.map((f) => new Promise((res) => {
      const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f)
    })))
    setPhotos((prev) => {
      const n = [...prev]; let u = 0
      for (let i = 0; i < n.length && u < urls.length; i += 1) { if (n[i] === null) { n[i] = urls[u]; u += 1 } }
      return n
    })
    e.target.value = ''
  }

  async function onDownload() {
    if (!captureRef.current) return
    setDownloading(true)
    try {
      await exportNode(captureRef.current, `photobooth-${activeId}-${Date.now()}.png`)
    } catch (err) {
      alert('ดาวน์โหลดไม่สำเร็จ: ' + err.message)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark"><Icon name="camera" size={22} /></span>
          <div><h1>Photo Booth Studio</h1><p>ถ่าย · จัดหน้า · ดาวน์โหลด</p></div>
        </div>
        <div className="topbar-hint">เลือกแบบ → ใส่รูป → แต่ง → ดาวน์โหลด</div>
      </header>

      <main className="layout">
        <aside className="panel">
          <section className="block">
            <h2 className="block-title">เลือกแบบ</h2>
            <TemplatePicker activeId={activeId} onSelect={selectTemplate} />
            <div className="variant-row">
              <VariantPicker variants={template.variants} variantId={variantId} onSelect={selectVariant} />
            </div>
          </section>
          <Controls
            template={template}
            filterId={filterId} setFilterId={setFilterId}
            frameColor={frameColor} setFrameColor={setFrameColor}
            onOpenCam={() => setCamOpen(true)}
            onUpload={onUpload}
            onDownload={onDownload}
            onReset={() => setPhotos(Array(template.slots).fill(null))}
            downloading={downloading}
          />
        </aside>

        <div className="stage">
          <div className="capture" ref={captureRef} key={`${activeId}-${variantId}`}>
            {renderTemplate(activeId, { photos, filterCss: filterCss(filterId), frameColor, variant: variantId, onClear: clearSlot })}
          </div>
        </div>
      </main>

      {camOpen && (
        <CameraModal
          slots={template.slots}
          filled={photos.filter(Boolean).length}
          onCapture={addPhoto}
          onClose={() => setCamOpen(false)}
        />
      )}
    </div>
  )
}
