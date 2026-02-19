export interface PersonalDetails {
  fullName: string
  dateOfBirth: string
  placeOfBirth: string
  age: string
  height: string
  weight: string
  complexion: string
  bloodGroup: string
  maritalStatus: string
  motherTongue: string
  religion: string
  caste: string
  subCaste: string
  nationality: string
  currentCity: string
}

export interface HoroscopeDetails {
  rashi: string
  nakshatra: string
  gotra: string
  manglikStatus: string
  gana: string
  nadi: string
}

export interface EducationDetails {
  highestDegree: string
  university: string
  additionalQualifications: string
}

export interface ProfessionalDetails {
  occupation: string
  designation: string
  company: string
  workLocation: string
  annualIncome: string
}

export interface SiblingEntry {
  relation: string // 'Brother' | 'Sister'
  married: string  // 'Married' | 'Unmarried' | ''
}

export interface FamilyDetails {
  fatherName: string
  fatherOccupation: string
  motherName: string
  motherOccupation: string
  siblings: SiblingEntry[]
  mosal: string
  familyType: string
  familyStatus: string
  familyValues: string
  nativePlace: string
}

export interface AboutDetails {
  aboutMe: string
  hobbies: string
  diet: string
  smoking: string
  drinking: string
}

export interface PartnerPreferences {
  ageRange: string
  heightRange: string
  educationPref: string
  professionPref: string
  castePref: string
  locationPref: string
  manglikPref: string
  description: string
}

export interface ContactDetails {
  contactPerson: string
  mobileNumbers: string[]
  email: string
  address: string
}

export interface BiodataData {
  personal: PersonalDetails
  horoscope: HoroscopeDetails
  education: EducationDetails
  professional: ProfessionalDetails
  family: FamilyDetails
  about: AboutDetails
  partnerPreferences: PartnerPreferences
  contact: ContactDetails
}

export type TemplateId = 'classic-traditional' | 'royal-elegant' | 'modern-fusion' | 'peacock-paradise' | 'divine-lotus' | 'rangoli-festive' | 'sandalwood-grace'

export interface TemplateInfo {
  id: TemplateId
  name: string
  description: string
  colors: {
    primary: string
    secondary: string
    background: string
    accent: string
  }
}
