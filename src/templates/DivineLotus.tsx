import type { BiodataData, SiblingEntry } from '../types/biodata'

interface Props {
  data: BiodataData
  photo: string | null
}

function formatSiblings(siblings: SiblingEntry[]): string {
  const filled = siblings.filter((s) => s.relation)
  if (filled.length === 0) return ''
  return filled.map((s) => `1 ${s.relation}${s.married ? ` (${s.married})` : ''}`).join(', ')
}

function Row({ label, value }: { label: string; value: string }) {
  if (!value) return null
  return (
    <tr>
      <td className="py-[3px] pr-3 font-medium text-[11.5px] whitespace-nowrap align-top" style={{ color: '#8B4513' }}>{label}</td>
      <td className="py-[3px] pr-2 text-[11.5px] align-top" style={{ color: '#8B4513' }}>:</td>
      <td className="py-[3px] text-[11.5px] whitespace-pre-line" style={{ color: '#3d2b1f' }}>{value}</td>
    </tr>
  )
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mt-4 mb-1.5">
      <div className="flex items-center gap-2">
        {/* Temple arch mini icon */}
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
          <path d="M10,2 Q4,2 2,10 L2,18 L18,18 L18,10 Q16,2 10,2 Z" fill="#D2691E" opacity="0.15" />
          <path d="M10,4 Q6,4 4,10 L4,16 L16,16 L16,10 Q14,4 10,4 Z" fill="#D2691E" opacity="0.12" />
          <circle cx="10" cy="9" r="2" fill="#D2691E" opacity="0.3" />
        </svg>
        <h3 className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: '#C35817', fontFamily: "'Playfair Display', serif" }}>
          {title}
        </h3>
      </div>
      <div className="h-[1.5px] mt-1" style={{ background: 'linear-gradient(90deg, #D2691E 0%, #DAA520 50%, transparent 100%)', maxWidth: '250px' }} />
    </div>
  )
}

/* Lotus SVG Component for reuse */
function LotusIcon({ size = 40, opacity = 0.12 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" opacity={opacity}>
      {/* Center petal (top) */}
      <path d="M30,5 Q34,20 30,32 Q26,20 30,5 Z" fill="#D2691E" />
      {/* Left petals */}
      <path d="M18,12 Q26,22 28,33 Q20,24 18,12 Z" fill="#C35817" />
      <path d="M8,22 Q20,26 26,35 Q14,30 8,22 Z" fill="#D2691E" opacity="0.8" />
      {/* Right petals */}
      <path d="M42,12 Q34,22 32,33 Q40,24 42,12 Z" fill="#C35817" />
      <path d="M52,22 Q40,26 34,35 Q46,30 52,22 Z" fill="#D2691E" opacity="0.8" />
      {/* Outer left */}
      <path d="M4,34 Q16,30 26,36 Q12,36 4,34 Z" fill="#DAA520" opacity="0.6" />
      {/* Outer right */}
      <path d="M56,34 Q44,30 34,36 Q48,36 56,34 Z" fill="#DAA520" opacity="0.6" />
      {/* Base */}
      <path d="M20,38 Q30,42 40,38 Q36,44 30,46 Q24,44 20,38 Z" fill="#228B22" opacity="0.3" />
      {/* Center dot */}
      <circle cx="30" cy="30" r="2.5" fill="#DAA520" opacity="0.7" />
    </svg>
  )
}

export default function DivineLotus({ data, photo }: Props) {
  const p = data.personal
  const h = data.horoscope
  const e = data.education
  const pr = data.professional
  const f = data.family
  const a = data.about
  const pp = data.partnerPreferences
  const c = data.contact

  return (
    <div className="a4-page p-0 overflow-hidden" style={{ fontFamily: "'Inter', sans-serif", background: 'linear-gradient(180deg, #FFF8F0 0%, #FFF5E6 40%, #FFFBF0 100%)' }}>

      {/* Temple arch top border */}
      <svg className="absolute top-0 left-0 w-full h-[60px]" viewBox="0 0 794 60" fill="none" preserveAspectRatio="none">
        <path d="M0,60 L0,12 Q397,-15 794,12 L794,60" fill="#C35817" opacity="0.06" />
        <path d="M0,60 L0,20 Q397,-8 794,20 L794,60" fill="none" stroke="#D2691E" strokeWidth="1.5" opacity="0.25" />
        {/* Scallop arches along the top */}
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d={`M${i * 50 + 2},58 Q${i * 50 + 27},42 ${(i + 1) * 50 - 2},58`} fill="none" stroke="#DAA520" strokeWidth="0.8" opacity="0.3" />
        ))}
      </svg>

      {/* Bottom lotus band */}
      <svg className="absolute bottom-0 left-0 w-full h-[50px]" viewBox="0 0 794 50" fill="none" preserveAspectRatio="none">
        <path d="M0,0 L0,40 Q397,55 794,40 L794,0" fill="#C35817" opacity="0.04" />
        <path d="M0,0 L0,35 Q397,50 794,35 L794,0" fill="none" stroke="#D2691E" strokeWidth="1" opacity="0.2" />
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d={`M${i * 50 + 2},2 Q${i * 50 + 27},18 ${(i + 1) * 50 - 2},2`} fill="none" stroke="#DAA520" strokeWidth="0.8" opacity="0.25" />
        ))}
      </svg>

      {/* Side pillars */}
      <div className="absolute left-[14px] top-[60px] bottom-[50px] w-[8px] opacity-[0.15]" style={{ background: 'repeating-linear-gradient(180deg, #D2691E 0px, #D2691E 20px, #DAA520 20px, #DAA520 22px)' }} />
      <div className="absolute right-[14px] top-[60px] bottom-[50px] w-[8px] opacity-[0.15]" style={{ background: 'repeating-linear-gradient(180deg, #D2691E 0px, #D2691E 20px, #DAA520 20px, #DAA520 22px)' }} />

      {/* Background lotus watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <LotusIcon size={320} opacity={0.04} />
      </div>

      {/* Corner lotus decorations */}
      <div className="absolute top-[14px] left-[14px]"><LotusIcon size={36} opacity={0.18} /></div>
      <div className="absolute top-[14px] right-[14px]"><LotusIcon size={36} opacity={0.18} /></div>
      <div className="absolute bottom-[14px] left-[14px]"><LotusIcon size={36} opacity={0.18} /></div>
      <div className="absolute bottom-[14px] right-[14px]"><LotusIcon size={36} opacity={0.18} /></div>

      <div className="relative px-10 py-7">
        {/* Header */}
        <div className="text-center mb-1">
          {/* Saffron Om in temple arch frame */}
          <svg className="w-14 h-14 mx-auto" viewBox="0 0 100 100" fill="none">
            {/* Arch */}
            <path d="M20,85 L20,45 Q50,10 80,45 L80,85" fill="#C35817" opacity="0.06" stroke="#D2691E" strokeWidth="1" opacity="0.3" />
            {/* Kalash on top */}
            <path d="M46,18 Q50,10 54,18" fill="#DAA520" opacity="0.4" />
            <circle cx="50" cy="12" r="3" fill="#DAA520" opacity="0.3" />
            {/* Om */}
            <text x="50" y="64" textAnchor="middle" fontSize="38" fill="#C35817" fontFamily="serif" opacity="0.85">ॐ</text>
          </svg>
          <p className="font-bold text-[12px] mt-0.5 tracking-wider" style={{ color: '#C35817', fontFamily: "'Noto Serif Devanagari', 'Playfair Display', serif" }}>
            || श्री गणेशाय नमः ||
          </p>
          <div className="flex items-center justify-center gap-3 mt-1.5">
            <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, transparent, #DAA520)' }} />
            <LotusIcon size={16} opacity={0.5} />
            <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, #DAA520, transparent)' }} />
          </div>
        </div>

        {/* Title */}
        <div className="mt-2">
          <h1 className="text-[22px] font-bold tracking-wider" style={{ color: '#8B4513', fontFamily: "'Playfair Display', serif" }}>
            BIODATA
          </h1>
        </div>

        <div className="flex items-start justify-between">
          <div>
            {p.fullName && (
              <h2 className="text-[16px] mt-0.5 font-semibold" style={{ color: '#C35817', fontFamily: "'Playfair Display', serif" }}>
                {p.fullName}
              </h2>
            )}

        {/* Personal */}
        <SectionTitle title="Personal Details" />
        <table className="w-full"><tbody>
          <Row label="Name" value={p.fullName} />
          <Row label="Date of Birth" value={p.dateOfBirth} />
          <Row label="Place of Birth" value={p.placeOfBirth} />
          <Row label="Age" value={p.age} />
          <Row label="Height" value={p.height} />
          <Row label="Weight" value={p.weight} />
          <Row label="Complexion" value={p.complexion} />
          <Row label="Blood Group" value={p.bloodGroup} />
          <Row label="Marital Status" value={p.maritalStatus} />
          <Row label="Mother Tongue" value={p.motherTongue} />
          <Row label="Religion" value={p.religion} />
          <Row label="Caste / Sub-caste" value={[p.caste, p.subCaste].filter(Boolean).join(' / ')} />
          <Row label="Nationality" value={p.nationality} />
          <Row label="Current City" value={p.currentCity} />
        </tbody></table>

        {/* Horoscope */}
        {(h.rashi || h.nakshatra || h.gotra || h.manglikStatus) && (
          <>
            <SectionTitle title="Horoscope Details" />
            <table className="w-full"><tbody>
              <Row label="Rashi" value={h.rashi} />
              <Row label="Nakshatra" value={h.nakshatra} />
              <Row label="Gotra" value={h.gotra} />
              <Row label="Manglik Status" value={h.manglikStatus} />
              <Row label="Gana" value={h.gana} />
              <Row label="Nadi" value={h.nadi} />
            </tbody></table>
          </>
        )}

        {/* Education */}
        {(e.highestDegree || e.university) && (
          <>
            <SectionTitle title="Education" />
            <table className="w-full"><tbody>
              <Row label="Degree" value={e.highestDegree} />
              <Row label="University" value={e.university} />
              <Row label="Other Qualifications" value={e.additionalQualifications} />
            </tbody></table>
          </>
        )}

        {/* Professional */}
        {(pr.occupation || pr.company) && (
          <>
            <SectionTitle title="Professional Details" />
            <table className="w-full"><tbody>
              <Row label="Occupation" value={pr.occupation} />
              <Row label="Designation" value={pr.designation} />
              <Row label="Company" value={[pr.company, pr.workLocation].filter(Boolean).join(', ')} />
              <Row label="Annual Income" value={pr.annualIncome} />
            </tbody></table>
          </>
        )}

        {/* Family */}
        {(f.fatherName || f.motherName) && (
          <>
            <SectionTitle title="Family Details" />
            <table className="w-full"><tbody>
              <Row label="Father's Name" value={f.fatherName} />
              <Row label="Father's Occupation" value={f.fatherOccupation} />
              <Row label="Mother's Name" value={f.motherName} />
              <Row label="Mother's Occupation" value={f.motherOccupation} />
              <Row label="Siblings" value={formatSiblings(f.siblings)} />
              <Row label="Mosal" value={f.mosal} />
              <Row label="Family Type" value={f.familyType} />
              <Row label="Family Status" value={f.familyStatus} />
              <Row label="Family Values" value={f.familyValues} />
              <Row label="Native Place" value={f.nativePlace} />
            </tbody></table>
          </>
        )}

        {/* About */}
        {(a.aboutMe || a.hobbies) && (
          <>
            <SectionTitle title="About" />
            <table className="w-full"><tbody>
              <Row label="About" value={a.aboutMe} />
              <Row label="Hobbies" value={a.hobbies} />
              <Row label="Diet" value={a.diet} />
              <Row label="Smoking" value={a.smoking} />
              <Row label="Drinking" value={a.drinking} />
            </tbody></table>
          </>
        )}

        {/* Partner Preferences */}
        {(pp.ageRange || pp.description) && (
          <>
            <SectionTitle title="Partner Preferences" />
            <table className="w-full"><tbody>
              <Row label="Age" value={pp.ageRange} />
              <Row label="Height" value={pp.heightRange} />
              <Row label="Education" value={pp.educationPref} />
              <Row label="Profession" value={pp.professionPref} />
              <Row label="Caste" value={pp.castePref} />
              <Row label="Location" value={pp.locationPref} />
              <Row label="Manglik" value={pp.manglikPref} />
              <Row label="Other" value={pp.description} />
            </tbody></table>
          </>
        )}

        {/* Contact */}
        {(c.contactPerson || c.mobileNumbers.some(Boolean)) && (
          <>
            <SectionTitle title="Contact Details" />
            <table className="w-full"><tbody>
              <Row label="Contact Person" value={c.contactPerson} />
              {c.mobileNumbers.filter(Boolean).map((num, i) => (
                <Row key={i} label={i === 0 ? 'Mobile' : ''} value={num} />
              ))}
              <Row label="Email" value={c.email} />
              <Row label="Address" value={c.address} />
            </tbody></table>
          </>
        )}
          </div>
          {/* Photo */}
          {photo && (
            <div className="shrink-0 mt-4">
              <div className="w-72 overflow-hidden shadow-lg rounded-sm"
                style={{ aspectRatio: '3/4', border: '2.5px solid #DAA520' }}>
                <img src={photo} alt="Photo" className="w-full h-full object-cover" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
