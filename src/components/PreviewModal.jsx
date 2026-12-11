import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'

export default function PreviewModal({ item, onClose }) {
  const message = item?.url
    ? 'Se abriría el destino configurado.'
    : 'Este destino aún no está configurado. No se ha abierto ningún enlace.'

  return (
    <AnimatePresence>
      {item && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="preview-title" className="preview-modal" initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar"><X size={20} /></button>
            <div className="preview-icon"><ExternalLink size={24} /></div>
            <p className="eyebrow">Vista de demostración</p>
            <h3 id="preview-title">{item.label || item.title || 'Demostración de acceso'}</h3>
            <p>{message}</p>
            {item.price && <strong className="modal-price">{item.price}</strong>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
