import { useBiodata } from '../context/BiodataContext'
import type { TemplateId, TemplateInfo } from '../types/biodata'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const templates: TemplateInfo[] = [
  {
    id: 'classic-traditional',
    name: 'Classic Traditional',
    description: 'Red & Gold theme with ornate floral borders and Ganesha header',
    colors: { primary: '#B91C1C', secondary: '#D4A017', background: '#FFFDD0', accent: '#800000' },
  },
  {
    id: 'royal-elegant',
    name: 'Royal Elegant',
    description: 'Maroon & Gold with paisley decorations and elegant serif typography',
    colors: { primary: '#6B0F1A', secondary: '#CFB53B', background: '#FFFFF0', accent: '#722F37' },
  },
  {
    id: 'modern-fusion',
    name: 'Modern Fusion',
    description: 'Pink & Rose Gold with clean modern design and mandala accents',
    colors: { primary: '#B76E79', secondary: '#F8C8DC', background: '#FFF0F5', accent: '#333333' },
  },
  {
    id: 'peacock-paradise',
    name: 'Peacock Paradise',
    description: 'Emerald & Gold with peacock feather motifs and regal filigree corners',
    colors: { primary: '#0d6e5b', secondary: '#C5A548', background: '#f0f7f4', accent: '#1a5c4c' },
  },
  {
    id: 'divine-lotus',
    name: 'Divine Lotus',
    description: 'Saffron & Copper with lotus blossoms, temple arches and warm earth tones',
    colors: { primary: '#C35817', secondary: '#DAA520', background: '#FFF8F0', accent: '#8B4513' },
  },
  {
    id: 'rangoli-festive',
    name: 'Rangoli Festive',
    description: 'Purple & Gold with rangoli patterns, dot borders and festive mandala art',
    colors: { primary: '#6B1D5E', secondary: '#DAA520', background: '#FDF8FF', accent: '#8B2D7E' },
  },
  {
    id: 'sandalwood-grace',
    name: 'Sandalwood Grace',
    description: 'Warm brown & copper with mehndi paisley patterns and henna-inspired art',
    colors: { primary: '#6B4226', secondary: '#8B6914', background: '#FBF6EF', accent: '#8B5E3C' },
  },
]

export default function TemplateGallery() {
  const { selectedTemplate, setSelectedTemplate } = useBiodata()

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="font-heading text-2xl font-bold text-amber-900">Choose a Template</h2>
        <p className="text-sm text-gray-500 mt-1">Select a design that matches your style</p>
      </div>

      <div className="flex flex-wrap justify-center gap-5">
        {templates.map((t) => (
          <div key={t.id} className="w-[260px]">
            <TemplateCard
              template={t}
              selected={selectedTemplate === t.id}
              onSelect={() => setSelectedTemplate(t.id)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function TemplateCard({
  template,
  selected,
  onSelect,
}: {
  template: TemplateInfo
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      onClick={onSelect}
      className={`group relative w-full bg-white rounded-xl overflow-hidden border-2 transition-all text-left cursor-pointer
        ${selected
          ? 'border-amber-500 shadow-lg shadow-amber-200/50 ring-2 ring-amber-300'
          : 'border-gray-200 hover:border-amber-300 hover:shadow-md'
        }`}
    >
      {/* Illustrative preview */}
      <div className="relative h-56 overflow-hidden">
        <TemplateIllustration id={template.id} colors={template.colors} />
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-1">
          {/* Color swatches */}
          <div className="flex gap-1">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: template.colors.primary }} />
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: template.colors.secondary }} />
          </div>
          <h3 className="font-heading font-semibold text-gray-900 text-sm">{template.name}</h3>
        </div>
        <p className="text-xs text-gray-500">{template.description}</p>
      </div>

      {/* Selected indicator */}
      {selected && (
        <div className="absolute top-3 right-3 w-7 h-7 bg-amber-500 rounded-full flex items-center justify-center shadow-md">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </button>
  )
}

export function CompactTemplateSelector() {
  const { selectedTemplate, setSelectedTemplate } = useBiodata()

  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {templates.map((t) => (
        <Button
          key={t.id}
          variant="outline"
          onClick={() => setSelectedTemplate(t.id)}
          className={cn(
            'shrink-0 w-14 h-auto p-0 rounded-lg overflow-hidden border-2 cursor-pointer',
            selectedTemplate === t.id
              ? 'border-amber-500 ring-2 ring-amber-300 shadow-md'
              : 'border-gray-200 hover:border-amber-300'
          )}
        >
          <div className="flex flex-col w-full">
            {/* Color swatch preview */}
            <div className="h-14 flex flex-col">
              <div className="flex-1" style={{ background: t.colors.background }}>
                <div className="h-full flex items-center justify-center">
                  <svg className="w-5 h-5 opacity-70" viewBox="0 0 100 100" fill={t.colors.primary}>
                    <text x="50" y="72" textAnchor="middle" fontSize="70" fontFamily="serif">ॐ</text>
                  </svg>
                </div>
              </div>
              <div className="flex h-2">
                <div className="flex-1" style={{ background: t.colors.primary }} />
                <div className="flex-1" style={{ background: t.colors.secondary }} />
              </div>
            </div>
            <p className="text-[9px] text-center py-0.5 leading-tight truncate px-0.5" style={{ color: selectedTemplate === t.id ? '#92400e' : '#6b7280' }}>
              {t.name.split(' ')[0]}
            </p>
          </div>
        </Button>
      ))}
    </div>
  )
}

/* ─── Illustrative previews for each template ─── */

function TemplateIllustration({ id, colors }: { id: TemplateId; colors: TemplateInfo['colors'] }) {
  switch (id) {
    case 'classic-traditional':
      return <ClassicPreview colors={colors} />
    case 'royal-elegant':
      return <RoyalPreview colors={colors} />
    case 'modern-fusion':
      return <ModernPreview colors={colors} />
    case 'peacock-paradise':
      return <PeacockPreview colors={colors} />
    case 'divine-lotus':
      return <LotusPreview colors={colors} />
    case 'rangoli-festive':
      return <RangoliPreview colors={colors} />
    case 'sandalwood-grace':
      return <SandalwoodPreview colors={colors} />
  }
}

type PC = { colors: TemplateInfo['colors'] }

/* Text line placeholders */
function TextLines({ color, count = 5, width = '100%' }: { color: string; count?: number; width?: string }) {
  const widths = ['100%', '85%', '92%', '78%', '65%', '88%', '70%', '95%']
  return (
    <div className="flex flex-col gap-[5px]" style={{ width }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-[4px] rounded-full" style={{ background: color, width: widths[i % widths.length] }} />
      ))}
    </div>
  )
}

/* 1. Classic Traditional — Red & Gold, floral corners, Om header */
function ClassicPreview({ colors }: PC) {
  return (
    <div className="absolute inset-0" style={{ background: colors.background }}>
      {/* Double border */}
      <div className="absolute inset-2 border-2" style={{ borderColor: colors.secondary }}>
        <div className="absolute inset-1 border" style={{ borderColor: `${colors.secondary}66` }} />
      </div>
      {/* Corner flourishes */}
      {['top-2 left-2', 'top-2 right-2 rotate-90', 'bottom-2 left-2 -rotate-90', 'bottom-2 right-2 rotate-180'].map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-10 h-10`} viewBox="0 0 50 50" fill={colors.secondary}>
          <path d="M0,0 Q25,5 50,0 Q45,25 50,50 Q25,45 0,50 Q5,25 0,0 Z" opacity="0.25" />
          <path d="M0,0 C10,10 15,5 25,0 C20,10 25,15 25,25 C15,20 10,25 0,25 C5,15 0,10 0,0 Z" opacity="0.4" />
        </svg>
      ))}
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
        <svg className="w-16 h-16" viewBox="0 0 100 100" fill={colors.primary}>
          <text x="50" y="72" textAnchor="middle" fontSize="70" fontFamily="serif">ॐ</text>
        </svg>
        <p className="text-[11px] font-bold mt-1 tracking-wider" style={{ color: colors.primary, fontFamily: "'Noto Serif Devanagari', serif" }}>
          || श्री गणेशाय नमः ||
        </p>
        <div className="w-28 h-0.5 mt-2 rounded-full" style={{ background: colors.secondary }} />
        <div className="mt-3 w-full flex justify-center">
          <div className="flex flex-col items-center gap-2 w-full max-w-[180px]">
            <div className="h-[6px] w-20 rounded-sm" style={{ background: `${colors.secondary}cc`, }} />
            <TextLines color={`${colors.primary}20`} count={4} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* 2. Royal Elegant — Maroon & Gold, thick border, star divider */
function RoyalPreview({ colors }: PC) {
  return (
    <div className="absolute inset-0" style={{ background: colors.background }}>
      {/* Thick border with gold inner */}
      <div className="absolute inset-1.5 border-[3px]" style={{ borderColor: colors.primary }}>
        <div className="absolute inset-1 border" style={{ borderColor: colors.secondary }} />
      </div>
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
        <svg className="w-14 h-14" viewBox="0 0 100 100" fill={colors.secondary}>
          <text x="50" y="72" textAnchor="middle" fontSize="65" fontFamily="serif">ॐ</text>
        </svg>
        <p className="text-[10px] font-bold mt-1 tracking-wider" style={{ color: colors.primary, fontFamily: "'Noto Serif Devanagari', serif" }}>
          || श्री गणेशाय नमः ||
        </p>
        <div className="flex items-center gap-2 mt-2">
          <div className="h-px w-12" style={{ background: colors.secondary }} />
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill={colors.secondary}>
            <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" />
          </svg>
          <div className="h-px w-12" style={{ background: colors.secondary }} />
        </div>
        <h3 className="text-[15px] font-bold tracking-[0.15em] mt-3" style={{ color: colors.primary, fontFamily: "'Playfair Display', serif" }}>BIODATA</h3>
        <div className="mt-3 w-full max-w-[180px]">
          <div className="flex items-center gap-1.5 mb-2">
            <div className="h-[5px] w-16 rounded-sm" style={{ background: `${colors.primary}30` }} />
            <div className="h-[1px] flex-1" style={{ background: colors.secondary }} />
          </div>
          <TextLines color={`${colors.accent}18`} count={3} />
        </div>
      </div>
    </div>
  )
}

/* 3. Modern Fusion — Pink/Rose, mandala watermark, minimal */
function ModernPreview({ colors }: PC) {
  return (
    <div className="absolute inset-0" style={{ background: colors.background }}>
      {/* Thin border */}
      <div className="absolute inset-2.5 border rounded" style={{ borderColor: `${colors.primary}30` }} />
      {/* Mandala watermark */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] opacity-[0.06]" viewBox="0 0 200 200" fill={colors.primary}>
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="100" rx="80" ry="30" transform={`rotate(${i * 15} 100 100)`} fill="none" stroke="currentColor" strokeWidth="0.8" />
        ))}
        <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="20" fill="none" stroke="currentColor" strokeWidth="0.4" />
      </svg>
      {/* Corner curves */}
      {['top-3 left-3', 'top-3 right-3 -scale-x-100', 'bottom-3 left-3 -scale-y-100', 'bottom-3 right-3 -scale-x-100 -scale-y-100'].map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-8 h-8 opacity-30`} viewBox="0 0 40 40" fill="none" stroke={colors.primary}>
          <path d="M0,20 Q0,0 20,0" strokeWidth="1.2" />
          <path d="M0,14 Q0,4 14,0" strokeWidth="0.6" />
          <circle cx="3" cy="3" r="1.8" fill={colors.primary} />
        </svg>
      ))}
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
        <svg className="w-10 h-10 opacity-70" viewBox="0 0 100 100" fill={colors.primary}>
          <text x="50" y="72" textAnchor="middle" fontSize="65" fontFamily="serif">ॐ</text>
        </svg>
        <p className="text-[9px] mt-1 tracking-[0.12em] opacity-80" style={{ color: colors.primary, fontFamily: "'Noto Serif Devanagari', serif" }}>
          || श्री गणेशाय नमः ||
        </p>
        <h3 className="text-[16px] font-light tracking-[0.2em] mt-3 uppercase" style={{ color: colors.accent, fontFamily: "'Playfair Display', serif" }}>Biodata</h3>
        <div className="w-10 h-0.5 rounded-full mt-1.5" style={{ background: colors.primary }} />
        <div className="mt-3 w-full max-w-[170px]">
          <div className="flex items-center gap-1.5 mb-2">
            <div className="w-1 h-3 rounded-full" style={{ background: colors.primary }} />
            <div className="h-[4px] w-14 rounded-sm" style={{ background: `${colors.primary}22` }} />
          </div>
          <TextLines color={`${colors.accent}12`} count={3} />
        </div>
      </div>
    </div>
  )
}

/* 4. Peacock Paradise — Emerald & Gold, peacock feather eyes */
function PeacockPreview({ colors }: PC) {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(170deg, #f0f7f4 0%, #e8f4ef 40%, #f5f0e0 100%)' }}>
      {/* Border */}
      <div className="absolute inset-2 border-2 rounded-sm" style={{ borderColor: colors.primary }}>
        <div className="absolute inset-1 border rounded-sm" style={{ borderColor: `${colors.secondary}77` }} />
      </div>
      {/* Gold corner filigree */}
      {['top-2 left-2', 'top-2 right-2 -scale-x-100', 'bottom-2 left-2 -scale-y-100', 'bottom-2 right-2 -scale-x-100 -scale-y-100'].map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-8 h-8`} viewBox="0 0 40 40" fill="none">
          <path d="M2,2 Q2,20 20,20 Q20,2 2,2 Z" stroke={colors.secondary} strokeWidth="1" fill={colors.secondary} fillOpacity="0.08" />
          <path d="M2,2 Q2,12 12,12 Q12,2 2,2 Z" stroke={colors.secondary} strokeWidth="0.5" fill={colors.secondary} fillOpacity="0.12" />
          <circle cx="5" cy="5" r="1.5" fill={colors.secondary} opacity="0.5" />
        </svg>
      ))}
      {/* Top-left feather cluster */}
      <svg className="absolute -top-2 -left-2 w-[130px] h-[160px] opacity-20" viewBox="0 0 130 160" fill="none">
        <path d="M15,160 Q22,100 38,55 Q42,40 45,28" stroke={colors.primary} strokeWidth="1.5" />
        <path d="M8,160 Q18,95 40,48 Q50,24 58,10" stroke={colors.primary} strokeWidth="1" />
        <ellipse cx="45" cy="28" rx="16" ry="22" fill={colors.primary} opacity="0.4" />
        <ellipse cx="45" cy="28" rx="10" ry="14" fill="#1a8a6e" opacity="0.5" />
        <ellipse cx="45" cy="28" rx="5" ry="7" fill={colors.secondary} opacity="0.7" />
        <circle cx="45" cy="28" r="2.5" fill="#0a3d2e" opacity="0.8" />
        <ellipse cx="58" cy="10" rx="14" ry="19" fill={colors.primary} opacity="0.35" />
        <ellipse cx="58" cy="10" rx="8" ry="12" fill="#1a8a6e" opacity="0.45" />
        <ellipse cx="58" cy="10" rx="4" ry="6" fill={colors.secondary} opacity="0.65" />
        <circle cx="58" cy="10" r="2" fill="#0a3d2e" opacity="0.7" />
      </svg>
      {/* Bottom-right feather cluster (mirrored) */}
      <svg className="absolute -bottom-2 -right-2 w-[110px] h-[140px] opacity-15" viewBox="0 0 130 160" fill="none" style={{ transform: 'scale(-1, -1)' }}>
        <path d="M15,160 Q22,100 38,55 Q42,40 45,28" stroke={colors.primary} strokeWidth="1.5" />
        <ellipse cx="45" cy="28" rx="16" ry="22" fill={colors.primary} opacity="0.4" />
        <ellipse cx="45" cy="28" rx="10" ry="14" fill="#1a8a6e" opacity="0.5" />
        <ellipse cx="45" cy="28" rx="5" ry="7" fill={colors.secondary} opacity="0.7" />
        <circle cx="45" cy="28" r="2.5" fill="#0a3d2e" opacity="0.8" />
      </svg>
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
        <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="22" fill={colors.primary} opacity="0.07" />
          <circle cx="50" cy="50" r="17" stroke={colors.secondary} strokeWidth="0.8" fill="none" opacity="0.35" />
          <text x="50" y="60" textAnchor="middle" fontSize="34" fill={colors.primary} fontFamily="serif" opacity="0.85">ॐ</text>
        </svg>
        <p className="text-[10px] font-bold mt-0.5 tracking-wider" style={{ color: colors.primary, fontFamily: "'Noto Serif Devanagari', serif" }}>
          || श्री गणेशाय नमः ||
        </p>
        <div className="flex items-center gap-1.5 mt-2">
          <div className="h-px w-14" style={{ background: `linear-gradient(90deg, transparent, ${colors.secondary})` }} />
          <svg width="10" height="10" viewBox="0 0 20 20" fill={colors.secondary}><path d="M10 0 L12.5 7.5 L20 10 L12.5 12.5 L10 20 L7.5 12.5 L0 10 L7.5 7.5 Z" /></svg>
          <div className="h-px w-14" style={{ background: `linear-gradient(90deg, ${colors.secondary}, transparent)` }} />
        </div>
        <h3 className="text-[14px] font-bold tracking-[0.12em] mt-2" style={{ color: colors.primary, fontFamily: "'Cormorant Garamond', serif" }}>BIODATA</h3>
        <div className="mt-2.5 w-full max-w-[170px]">
          <TextLines color={`${colors.primary}15`} count={3} />
        </div>
      </div>
    </div>
  )
}

/* 5. Divine Lotus — Saffron/copper, temple arches, lotus */
function LotusPreview({ colors }: PC) {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #FFF8F0 0%, #FFF5E6 50%, #FFFBF0 100%)' }}>
      {/* Temple arch top */}
      <svg className="absolute top-0 left-0 w-full h-[35px]" viewBox="0 0 260 35" fill="none" preserveAspectRatio="none">
        <path d="M0,35 L0,10 Q130,-8 260,10 L260,35" fill={colors.primary} opacity="0.05" />
        <path d="M0,35 L0,14 Q130,-4 260,14 L260,35" fill="none" stroke={colors.primary} strokeWidth="1" opacity="0.2" />
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M${i * 30 + 2},33 Q${i * 30 + 17},22 ${(i + 1) * 30 - 2},33`} fill="none" stroke={colors.secondary} strokeWidth="0.7" opacity="0.3" />
        ))}
      </svg>
      {/* Temple arch bottom */}
      <svg className="absolute bottom-0 left-0 w-full h-[30px]" viewBox="0 0 260 30" fill="none" preserveAspectRatio="none">
        <path d="M0,0 L0,22 Q130,35 260,22 L260,0" fill={colors.primary} opacity="0.04" />
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M${i * 30 + 2},2 Q${i * 30 + 17},14 ${(i + 1) * 30 - 2},2`} fill="none" stroke={colors.secondary} strokeWidth="0.7" opacity="0.25" />
        ))}
      </svg>
      {/* Side pillars */}
      <div className="absolute left-[10px] top-[35px] bottom-[30px] w-[5px] opacity-15" style={{ background: `repeating-linear-gradient(180deg, ${colors.primary} 0px, ${colors.primary} 14px, ${colors.secondary} 14px, ${colors.secondary} 16px)` }} />
      <div className="absolute right-[10px] top-[35px] bottom-[30px] w-[5px] opacity-15" style={{ background: `repeating-linear-gradient(180deg, ${colors.primary} 0px, ${colors.primary} 14px, ${colors.secondary} 14px, ${colors.secondary} 16px)` }} />
      {/* Corner lotuses */}
      {['top-[6px] left-[6px]', 'top-[6px] right-[6px]', 'bottom-[6px] left-[6px]', 'bottom-[6px] right-[6px]'].map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-6 h-6 opacity-25`} viewBox="0 0 60 60" fill="none">
          <path d="M30,5 Q34,20 30,32 Q26,20 30,5 Z" fill={colors.primary} />
          <path d="M18,12 Q26,22 28,33 Q20,24 18,12 Z" fill={colors.accent} />
          <path d="M42,12 Q34,22 32,33 Q40,24 42,12 Z" fill={colors.accent} />
          <path d="M8,22 Q20,26 26,35 Q14,30 8,22 Z" fill={colors.primary} opacity="0.7" />
          <path d="M52,22 Q40,26 34,35 Q46,30 52,22 Z" fill={colors.primary} opacity="0.7" />
          <circle cx="30" cy="28" r="2.5" fill={colors.secondary} opacity="0.6" />
        </svg>
      ))}
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
        <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none">
          <path d="M25,80 L25,42 Q50,12 75,42 L75,80" fill={colors.primary} opacity="0.05" stroke={colors.primary} strokeWidth="0.8" opacity="0.25" />
          <circle cx="50" cy="14" r="4" fill={colors.secondary} opacity="0.3" />
          <text x="50" y="62" textAnchor="middle" fontSize="36" fill={colors.primary} fontFamily="serif" opacity="0.8">ॐ</text>
        </svg>
        <p className="text-[10px] font-bold mt-0 tracking-wider" style={{ color: colors.primary, fontFamily: "'Noto Serif Devanagari', serif" }}>
          || श्री गणेशाय नमः ||
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <div className="h-px w-10" style={{ background: `linear-gradient(90deg, transparent, ${colors.secondary})` }} />
          <svg width="12" height="12" viewBox="0 0 60 60" fill="none" opacity="0.5">
            <path d="M30,8 Q34,18 30,26 Q26,18 30,8 Z" fill={colors.primary} />
            <path d="M22,14 Q28,20 28,28 Q22,22 22,14 Z" fill={colors.accent} />
            <path d="M38,14 Q32,20 32,28 Q38,22 38,14 Z" fill={colors.accent} />
            <circle cx="30" cy="24" r="2" fill={colors.secondary} />
          </svg>
          <div className="h-px w-10" style={{ background: `linear-gradient(90deg, ${colors.secondary}, transparent)` }} />
        </div>
        <h3 className="text-[14px] font-bold tracking-[0.1em] mt-2" style={{ color: colors.accent, fontFamily: "'Playfair Display', serif" }}>BIODATA</h3>
        <div className="mt-2 w-full max-w-[170px]">
          <TextLines color={`${colors.primary}15`} count={3} />
        </div>
      </div>
    </div>
  )
}

/* 6. Rangoli Festive — Purple & Gold, geometric diamond patterns */
function RangoliPreview({ colors }: PC) {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #FDF8FF 0%, #FFF8FC 40%, #FFFDF5 70%, #FDF8FF 100%)' }}>
      {/* Border with dot pattern */}
      <div className="absolute inset-2 border-2 rounded-sm" style={{ borderColor: colors.primary }}>
        <div className="absolute inset-1 border rounded-sm" style={{ borderColor: `${colors.secondary}55` }} />
      </div>
      {/* Dot border */}
      <svg className="absolute inset-[4px] w-[calc(100%-8px)] h-[calc(100%-8px)]" viewBox="0 0 252 216" fill={colors.secondary} preserveAspectRatio="none">
        {Array.from({ length: 18 }).map((_, i) => (
          <g key={`t${i}`}><circle cx={7 + i * 14} cy="3" r="1.2" opacity="0.25" /><circle cx={7 + i * 14} cy="213" r="1.2" opacity="0.25" /></g>
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
          <g key={`l${i}`}><circle cx="3" cy={7 + i * 14} r="1.2" opacity="0.25" /><circle cx="249" cy={7 + i * 14} r="1.2" opacity="0.25" /></g>
        ))}
      </svg>
      {/* Corner rangoli diamonds */}
      {['top-[2px] left-[2px]', 'top-[2px] right-[2px] -scale-x-100', 'bottom-[2px] left-[2px] -scale-y-100', 'bottom-[2px] right-[2px] -scale-x-100 -scale-y-100'].map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-[55px] h-[55px]`} viewBox="0 0 55 55" fill="none">
          <path d="M3,27 L27,3 L51,27 L27,51 Z" stroke={colors.secondary} strokeWidth="0.6" fill={colors.secondary} fillOpacity="0.03" />
          <path d="M10,27 L27,10 L44,27 L27,44 Z" stroke={colors.primary} strokeWidth="0.5" fill={colors.primary} fillOpacity="0.03" />
          <path d="M17,27 L27,17 L37,27 L27,37 Z" stroke={colors.secondary} strokeWidth="0.4" fill={colors.secondary} fillOpacity="0.04" />
          <circle cx="27" cy="27" r="4" fill={colors.secondary} opacity="0.08" />
          <circle cx="27" cy="27" r="1.5" fill={colors.primary} opacity="0.12" />
          <circle cx="27" cy="3" r="1.5" fill={colors.secondary} opacity="0.2" />
          <circle cx="51" cy="27" r="1.5" fill={colors.secondary} opacity="0.2" />
          <circle cx="27" cy="51" r="1.5" fill={colors.secondary} opacity="0.2" />
          <circle cx="3" cy="27" r="1.5" fill={colors.secondary} opacity="0.2" />
        </svg>
      ))}
      {/* Central mandala hint */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[140px] opacity-[0.05]" viewBox="0 0 200 200" fill="none">
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="50" rx="8" ry="20" transform={`rotate(${i * 30} 100 100)`} fill={colors.primary} opacity="0.5" />
        ))}
        <circle cx="100" cy="100" r="12" fill={colors.secondary} opacity="0.4" />
      </svg>
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
        {/* Om in rangoli frame */}
        <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="34" stroke={colors.secondary} strokeWidth="0.8" opacity="0.25" />
          <circle cx="50" cy="50" r="28" stroke={colors.primary} strokeWidth="0.5" opacity="0.15" />
          {Array.from({ length: 10 }).map((_, i) => {
            const angle = (i * 36 * Math.PI) / 180
            return <circle key={i} cx={50 + 34 * Math.cos(angle)} cy={50 + 34 * Math.sin(angle)} r="1.8" fill={colors.secondary} opacity="0.3" />
          })}
          <text x="50" y="62" textAnchor="middle" fontSize="36" fill={colors.primary} fontFamily="serif" opacity="0.8">ॐ</text>
        </svg>
        <p className="text-[10px] font-bold mt-0.5 tracking-wider" style={{ color: colors.primary, fontFamily: "'Noto Serif Devanagari', serif" }}>
          || श्री गणेशाय नमः ||
        </p>
        <div className="flex items-center gap-1 mt-2">
          {[3, 2.5, 2, 1.5].map((s, i) => (
            <span key={`l${i}`} className="block rounded-full" style={{ width: s * 2.5, height: s * 2.5, background: colors.secondary, opacity: 0.15 + i * 0.08 }} />
          ))}
          <div className="h-px w-8 mx-1" style={{ background: colors.secondary, opacity: 0.3 }} />
          <svg width="6" height="6" viewBox="0 0 10 10" fill={colors.secondary} opacity="0.4"><path d="M5 0 L6.5 3.5 L10 5 L6.5 6.5 L5 10 L3.5 6.5 L0 5 L3.5 3.5 Z" /></svg>
          <div className="h-px w-8 mx-1" style={{ background: colors.secondary, opacity: 0.3 }} />
          {[1.5, 2, 2.5, 3].map((s, i) => (
            <span key={`r${i}`} className="block rounded-full" style={{ width: s * 2.5, height: s * 2.5, background: colors.secondary, opacity: 0.4 - i * 0.08 }} />
          ))}
        </div>
        <h3 className="text-[14px] font-bold tracking-[0.12em] mt-2.5" style={{ color: colors.primary, fontFamily: "'Playfair Display', serif" }}>BIODATA</h3>
        <div className="mt-2 w-full max-w-[170px]">
          <TextLines color={`${colors.primary}12`} count={3} />
        </div>
      </div>
    </div>
  )
}

/* 7. Sandalwood Grace — Brown & Copper, mehndi/henna paisley */
function SandalwoodPreview({ colors }: PC) {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #FBF6EF 0%, #F5EDE0 50%, #FBF8F2 100%)' }}>
      {/* Border */}
      <div className="absolute inset-2 border-[1.5px] rounded-sm" style={{ borderColor: colors.primary }}>
        <div className="absolute inset-1 border rounded-sm" style={{ borderColor: `${colors.secondary}55` }} />
      </div>
      {/* Top wave band */}
      <svg className="absolute top-[8px] left-[36px] right-[36px] h-[10px]" viewBox="0 0 188 10" fill="none" preserveAspectRatio="none">
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={i}>
            <path d={`M${i * 19},5 Q${i * 19 + 5},1 ${i * 19 + 9.5},5 Q${i * 19 + 14},9 ${i * 19 + 19},5`} stroke={colors.secondary} strokeWidth="0.6" opacity="0.2" />
            <circle cx={i * 19 + 9.5} cy="5" r="0.8" fill={colors.secondary} opacity="0.2" />
          </g>
        ))}
      </svg>
      {/* Bottom wave band */}
      <svg className="absolute bottom-[8px] left-[36px] right-[36px] h-[10px]" viewBox="0 0 188 10" fill="none" preserveAspectRatio="none">
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={i}>
            <path d={`M${i * 19},5 Q${i * 19 + 5},1 ${i * 19 + 9.5},5 Q${i * 19 + 14},9 ${i * 19 + 19},5`} stroke={colors.secondary} strokeWidth="0.6" opacity="0.2" />
            <circle cx={i * 19 + 9.5} cy="5" r="0.8" fill={colors.secondary} opacity="0.2" />
          </g>
        ))}
      </svg>
      {/* Corner mehndi paisleys */}
      {['top-[6px] left-[6px]', 'top-[6px] right-[6px] -scale-x-100', 'bottom-[6px] left-[6px] -scale-y-100', 'bottom-[6px] right-[6px] -scale-x-100 -scale-y-100'].map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-[65px] h-[65px]`} viewBox="0 0 65 65" fill="none">
          <path d="M10,52 Q7,32 16,20 Q22,12 32,10 Q26,16 22,26 Q19,36 22,46 Q24,50 19,53 Q14,55 10,52 Z" fill={colors.secondary} opacity="0.06" stroke={colors.secondary} strokeWidth="0.5" opacity="0.14" />
          <path d="M15,47 Q12,32 20,23 Q25,18 30,16 Q25,22 22,30 Q20,38 22,44 Q23,47 20,48 Q17,49 15,47 Z" fill={colors.secondary} opacity="0.05" stroke={colors.primary} strokeWidth="0.3" opacity="0.1" />
          <circle cx="20" cy="20" r="1" fill={colors.secondary} opacity="0.15" />
          <circle cx="16" cy="28" r="0.8" fill={colors.secondary} opacity="0.12" />
          <circle cx="15" cy="36" r="0.8" fill={colors.secondary} opacity="0.12" />
          <circle cx="17" cy="44" r="0.8" fill={colors.secondary} opacity="0.12" />
          {/* Small flower accent */}
          <path d="M32,10 Q38,8 44,10 Q40,13 36,11 Z" fill={colors.primary} opacity="0.06" />
          <path d="M44,10 Q48,14 50,20 Q47,16 44,13 Z" fill={colors.primary} opacity="0.05" />
          <circle cx="50" cy="20" r="3" fill={colors.secondary} opacity="0.04" />
          {Array.from({ length: 5 }).map((_, j) => (
            <ellipse key={j} cx="50" cy="17" rx="1.2" ry="3.5" transform={`rotate(${j * 72} 50 20)`} fill={colors.secondary} opacity="0.06" />
          ))}
          <circle cx="50" cy="20" r="1" fill={colors.secondary} opacity="0.1" />
        </svg>
      ))}
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
        {/* Om in leaf wreath */}
        <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none">
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = ((i * 45 - 90) * Math.PI) / 180
            const x = 50 + 28 * Math.cos(angle)
            const y = 50 + 28 * Math.sin(angle)
            return <ellipse key={i} cx={x} cy={y} rx="3" ry="7" transform={`rotate(${i * 45} ${x} ${y})`} fill={colors.primary} opacity="0.1" />
          })}
          <circle cx="50" cy="50" r="20" fill={colors.background} stroke={colors.secondary} strokeWidth="0.6" opacity="0.3" />
          <text x="50" y="59" textAnchor="middle" fontSize="30" fill={colors.primary} fontFamily="serif" opacity="0.8">ॐ</text>
        </svg>
        <p className="text-[10px] font-bold mt-0.5 tracking-wider" style={{ color: colors.primary, fontFamily: "'Noto Serif Devanagari', serif" }}>
          || श्री गणेशाय नमः ||
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <svg width="55" height="6" viewBox="0 0 55 6" fill="none">
            <path d="M0,3 Q7,0 14,3 Q21,6 28,3 Q35,0 42,3 Q49,6 55,3" stroke={colors.secondary} strokeWidth="0.7" opacity="0.3" />
            <circle cx="28" cy="3" r="1.5" fill={colors.secondary} opacity="0.2" />
          </svg>
          <svg width="8" height="8" viewBox="0 0 16 16" fill={colors.secondary} opacity="0.35">
            <path d="M8,1 Q14,4 12,10 Q10,14 6,14 Q2,14 2,10 Q2,6 8,1 Z" />
          </svg>
          <svg width="55" height="6" viewBox="0 0 55 6" fill="none">
            <path d="M0,3 Q7,0 14,3 Q21,6 28,3 Q35,0 42,3 Q49,6 55,3" stroke={colors.secondary} strokeWidth="0.7" opacity="0.3" />
            <circle cx="28" cy="3" r="1.5" fill={colors.secondary} opacity="0.2" />
          </svg>
        </div>
        <h3 className="text-[14px] font-bold tracking-[0.1em] mt-2" style={{ color: colors.primary, fontFamily: "'Libre Baskerville', serif" }}>BIODATA</h3>
        <div className="mt-2 w-full max-w-[170px]">
          <TextLines color={`${colors.primary}12`} count={3} />
        </div>
      </div>
    </div>
  )
}
