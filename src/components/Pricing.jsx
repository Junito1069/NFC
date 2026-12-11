import { ArrowRight, Check } from 'lucide-react'
import { profileConfig } from '../data/profile'

export default function Pricing() {
  const offers = [
    {
      price: 'RD$2,500',
      title: 'Tarjeta + página web',
      items: ['Tarjeta NFC personalizada.', 'Página web personalizada para el negocio.', 'Configuración de la tarjeta para dirigir al visitante hacia la página web.', 'Diseño adaptado a la identidad del negocio.'],
    },
    {
      price: 'RD$1,500',
      title: 'Tarjeta para tu web',
      items: ['Tarjeta NFC personalizada.', 'Configuración de la tarjeta para conectarla con la página web existente.'],
    },
  ]
  return (
    <section id="ofertas" className="content-section pricing-section">
      <div className="section-heading">
        <p className="eyebrow">Elige tu opción</p>
        <h2>Consigue tu propia tarjeta NFC</h2>
      </div>
      <div className="pricing-grid">
        {offers.map((offer, index) => (
          <article className={`pricing-card ${index === 0 ? 'featured' : ''}`} key={offer.price}>
            {index === 0 && <span className="popular">COMPLETA</span>}
            <p className="offer-title">{offer.title}</p>
            <div className="price">{offer.price}</div>
            <ul>
              {offer.items.map((item) => <li key={item}><Check size={16} /> {item}</li>)}
            </ul>
            <a className={`offer-button ${index === 0 ? 'primary-button' : 'secondary-button'}`} href={profileConfig.whatsapp.url} target="_blank" rel="noopener noreferrer">
              QUIERO MI TARJETA NFC <ArrowRight size={17} />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
