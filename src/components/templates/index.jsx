import Photo from '../Photo'
import EditableText from '../EditableText'
import { today } from '../../lib/config'

function textOn(hex) {
  if (!hex || hex.length < 7) return '#111'
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? '#111' : '#fff'
}

export function Strip({ photos, filterCss, frameColor, variant = 'classic', onClear }) {
  return (
    <div className={`tpl-strip v-${variant}`} style={{ background: frameColor }}>
      {photos.map((p, i) => (
        <div className="strip-cell" key={i}><Photo src={p} filterCss={filterCss} index={i} onClear={onClear} /></div>
      ))}
      <div className="strip-foot" style={{ color: textOn(frameColor) }}>
        <EditableText className="strip-title">PHOTO BOOTH</EditableText>
        <div className="strip-date">{today('en')}</div>
      </div>
    </div>
  )
}

export function Polaroid({ photos, filterCss, frameColor, variant = 'white', onClear }) {
  return (
    <div className={`tpl-polaroid v-${variant}`} style={{ background: frameColor }}>
      <div className="pol-photo"><Photo src={photos[0]} filterCss={filterCss} index={0} onClear={onClear} /></div>
      <EditableText className="pol-cap">เขียนแคปชันตรงนี้…</EditableText>
    </div>
  )
}

export function Grid({ photos, filterCss, frameColor, variant = 'white', onClear }) {
  return (
    <div className={`tpl-grid v-${variant}`} style={{ background: frameColor }}>
      <div className="grid-inner">
        {photos.map((p, i) => (
          <div className="grid-cell" key={i}><Photo src={p} filterCss={filterCss} index={i} onClear={onClear} /></div>
        ))}
      </div>
      <EditableText className="grid-cap" style={{ color: textOn(frameColor) }}>โมเมนต์ดีๆ · {today('th')}</EditableText>
    </div>
  )
}

export function Magazine({ photos, filterCss, variant = 'fashion', onClear }) {
  const masthead = variant === 'news' ? 'THE POST' : variant === 'tabloid' ? 'SCOOP' : 'STARLET'
  const line1 = variant === 'tabloid' ? 'CAUGHT ON CAMERA' : variant === 'news' ? 'THE STORY OF THE YEAR' : 'THE COMEBACK'
  const line2 = variant === 'tabloid' ? '★ shocking photos inside ★' : '50 ways to shine ★ exclusive'
  return (
    <div className={`tpl-mag v-${variant}`}>
      <div className="mag-photo"><Photo src={photos[0]} filterCss={filterCss} index={0} onClear={onClear} /></div>
      <div className="mag-shade" />
      <EditableText className="mag-masthead">{masthead}</EditableText>
      <div className="mag-topbar">
        <EditableText tag="span" className="mag-issue">ISSUE 07 · {today('en')}</EditableText>
        <span className="mag-price">$9.99</span>
      </div>
      <EditableText className="mag-line mag-line-1">{line1}</EditableText>
      <EditableText className="mag-line mag-line-2">{line2}</EditableText>
      <div className="mag-barcode" />
    </div>
  )
}

const NEWS_TEXT = {
  vintage: {
    masthead: 'THE DAILY CHRONICLE', headline: 'A MOMENT FOR THE AGES',
    caption: 'On the scene, moments after the event.', locale: 'en',
    body: [
      'In an unprecedented turn of events, witnesses gathered as the moment unfolded before the lens. Reporters described the scene as remarkable.',
      'Sources close to the matter confirmed the details late in the evening, drawing crowds eager to catch a glimpse of history.',
      'The edition sold out within hours. Collectors call it a keepsake for the ages.',
    ],
  },
  tabloid: {
    masthead: 'THE DAILY SCOOP', headline: "YOU WON'T BELIEVE THIS",
    caption: 'The photo everyone is talking about.', locale: 'en',
    body: [
      'EXCLUSIVE — our cameras were there for the moment that has the whole town talking, and the pictures do not disappoint.',
      'Insiders say there is much more to come. Do not miss tomorrow’s explosive follow-up.',
      'Grab your copy before it is gone — this one is a collector’s dream.',
    ],
  },
  thai: {
    masthead: 'ข่าวเด่นรายวัน', headline: 'ภาพเด่นประจำวัน สุดฮือฮา!',
    caption: 'ภาพจากผู้สื่อข่าวในที่เกิดเหตุ', locale: 'th',
    body: [
      'เหตุการณ์สุดฮือฮาเกิดขึ้นเมื่อผู้สื่อข่าวจับภาพช่วงเวลาสำคัญไว้ได้อย่างคมชัด ท่ามกลางผู้คนที่มามุงดูอย่างล้นหลาม',
      'แหล่งข่าวใกล้ชิดยืนยันรายละเอียดในช่วงค่ำวานนี้ เรื่องราวแพร่กระจายอย่างรวดเร็ว',
      'ฉบับนี้จำหน่ายหมดภายในไม่กี่ชั่วโมง นักสะสมยกให้เป็นของที่ระลึกล้ำค่า',
    ],
  },
}

export function Newspaper({ photos, filterCss, variant = 'vintage', onClear }) {
  const t = NEWS_TEXT[variant] || NEWS_TEXT.vintage
  return (
    <div className={`tpl-news v-${variant}`}>
      <EditableText className="news-masthead">{t.masthead}</EditableText>
      <div className="news-dateline">
        <span>VOL. XCVII · No. 231</span><span>{today(t.locale)}</span><span>PRICE 25¢</span>
      </div>
      <EditableText className="news-headline">{t.headline}</EditableText>
      <div className="news-body">
        <figure className="news-fig">
          <div className="news-photo"><Photo src={photos[0]} filterCss={filterCss} index={0} onClear={onClear} /></div>
          <EditableText tag="figcaption">{t.caption}</EditableText>
        </figure>
        <div className="news-cols">
          {t.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    </div>
  )
}

const MAP = { strip: Strip, polaroid: Polaroid, grid: Grid, magazine: Magazine, newspaper: Newspaper }
export function renderTemplate(id, props) {
  const T = MAP[id]
  return T ? <T {...props} /> : null
}
