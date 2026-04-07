import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'
import type { SiteContent } from '../types'
import storefrontImage from '../assets/photos/reception.webp'

type ContactPageProps = {
  content: SiteContent
}

export function ContactPage({ content }: ContactPageProps) {
  return (
    <>
      <Seo
        title={`${content.brandName} | Contact`}
        description="Opening hours, address, phone-first appointment guidance, and responsive contact details."
      />
      <section className="section contact-layout">
        <div>
          <PageIntro
            eyebrow="Contact"
            title="Easy to reach, easy to trust"
            description="The reference site keeps contact information highly visible. This page does the same while leaving room for maps, parking notes, and future studio FAQs."
          />
          <div className="contact-cards">
            <article>
              <h3>Phone</h3>
              <a href={`tel:${content.contact.phone}`}>{content.contact.phone}</a>
              <p>{content.contact.bookingNotice}</p>
            </article>
            <article>
              <h3>Email</h3>
              <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
              <p>Best used for general questions rather than time-sensitive bookings.</p>
            </article>
            <article>
              <h3>Address</h3>
              <p>{content.contact.address}</p>
            </article>
          </div>
        </div>

        <aside className="hours-panel">
          <h3>Opening hours</h3>
          <ul>
            {content.contact.openingHours.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="location-photo">
            <img src={storefrontImage} alt="Street-facing storefront and entrance to the massage studio." />
            <div className="location-photo-copy">
              <p className="eyebrow">Exterior view</p>
              <p>Use storefront photos here to build trust and help visitors recognize the location.</p>
            </div>
          </div>
        </aside>
      </section>
    </>
  )
}
