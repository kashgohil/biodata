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
      <td className="py-[3px] pr-3 font-medium text-[11.5px] whitespace-nowrap align-top" style={{ color: '#6B1D5E' }}>{label}</td>
      <td className="py-[3px] pr-2 text-[11.5px] align-top" style={{ color: '#6B1D5E' }}>:</td>
      <td className="py-[3px] text-[11.5px] whitespace-pre-line" style={{ color: '#2d2040' }}>{value}</td>
    </tr>
  )
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mt-4 mb-1.5">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm" style={{ background: 'linear-gradient(90deg, #6B1D5E0F, #6B1D5E18, #6B1D5E08)' }}>
        {/* Rangoli dot pattern */}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="#DAA520">
          <circle cx="5" cy="5" r="2" />
          <circle cx="1" cy="5" r="0.8" opacity="0.5" />
          <circle cx="9" cy="5" r="0.8" opacity="0.5" />
          <circle cx="5" cy="1" r="0.8" opacity="0.5" />
          <circle cx="5" cy="9" r="0.8" opacity="0.5" />
        </svg>
        <h3 className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: '#6B1D5E', fontFamily: "'Playfair Display', serif" }}>
          {title}
        </h3>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="#DAA520">
          <circle cx="5" cy="5" r="2" />
          <circle cx="1" cy="5" r="0.8" opacity="0.5" />
          <circle cx="9" cy="5" r="0.8" opacity="0.5" />
          <circle cx="5" cy="1" r="0.8" opacity="0.5" />
          <circle cx="5" cy="9" r="0.8" opacity="0.5" />
        </svg>
      </div>
      <div className="h-[1px] mt-1" style={{ background: 'linear-gradient(90deg, #DAA520, #6B1D5E44, transparent)', maxWidth: '280px' }} />
    </div>
  )
}

/* Rangoli corner decoration */
function RangoliCorner({ className }: { className: string }) {
  return (
    <svg className={`absolute ${className} w-[90px] h-[90px]`} viewBox="0 0 90 90" fill="none">
      {/* Concentric diamond shapes */}
      <path d="M5,45 L45,5 L85,45 L45,85 Z" stroke="#DAA520" strokeWidth="0.8" fill="#DAA520" fillOpacity="0.03" />
      <path d="M15,45 L45,15 L75,45 L45,75 Z" stroke="#6B1D5E" strokeWidth="0.6" fill="#6B1D5E" fillOpacity="0.03" />
      <path d="M25,45 L45,25 L65,45 L45,65 Z" stroke="#DAA520" strokeWidth="0.5" fill="#DAA520" fillOpacity="0.04" />
      <path d="M32,45 L45,32 L58,45 L45,58 Z" stroke="#6B1D5E" strokeWidth="0.5" fill="#6B1D5E" fillOpacity="0.04" />
      {/* Center flower */}
      <circle cx="45" cy="45" r="6" fill="#DAA520" opacity="0.1" />
      <circle cx="45" cy="45" r="3" fill="#6B1D5E" opacity="0.12" />
      <circle cx="45" cy="45" r="1.2" fill="#DAA520" opacity="0.3" />
      {/* Dots at diamond vertices */}
      <circle cx="45" cy="5" r="2" fill="#DAA520" opacity="0.2" />
      <circle cx="85" cy="45" r="2" fill="#DAA520" opacity="0.2" />
      <circle cx="45" cy="85" r="2" fill="#DAA520" opacity="0.2" />
      <circle cx="5" cy="45" r="2" fill="#DAA520" opacity="0.2" />
      {/* Petal shapes at midpoints */}
      <ellipse cx="65" cy="25" rx="6" ry="3" transform="rotate(-45 65 25)" fill="#6B1D5E" opacity="0.06" />
      <ellipse cx="65" cy="65" rx="6" ry="3" transform="rotate(45 65 65)" fill="#6B1D5E" opacity="0.06" />
      <ellipse cx="25" cy="25" rx="6" ry="3" transform="rotate(45 25 25)" fill="#6B1D5E" opacity="0.06" />
      <ellipse cx="25" cy="65" rx="6" ry="3" transform="rotate(-45 25 65)" fill="#6B1D5E" opacity="0.06" />
      {/* Dot grid along edges */}
      {[15, 25, 35, 55, 65, 75].map((v) => (
        <g key={v}>
          <circle cx={v} cy="5" r="0.8" fill="#DAA520" opacity="0.15" />
          <circle cx={v} cy="85" r="0.8" fill="#DAA520" opacity="0.15" />
          <circle cx="5" cy={v} r="0.8" fill="#DAA520" opacity="0.15" />
          <circle cx="85" cy={v} r="0.8" fill="#DAA520" opacity="0.15" />
        </g>
      ))}
    </svg>
  )
}

export default function RangoliFestive({ data, photo }: Props) {
  const p = data.personal
  const h = data.horoscope
  const e = data.education
  const pr = data.professional
  const f = data.family
  const a = data.about
  const pp = data.partnerPreferences
  const c = data.contact

  return (
    <div className="a4-page p-0 overflow-hidden" style={{ fontFamily: "'Inter', sans-serif", background: 'linear-gradient(135deg, #FDF8FF 0%, #FFF8FC 30%, #FFFDF5 60%, #FDF8FF 100%)' }}>

      {/* Decorative border — purple with gold dots */}
      <div className="absolute inset-[10px] border-2 rounded-sm" style={{ borderColor: '#6B1D5E' }}>
        <div className="absolute inset-[3px] border rounded-sm" style={{ borderColor: '#DAA52066' }} />
      </div>

      {/* Dot border pattern (inner) */}
      <svg className="absolute inset-[6px] w-[calc(100%-12px)] h-[calc(100%-12px)]" viewBox="0 0 782 1111" fill="#DAA520" preserveAspectRatio="none">
        {/* Top edge dots */}
        {Array.from({ length: 40 }).map((_, i) => (
          <circle key={`t${i}`} cx={20 + i * 19} cy="4" r="1.2" opacity="0.2" />
        ))}
        {/* Bottom edge dots */}
        {Array.from({ length: 40 }).map((_, i) => (
          <circle key={`b${i}`} cx={20 + i * 19} cy="1107" r="1.2" opacity="0.2" />
        ))}
        {/* Left edge dots */}
        {Array.from({ length: 56 }).map((_, i) => (
          <circle key={`l${i}`} cx="4" cy={20 + i * 19} r="1.2" opacity="0.2" />
        ))}
        {/* Right edge dots */}
        {Array.from({ length: 56 }).map((_, i) => (
          <circle key={`r${i}`} cx="778" cy={20 + i * 19} r="1.2" opacity="0.2" />
        ))}
      </svg>

      {/* Corner rangoli decorations */}
      <RangoliCorner className="top-[4px] left-[4px]" />
      <RangoliCorner className="top-[4px] right-[4px] -scale-x-100" />
      <RangoliCorner className="bottom-[4px] left-[4px] -scale-y-100" />
      <RangoliCorner className="bottom-[4px] right-[4px] -scale-x-100 -scale-y-100" />

      {/* Central background rangoli mandala */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] opacity-[0.035]" viewBox="0 0 200 200" fill="none">
        {/* Outer ring of dots */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 15 * Math.PI) / 180
          return <circle key={i} cx={100 + 90 * Math.cos(angle)} cy={100 + 90 * Math.sin(angle)} r="3" fill="#6B1D5E" />
        })}
        {/* Diamond ring */}
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x="95" y="30" width="10" height="10" transform={`rotate(${i * 45} 100 100)`} fill="#DAA520" />
        ))}
        {/* Inner petal ring */}
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="50" rx="8" ry="20" transform={`rotate(${i * 30} 100 100)`} fill="#6B1D5E" opacity="0.5" />
        ))}
        {/* Center flower */}
        {Array.from({ length: 6 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="75" rx="6" ry="18" transform={`rotate(${i * 60} 100 100)`} fill="#DAA520" opacity="0.5" />
        ))}
        <circle cx="100" cy="100" r="12" fill="#6B1D5E" opacity="0.4" />
        <circle cx="100" cy="100" r="6" fill="#DAA520" opacity="0.5" />
      </svg>

      <div className="relative px-9 py-7">
        {/* Header */}
        <div className="text-center mb-1">
          {/* Om with rangoli frame */}
          <svg className="w-14 h-14 mx-auto" viewBox="0 0 100 100" fill="none">
            {/* Rangoli frame — concentric circles with dots */}
            <circle cx="50" cy="50" r="40" stroke="#DAA520" strokeWidth="0.8" opacity="0.3" />
            <circle cx="50" cy="50" r="34" stroke="#6B1D5E" strokeWidth="0.5" opacity="0.2" />
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180
              return <circle key={i} cx={50 + 40 * Math.cos(angle)} cy={50 + 40 * Math.sin(angle)} r="1.8" fill="#DAA520" opacity="0.4" />
            })}
            <text x="50" y="62" textAnchor="middle" fontSize="38" fill="#6B1D5E" fontFamily="serif" opacity="0.85">ॐ</text>
          </svg>
          <p className="font-bold text-[12px] mt-0.5 tracking-wider" style={{ color: '#6B1D5E', fontFamily: "'Noto Serif Devanagari', 'Playfair Display', serif" }}>
            || श्री गणेशाय नमः ||
          </p>
          <div className="flex items-center justify-center gap-2 mt-1.5">
            <div className="flex gap-1">
              {[4, 3, 2, 1].map((s) => (
                <span key={s} className="block rounded-full" style={{ width: s * 2 + 2, height: s * 2 + 2, background: '#DAA520', opacity: 0.2 + s * 0.1 }} />
              ))}
            </div>
            <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, #DAA520, #6B1D5E44)' }} />
            <svg width="8" height="8" viewBox="0 0 10 10" fill="#DAA520"><path d="M5 0 L6.5 3.5 L10 5 L6.5 6.5 L5 10 L3.5 6.5 L0 5 L3.5 3.5 Z" /></svg>
            <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, #6B1D5E44, #DAA520)' }} />
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((s) => (
                <span key={s} className="block rounded-full" style={{ width: s * 2 + 2, height: s * 2 + 2, background: '#DAA520', opacity: 0.2 + s * 0.1 }} />
              ))}
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="mt-2">
          <h1 className="text-[22px] font-bold tracking-wider" style={{ color: '#6B1D5E', fontFamily: "'Playfair Display', serif" }}>
            BIODATA
          </h1>
        </div>

        <div className="flex items-start justify-between">
          <div>
            {p.fullName && (
              <h2 className="text-[16px] mt-0.5 font-semibold" style={{ color: '#8B2D7E', fontFamily: "'Playfair Display', serif" }}>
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
