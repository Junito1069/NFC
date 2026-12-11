import { Radio, ScanLine, Share2 } from 'lucide-react'

const steps = [
  { icon: Radio, title: 'Acerca tu tarjeta', text: 'Acerca tu tarjeta NFC a un teléfono compatible.' },
  { icon: ScanLine, title: 'El teléfono la detecta', text: 'El teléfono reconoce la información programada en la tarjeta.' },
  { icon: Share2, title: 'Comparte tu información', text: 'Se abre tu perfil digital con tus redes, WhatsApp y página web.' },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="content-section how-section">
      <div className="section-heading">
        <p className="eyebrow">Tecnología sencilla</p>
        <h2>¿Cómo funciona una tarjeta NFC?</h2>
      </div>
      <div className="steps-grid">
        {steps.map(({ icon: Icon, title, text }, index) => (
          <article className="step-card" key={title}>
            <span className="step-number">0{index + 1}</span>
            <div className="step-icon"><Icon size={30} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <p className="compatibility-note">Para utilizar una tarjeta NFC física se necesita un teléfono compatible con NFC y que la función esté habilitada cuando corresponda.</p>
    </section>
  )
}
