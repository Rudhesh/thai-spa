import type { Service } from '../types'

type ServiceCardProps = {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="service-card-top">
        <p>{service.duration}</p>
        <span>{service.price}</span>
      </div>
      <h3>{service.name}</h3>
      <p>{service.summary}</p>
      <small>{service.detail}</small>
    </article>
  )
}
