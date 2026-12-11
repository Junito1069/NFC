import { profileConfig } from '../data/profile'
import BrandIcon from './BrandIcon'

export default function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <div className="brand">
          <span className="brand-mark"><span>JBM</span></span>
          <strong>JBMweb</strong>
        </div>
        <p>Soluciones digitales y experiencias NFC para presentar tu negocio de forma moderna.</p>
      </div>
      <div className="footer-links">
        <a href={profileConfig.whatsapp.url} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" size={17} /> WhatsApp</a>
        <a href={profileConfig.instagram.url} target="_blank" rel="noopener noreferrer"><BrandIcon name="instagram" size={17} /> Instagram</a>
        <a href={profileConfig.tiktok.url} target="_blank" rel="noopener noreferrer"><BrandIcon name="tiktok" size={17} /> TikTok</a>
      </div>
      <p className="copyright">© 2026 JBMweb. Todos los derechos reservados.</p>
    </footer>
  )
}
