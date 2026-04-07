import { useState } from 'react'
import type { FormEvent } from 'react'
import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'
import { submitBooking } from '../api'
import type { BookingFormData, SiteContent } from '../types'

const initialFormState: BookingFormData = {
  name: '',
  phone: '',
  email: '',
  preferredService: '',
  preferredDate: '',
  message: '',
}

type BookingPageProps = {
  content: SiteContent
}

export function BookingPage({ content }: BookingPageProps) {
  const [formData, setFormData] = useState<BookingFormData>(initialFormState)
  const [status, setStatus] = useState<string>('')
  console.log(status)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setStatus('')

    try {
      const result = await submitBooking(formData)
      setStatus(`${result.message} Reference: ${result.enquiryId}`)
      setFormData(initialFormState)
      console.log(formData)
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : 'Booking request failed. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Seo
        title={`${content.brandName} | Booking`}
        description="Call-first booking flow with a progressive request form for after-hours enquiries."
      />

      <section className="section booking-layout">
        <div>
          <PageIntro
            eyebrow="Booking"
            title="A familiar call-first flow, with a modern backup form"
            description="The reference site handles appointments primarily by phone. This build keeps that friction low while still giving you a structured digital enquiry flow."
          />

          <div className="booking-steps">
            <article>
              <strong>1</strong>
              <h3>Choose a treatment</h3>
              <p>Use the services page to decide on duration, intensity, and pricing.</p>
            </article>
            <article>
              <strong>2</strong>
              <h3>Call for fastest confirmation</h3>
              <p>{content.contact.bookingNotice}</p>
            </article>
            <article>
              <strong>3</strong>
              <h3>Use the form after hours</h3>
              <p>Enquiries are validated on the server so later CRM integration is easy.</p>
            </article>
          </div>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              required
              value={formData.name}
              onChange={(event) =>
                setFormData((current) => ({ ...current, name: event.target.value }))
              }
            />
          </label>
          <label>
            Phone
            <input
              required
              value={formData.phone}
              onChange={(event) =>
                setFormData((current) => ({ ...current, phone: event.target.value }))
              }
            />
          </label>
          <label>
            Email
            <input
              type="email"
              required
              value={formData.email}
              onChange={(event) =>
                setFormData((current) => ({ ...current, email: event.target.value }))
              }
            />
          </label>
          <label>
            Preferred service
            <select
              required
              value={formData.preferredService}
              onChange={(event) =>
                setFormData((current) => ({
                  ...current,
                  preferredService: event.target.value,
                }))
              }
            >
              <option value="">Select a treatment</option>
              {content.services.map((service) => (
                <option key={service.id} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Preferred date
            <input
              type="date"
              required
              value={formData.preferredDate}
              onChange={(event) =>
                setFormData((current) => ({
                  ...current,
                  preferredDate: event.target.value,
                }))
              }
            />
          </label>
          <label>
            Notes
            <textarea
              rows={4}
              value={formData.message}
              onChange={(event) =>
                setFormData((current) => ({ ...current, message: event.target.value }))
              }
              placeholder="Focus area, pressure preference, or time windows"
            />
          </label>
          <button className="button button-primary" type="submit" disabled={submitting}>
            {submitting ? 'Sending...' : 'Send enquiry'}
          </button>
          {status ? <p className="form-status">{status}</p> : null}
        </form>
      </section>
    </>
  )
}
