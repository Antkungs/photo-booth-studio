// ข้อความแก้ได้ (คลิกแล้วพิมพ์) — uncontrolled, reset ค่าเริ่มต้นเมื่อ template เปลี่ยน (remount)
export default function EditableText({ tag = 'div', className = '', style, children }) {
  const Tag = tag
  return (
    <Tag className={`edit ${className}`} style={style} contentEditable suppressContentEditableWarning spellCheck={false}>
      {children}
    </Tag>
  )
}
