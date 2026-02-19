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
      <td className="py-1 pr-3 text-amber-900 font-medium text-sm whitespace-nowrap align-top">{label}</td>
      <td className="py-1 pr-2 text-amber-900 text-sm align-top">:</td>
      <td className="py-1 text-gray-800 text-sm whitespace-pre-line">{value}</td>
    </tr>
  )
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mt-4 mb-2">
      <div className="bg-amber-600 text-white px-4 py-1.5 text-sm font-semibold tracking-wide"
        style={{ fontFamily: "'Playfair Display', serif" }}>
        {title}
      </div>
    </div>
  )
}

export default function ClassicTraditional({ data, photo }: Props) {
  const p = data.personal
  const h = data.horoscope
  const e = data.education
  const pr = data.professional
  const f = data.family
  const a = data.about
  const pp = data.partnerPreferences
  const c = data.contact

  return (
    <div className="a4-page bg-[#FFFDD0] p-0" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Ornate Border */}
      <div className="absolute inset-3 border-2 border-[#D4A017]">
        <div className="absolute inset-1 border border-[#D4A017]/50" />
      </div>

      {/* Corner Decorations */}
      {(['top-4 left-4', 'top-4 right-4 rotate-90', 'bottom-4 left-4 -rotate-90', 'bottom-4 right-4 rotate-180'] as const).map((pos, i) => (
        <svg key={i} className={`absolute ${pos} w-12 h-12 text-[#D4A017]`} viewBox="0 0 50 50" fill="currentColor">
          <path d="M0,0 Q25,5 50,0 Q45,25 50,50 Q25,45 0,50 Q5,25 0,0 Z" opacity="0.3" />
          <path d="M0,0 C10,10 15,5 25,0 C20,10 25,15 25,25 C15,20 10,25 0,25 C5,15 0,10 0,0 Z" opacity="0.5" />
        </svg>
      ))}

      <div className="relative px-10 py-8">
        {/* Ganesha Header */}
        <div className="text-center mb-1">
          <svg className="w-14 h-14 mx-auto text-[#B91C1C]" viewBox="0 0 100 100" fill="currentColor">
            <text x="50" y="70" textAnchor="middle" fontSize="70" fontFamily="serif">ॐ</text>
          </svg>
          <p className="text-[#B91C1C] font-bold text-base mt-1"
            style={{ fontFamily: "'Noto Serif Devanagari', 'Playfair Display', serif" }}>
            || श्री गणेशाय नमः ||
          </p>
          <div className="w-48 h-0.5 bg-[#D4A017] mx-auto mt-2" />
        </div>

        {/* Title */}
        <div className="mt-3">
          <h1 className="text-2xl font-bold text-[#B91C1C]"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            BIODATA
          </h1>
        </div>

        <div className="flex items-start justify-between">
          <div>
            {p.fullName && (
              <h2 className="text-lg text-[#800000] mt-0.5"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                {p.fullName}
              </h2>
            )}

        {/* Personal Details */}
        <SectionTitle title="PERSONAL DETAILS" />
        <table className="w-full">
          <tbody>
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
          </tbody>
        </table>

        {/* Horoscope */}
        {(h.rashi || h.nakshatra || h.gotra || h.manglikStatus) && (
          <>
            <SectionTitle title="HOROSCOPE DETAILS" />
            <table className="w-full">
              <tbody>
                <Row label="Rashi" value={h.rashi} />
                <Row label="Nakshatra" value={h.nakshatra} />
                <Row label="Gotra" value={h.gotra} />
                <Row label="Manglik Status" value={h.manglikStatus} />
                <Row label="Gana" value={h.gana} />
                <Row label="Nadi" value={h.nadi} />
              </tbody>
            </table>
          </>
        )}

        {/* Education */}
        {(e.highestDegree || e.university) && (
          <>
            <SectionTitle title="EDUCATION" />
            <table className="w-full">
              <tbody>
                <Row label="Degree" value={e.highestDegree} />
                <Row label="University" value={e.university} />
                <Row label="Other Qualifications" value={e.additionalQualifications} />
              </tbody>
            </table>
          </>
        )}

        {/* Professional */}
        {(pr.occupation || pr.company) && (
          <>
            <SectionTitle title="PROFESSIONAL DETAILS" />
            <table className="w-full">
              <tbody>
                <Row label="Occupation" value={pr.occupation} />
                <Row label="Designation" value={pr.designation} />
                <Row label="Company" value={[pr.company, pr.workLocation].filter(Boolean).join(', ')} />
                <Row label="Annual Income" value={pr.annualIncome} />
              </tbody>
            </table>
          </>
        )}

        {/* Family */}
        {(f.fatherName || f.motherName) && (
          <>
            <SectionTitle title="FAMILY DETAILS" />
            <table className="w-full">
              <tbody>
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
              </tbody>
            </table>
          </>
        )}

        {/* About */}
        {(a.aboutMe || a.hobbies) && (
          <>
            <SectionTitle title="ABOUT" />
            <table className="w-full">
              <tbody>
                <Row label="About" value={a.aboutMe} />
                <Row label="Hobbies" value={a.hobbies} />
                <Row label="Diet" value={a.diet} />
                <Row label="Smoking" value={a.smoking} />
                <Row label="Drinking" value={a.drinking} />
              </tbody>
            </table>
          </>
        )}

        {/* Partner Preferences */}
        {(pp.ageRange || pp.description) && (
          <>
            <SectionTitle title="PARTNER PREFERENCES" />
            <table className="w-full">
              <tbody>
                <Row label="Age" value={pp.ageRange} />
                <Row label="Height" value={pp.heightRange} />
                <Row label="Education" value={pp.educationPref} />
                <Row label="Profession" value={pp.professionPref} />
                <Row label="Caste" value={pp.castePref} />
                <Row label="Location" value={pp.locationPref} />
                <Row label="Manglik" value={pp.manglikPref} />
                <Row label="Other" value={pp.description} />
              </tbody>
            </table>
          </>
        )}

        {/* Contact */}
        {(c.contactPerson || c.mobileNumbers.some(Boolean)) && (
          <>
            <SectionTitle title="CONTACT DETAILS" />
            <table className="w-full">
              <tbody>
                <Row label="Contact Person" value={c.contactPerson} />
                {c.mobileNumbers.filter(Boolean).map((num, i) => (
                  <Row key={i} label={i === 0 ? 'Mobile' : ''} value={num} />
                ))}
                <Row label="Email" value={c.email} />
                <Row label="Address" value={c.address} />
              </tbody>
            </table>
          </>
        )}
          </div>
          {/* Photo */}
          {photo && (
            <div className="shrink-0 mt-4">
              <div className="w-72 border-3 border-[#D4A017] shadow-lg overflow-hidden rounded-sm"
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
