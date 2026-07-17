import { useRef, useState, useCallback } from 'react'

export function useCamera() {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [active, setActive] = useState(false)

  const start = useCallback(async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: 1280, height: 960 }, audio: false,
    })
    streamRef.current = stream
    if (videoRef.current) {
      videoRef.current.srcObject = stream
      videoRef.current.muted = true
      await videoRef.current.play().catch(() => {})
    }
    setActive(true)
  }, [])

  const stop = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    setActive(false)
  }, [])

  // จับภาพจากวิดีโอ (กลับด้านให้เหมือนกระจกเซลฟี่) → dataURL
  const capture = useCallback(() => {
    const v = videoRef.current
    if (!v || !v.videoWidth) return null
    const cv = document.createElement('canvas')
    cv.width = v.videoWidth
    cv.height = v.videoHeight
    const ctx = cv.getContext('2d')
    ctx.translate(cv.width, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(v, 0, 0)
    return cv.toDataURL('image/png')
  }, [])

  return { videoRef, active, start, stop, capture }
}
