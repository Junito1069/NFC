import { ChevronDown } from 'lucide-react'

const faqs = [
  ['¿Qué es una tarjeta NFC?', 'Es una tarjeta física con tecnología que puede abrir una página o compartir información al acercarla a un teléfono compatible.'],
  ['¿Necesito instalar una aplicación?', 'Generalmente no. La compatibilidad depende del teléfono y de cómo esté configurada la tarjeta.'],
  ['¿Todos los teléfonos pueden utilizar NFC?', 'No todos los teléfonos tienen NFC ni la misma configuración. Verifica que tu dispositivo sea compatible y tenga la función habilitada.'],
  ['¿Qué información puedo compartir?', 'Puedes compartir enlaces, redes sociales, una página web, ubicación, WhatsApp u otros datos de tu negocio.'],
  ['¿Puedo conectar mi tarjeta con mi página web?', 'Sí. La tarjeta puede configurarse para abrir una página web existente o una personalizada.'],
  ['¿Puedo modificar los enlaces posteriormente?', 'Depende de cómo esté programada la tarjeta y de la solución utilizada. Puede configurarse para apuntar a enlaces editables.'],
  ['¿Necesito tener una página web para utilizar la tarjeta?', 'No necesariamente. Puedes enlazarla a redes sociales, WhatsApp o un perfil digital.'],
]

export default function FAQ() {
  return (
    <section className="content-section faq-section">
      <div className="section-heading">
        <p className="eyebrow">Resuelve tus dudas</p>
        <h2>Preguntas frecuentes</h2>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<ChevronDown size={18} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
