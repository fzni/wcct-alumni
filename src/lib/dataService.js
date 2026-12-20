import { isSupabaseConfigured, supabase } from './supabase'
import {
  SEED_ACHIEVEMENTS,
  SEED_ALUMNI,
  SEED_ANNOUNCEMENTS,
  SEED_COMMITTEE,
  SEED_CONTACT_MESSAGES,
  SEED_EVENTS,
  SEED_GALLERY,
  SEED_GIVE_BACK,
  SEED_MENTORING_REQUESTS,
  SEED_RSVPS,
} from '../data/seedData'

const STORAGE_KEYS = {
  alumni: 'wcct_demo_alumni_v1',
  committee: 'wcct_demo_committee_v1',
  events: 'wcct_demo_events_v2',
  rsvps: 'wcct_demo_rsvps_v1',
  announcements: 'wcct_demo_announcements_v1',
  achievements: 'wcct_demo_achievements_v1',
  gallery: 'wcct_demo_gallery_v2',
  giveBack: 'wcct_demo_give_back_v1',
  mentoring: 'wcct_demo_mentoring_v1',
  contact: 'wcct_demo_contact_v1',
}

function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback))
      return [...fallback]
    }
    return JSON.parse(raw)
  } catch {
    return [...fallback]
  }
}

function writeLocal(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

function makeId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export async function uploadImage(file, bucket = 'alumni-photos') {
  if (!file) return ''
  if (!isSupabaseConfigured) {
    return await fileToDataUrl(file)
  }
  const ext = file.name.split('.').pop() || 'jpg'
  const filePath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
  const { error } = await supabase.storage.from(bucket).upload(filePath, file, {
    cacheControl: '3600',
    upsert: false,
  })
  if (error) throw error
  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath)
  return data?.publicUrl || ''
}

function maskPrivateFields(row) {
  return {
    ...row,
    phone: row.consent_show_phone ? row.phone : null,
    email: row.consent_show_email ? row.email : null,
  }
}

// ============================================================================
// ALUMNI & DIRECTORY
// ============================================================================
export async function getPublicAlumni() {
  if (!isSupabaseConfigured) {
    const rows = readLocal(STORAGE_KEYS.alumni, SEED_ALUMNI)
    return rows
      .filter((a) => a.status === 'approved' && a.consent_show_profile)
      .map(maskPrivateFields)
      .sort((a, b) => a.full_name.localeCompare(b.full_name))
  }
  const { data, error } = await supabase
    .from('public_alumni_directory')
    .select('*')
    .order('full_name', { ascending: true })
  if (error) throw error
  return data || []
}

export async function getAllAlumniAdmin() {
  if (!isSupabaseConfigured) {
    return readLocal(STORAGE_KEYS.alumni, SEED_ALUMNI).sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    )
  }
  const { data, error } = await supabase
    .from('alumni')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function submitRegistration(payload, photoFile = null) {
  let photo_url = payload.photo_url || ''
  if (photoFile) {
    photo_url = await uploadImage(photoFile, 'alumni-photos')
  }
  const record = {
    full_name: payload.full_name.trim(),
    batch_year: String(payload.batch_year).trim(),
    class_section: payload.class_section?.trim() || '',
    roll_no: payload.roll_no?.trim() || '',
    profession: payload.profession.trim(),
    organisation: payload.organisation?.trim() || '',
    designation: payload.designation?.trim() || '',
    city: payload.city?.trim() || '',
    country: payload.country?.trim() || 'Pakistan',
    phone: payload.phone?.trim() || '',
    email: payload.email?.trim() || '',
    photo_url,
    bio: payload.bio?.trim() || '',
    willing_to_mentor: Boolean(payload.willing_to_mentor),
    mentor_field: payload.willing_to_mentor ? payload.mentor_field || '' : '',
    consent_show_profile: Boolean(payload.consent_show_profile),
    consent_show_phone: Boolean(payload.consent_show_phone),
    consent_show_email: Boolean(payload.consent_show_email),
    status: 'pending',
    is_featured: false,
    is_verified: false,
  }

  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.alumni, SEED_ALUMNI)
    const created = { ...record, id: makeId('alum'), created_at: new Date().toISOString() }
    list.unshift(created)
    writeLocal(STORAGE_KEYS.alumni, list)
    return created
  }

  const { data, error } = await supabase.from('alumni').insert(record).select().single()
  if (error) throw error
  return data
}

export async function createAlumniAdmin(payload) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.alumni, SEED_ALUMNI)
    const created = {
      ...payload,
      id: makeId('alum'),
      created_at: new Date().toISOString(),
    }
    list.unshift(created)
    writeLocal(STORAGE_KEYS.alumni, list)
    return created
  }
  const { data, error } = await supabase.from('alumni').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function updateAlumni(id, updates) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.alumni, SEED_ALUMNI)
    const idx = list.findIndex((x) => x.id === id)
    if (idx === -1) throw new Error('Alumni record not found')
    list[idx] = { ...list[idx], ...updates, updated_at: new Date().toISOString() }
    writeLocal(STORAGE_KEYS.alumni, list)
    return list[idx]
  }
  const { data, error } = await supabase
    .from('alumni')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteAlumni(id) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.alumni, SEED_ALUMNI).filter((x) => x.id !== id)
    writeLocal(STORAGE_KEYS.alumni, list)
    return true
  }
  const { error } = await supabase.from('alumni').delete().eq('id', id)
  if (error) throw error
  return true
}

function normalizeKey(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[^a-z0-9+]/g, '')
}

export async function bulkImportAlumni(rows) {
  const existing = await getAllAlumniAdmin()
  const seen = new Set(
    existing.map(
      (a) => `${normalizeKey(a.full_name)}|${normalizeKey(a.batch_year)}|${normalizeKey(a.phone)}`
    )
  )

  const summary = { added: 0, skipped: 0, errors: [] }
  const toInsert = []

  rows.forEach((raw, index) => {
    const rowNum = index + 2 // header is row 1
    const full_name = String(raw.Name || raw.full_name || '').trim()
    const batch_year = String(raw.Batch || raw.batch_year || '').trim()
    const phone = String(raw.Phone || raw.phone || '').trim()

    if (!full_name || !batch_year) {
      summary.errors.push(`Row ${rowNum}: Missing required Name or Batch.`)
      return
    }

    const dupKey = `${normalizeKey(full_name)}|${normalizeKey(batch_year)}|${normalizeKey(phone)}`
    if (seen.has(dupKey)) {
      summary.skipped += 1
      return
    }
    seen.add(dupKey)

    const publicVal = String(raw['Public?'] ?? raw.consent_show_profile ?? '').toLowerCase()
    const mentorVal = String(raw['Mentor?'] ?? raw.willing_to_mentor ?? '').toLowerCase()
    const isPublic = ['yes', 'true', '1', 'y'].includes(publicVal)
    const isMentor = ['yes', 'true', '1', 'y'].includes(mentorVal)

    toInsert.push({
      full_name,
      batch_year,
      class_section: String(raw.Class || raw.class_section || '').trim(),
      roll_no: String(raw['Roll No'] || raw.roll_no || '').trim(),
      profession: String(raw.Profession || raw.profession || 'Other').trim() || 'Other',
      organisation: String(raw.Organisation || raw.organisation || '').trim(),
      designation: String(raw.Designation || raw.designation || '').trim(),
      city: String(raw.City || raw.city || '').trim(),
      country: String(raw.Country || raw.country || 'Pakistan').trim() || 'Pakistan',
      phone,
      email: String(raw.Email || raw.email || '').trim(),
      photo_url: String(raw['Photo filename'] || raw.photo_url || '').trim(),
      bio: '',
      willing_to_mentor: isMentor,
      mentor_field: '',
      consent_show_profile: isPublic,
      consent_show_phone: false,
      consent_show_email: false,
      status: 'draft', // Imported as draft/hidden by default
      is_featured: false,
      is_verified: false,
    })
  })

  if (toInsert.length > 0) {
    if (!isSupabaseConfigured) {
      const list = readLocal(STORAGE_KEYS.alumni, SEED_ALUMNI)
      const stamped = toInsert.map((r) => ({
        ...r,
        id: makeId('imp'),
        created_at: new Date().toISOString(),
      }))
      writeLocal(STORAGE_KEYS.alumni, [...stamped, ...list])
    } else {
      const { error } = await supabase.from('alumni').insert(toInsert)
      if (error) throw error
    }
    summary.added = toInsert.length
  }

  return summary
}

// ============================================================================
// COMMITTEE
// ============================================================================
export async function getCommittee() {
  if (!isSupabaseConfigured) {
    return readLocal(STORAGE_KEYS.committee, SEED_COMMITTEE)
  }
  const { data, error } = await supabase
    .from('committee_members')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true })
  if (error) throw error
  return data || []
}

// ============================================================================
// EVENTS & RSVPS
// ============================================================================
export async function getEvents(includeUnpublished = false) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.events, SEED_EVENTS)
    return (includeUnpublished ? list : list.filter((e) => e.is_published)).sort(
      (a, b) => new Date(a.event_date) - new Date(b.event_date)
    )
  }
  let q = supabase.from('events').select('*').order('event_date', { ascending: true })
  if (!includeUnpublished) q = q.eq('is_published', true)
  const { data, error } = await q
  if (error) throw error
  return data || []
}

export async function upsertEvent(payload) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.events, SEED_EVENTS)
    if (payload.id) {
      const idx = list.findIndex((e) => e.id === payload.id)
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...payload }
        writeLocal(STORAGE_KEYS.events, list)
        return list[idx]
      }
    }
    const created = { ...payload, id: makeId('evt') }
    list.push(created)
    writeLocal(STORAGE_KEYS.events, list)
    return created
  }
  const { data, error } = await supabase.from('events').upsert(payload).select().single()
  if (error) throw error
  return data
}

export async function deleteEvent(id) {
  if (!isSupabaseConfigured) {
    writeLocal(
      STORAGE_KEYS.events,
      readLocal(STORAGE_KEYS.events, SEED_EVENTS).filter((e) => e.id !== id)
    )
    return true
  }
  const { error } = await supabase.from('events').delete().eq('id', id)
  if (error) throw error
  return true
}

export async function submitEventRsvp(payload) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.rsvps, SEED_RSVPS)
    const created = { ...payload, id: makeId('rsvp'), created_at: new Date().toISOString() }
    list.unshift(created)
    writeLocal(STORAGE_KEYS.rsvps, list)
    return created
  }
  const { data, error } = await supabase.from('event_rsvps').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function getEventRsvps() {
  if (!isSupabaseConfigured) {
    return readLocal(STORAGE_KEYS.rsvps, SEED_RSVPS)
  }
  const { data, error } = await supabase
    .from('event_rsvps')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

// ============================================================================
// ANNOUNCEMENTS
// ============================================================================
export async function getAnnouncements(includeUnpublished = false) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.announcements, SEED_ANNOUNCEMENTS)
    return (includeUnpublished ? list : list.filter((a) => a.is_published)).sort(
      (a, b) => Number(b.is_pinned) - Number(a.is_pinned) || new Date(b.published_at) - new Date(a.published_at)
    )
  }
  let q = supabase
    .from('announcements')
    .select('*')
    .order('is_pinned', { ascending: false })
    .order('published_at', { ascending: false })
  if (!includeUnpublished) q = q.eq('is_published', true)
  const { data, error } = await q
  if (error) throw error
  return data || []
}

export async function upsertAnnouncement(payload) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.announcements, SEED_ANNOUNCEMENTS)
    if (payload.id) {
      const idx = list.findIndex((a) => a.id === payload.id)
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...payload }
        writeLocal(STORAGE_KEYS.announcements, list)
        return list[idx]
      }
    }
    const created = {
      ...payload,
      id: makeId('ann'),
      published_at: payload.published_at || new Date().toISOString(),
    }
    list.unshift(created)
    writeLocal(STORAGE_KEYS.announcements, list)
    return created
  }
  const { data, error } = await supabase.from('announcements').upsert(payload).select().single()
  if (error) throw error
  return data
}

export async function deleteAnnouncement(id) {
  if (!isSupabaseConfigured) {
    writeLocal(
      STORAGE_KEYS.announcements,
      readLocal(STORAGE_KEYS.announcements, SEED_ANNOUNCEMENTS).filter((a) => a.id !== id)
    )
    return true
  }
  const { error } = await supabase.from('announcements').delete().eq('id', id)
  if (error) throw error
  return true
}

// ============================================================================
// ACHIEVEMENTS
// ============================================================================
export async function getAchievements(includeUnpublished = false) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.achievements, SEED_ACHIEVEMENTS)
    return (includeUnpublished ? list : list.filter((a) => a.is_published)).sort(
      (a, b) => new Date(b.published_at) - new Date(a.published_at)
    )
  }
  let q = supabase.from('achievements').select('*').order('published_at', { ascending: false })
  if (!includeUnpublished) q = q.eq('is_published', true)
  const { data, error } = await q
  if (error) throw error
  return data || []
}

export async function upsertAchievement(payload) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.achievements, SEED_ACHIEVEMENTS)
    if (payload.id) {
      const idx = list.findIndex((a) => a.id === payload.id)
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...payload }
        writeLocal(STORAGE_KEYS.achievements, list)
        return list[idx]
      }
    }
    const created = {
      ...payload,
      id: makeId('ach'),
      published_at: payload.published_at || new Date().toISOString(),
    }
    list.unshift(created)
    writeLocal(STORAGE_KEYS.achievements, list)
    return created
  }
  const { data, error } = await supabase.from('achievements').upsert(payload).select().single()
  if (error) throw error
  return data
}

export async function deleteAchievement(id) {
  if (!isSupabaseConfigured) {
    writeLocal(
      STORAGE_KEYS.achievements,
      readLocal(STORAGE_KEYS.achievements, SEED_ACHIEVEMENTS).filter((a) => a.id !== id)
    )
    return true
  }
  const { error } = await supabase.from('achievements').delete().eq('id', id)
  if (error) throw error
  return true
}

// ============================================================================
// GALLERY
// ============================================================================
export async function getGallery(includeUnpublished = false) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.gallery, SEED_GALLERY)
    return includeUnpublished ? list : list.filter((g) => g.is_published)
  }
  let q = supabase.from('gallery_items').select('*').order('created_at', { ascending: false })
  if (!includeUnpublished) q = q.eq('is_published', true)
  const { data, error } = await q
  if (error) throw error
  return data || []
}

export async function upsertGalleryItem(payload, imageFile = null) {
  let image_url = payload.image_url || ''
  if (imageFile) {
    image_url = await uploadImage(imageFile, 'gallery')
  }
  const record = { ...payload, image_url }
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.gallery, SEED_GALLERY)
    if (record.id) {
      const idx = list.findIndex((g) => g.id === record.id)
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...record }
        writeLocal(STORAGE_KEYS.gallery, list)
        return list[idx]
      }
    }
    const created = { ...record, id: makeId('gal') }
    list.unshift(created)
    writeLocal(STORAGE_KEYS.gallery, list)
    return created
  }
  const { data, error } = await supabase.from('gallery_items').upsert(record).select().single()
  if (error) throw error
  return data
}

export async function deleteGalleryItem(id) {
  if (!isSupabaseConfigured) {
    writeLocal(
      STORAGE_KEYS.gallery,
      readLocal(STORAGE_KEYS.gallery, SEED_GALLERY).filter((g) => g.id !== id)
    )
    return true
  }
  const { error } = await supabase.from('gallery_items').delete().eq('id', id)
  if (error) throw error
  return true
}

// ============================================================================
// GIVE BACK, MENTORING & CONTACT REQUESTS
// ============================================================================
export async function submitGiveBackRequest(payload) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.giveBack, SEED_GIVE_BACK)
    const created = {
      ...payload,
      id: makeId('gb'),
      status: 'new',
      created_at: new Date().toISOString(),
    }
    list.unshift(created)
    writeLocal(STORAGE_KEYS.giveBack, list)
    return created
  }
  const { data, error } = await supabase.from('give_back_requests').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function getGiveBackRequests() {
  if (!isSupabaseConfigured) return readLocal(STORAGE_KEYS.giveBack, SEED_GIVE_BACK)
  const { data, error } = await supabase
    .from('give_back_requests')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function updateGiveBackStatus(id, status) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.giveBack, SEED_GIVE_BACK).map((x) =>
      x.id === id ? { ...x, status } : x
    )
    writeLocal(STORAGE_KEYS.giveBack, list)
    return true
  }
  const { error } = await supabase.from('give_back_requests').update({ status }).eq('id', id)
  if (error) throw error
  return true
}

export async function submitMentoringRequest(payload) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.mentoring, SEED_MENTORING_REQUESTS)
    const created = {
      ...payload,
      id: makeId('mr'),
      status: 'new',
      created_at: new Date().toISOString(),
    }
    list.unshift(created)
    writeLocal(STORAGE_KEYS.mentoring, list)
    return created
  }
  const { data, error } = await supabase.from('mentoring_requests').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function getMentoringRequests() {
  if (!isSupabaseConfigured) return readLocal(STORAGE_KEYS.mentoring, SEED_MENTORING_REQUESTS)
  const { data, error } = await supabase
    .from('mentoring_requests')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function updateMentoringStatus(id, status) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.mentoring, SEED_MENTORING_REQUESTS).map((x) =>
      x.id === id ? { ...x, status } : x
    )
    writeLocal(STORAGE_KEYS.mentoring, list)
    return true
  }
  const { error } = await supabase.from('mentoring_requests').update({ status }).eq('id', id)
  if (error) throw error
  return true
}

export async function submitContactMessage(payload) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.contact, SEED_CONTACT_MESSAGES)
    const created = {
      ...payload,
      id: makeId('cm'),
      status: 'new',
      created_at: new Date().toISOString(),
    }
    list.unshift(created)
    writeLocal(STORAGE_KEYS.contact, list)
    return created
  }
  const { data, error } = await supabase.from('contact_messages').insert(payload).select().single()
  if (error) throw error
  return data
}

export async function getContactMessages() {
  if (!isSupabaseConfigured) return readLocal(STORAGE_KEYS.contact, SEED_CONTACT_MESSAGES)
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function updateContactStatus(id, status) {
  if (!isSupabaseConfigured) {
    const list = readLocal(STORAGE_KEYS.contact, SEED_CONTACT_MESSAGES).map((x) =>
      x.id === id ? { ...x, status } : x
    )
    writeLocal(STORAGE_KEYS.contact, list)
    return true
  }
  const { error } = await supabase.from('contact_messages').update({ status }).eq('id', id)
  if (error) throw error
  return true
}
