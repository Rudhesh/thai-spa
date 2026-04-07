import type { BookingFormData, BookingResponse, SiteContent } from './types'

const API_BASE = '/api'

async function readJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return response.json() as Promise<T>
}

export function fetchSiteContent() {
  return readJson<SiteContent>(`${API_BASE}/site-content`)
}

export function submitBooking(formData: BookingFormData) {
  return readJson<BookingResponse>(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  })
}
