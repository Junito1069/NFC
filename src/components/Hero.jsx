import { motion } from 'framer-motion'
import { ArrowDown, Radio } from 'lucide-react'

export default function Hero() {
  const scrollToSimulator = () => document.querySelector('#simulador')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <header id="inicio" className="hero-section">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="hero-copy">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Radio size={15} /> Demostración interactiva
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          Descubre el poder de una <span>tarjeta NFC</span>
        </motion.h1>
        <motion.p className="hero-subtitle" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
          Comparte tu negocio, redes sociales y página web con un solo toque.
        </motion.p>
        <motion.button className="primary-button" onClick={scrollToSimulator} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.24 }}>
          PROBAR MI TARJETA <ArrowDown size={18} />
        </motion.button>
        <p className="demo-note">No necesitas una tarjeta física para probar la demostración.</p>
      </div>

      <motion.div className="hero-card-wrap" animate={{ y: [0, -12, 0], rotate: [-4, -2, -4] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <VirtualCard compact />
      </motion.div>
    </header>
  )
}

function VirtualCard({ compact = false }) {
  return (
    <div className={compact ? 'nfc-card hero-card' : 'nfc-card'}>
      <div className="card-grid" />
      <div className="card-top">
        <div className="card-logo"><span>JBM</span></div>
        <div className="nfc-symbol" aria-label="Tecnología NFC"><Radio size={32} /></div>
      </div>
      <div className="card-bottom">
        <strong>JBMweb</strong>
        <small>DIGITAL EXPERIENCE</small>
      </div>
    </div>
  )
}
