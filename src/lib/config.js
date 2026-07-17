// ===== template + filter config (เพิ่มแบบใหม่ = เพิ่มที่นี่) =====
export const TEMPLATES = [
  { id: 'strip', name: 'Photo Strip', sub: 'แถบ 4 รูป', slots: 4, filter: 'none', frame: '#111111', accent: '#ff4d6d',
    variants: [
      { id: 'classic', name: 'คลาสสิก', frame: '#111111' },
      { id: 'pastel',  name: 'พาสเทล',  frame: '#ffd1e8' },
      { id: 'film',    name: 'ฟิล์ม',   frame: '#0c0c0c' },
      { id: 'neon',    name: 'นีออน',   frame: '#0a0a14' },
    ] },
  { id: 'polaroid', name: 'Polaroid', sub: 'กรอบโพลารอยด์', slots: 1, filter: 'warm', frame: '#ffffff', accent: '#3a86ff',
    variants: [
      { id: 'white', name: 'ขาว',    frame: '#ffffff' },
      { id: 'cream', name: 'วินเทจ', frame: '#f2e8d0' },
      { id: 'kraft', name: 'คราฟท์', frame: '#c9a877' },
    ] },
  { id: 'grid', name: 'Grid 2×2', sub: 'ตารางจตุรัส', slots: 4, filter: 'none', frame: '#ffffff', accent: '#8338ec',
    variants: [
      { id: 'white',  name: 'ขอบขาว', frame: '#ffffff' },
      { id: 'black',  name: 'ขอบดำ',  frame: '#111111' },
      { id: 'pastel', name: 'พาสเทล', frame: '#cdeffd' },
    ] },
  { id: 'magazine', name: 'Magazine', sub: 'ปกนิตยสาร', slots: 1, filter: 'none', frame: '#000000', accent: '#ffbe0b',
    variants: [
      { id: 'fashion', name: 'แฟชั่น' },
      { id: 'news',    name: 'ข่าว' },
      { id: 'tabloid', name: 'แท็บลอยด์' },
    ] },
  { id: 'newspaper', name: 'Newspaper', sub: 'หน้าหนึ่ง', slots: 1, filter: 'bw', frame: '#f1e9d6', accent: '#8a1414',
    variants: [
      { id: 'vintage', name: 'วินเทจ' },
      { id: 'thai',    name: 'ไทย' },
      { id: 'tabloid', name: 'แท็บลอยด์' },
    ] },
]

export const FILTERS = [
  { id: 'none',    name: 'ปกติ',    css: 'none' },
  { id: 'bw',      name: 'ขาวดำ',   css: 'grayscale(1) contrast(1.06)' },
  { id: 'sepia',   name: 'ซีเปีย',  css: 'sepia(.6) contrast(1.05)' },
  { id: 'vintage', name: 'วินเทจ',  css: 'sepia(.35) contrast(1.12) saturate(1.1) hue-rotate(-8deg)' },
  { id: 'warm',    name: 'อบอุ่น',  css: 'saturate(1.25) contrast(1.05) brightness(1.03) sepia(.12)' },
  { id: 'cool',    name: 'คูล',     css: 'saturate(1.15) contrast(1.05) brightness(1.02) hue-rotate(-12deg)' },
  { id: 'noir',    name: 'นัวร์',   css: 'grayscale(1) contrast(1.4) brightness(.95)' },
  { id: 'fade',    name: 'เฟด',     css: 'contrast(.9) brightness(1.1) saturate(.82)' },
]

export const filterCss = (id) => (FILTERS.find((f) => f.id === id) || FILTERS[0]).css

// วันที่ (en / th พ.ศ.)
export function today(locale = 'en') {
  const d = new Date()
  if (locale === 'th') {
    const m = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.']
    return `${d.getDate()} ${m[d.getMonth()]} ${d.getFullYear() + 543}`
  }
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
}
