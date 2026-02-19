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
    <div className="flex py-0.5">
      <span className="w-40 flex-shrink-0 text-[#B76E79] font-medium text-sm">{label}</span>
      <span className="text-gray-400 text-sm mr-2">:</span>
      <span className="text-[#333] text-sm whitespace-pre-line">{value}</span>
    </div>
  )
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mt-4 mb-2 flex items-center gap-3">
      <div className="w-1 h-5 bg-[#B76E79] rounded-full" />
      <h3 className="text-xs font-bold text-[#B76E79] tracking-[0.2em] uppercase"
        style={{ fontFamily: "'Inter', sans-serif" }}>
        {title}
      </h3>
    </div>
  )
}

export default function ModernFusion({ data, photo }: Props) {
  const p = data.personal
  const h = data.horoscope
  const e = data.education
  const pr = data.professional
  const f = data.family
  const a = data.about
  const pp = data.partnerPreferences
  const c = data.contact

  return (
    <div className="a4-page bg-[#FFF0F5] p-0" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Thin border */}
      <div className="absolute inset-3 border border-[#B76E79]/30 rounded" />

      {/* Mandala watermark center */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] text-[#B76E79] opacity-[0.04]"
        viewBox="0 0 200 200" fill="currentColor">
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="100" rx="80" ry="30"
            transform={`rotate(${i * 15} 100 100)`} fill="none" stroke="currentColor" strokeWidth="0.5" />
        ))}
        <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="100" cy="100" r="20" fill="none" stroke="currentColor" strokeWidth="0.3" />
      </svg>

      {/* Subtle corner decorations */}
      {[
        'top-4 left-4',
        'top-4 right-4 -scale-x-100',
        'bottom-4 left-4 -scale-y-100',
        'bottom-4 right-4 -scale-x-100 -scale-y-100',
      ].map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-10 h-10 text-[#B76E79] opacity-30`} viewBox="0 0 40 40" fill="none" stroke="currentColor">
          <path d="M0,20 Q0,0 20,0" strokeWidth="1" />
          <path d="M0,15 Q0,5 15,0" strokeWidth="0.5" />
          <circle cx="3" cy="3" r="1.5" fill="currentColor" />
        </svg>
      ))}

      <div className="relative px-10 py-7">
        {/* Header */}
        <div className="text-center mb-2">
          {/* Minimal Ganesha silhouette */}
          <svg className="w-8 h-8 mx-auto text-[#B76E79] opacity-70" viewBox="0 0 100 100" fill="currentColor">
            <text x="50" y="72" textAnchor="middle" fontSize="65" fontFamily="serif">ॐ</text>
          </svg>
          <p className="text-[#B76E79] text-xs mt-1 tracking-[0.15em]"
            style={{ fontFamily: "'Noto Serif Devanagari', serif" }}>
            || श्री गणेशाय नमः ||
          </p>
        </div>

        {/* Title */}
        <div className="mt-3">
          <h1 className="text-2xl font-light text-[#333] tracking-widest uppercase"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Biodata
          </h1>
        </div>

        <div className="flex items-start justify-between">
          <div>
            {p.fullName && (
              <h2 className="text-lg text-[#B76E79] mt-0.5 font-medium"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                {p.fullName}
              </h2>
            )}
            <div className="w-12 h-0.5 bg-[#B76E79] mt-2 rounded-full" />

        {/* Personal */}
        <SectionTitle title="Personal Details" />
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

        {/* Horoscope */}
        {(h.rashi || h.nakshatra || h.gotra || h.manglikStatus) && (
          <>
            <SectionTitle title="Horoscope Details" />
            <Row label="Rashi" value={h.rashi} />
            <Row label="Nakshatra" value={h.nakshatra} />
            <Row label="Gotra" value={h.gotra} />
            <Row label="Manglik Status" value={h.manglikStatus} />
            <Row label="Gana" value={h.gana} />
            <Row label="Nadi" value={h.nadi} />
          </>
        )}

        {/* Education */}
        {(e.highestDegree || e.university) && (
          <>
            <SectionTitle title="Education" />
            <Row label="Degree" value={e.highestDegree} />
            <Row label="University" value={e.university} />
            <Row label="Other Qualifications" value={e.additionalQualifications} />
          </>
        )}

        {/* Professional */}
        {(pr.occupation || pr.company) && (
          <>
            <SectionTitle title="Professional" />
            <Row label="Occupation" value={pr.occupation} />
            <Row label="Designation" value={pr.designation} />
            <Row label="Company" value={[pr.company, pr.workLocation].filter(Boolean).join(', ')} />
            <Row label="Annual Income" value={pr.annualIncome} />
          </>
        )}

        {/* Family */}
        {(f.fatherName || f.motherName) && (
          <>
            <SectionTitle title="Family Details" />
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
          </>
        )}

        {/* About */}
        {(a.aboutMe || a.hobbies) && (
          <>
            <SectionTitle title="About" />
            <Row label="About" value={a.aboutMe} />
            <Row label="Hobbies" value={a.hobbies} />
            <Row label="Diet" value={a.diet} />
            <Row label="Smoking" value={a.smoking} />
            <Row label="Drinking" value={a.drinking} />
          </>
        )}

        {/* Partner Preferences */}
        {(pp.ageRange || pp.description) && (
          <>
            <SectionTitle title="Partner Preferences" />
            <Row label="Age" value={pp.ageRange} />
            <Row label="Height" value={pp.heightRange} />
            <Row label="Education" value={pp.educationPref} />
            <Row label="Profession" value={pp.professionPref} />
            <Row label="Caste" value={pp.castePref} />
            <Row label="Location" value={pp.locationPref} />
            <Row label="Manglik" value={pp.manglikPref} />
            <Row label="Other" value={pp.description} />
          </>
        )}

        {/* Contact */}
        {(c.contactPerson || c.mobileNumbers.some(Boolean)) && (
          <>
            <SectionTitle title="Contact" />
            <Row label="Contact Person" value={c.contactPerson} />
            {c.mobileNumbers.filter(Boolean).map((num, i) => (
              <Row key={i} label={i === 0 ? 'Mobile' : ''} value={num} />
            ))}
            <Row label="Email" value={c.email} />
            <Row label="Address" value={c.address} />
          </>
        )}
          </div>
          {/* Photo */}
          {photo && (
            <div className="shrink-0 mt-4">
              <div className="w-72 border-2 border-[#B76E79]/40 shadow-lg overflow-hidden rounded-sm"
                style={{ aspectRatio: '3/4' }}>
                <img src={photo} alt="Photo" className="w-full h-full object-cover" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
