export type Service = {
  id: string
  name: string
  duration: string
  price: string
  summary: string
  detail: string
}

export type ContactDetails = {
  phone: string
  email: string
  address: string
  openingHours: string[]
  bookingNotice: string
}

export type BookingFormData = {
  name: string
  phone: string
  email: string
  preferredService: string
  preferredDate: string
  message: string
}

export type BookingResponse = {
  message: string
  enquiryId: string
}

export type SiteContent = {
  brandName: string
  tagline: string
  heroTitle: string
  heroCopy: string
  heroStats: { label: string; value: string }[]
  services: Service[]
  highlights: string[]
  pricingNotes: string[]
  about: string[]
  contact: ContactDetails
}
