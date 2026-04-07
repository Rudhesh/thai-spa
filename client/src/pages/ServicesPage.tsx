import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'
import { ServiceCard } from '../components/ServiceCard'
import type { SiteContent } from '../types'

type ServicesPageProps = {
  content: SiteContent
}

export function ServicesPage({ content }: ServicesPageProps) {
  return (
    <>
      <Seo
        title={`${content.brandName} | Services`}
        description="Detailed overview of massage types, pricing, and treatment guidance."
      />
      <section className="section">
        <PageIntro
          eyebrow="Services"
          title="Massage offerings with clear positioning"
          description="This page mirrors the reference pattern: straightforward treatment names, quick benefits, and pricing that supports fast decisions."
        />
        <div className="service-grid">
          {content.services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="section notes-section">
        <div className="highlight-panel">
          <h3>Booking and pricing notes</h3>
          <ul>
            {content.pricingNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
