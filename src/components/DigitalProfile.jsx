import { Globe, MapPin, ClipboardList } from 'lucide-react'
import { profileConfig, profileLinks } from '../data/profile'
import BrandIcon from './BrandIcon'

export default function DigitalProfile({ onInteract }) {
  const icons = {
    pin: MapPin,
    globe: Globe,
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
        <a href={profileConfig.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Abrir Instagram de JBMweb"><BrandIcon name="instagram" size={17} /></a>
        <a href={profileConfig.tiktok.url} target="_blank" rel="noopener noreferrer" aria-label="Abrir TikTok de JBMweb"><BrandIcon name="tiktok" size={17} /></a>
      </div>
      <div className="profile-links">
        {profileLinks.map((link) => {
          const Icon = icons[link.icon]
          const content = (
            <>
              <span className="profile-link-icon">{link.icon === 'instagram' || link.icon === 'whatsapp' ? <BrandIcon name={link.icon} size={18} /> : <Icon size={18} />}</span>
              <span>
                <strong>{link.label}</strong>
                <small>{link.text}</small>
              </span>
            </>
          )
          return link.url ? (
            <a className="profile-link" key={link.id} href={link.url} target="_blank" rel="noopener noreferrer">
              {content}
            </a>
          ) : (
            <button type="button" className="profile-link" key={link.id} onClick={() => onInteract(link)}>
              {content}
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
