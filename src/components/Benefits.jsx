import { Globe2, Share2, Smartphone, UserRoundCheck, Layers3, CreditCard } from 'lucide-react'

const benefits = [
  ['Comparte tus redes sociales fácilmente.', Share2],
  ['Facilita el contacto con tus clientes.', Smartphone],
  ['Presenta tu negocio de manera profesional.', UserRoundCheck],
  ['Comparte tu página web.', Globe2],
  ['Centraliza tu información digital.', Layers3],
  ['Reduce la necesidad de tarjetas tradicionales.', CreditCard],
]

export default function Benefits() {
  return (
    <section className="content-section benefits-section">
      <div className="section-heading">
        <p className="eyebrow">Beneficios</p>
        <h2>Una presentación moderna en cada contacto</h2>
      </div>
      <div className="benefits-grid">
        {benefits.map(([text, Icon]) => (
          <article className="benefit-card" key={text}>
            <Icon size={24} />
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
