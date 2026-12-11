import { Globe, Camera, MapPin, MessageCircle, Music2, ClipboardList } from 'lucide-react'
import { profileLinks } from '../data/profile'

export default function DigitalProfile({ onInteract }) {
  const icons = {
    instagram: Camera,
    pin: MapPin,
    globe: Globe,
    message: MessageCircle,
    form: ClipboardList,
  }

  return (
    <div className="digital-profile" aria-label="Perfil digital de JBMweb">
      <div className="profile-status"><span>9:41</span><span>● ● ▰</span></div>
      <div className="profile-header">
        <div className="profile-logo"><span>JBM</span></div>
        <div>
          <h3>JBMweb</h3>
          <p>Diseño y desarrollo web</p>
        </div>
      </div>
      <div className="profile-socials" aria-label="Redes sociales">
        <button type="button" onClick={() => onInteract({ id: 'instagram', label: 'Instagram' })} aria-label="Abrir demostración de Instagram"><Camera size={17} /></button>
        <button type="button" onClick={() => onInteract({ id: 'tiktok', label: 'TikTok' })} aria-label="Abrir demostración de TikTok"><Music2 size={17} /></button>
      </div>
      <div className="profile-links">
        {profileLinks.map((link) => {
          const Icon = icons[link.icon]
          return (
            <button type="button" className="profile-link" key={link.id} onClick={() => onInteract(link)}>
              <span className="profile-link-icon"><Icon size={18} /></span>
              <span>
                <strong>{link.label}</strong>
                <small>{link.text}</small>
              </span>
            </button>
          )
        })}
      </div>
      <button type="button" className="profile-back" onClick={() => window.dispatchEvent(new CustomEvent('nfc:reset'))}>
        VOLVER A PROBAR LA TARJETA
      </button>
    </div>
  )
}
