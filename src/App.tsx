import DetailsForm from './components/DetailsForm'
import PreviewDownload from './components/PreviewDownload'
import { CompactTemplateSelector } from './components/TemplateGallery'
import { Button } from '@/components/ui/button'
import { Eye } from 'lucide-react'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-amber-200/60 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 py-2.5 flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-100">
            <svg className="w-5 h-5 text-amber-700" viewBox="0 0 100 100" fill="currentColor">
              <text x="50" y="72" textAnchor="middle" fontSize="70" fontFamily="serif">ॐ</text>
            </svg>
          </div>
          <div>
            <h1 className="font-heading text-lg font-bold leading-tight text-amber-900">Biodata Generator</h1>
            <p className="text-[10px] text-amber-600/70 leading-none">Hindu Matrimonial Biodata</p>
          </div>
        </div>
      </header>

      {/* Content — side-by-side on desktop */}
      <main className="max-w-[1400px] mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left panel — Form */}
          <div className="md:w-[55%] min-w-0">
            <DetailsForm />
          </div>

          {/* Right panel — Template selector + Preview + Download */}
          <div className="md:w-[45%] min-w-0 md:sticky md:top-20 md:self-start" id="preview-section">
            <div className="bg-white rounded-xl border border-amber-100 shadow-sm p-4 space-y-4">
              <div>
                <h3 className="font-heading font-semibold text-amber-900 text-sm mb-2">Template</h3>
                <CompactTemplateSelector />
              </div>
              <PreviewDownload />
            </div>
          </div>
        </div>
      </main>

      {/* Mobile FAB — scrolls to preview */}
      <Button
        onClick={() => document.getElementById('preview-section')?.scrollIntoView({ behavior: 'smooth' })}
        size="icon-lg"
        className="md:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-lg cursor-pointer"
        aria-label="Scroll to preview"
      >
        <Eye className="size-6" />
      </Button>
    </div>
  )
}
