import type { BiodataData, SiblingEntry } from "../types/biodata";

interface Props {
	data: BiodataData;
	photo: string | null;
}

function formatSiblings(siblings: SiblingEntry[]): string {
	const filled = siblings.filter((s) => s.relation);
	if (filled.length === 0) return "";
	return filled
		.map((s) => `1 ${s.relation}${s.married ? ` (${s.married})` : ""}`)
		.join(", ");
}

function Row({ label, value }: { label: string; value: string }) {
	if (!value) return null;
	return (
		<div className="flex py-1">
			<span className="w-40 shrink-0 text-[#722F37] font-medium text-sm">
				{label}
			</span>
			<span className="text-[#722F37] text-sm mr-2">:</span>
			<span className="text-gray-800 text-sm whitespace-pre-line">{value}</span>
		</div>
	);
}

function SectionTitle({ title }: { title: string }) {
	return (
		<div className="mt-5 mb-2">
			<h3
				className="inline text-sm font-bold text-[#6B0F1A] tracking-widest uppercase"
				style={{ fontFamily: "'Playfair Display', serif" }}
			>
				{title}
			</h3>
			<div
				className="h-0.5 bg-[#CFB53B] mt-1"
				style={{ width: `${title.length + 2}ch` }}
			/>
		</div>
	);
}

export default function RoyalElegant({ data, photo }: Props) {
	const p = data.personal;
	const h = data.horoscope;
	const e = data.education;
	const pr = data.professional;
	const f = data.family;
	const a = data.about;
	const pp = data.partnerPreferences;
	const c = data.contact;

	return (
		<div
			className="a4-page bg-[#FFFFF0] p-0"
			style={{ fontFamily: "'Inter', sans-serif" }}
		>
			{/* Thick maroon border with gold inner */}
			<div className="absolute inset-2 border-3 border-[#6B0F1A]">
				<div className="absolute inset-1.5 border border-[#CFB53B]" />
			</div>

			<div className="relative px-10 py-6">
				{/* Header with Om */}
				<div className="text-center mb-2">
					<div className="inline-block">
						<svg
							className="w-10 h-10 mx-auto text-[#CFB53B]"
							viewBox="0 0 100 100"
							fill="currentColor"
						>
							<text
								x="50"
								y="72"
								textAnchor="middle"
								fontSize="65"
								fontFamily="serif"
							>
								ॐ
							</text>
						</svg>
					</div>
					<p
						className="text-[#6B0F1A] font-bold text-sm mt-1 tracking-wider"
						style={{
							fontFamily: "'Noto Serif Devanagari', 'Playfair Display', serif",
						}}
					>
						|| श्री गणेशाय नमः ||
					</p>
					<div className="flex items-center justify-center gap-3 mt-2">
						<div className="h-px w-16 bg-[#CFB53B]" />
						<svg
							className="w-4 h-4 text-[#CFB53B]"
							viewBox="0 0 20 20"
							fill="currentColor"
						>
							<path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" />
						</svg>
						<div className="h-px w-16 bg-[#CFB53B]" />
					</div>
				</div>

				{/* Title */}
				<div className="mt-2">
					<h1
						className="text-2xl font-bold text-[#6B0F1A] tracking-wide"
						style={{ fontFamily: "'Playfair Display', serif" }}
					>
						BIODATA
					</h1>
				</div>
				<div className="flex items-start justify-between">
					<div>
						{/* Personal */}
						<SectionTitle title="Personal Details" />
						<div className="grid grid-cols-1">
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
							<Row
								label="Caste / Sub-caste"
								value={[p.caste, p.subCaste].filter(Boolean).join(" / ")}
							/>
							<Row label="Nationality" value={p.nationality} />
							<Row label="Current City" value={p.currentCity} />
						</div>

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
								<Row
									label="Other Qualifications"
									value={e.additionalQualifications}
								/>
							</>
						)}

						{/* Professional */}
						{(pr.occupation || pr.company) && (
							<>
								<SectionTitle title="Professional Details" />
								<Row label="Occupation" value={pr.occupation} />
								<Row label="Designation" value={pr.designation} />
								<Row
									label="Company"
									value={[pr.company, pr.workLocation]
										.filter(Boolean)
										.join(", ")}
								/>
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
								<SectionTitle title="Contact Details" />
								<Row label="Contact Person" value={c.contactPerson} />
								{c.mobileNumbers.filter(Boolean).map((num, i) => (
									<Row key={i} label={i === 0 ? "Mobile" : ""} value={num} />
								))}
								<Row label="Email" value={c.email} />
								<Row label="Address" value={c.address} />
							</>
						)}
					</div>
					{/* Photo — absolute top-right */}
					{photo && (
						<div className="shrink-0 mt-4">
							<div
								className="w-72 border-3 border-[#CFB53B] shadow-lg overflow-hidden rounded-sm"
								style={{ aspectRatio: "3/4" }}
							>
								<img
									src={photo}
									alt="Photo"
									className="w-full h-full object-cover"
								/>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
