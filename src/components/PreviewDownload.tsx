import { useRef, useState } from 'react'
import { useBiodata } from '../context/BiodataContext'
import TemplateRenderer from '../templates/TemplateRenderer'
import { generatePdf } from '../utils/generatePdf'
import { Button } from '@/components/ui/button'
import { Download, Loader2 } from 'lucide-react'

export default function PreviewDownload() {
  const { data, selectedTemplate, photo } = useBiodata()
  const templateRef = useRef<HTMLDivElement>(null)
  const [generating, setGenerating] = useState(false)

  const handleDownload = async () => {
    if (!templateRef.current) return
    setGenerating(true)
    try {
      const name = data.personal.fullName
        ? `${data.personal.fullName.replace(/\s+/g, '_')}_Biodata.pdf`
        : 'Biodata.pdf'
      await generatePdf(templateRef.current, name)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Preview */}
      <div className="template-preview-panel-wrap">
        <div className="template-preview-panel">
          <div ref={templateRef} className="shadow-2xl">
            <TemplateRenderer templateId={selectedTemplate} data={data} photo={photo} />
          </div>
        </div>
      </div>

      {/* Download Button */}
      <Button
        onClick={handleDownload}
        disabled={generating}
        size="lg"
        className="w-full cursor-pointer"
      >
        {generating ? (
          <>
            <Loader2 className="size-5 animate-spin" />
            Generating PDF...
          </>
        ) : (
          <>
            <Download className="size-5" />
            Download PDF
          </>
        )}
      </Button>
    </div>
  )
}
