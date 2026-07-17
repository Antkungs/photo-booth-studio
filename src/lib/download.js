import html2canvas from 'html2canvas'

export async function exportNode(node, filename) {
  const canvas = await html2canvas(node, {
    scale: 2, useCORS: true, backgroundColor: null, logging: false,
  })
  const a = document.createElement('a')
  a.download = filename
  a.href = canvas.toDataURL('image/png')
  a.click()
}
