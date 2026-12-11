import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Radio, RotateCcw, Wifi } from 'lucide-react'
import DigitalProfile from './DigitalProfile'

const stages = ['idle', 'approaching', 'detecting', 'connecting', 'success', 'profile']

export default function NFCSimulator({ onPreview }) {
  const [stage, setStage] = useState('idle')
  const timers = useRef([])

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const reset = () => {
    clearTimers()
    setStage('idle')
  }

  useEffect(() => {
    const handler = () => reset()
    window.addEventListener('nfc:reset', handler)
    return () => {
      window.removeEventListener('nfc:reset', handler)
      clearTimers()
    }
  }, [])

  const start = () => {
    if (stage !== 'idle') return
    clearTimers()
    setStage('approaching')
    timers.current.push(setTimeout(() => setStage('detecting'), 900))
    timers.current.push(setTimeout(() => setStage('connecting'), 1800))
    timers.current.push(setTimeout(() => setStage('success'), 3000))
    timers.current.push(setTimeout(() => setStage('profile'), 4200))
  }

  const stageIndex = stages.indexOf(stage)
  const cardMoved = stageIndex >= 1 && stageIndex < 5
  const isProfile = stage === 'profile'

  return (
    <section id="simulador" className="simulator-section">
      <div className="section-heading">
        <p className="eyebrow"><Wifi size={15} /> Simulador NFC</p>
        <h2>Acerca la tarjeta al teléfono</h2>
        <p>Observa el proceso completo de detección y apertura del perfil.</p>
      </div>

      <div className="simulator-shell">
        <div className={`simulator-stage stage-${stage}`}>
          <div className="phone-side">
            <div className="phone">
              <div className="phone-buttons" />
              <div className="phone-screen">
                <AnimatePresence mode="wait">
                  {isProfile ? (
                    <motion.div key="profile" className="phone-profile" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                      <DigitalProfile onInteract={onPreview} />
                    </motion.div>
                  ) : (
                    <motion.div key="idle" className="phone-lockscreen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <div className="phone-status"><span>9:41</span><span>● ● ▰</span></div>
                      <motion.div className="nfc-detection" animate={stageIndex >= 2 ? { scale: [1, 1.08, 1], opacity: 1 } : { scale: 1, opacity: 0.35 }}>
                        <div className="detection-rings"><Radio size={28} /></div>
                      </motion.div>
                      <div className="detection-copy" aria-live="polite">
                        {stage === 'idle' && <><small>LISTO PARA PROBAR</small><strong>Toca el botón para comenzar</strong></>}
                        {stage === 'approaching' && <><small>APROXIMANDO</small><strong>Tarjeta cerca del teléfono</strong></>}
                        {stage === 'detecting' && <><small>DETECTANDO TARJETA</small><strong>Detectando tarjeta...</strong></>}
                        {stage === 'connecting' && <><small>VINCULACIÓN</small><strong>Conectando...</strong></>}
                        {stage === 'success' && <><small><Check size={14} /> CONEXIÓN EXITOSA</small><strong>Perfil listo</strong></>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <motion.div
            className="nfc-card simulator-card"
            animate={cardMoved ? { x: '-190px', y: '10px', rotateY: -12, rotateZ: 2, scale: 0.82 } : { x: 0, y: [0, -8, 0], rotateY: 0, rotateZ: -4, scale: 1 }}
            transition={cardMoved ? { duration: 0.8, ease: [0.22, 1, 0.36, 1] } : { y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' } }}
          >
            <div className="card-grid" />
            <div className="card-top">
              <div className="card-logo"><span>JBM</span></div>
              <div className="nfc-symbol"><Radio size={32} /></div>
            </div>
            <div className="card-bottom"><strong>JBMweb</strong><small>DIGITAL EXPERIENCE</small></div>
          </motion.div>
        </div>

        <div className="simulator-controls">
          {stage === 'idle' ? (
            <button type="button" className="primary-button" onClick={start}><Radio size={18} /> ACERCAR TARJETA AL TELÉFONO</button>
          ) : stage === 'profile' ? (
            <button type="button" className="secondary-button" onClick={reset}><RotateCcw size={18} /> REPETIR DEMOSTRACIÓN</button>
          ) : (
            <button type="button" className="secondary-button" onClick={reset}>Cancelar demostración</button>
          )}
        </div>
      </div>
    </section>
  )
}
