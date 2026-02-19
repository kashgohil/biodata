import { useBiodata } from '../context/BiodataContext'
import PhotoUpload from './PhotoUpload'
import type { BiodataData } from '../types/biodata'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { DatePicker } from '@/components/ui/date-picker'
import { heightOptions } from '@/utils/heightOptions'
import { Button } from '@/components/ui/button'
import {
  User,
  Star,
  GraduationCap,
  Briefcase,
  Users,
  Sparkles,
  Heart,
  Phone,
  Plus,
  Trash2,
} from 'lucide-react'

type InputConfig = {
  key: string
  label: string
  type?: 'text' | 'select' | 'textarea' | 'date' | 'number' | 'tel' | 'email' | 'height-select'
  options?: string[]
  placeholder?: string
  suffix?: string
  min?: number
  max?: number
}

function FieldGrid({
  fields,
  section,
  data,
  onChange,
}: {
  fields: InputConfig[]
  section: keyof BiodataData
  data: Record<string, string>
  onChange: (section: keyof BiodataData, key: string, value: string) => void
}) {
  function renderField(f: InputConfig) {
    const value = data[f.key] || ''

    switch (f.type) {
      case 'date':
        return (
          <DatePicker
            value={value}
            onChange={(v) => onChange(section, f.key, v)}
          />
        )

      case 'select':
        return (
          <Select value={value} onValueChange={(v) => onChange(section, f.key, v)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select..." />
            </SelectTrigger>
            <SelectContent>
              {f.options?.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )

      case 'height-select':
        return (
          <Select value={value} onValueChange={(v) => onChange(section, f.key, v)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select height..." />
            </SelectTrigger>
            <SelectContent>
              {heightOptions.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )

      case 'textarea':
        return (
          <Textarea
            value={value}
            onChange={(e) => onChange(section, f.key, e.target.value)}
            placeholder={f.placeholder}
            rows={3}
            className="resize-none"
          />
        )

      case 'number':
        return (
          <div className="relative">
            <Input
              type="number"
              value={value}
              onChange={(e) => onChange(section, f.key, e.target.value)}
              placeholder={f.placeholder}
              min={f.min}
              max={f.max}
              className={f.suffix ? 'pr-10' : ''}
            />
            {f.suffix && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none">
                {f.suffix}
              </span>
            )}
          </div>
        )

      case 'tel':
        return (
          <Input
            type="tel"
            value={value}
            onChange={(e) => onChange(section, f.key, e.target.value)}
            placeholder={f.placeholder}
          />
        )

      case 'email':
        return (
          <Input
            type="email"
            value={value}
            onChange={(e) => onChange(section, f.key, e.target.value)}
            placeholder={f.placeholder}
          />
        )

      default:
        return (
          <Input
            type="text"
            value={value}
            onChange={(e) => onChange(section, f.key, e.target.value)}
            placeholder={f.placeholder}
          />
        )
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {fields.map((f) => (
        <div key={f.key} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
          <Label className="text-gray-600 mb-1.5">{f.label}</Label>
          {renderField(f)}
        </div>
      ))}
    </div>
  )
}

const personalFieldsRest: InputConfig[] = [
  { key: 'placeOfBirth', label: 'Place of Birth', placeholder: 'e.g. Jaipur, Rajasthan' },
  { key: 'age', label: 'Age', type: 'number', placeholder: 'e.g. 28', min: 18, max: 99 },
  { key: 'height', label: 'Height', type: 'height-select' },
  { key: 'weight', label: 'Weight', type: 'number', placeholder: 'e.g. 55', suffix: 'kg', min: 30, max: 200 },
  { key: 'complexion', label: 'Complexion', type: 'select', options: ['Fair', 'Very Fair', 'Wheatish', 'Dusky', 'Dark'] },
  { key: 'bloodGroup', label: 'Blood Group', type: 'select', options: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'] },
  { key: 'maritalStatus', label: 'Marital Status', type: 'select', options: ['Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce'] },
  { key: 'motherTongue', label: 'Mother Tongue', placeholder: 'e.g. Hindi' },
  { key: 'religion', label: 'Religion', placeholder: 'e.g. Hindu' },
  { key: 'caste', label: 'Caste', placeholder: 'e.g. Brahmin' },
  { key: 'subCaste', label: 'Sub-Caste', placeholder: 'e.g. Gaur' },
  { key: 'nationality', label: 'Nationality', placeholder: 'e.g. Indian' },
  { key: 'currentCity', label: 'Current City', placeholder: 'e.g. Mumbai, Maharashtra' },
]

const horoscopeFields: InputConfig[] = [
  { key: 'rashi', label: 'Rashi (Moon Sign)', placeholder: 'e.g. Meen (Pisces)' },
  { key: 'nakshatra', label: 'Nakshatra', placeholder: 'e.g. Revati' },
  { key: 'gotra', label: 'Gotra', placeholder: 'e.g. Bharadwaj' },
  { key: 'manglikStatus', label: 'Manglik Status', type: 'select', options: ['Manglik', 'Non-Manglik', 'Anshik Manglik', 'Not Sure'] },
  { key: 'gana', label: 'Gana', type: 'select', options: ['Dev', 'Manushya', 'Rakshas'] },
  { key: 'nadi', label: 'Nadi', type: 'select', options: ['Aadi (Vata)', 'Madhya (Pitta)', 'Antya (Kapha)'] },
]

const educationFields: InputConfig[] = [
  { key: 'highestDegree', label: 'Degree', placeholder: 'e.g. MBA (Finance)' },
  { key: 'university', label: 'University / Institute', placeholder: 'e.g. IIM Ahmedabad' },
  { key: 'additionalQualifications', label: 'Additional Qualifications', type: 'textarea', placeholder: 'e.g. CA Inter, B.Com (Hons)' },
]

const professionalFields: InputConfig[] = [
  { key: 'occupation', label: 'Occupation', placeholder: 'e.g. Finance Manager' },
  { key: 'designation', label: 'Designation', placeholder: 'e.g. Senior Manager' },
  { key: 'company', label: 'Company / Organization', placeholder: 'e.g. Deloitte India' },
  { key: 'workLocation', label: 'Work Location', placeholder: 'e.g. Mumbai' },
  { key: 'annualIncome', label: 'Annual Income', placeholder: 'e.g. 18 LPA' },
]

const familyFields: InputConfig[] = [
  { key: 'fatherName', label: "Father's Name", placeholder: 'e.g. Shri Rajesh Kumar Sharma' },
  { key: 'fatherOccupation', label: "Father's Occupation", placeholder: 'e.g. Retired Government Officer' },
  { key: 'motherName', label: "Mother's Name", placeholder: 'e.g. Smt. Sunita Sharma' },
  { key: 'motherOccupation', label: "Mother's Occupation", placeholder: 'e.g. Homemaker' },
  { key: 'mosal', label: 'Mosal', placeholder: 'e.g. Patel' },
  { key: 'familyType', label: 'Family Type', type: 'select', options: ['Joint', 'Nuclear', 'Extended'] },
  { key: 'familyStatus', label: 'Family Status', type: 'select', options: ['Middle Class', 'Upper Middle Class', 'Rich', 'Affluent'] },
  { key: 'familyValues', label: 'Family Values', type: 'select', options: ['Traditional', 'Moderate', 'Liberal'] },
  { key: 'nativePlace', label: 'Native Place', placeholder: 'e.g. Jaipur, Rajasthan' },
]

const aboutFields: InputConfig[] = [
  { key: 'aboutMe', label: 'About Me', type: 'textarea', placeholder: 'Brief description about yourself...' },
  { key: 'hobbies', label: 'Hobbies & Interests', placeholder: 'e.g. Reading, Classical Dance, Cooking' },
  { key: 'diet', label: 'Diet', type: 'select', options: ['Vegetarian', 'Non-Vegetarian', 'Eggetarian', 'Vegan', 'Jain'] },
  { key: 'smoking', label: 'Smoking', type: 'select', options: ['No', 'Yes', 'Occasionally'] },
  { key: 'drinking', label: 'Drinking', type: 'select', options: ['No', 'Yes', 'Occasionally', 'Socially'] },
]

const partnerFields: InputConfig[] = [
  { key: 'ageRange', label: 'Preferred Age Range', placeholder: 'e.g. 28-33 years' },
  { key: 'heightRange', label: 'Preferred Height Range', placeholder: "e.g. 5'7\" - 6'0\"" },
  { key: 'educationPref', label: 'Education Preference', placeholder: 'e.g. MBA / Engineering / CA' },
  { key: 'professionPref', label: 'Profession Preference', placeholder: 'e.g. Well Settled Professional' },
  { key: 'castePref', label: 'Caste Preference', placeholder: 'e.g. Brahmin Preferred' },
  { key: 'locationPref', label: 'Location Preference', placeholder: 'e.g. Metro Cities' },
  { key: 'manglikPref', label: 'Manglik Preference', type: 'select', options: ['No Preference', 'Manglik Preferred', 'Non-Manglik Preferred'] },
  { key: 'description', label: 'Additional Preferences', type: 'textarea', placeholder: 'Any other preferences...' },
]

const contactFields: InputConfig[] = [
  { key: 'contactPerson', label: 'Contact Person', placeholder: 'e.g. Shri Rajesh Kumar Sharma (Father)' },
  { key: 'email', label: 'Email Address', type: 'email', placeholder: 'e.g. family@email.com' },
  { key: 'address', label: 'Address', type: 'textarea', placeholder: 'Residential address...' },
]

export default function DetailsForm() {
  const {
    data, updateSection,
    updateMobileNumber, addMobileNumber, removeMobileNumber,
    addSibling, removeSibling, updateSibling,
  } = useBiodata()

  const handleChange = (section: keyof BiodataData, key: string, value: string) => {
    updateSection(section, { [key]: value } as never)
  }

  return (
    <div className="space-y-4">
      <Accordion type="multiple" defaultValue={['personal']} className="space-y-4">
        <AccordionItem value="personal">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <User className="size-5 text-amber-700" />
              <h3 className="font-heading font-semibold text-amber-900">Personal Details</h3>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex gap-4 mb-4">
              <PhotoUpload compact />
              <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600 mb-1.5">Name</Label>
                  <Input
                    type="text"
                    value={data.personal.fullName || ''}
                    onChange={(e) => handleChange('personal', 'fullName', e.target.value)}
                    placeholder="e.g. Priya Sharma"
                  />
                </div>
                <div>
                  <Label className="text-gray-600 mb-1.5">Date of Birth</Label>
                  <DatePicker
                    value={data.personal.dateOfBirth || ''}
                    onChange={(v) => handleChange('personal', 'dateOfBirth', v)}
                  />
                </div>
              </div>
            </div>
            <FieldGrid fields={personalFieldsRest} section="personal" data={data.personal as unknown as Record<string, string>} onChange={handleChange} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="horoscope">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <Star className="size-5 text-amber-700" />
              <h3 className="font-heading font-semibold text-amber-900">Horoscope Details</h3>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <FieldGrid fields={horoscopeFields} section="horoscope" data={data.horoscope as unknown as Record<string, string>} onChange={handleChange} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="education">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <GraduationCap className="size-5 text-amber-700" />
              <h3 className="font-heading font-semibold text-amber-900">Education</h3>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <FieldGrid fields={educationFields} section="education" data={data.education as unknown as Record<string, string>} onChange={handleChange} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="professional">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <Briefcase className="size-5 text-amber-700" />
              <h3 className="font-heading font-semibold text-amber-900">Professional Details</h3>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <FieldGrid fields={professionalFields} section="professional" data={data.professional as unknown as Record<string, string>} onChange={handleChange} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="family">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <Users className="size-5 text-amber-700" />
              <h3 className="font-heading font-semibold text-amber-900">Family Details</h3>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <FieldGrid fields={familyFields} section="family" data={data.family as unknown as Record<string, string>} onChange={handleChange} />

            {/* Siblings +/- */}
            <div className="mt-4">
              <Label className="text-gray-600 mb-1.5">Siblings</Label>
              <div className="space-y-2">
                {data.family.siblings.map((sibling, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <Select value={sibling.relation} onValueChange={(v) => updateSibling(i, 'relation', v)}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Relation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Brother">Brother</SelectItem>
                        <SelectItem value="Sister">Sister</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={sibling.married} onValueChange={(v) => updateSibling(i, 'married', v)}>
                      <SelectTrigger className="w-36">
                        <SelectValue placeholder="Married?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Married">Married</SelectItem>
                        <SelectItem value="Unmarried">Unmarried</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeSibling(i)}
                      className="shrink-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addSibling}
                  className="border-dashed border-amber-300 text-amber-700 hover:bg-amber-50 hover:text-amber-800"
                >
                  <Plus className="size-4 mr-1.5" />
                  Add Sibling
                </Button>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="about">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <Sparkles className="size-5 text-amber-700" />
              <h3 className="font-heading font-semibold text-amber-900">About Me</h3>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <FieldGrid fields={aboutFields} section="about" data={data.about as unknown as Record<string, string>} onChange={handleChange} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="partnerPreferences">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <Heart className="size-5 text-amber-700" />
              <h3 className="font-heading font-semibold text-amber-900">Partner Preferences</h3>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <FieldGrid fields={partnerFields} section="partnerPreferences" data={data.partnerPreferences as unknown as Record<string, string>} onChange={handleChange} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="contact">
          <AccordionTrigger>
            <div className="flex items-center gap-3">
              <Phone className="size-5 text-amber-700" />
              <h3 className="font-heading font-semibold text-amber-900">Contact Details</h3>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactFields.map((f) => (
                <div key={f.key} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
                  <Label className="text-gray-600 mb-1.5">{f.label}</Label>
                  {f.type === 'textarea' ? (
                    <Textarea
                      value={(data.contact as unknown as Record<string, string>)[f.key] || ''}
                      onChange={(e) => handleChange('contact', f.key, e.target.value)}
                      placeholder={f.placeholder}
                      rows={3}
                      className="resize-none"
                    />
                  ) : (
                    <Input
                      type={f.type || 'text'}
                      value={(data.contact as unknown as Record<string, string>)[f.key] || ''}
                      onChange={(e) => handleChange('contact', f.key, e.target.value)}
                      placeholder={f.placeholder}
                    />
                  )}
                </div>
              ))}

              {/* Mobile Numbers with +/- */}
              <div className="sm:col-span-2">
                <Label className="text-gray-600 mb-1.5">Mobile Number(s)</Label>
                <div className="space-y-2">
                  {data.contact.mobileNumbers.map((num, i) => (
                    <div key={i} className="flex gap-2">
                      <Input
                        type="tel"
                        value={num}
                        onChange={(e) => updateMobileNumber(i, e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                      />
                      {data.contact.mobileNumbers.length > 1 && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeMobileNumber(i)}
                          className="shrink-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={addMobileNumber}
                    className="border-dashed border-amber-300 text-amber-700 hover:bg-amber-50 hover:text-amber-800"
                  >
                    <Plus className="size-4 mr-1.5" />
                    Add Mobile Number
                  </Button>
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
