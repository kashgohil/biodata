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
      <td className="py-[3px] pr-3 font-medium text-[11.5px] whitespace-nowrap align-top" style={{ color: '#1a5c4c' }}>{label}</td>
      <td className="py-[3px] pr-2 text-[11.5px] align-top" style={{ color: '#1a5c4c' }}>:</td>
      <td className="py-[3px] text-[11.5px] whitespace-pre-line" style={{ color: '#2d3748' }}>{value}</td>
    </tr>
  )
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mt-4 mb-1.5 flex items-center gap-2">
      {/* Peacock feather eye */}
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
        <ellipse cx="10" cy="10" rx="8" ry="10" fill="#0d6e5b" opacity="0.15" />
        <ellipse cx="10" cy="10" rx="5" ry="7" fill="#1a8a6e" opacity="0.25" />
        <ellipse cx="10" cy="10" rx="3" ry="4" fill="#C5A548" opacity="0.6" />
        <circle cx="10" cy="10" r="1.5" fill="#0a3d2e" />
      </svg>
      <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: '#0d6e5b', fontFamily: "'Cormorant Garamond', 'Playfair Display', serif" }}>
        {title}
      </h3>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, #C5A548 0%, #0d6e5b33 40%, transparent 100%)' }} />
    </div>
  )
}

export default function PeacockParadise({ data, photo }: Props) {
  const p = data.personal
  const h = data.horoscope
  const e = data.education
  const pr = data.professional
  const f = data.family
  const a = data.about
  const pp = data.partnerPreferences
  const c = data.contact

  return (
    <div className="a4-page p-0 overflow-hidden" style={{ fontFamily: "'Inter', sans-serif", background: 'linear-gradient(170deg, #f0f7f4 0%, #e8f4ef 30%, #f5f0e0 100%)' }}>

      {/* Ornate double border — teal outer, gold inner */}
      <div className="absolute inset-[10px] border-2 rounded-sm" style={{ borderColor: '#0d6e5b' }}>
        <div className="absolute inset-[4px] border rounded-sm" style={{ borderColor: '#C5A548aa' }} />
      </div>

      {/* Top-left peacock feather cluster */}
      <svg className="absolute top-0 left-0 w-[180px] h-[220px] opacity-[0.12]" viewBox="0 0 180 220" fill="none">
        {/* Main feather shaft */}
        <path d="M20,220 Q30,150 50,80 Q55,60 60,40" stroke="#0d6e5b" strokeWidth="1.5" fill="none" />
        <path d="M10,220 Q25,140 55,70 Q70,35 80,15" stroke="#0d6e5b" strokeWidth="1" fill="none" />
        <path d="M35,220 Q40,160 45,100 Q48,80 40,55" stroke="#0d6e5b" strokeWidth="1" fill="none" />
        {/* Feather eye shapes */}
        <ellipse cx="60" cy="40" rx="20" ry="28" fill="#0d6e5b" opacity="0.3" />
        <ellipse cx="60" cy="40" rx="12" ry="18" fill="#1a8a6e" opacity="0.4" />
        <ellipse cx="60" cy="40" rx="6" ry="9" fill="#C5A548" opacity="0.5" />
        <circle cx="60" cy="40" r="3" fill="#0a3d2e" opacity="0.6" />

        <ellipse cx="80" cy="15" rx="18" ry="24" fill="#0d6e5b" opacity="0.25" />
        <ellipse cx="80" cy="15" rx="10" ry="15" fill="#1a8a6e" opacity="0.35" />
        <ellipse cx="80" cy="15" rx="5" ry="8" fill="#C5A548" opacity="0.45" />
        <circle cx="80" cy="15" r="2.5" fill="#0a3d2e" opacity="0.5" />

        <ellipse cx="40" cy="55" rx="16" ry="22" fill="#0d6e5b" opacity="0.2" />
        <ellipse cx="40" cy="55" rx="9" ry="14" fill="#1a8a6e" opacity="0.3" />
        <ellipse cx="40" cy="55" rx="4.5" ry="7" fill="#C5A548" opacity="0.4" />
        <circle cx="40" cy="55" r="2" fill="#0a3d2e" opacity="0.45" />
        {/* Barbs */}
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={i} x1={25 + i * 2} y1={220 - i * 12} x2={45 + i * 3} y2={210 - i * 12} stroke="#0d6e5b" strokeWidth="0.4" opacity="0.3" />
        ))}
      </svg>

      {/* Bottom-right peacock feather cluster (mirrored) */}
      <svg className="absolute bottom-0 right-0 w-[180px] h-[220px] opacity-[0.12]" viewBox="0 0 180 220" fill="none" style={{ transform: 'scale(-1, -1)' }}>
        <path d="M20,220 Q30,150 50,80 Q55,60 60,40" stroke="#0d6e5b" strokeWidth="1.5" fill="none" />
        <path d="M10,220 Q25,140 55,70 Q70,35 80,15" stroke="#0d6e5b" strokeWidth="1" fill="none" />
        <path d="M35,220 Q40,160 45,100 Q48,80 40,55" stroke="#0d6e5b" strokeWidth="1" fill="none" />
        <ellipse cx="60" cy="40" rx="20" ry="28" fill="#0d6e5b" opacity="0.3" />
        <ellipse cx="60" cy="40" rx="12" ry="18" fill="#1a8a6e" opacity="0.4" />
        <ellipse cx="60" cy="40" rx="6" ry="9" fill="#C5A548" opacity="0.5" />
        <circle cx="60" cy="40" r="3" fill="#0a3d2e" opacity="0.6" />
        <ellipse cx="80" cy="15" rx="18" ry="24" fill="#0d6e5b" opacity="0.25" />
        <ellipse cx="80" cy="15" rx="10" ry="15" fill="#1a8a6e" opacity="0.35" />
        <ellipse cx="80" cy="15" rx="5" ry="8" fill="#C5A548" opacity="0.45" />
        <circle cx="80" cy="15" r="2.5" fill="#0a3d2e" opacity="0.5" />
        <ellipse cx="40" cy="55" rx="16" ry="22" fill="#0d6e5b" opacity="0.2" />
        <ellipse cx="40" cy="55" rx="9" ry="14" fill="#1a8a6e" opacity="0.3" />
        <ellipse cx="40" cy="55" rx="4.5" ry="7" fill="#C5A548" opacity="0.4" />
        <circle cx="40" cy="55" r="2" fill="#0a3d2e" opacity="0.45" />
      </svg>

      {/* Gold corner filigree accents */}
      {[
        'top-[12px] left-[12px]',
        'top-[12px] right-[12px] -scale-x-100',
        'bottom-[12px] left-[12px] -scale-y-100',
        'bottom-[12px] right-[12px] -scale-x-100 -scale-y-100',
      ].map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-10 h-10`} viewBox="0 0 40 40" fill="none">
          <path d="M2,2 Q2,20 20,20 Q20,2 2,2 Z" stroke="#C5A548" strokeWidth="1" fill="#C5A548" fillOpacity="0.08" />
          <path d="M2,2 Q2,12 12,12 Q12,2 2,2 Z" stroke="#C5A548" strokeWidth="0.5" fill="#C5A548" fillOpacity="0.12" />
          <circle cx="5" cy="5" r="1.5" fill="#C5A548" opacity="0.5" />
        </svg>
      ))}

      <div className="relative px-9 py-7">
        {/* Header */}
        <div className="text-center mb-1">
          {/* Decorative Ganesha with peacock embellishment */}
          <svg className="w-12 h-12 mx-auto" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="24" fill="#0d6e5b" opacity="0.08" />
            <circle cx="50" cy="50" r="18" stroke="#C5A548" strokeWidth="0.8" fill="none" opacity="0.4" />
            <text x="50" y="60" textAnchor="middle" fontSize="36" fill="#0d6e5b" fontFamily="serif" opacity="0.9">ॐ</text>
          </svg>
          <p className="font-bold text-[12px] mt-1 tracking-wider" style={{ color: '#0d6e5b', fontFamily: "'Noto Serif Devanagari', 'Playfair Display', serif" }}>
            || श्री गणेशाय नमः ||
          </p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, transparent, #C5A548)' }} />
            <svg width="12" height="12" viewBox="0 0 20 20" fill="#C5A548">
              <path d="M10 0 L12.5 7.5 L20 10 L12.5 12.5 L10 20 L7.5 12.5 L0 10 L7.5 7.5 Z" />
            </svg>
            <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, #C5A548, transparent)' }} />
          </div>
        </div>

        {/* Title */}
        <div className="mt-2">
          <h1 className="text-[22px] font-bold tracking-wider" style={{ color: '#0d6e5b', fontFamily: "'Cormorant Garamond', 'Playfair Display', serif" }}>
            BIODATA
          </h1>
        </div>

        <div className="flex items-start justify-between">
          <div>
            {p.fullName && (
              <h2 className="text-[16px] mt-0.5 font-semibold" style={{ color: '#1a5c4c', fontFamily: "'Cormorant Garamond', 'Playfair Display', serif" }}>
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
                style={{ aspectRatio: '3/4', border: '2.5px solid #C5A548' }}>
                <img src={photo} alt="Photo" className="w-full h-full object-cover" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
