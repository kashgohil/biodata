import html2canvas from 'html2canvas-pro'
import { jsPDF } from 'jspdf'

export async function generatePdf(element: HTMLElement, fileName = 'biodata.pdf') {
  // Clone element into a fixed-width offscreen container so html2canvas
  // renders at a consistent size regardless of viewport / zoom.
  const A4_PX_WIDTH = 794 // 210mm at 96dpi
  const clone = element.cloneNode(true) as HTMLElement
  const container = document.createElement('div')
  container.style.cssText = `position:fixed;left:-9999px;top:0;width:${A4_PX_WIDTH}px;`
  clone.style.width = `${A4_PX_WIDTH}px`
  container.appendChild(clone)
  document.body.appendChild(container)

  // Wait for images / layout to settle
  await new Promise((r) => setTimeout(r, 100))

  const canvas = await html2canvas(clone, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
    logging: false,
    width: A4_PX_WIDTH,
  })

  document.body.removeChild(container)

  const imgData = canvas.toDataURL('image/jpeg', 0.95)

  // A4 dimensions in mm
  const pageWidth = 210
  const pageHeight = 297

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  })

  // Calculate dimensions to fit A4
  const imgWidth = pageWidth
  const imgHeight = (canvas.height * pageWidth) / canvas.width

  // If the image is taller than one page, scale it to fit
  if (imgHeight > pageHeight) {
    const scale = pageHeight / imgHeight
    const scaledWidth = imgWidth * scale
    const offsetX = (pageWidth - scaledWidth) / 2
    pdf.addImage(imgData, 'JPEG', offsetX, 0, scaledWidth, pageHeight)
  } else {
    pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight)
  }

  pdf.save(fileName)
}
