import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { Seo } from '../components/Seo'
import { ServiceCard } from '../components/ServiceCard'
import type { SiteContent } from '../types'
import loungeImage from '../assets/photos/lounge.webp'
import panoramaImage from '../assets/photos/panorama.webp'
import receptionImage from '../assets/photos/reception.webp'
import treatmentRoomImage from '../assets/photos/treatment-room.webp'

type HomePageProps = {
  content: SiteContent
}

export function HomePage({ content }: HomePageProps) {
  return (
    <>
      <Seo
        title={`${content.brandName} | Home`}
        description="A clean massage studio website with service highlights, booking guidance, and responsive contact information."
      />

      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">{content.tagline}</p>
          <h1>{content.heroTitle}</h1>
          <p>{content.heroCopy}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/booking">
              Start booking
            </Link>
            <Link className="button button-secondary" to="/services">
              Explore services
            </Link>
          </div>
        </div>
        <div className="hero-visuals">
          <article className="hero-photo-card">
            <img src={loungeImage} alt="Reception seating area with warm natural light." />
            <div className="hero-photo-overlay">
              <p className="eyebrow">Welcome space</p>
              <strong>Warm arrival experience</strong>
            </div>
          </article>
          {/* <article className="hero-photo-float">
            <img src={receptionImage} alt="Reception desk with traditional Thai decor." />
          </article> */}
          <div className="hero-panel">
            {content.heroStats.map((item) => (
              <article key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <PageIntro
          eyebrow="Signature treatments"
          title="The service mix the reference site is built around"
          description="We keep the structure focused: clear massage types, plain-language outcomes, and pricing that never feels hidden."
        />
        <div className="service-grid">
          {content.services.slice(0, 4).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="section split-section">
        <div>
          <p className="eyebrow">Atmosphere</p>
          <h2>Calm, premium, and easy to scan</h2>
          {content.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="highlight-panel">
          <h3>Why this structure works</h3>
          <ul>
            {content.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div
          className="immersive-band"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(40, 31, 22, 0.72), rgba(40, 31, 22, 0.18)), url(${panoramaImage})`,
          }}
        >
          <div className="immersive-copy">
            <p className="eyebrow">Panoramic banner</p>
            <h2>Use wide interior shots as atmospheric separators</h2>
            <p>
              This is the strongest place for a subtle parallax effect because it
              creates a sense of depth without competing with service details.
            </p>
          </div>
        </div>
      </section>

      <section className="section pricing-preview">
        <div>
          <p className="eyebrow">Pricing snapshot</p>
          <h2>Transparent offers reduce friction before booking</h2>
        </div>
        <div className="pricing-list">
          {content.services.slice(0, 5).map((service) => (
            <div key={service.id} className="pricing-row">
              <div>
                <strong>{service.name}</strong>
                <p>{service.duration}</p>
              </div>
              <span>{service.price}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section image-feature-grid">
        <article className="image-feature-card">
          <img src={treatmentRoomImage} alt="Prepared massage room with multiple treatment beds." />
          <div>
            <p className="eyebrow">Section highlight</p>
            <h3>Treatment imagery works best beside explanatory copy</h3>
            <p>
              Use room photography next to benefits, pricing notes, or process
              guidance so the image supports the message instead of replacing it.
            </p>
          </div>
        </article>
        <article className="image-feature-card">
          <img src={receptionImage} alt="Reception area with decorative wood counter." />
          <div>
            <p className="eyebrow">Subtle motion</p>
            <h3>Animate the container, not the photo itself</h3>
            <p>
              A slow hover lift, soft shadow shift, or reveal-on-scroll keeps the
              page polished while preserving the calm tone massage brands need.
            </p>
          </div>
        </article>
      </section>

      <section className="section cta-banner">
        <div>
          <p className="eyebrow">Ready to build further</p>
          <h2>The foundation now supports pixel-perfect iteration.</h2>
          <p>
            We can continue by adding studio photography, real booking
            integrations, and CMS-backed editing without changing the layout
            approach.
          </p>
        </div>
        <Link className="button button-primary" to="/contact">
          Review contact page
        </Link>
      </section>
    </>
  )
}
