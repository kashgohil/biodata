import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { BiodataData, SiblingEntry, TemplateId } from '../types/biodata'
import { emptyBiodata } from '../utils/sampleData'
import {
  loadBiodata,
  loadPhoto,
  loadTemplate,
  saveBiodata,
  savePhoto,
  saveTemplate,
} from '../utils/storage'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function migrateBiodata(raw: any): BiodataData {
  const data = { ...raw }
  // Migrate old contacts[] array back to single contact
  if (data.contacts && Array.isArray(data.contacts)) {
    data.contact = data.contacts[0] ?? emptyBiodata.contact
    delete data.contacts
  }
  // Migrate old mobileNumber string to mobileNumbers array
  if (data.contact && typeof data.contact.mobileNumber === 'string') {
    data.contact.mobileNumbers = data.contact.mobileNumber
      ? [data.contact.mobileNumber]
      : ['']
    delete data.contact.mobileNumber
  }
  if (data.contact && !Array.isArray(data.contact.mobileNumbers)) {
    data.contact.mobileNumbers = ['']
  }
  // Migrate old sibling formats to SiblingEntry[]
  if (data.family) {
    if (!Array.isArray(data.family.siblings)) {
      data.family.siblings = []
    }
    delete data.family.brothers
    delete data.family.sisters
    delete data.family.brothersMarried
    delete data.family.sistersMarried
    delete data.family.siblingsMarried
  }
  return data as BiodataData
}

interface BiodataContextType {
  data: BiodataData
  setData: (data: BiodataData) => void
  updateSection: <K extends keyof BiodataData>(section: K, values: Partial<BiodataData[K]>) => void
  updateMobileNumber: (index: number, value: string) => void
  addMobileNumber: () => void
  removeMobileNumber: (index: number) => void
  addSibling: () => void
  removeSibling: (index: number) => void
  updateSibling: (index: number, field: keyof SiblingEntry, value: string) => void
  selectedTemplate: TemplateId
  setSelectedTemplate: (id: TemplateId) => void
  photo: string | null
  setPhoto: (photo: string | null) => void
}

const BiodataContext = createContext<BiodataContextType | null>(null)

export function BiodataProvider({ children }: { children: ReactNode }) {
  const [data, setDataState] = useState<BiodataData>(() => {
    const loaded = loadBiodata()
    return loaded ? migrateBiodata(loaded) : emptyBiodata
  })
  const [selectedTemplate, setSelectedTemplateState] = useState<TemplateId>(
    () => loadTemplate() ?? 'classic-traditional'
  )
  const [photo, setPhotoState] = useState<string | null>(() => loadPhoto())

  const setData = (newData: BiodataData) => {
    setDataState(newData)
  }

  const updateSection = <K extends keyof BiodataData>(
    section: K,
    values: Partial<BiodataData[K]>
  ) => {
    setDataState((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...values },
    }))
  }

  const updateMobileNumber = (index: number, value: string) => {
    setDataState((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        mobileNumbers: prev.contact.mobileNumbers.map((n, i) => (i === index ? value : n)),
      },
    }))
  }

  const addMobileNumber = () => {
    setDataState((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        mobileNumbers: [...prev.contact.mobileNumbers, ''],
      },
    }))
  }

  const removeMobileNumber = (index: number) => {
    setDataState((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        mobileNumbers: prev.contact.mobileNumbers.filter((_, i) => i !== index),
      },
    }))
  }

  const addSibling = () => {
    setDataState((prev) => ({
      ...prev,
      family: { ...prev.family, siblings: [...prev.family.siblings, { relation: '', married: '' }] },
    }))
  }

  const removeSibling = (index: number) => {
    setDataState((prev) => ({
      ...prev,
      family: { ...prev.family, siblings: prev.family.siblings.filter((_, i) => i !== index) },
    }))
  }

  const updateSibling = (index: number, field: keyof SiblingEntry, value: string) => {
    setDataState((prev) => ({
      ...prev,
      family: {
        ...prev.family,
        siblings: prev.family.siblings.map((s, i) => (i === index ? { ...s, [field]: value } : s)),
      },
    }))
  }

  const setSelectedTemplate = (id: TemplateId) => {
    setSelectedTemplateState(id)
  }

  const setPhoto = (newPhoto: string | null) => {
    setPhotoState(newPhoto)
  }

  // Persist on changes
  useEffect(() => {
    saveBiodata(data)
  }, [data])

  useEffect(() => {
    saveTemplate(selectedTemplate)
  }, [selectedTemplate])

  useEffect(() => {
    savePhoto(photo)
  }, [photo])

  return (
    <BiodataContext.Provider
      value={{
        data,
        setData,
        updateSection,
        updateMobileNumber,
        addMobileNumber,
        removeMobileNumber,
        addSibling,
        removeSibling,
        updateSibling,
        selectedTemplate,
        setSelectedTemplate,
        photo,
        setPhoto,
      }}
    >
      {children}
    </BiodataContext.Provider>
  )
}

export function useBiodata() {
  const ctx = useContext(BiodataContext)
  if (!ctx) throw new Error('useBiodata must be used within BiodataProvider')
  return ctx
}
