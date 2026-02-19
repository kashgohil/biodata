import type { BiodataData, TemplateId } from '../types/biodata'

const STORAGE_KEYS = {
  biodata: 'biodata-data',
  template: 'biodata-template',
  photo: 'biodata-photo',
} as const

export function loadBiodata(): BiodataData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.biodata)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function saveBiodata(data: BiodataData): void {
  try {
    localStorage.setItem(STORAGE_KEYS.biodata, JSON.stringify(data))
  } catch {
    // storage full or unavailable
  }
}

export function loadTemplate(): TemplateId | null {
  return localStorage.getItem(STORAGE_KEYS.template) as TemplateId | null
}

export function saveTemplate(id: TemplateId): void {
  localStorage.setItem(STORAGE_KEYS.template, id)
}

export function loadPhoto(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEYS.photo)
  } catch {
    return null
  }
}

export function savePhoto(dataUrl: string | null): void {
  try {
    if (dataUrl) {
      localStorage.setItem(STORAGE_KEYS.photo, dataUrl)
    } else {
      localStorage.removeItem(STORAGE_KEYS.photo)
    }
  } catch {
    // storage full
  }
}
