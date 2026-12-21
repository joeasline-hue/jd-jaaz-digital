
export interface Business {
  id: number

  // Basic Business Information
  name: string
  category: string
  description?: string

  // Contact Information
  website: string
  phone: string
  email?: string

  // Business Location
  address?: string
  city?: string
  state?: string
  country?: string
  latitude?: number
  longitude?: number
  mapsUrl?: string

  // Online Presence
  facebook?: string
  instagram?: string
  linkedin?: string

  // Data Verification
  status: 'Verified' | 'Pending' | 'Unverified'
  source?: string
  sourceUrl?: string
  lastVerified?: string
}
