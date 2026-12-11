import { Camera, Music2, MessageCircle } from 'lucide-react'

export default function Footer({ onContact }) {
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
        <button type="button" onClick={() => onContact({ label: 'Instagram', id: 'instagram' })}><Camera size={17} /> Instagram</button>
        <button type="button" onClick={() => onContact({ label: 'TikTok', id: 'tiktok' })}><Music2 size={17} /> TikTok</button>
        <button type="button" onClick={() => onContact({ label: 'Contacto', id: 'contact' })}><MessageCircle size={17} /> Contacto</button>
      </div>
      <p className="copyright">© 2026 JBMweb. Todos los derechos reservados.</p>
    </footer>
  )
}
