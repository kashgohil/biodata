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
      <td className="py-[3px] pr-3 font-medium text-[11.5px] whitespace-nowrap align-top" style={{ color: '#6B4226' }}>{label}</td>
      <td className="py-[3px] pr-2 text-[11.5px] align-top" style={{ color: '#6B4226' }}>:</td>
      <td className="py-[3px] text-[11.5px] whitespace-pre-line" style={{ color: '#3B2F2F' }}>{value}</td>
    </tr>
  )
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mt-4 mb-1.5 flex items-center gap-2">
      {/* Mehndi-style paisley icon */}
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
        <path d="M8,1 Q14,4 12,10 Q10,14 6,14 Q2,14 2,10 Q2,6 8,1 Z" fill="#8B6914" opacity="0.15" />
        <path d="M8,3 Q12,5 10,9 Q9,12 6,12 Q4,12 4,9 Q4,6 8,3 Z" fill="#8B6914" opacity="0.12" />
        <circle cx="7" cy="8" r="1.5" fill="#8B6914" opacity="0.2" />
      </svg>
      <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: '#6B4226', fontFamily: "'Libre Baskerville', 'Playfair Display', serif" }}>
        {title}
      </h3>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, #8B6914 0%, #8B691440 30%, transparent 80%)' }} />
    </div>
  )
}

/* Mehndi/Henna corner decoration */
function MehndiCorner({ className }: { className: string }) {
  return (
    <svg className={`absolute ${className} w-[100px] h-[100px]`} viewBox="0 0 100 100" fill="none">
      {/* Main paisley */}
      <path d="M15,80 Q10,50 25,30 Q35,18 50,15 Q40,25 35,40 Q30,55 35,70 Q38,78 30,82 Q20,85 15,80 Z" fill="#8B6914" opacity="0.06" stroke="#8B6914" strokeWidth="0.5" opacity="0.12" />
      {/* Inner paisley detail */}
      <path d="M22,72 Q18,50 30,35 Q38,26 45,24 Q38,32 34,44 Q31,54 34,64 Q35,70 30,73 Q25,75 22,72 Z" fill="#8B6914" opacity="0.05" stroke="#6B4226" strokeWidth="0.4" opacity="0.1" />
      {/* Spiral inside */}
      <path d="M28,60 Q26,48 34,40 Q36,45 33,52 Q32,56 28,60 Z" fill="#8B6914" opacity="0.06" />
      {/* Dots along paisley */}
      <circle cx="30" cy="30" r="1.2" fill="#8B6914" opacity="0.15" />
      <circle cx="25" cy="40" r="1" fill="#8B6914" opacity="0.12" />
      <circle cx="24" cy="50" r="1" fill="#8B6914" opacity="0.12" />
      <circle cx="25" cy="60" r="1" fill="#8B6914" opacity="0.12" />
      {/* Leaf/vine extending from paisley */}
      <path d="M50,15 Q60,12 70,15 Q65,18 58,16 Q55,15 50,15 Z" fill="#6B4226" opacity="0.06" />
      <path d="M70,15 Q78,20 80,30 Q76,25 72,20 Q70,18 70,15 Z" fill="#6B4226" opacity="0.05" />
      {/* Small flower */}
      <circle cx="80" cy="30" r="4" fill="#8B6914" opacity="0.04" />
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse key={i} cx="80" cy="26" rx="1.5" ry="4" transform={`rotate(${i * 60} 80 30)`} fill="#8B6914" opacity="0.05" />
      ))}
      <circle cx="80" cy="30" r="1.2" fill="#8B6914" opacity="0.1" />
      {/* Tiny dots accent */}
      <circle cx="38" cy="22" r="0.8" fill="#6B4226" opacity="0.1" />
      <circle cx="45" cy="18" r="0.8" fill="#6B4226" opacity="0.1" />
      <circle cx="55" cy="13" r="0.8" fill="#6B4226" opacity="0.1" />
      <circle cx="65" cy="13" r="0.8" fill="#6B4226" opacity="0.1" />
    </svg>
  )
}

export default function SandalwoodGrace({ data, photo }: Props) {
  const p = data.personal
  const h = data.horoscope
  const e = data.education
  const pr = data.professional
  const f = data.family
  const a = data.about
  const pp = data.partnerPreferences
  const c = data.contact

  return (
    <div className="a4-page p-0 overflow-hidden" style={{ fontFamily: "'Inter', sans-serif", background: 'linear-gradient(160deg, #FBF6EF 0%, #F5EDE0 40%, #FBF8F2 100%)' }}>

      {/* Warm border — brown outer, copper inner */}
      <div className="absolute inset-[10px] border-[1.5px] rounded-sm" style={{ borderColor: '#6B4226' }}>
        <div className="absolute inset-[4px] border rounded-sm" style={{ borderColor: '#8B691466' }} />
      </div>

      {/* Mehndi corner decorations */}
      <MehndiCorner className="top-[8px] left-[8px]" />
      <MehndiCorner className="top-[8px] right-[8px] -scale-x-100" />
      <MehndiCorner className="bottom-[8px] left-[8px] -scale-y-100" />
      <MehndiCorner className="bottom-[8px] right-[8px] -scale-x-100 -scale-y-100" />

      {/* Top decorative band */}
      <svg className="absolute top-[10px] left-[60px] right-[60px] h-[12px]" viewBox="0 0 674 12" fill="none" preserveAspectRatio="none">
        {Array.from({ length: 34 }).map((_, i) => (
          <g key={i}>
            <path d={`M${i * 20},6 Q${i * 20 + 5},1 ${i * 20 + 10},6 Q${i * 20 + 15},11 ${i * 20 + 20},6`} stroke="#8B6914" strokeWidth="0.5" fill="none" opacity="0.15" />
            <circle cx={i * 20 + 10} cy="6" r="0.8" fill="#8B6914" opacity="0.15" />
          </g>
        ))}
      </svg>

      {/* Bottom decorative band */}
      <svg className="absolute bottom-[10px] left-[60px] right-[60px] h-[12px]" viewBox="0 0 674 12" fill="none" preserveAspectRatio="none">
        {Array.from({ length: 34 }).map((_, i) => (
          <g key={i}>
            <path d={`M${i * 20},6 Q${i * 20 + 5},1 ${i * 20 + 10},6 Q${i * 20 + 15},11 ${i * 20 + 20},6`} stroke="#8B6914" strokeWidth="0.5" fill="none" opacity="0.15" />
            <circle cx={i * 20 + 10} cy="6" r="0.8" fill="#8B6914" opacity="0.15" />
          </g>
        ))}
      </svg>

      {/* Background mehndi mandala watermark */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] opacity-[0.03]" viewBox="0 0 200 200" fill="none">
        {/* Outer paisley ring */}
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 45} 100 100)`}>
            <path d="M100,20 Q108,40 105,60 Q103,70 100,65 Q97,70 95,60 Q92,40 100,20 Z" fill="#6B4226" opacity="0.5" />
            <circle cx="100" cy="25" r="3" fill="#8B6914" opacity="0.4" />
          </g>
        ))}
        {/* Inner flower */}
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="70" rx="5" ry="20" transform={`rotate(${i * 30} 100 100)`} fill="#6B4226" opacity="0.3" />
        ))}
        <circle cx="100" cy="100" r="15" fill="#8B6914" opacity="0.2" />
        <circle cx="100" cy="100" r="8" fill="#6B4226" opacity="0.2" />
        <circle cx="100" cy="100" r="3" fill="#8B6914" opacity="0.3" />
      </svg>

      <div className="relative px-9 py-7">
        {/* Header */}
        <div className="text-center mb-1">
          {/* Om in mehndi wreath */}
          <svg className="w-14 h-14 mx-auto" viewBox="0 0 100 100" fill="none">
            {/* Wreath of small leaves */}
            {Array.from({ length: 10 }).map((_, i) => {
              const angle = ((i * 36 - 90) * Math.PI) / 180
              const x = 50 + 32 * Math.cos(angle)
              const y = 50 + 32 * Math.sin(angle)
              const rot = i * 36
              return (
                <ellipse key={i} cx={x} cy={y} rx="3" ry="7" transform={`rotate(${rot} ${x} ${y})`} fill="#6B4226" opacity="0.12" />
              )
            })}
            <circle cx="50" cy="50" r="22" fill="#FBF6EF" stroke="#8B6914" strokeWidth="0.6" opacity="0.3" />
            <text x="50" y="60" textAnchor="middle" fontSize="32" fill="#6B4226" fontFamily="serif" opacity="0.85">ॐ</text>
          </svg>
          <p className="font-bold text-[12px] mt-0.5 tracking-wider" style={{ color: '#6B4226', fontFamily: "'Noto Serif Devanagari', 'Playfair Display', serif" }}>
            || श्री गणेशाय नमः ||
          </p>
          <div className="flex items-center justify-center gap-3 mt-1.5">
            {/* Mehndi vine divider */}
            <svg width="80" height="8" viewBox="0 0 80 8" fill="none">
              <path d="M0,4 Q10,0 20,4 Q30,8 40,4 Q50,0 60,4 Q70,8 80,4" stroke="#8B6914" strokeWidth="0.8" opacity="0.3" />
              <circle cx="40" cy="4" r="2" fill="#8B6914" opacity="0.2" />
            </svg>
            <svg width="8" height="8" viewBox="0 0 16 16" fill="#8B6914" opacity="0.4">
              <path d="M8,1 Q14,4 12,10 Q10,14 6,14 Q2,14 2,10 Q2,6 8,1 Z" />
            </svg>
            <svg width="80" height="8" viewBox="0 0 80 8" fill="none">
              <path d="M0,4 Q10,0 20,4 Q30,8 40,4 Q50,0 60,4 Q70,8 80,4" stroke="#8B6914" strokeWidth="0.8" opacity="0.3" />
              <circle cx="40" cy="4" r="2" fill="#8B6914" opacity="0.2" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <div className="mt-2">
          <h1 className="text-[22px] font-bold tracking-wider" style={{ color: '#6B4226', fontFamily: "'Libre Baskerville', 'Playfair Display', serif" }}>
            BIODATA
          </h1>
        </div>

        <div className="flex items-start justify-between">
          <div>
            {p.fullName && (
              <h2 className="text-[16px] mt-0.5 font-semibold" style={{ color: '#8B5E3C', fontFamily: "'Libre Baskerville', 'Playfair Display', serif" }}>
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
                style={{ aspectRatio: '3/4', border: '2px solid #8B6914' }}>
                <img src={photo} alt="Photo" className="w-full h-full object-cover" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
