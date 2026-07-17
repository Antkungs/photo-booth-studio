import { useEffect, useState } from 'react'
import { useCamera } from '../hooks/useCamera'
import Icon from './Icon'

export default function CameraModal({ slots, filled, onCapture, onClose }) {
  const { videoRef, start, stop, capture } = useCamera()
  const [count, setCount] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)

  useEffect(() => {
    start().catch((e) => setErr(e.message))
    return () => stop()
  }, [start, stop])

  const remaining = Math.max(0, slots - filled)

  const shootOnce = () =>
    new Promise((resolve) => {
      let n = 3
      setCount(n)
      const t = setInterval(() => {
        n -= 1
        if (n > 0) setCount(n)
        else {
          clearInterval(t)
          setCount('snap')
          setTimeout(() => {
            const d = capture()
            setCount(null)
            if (d) onCapture(d)
            resolve()
          }, 260)
        }
      }, 720)
    })

  const shoot = async () => { if (busy) return; setBusy(true); await shootOnce(); setBusy(false) }
  const burst = async () => {
    if (busy) return
    setBusy(true)
    for (let i = 0; i < remaining; i += 1) { await shootOnce(); await new Promise((r) => setTimeout(r, 450)) }
    setBusy(false)
  }

  return (
    <div className="modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="cam-head">
          <span>ถ่ายรูป · <b>{filled}/{slots}</b></span>
          <button className="icon-btn" onClick={onClose} aria-label="ปิด"><Icon name="x" /></button>
        </div>
        <div className="cam-wrap">
          <video ref={videoRef} autoPlay playsInline />
          {count !== null && (
            <div className="countdown">{count === 'snap' ? <Icon name="camera" size={110} /> : count}</div>
          )}
          {err && <div className="cam-err">เปิดกล้องไม่ได้: {err}<br />ต้องรันบน localhost/https และอนุญาตกล้อง</div>}
        </div>
        <div className="modal-actions">
          <button className="btn btn-primary" onClick={shoot} disabled={busy || remaining === 0}>
            <Icon name="camera" /> ถ่าย (นับ 3)
          </button>
          {slots > 1 && (
            <button className="btn" onClick={burst} disabled={busy || remaining === 0}>
              <Icon name="bolt" /> ถ่ายรัว {remaining} รูป
            </button>
          )}
        </div>
        {remaining === 0 && <p className="cam-done">ครบแล้ว! ปิดหน้าต่างเพื่อจัดหน้า</p>}
      </div>
    </div>
  )
}
