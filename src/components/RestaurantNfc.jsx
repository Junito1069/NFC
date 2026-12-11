import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  BellRing,
  Check,
  ChefHat,
  ClipboardList,
  CreditCard,
  Minus,
  Plus,
  Radio,
  ReceiptText,
  RotateCcw,
  Settings2,
  ShoppingBag,
  Smartphone,
  Table2,
  Utensils,
} from 'lucide-react'
import { profileConfig } from '../data/profile'

const steps = [
  {
    icon: Radio,
    title: 'Acerca tu teléfono',
    text: 'Cada mesa tendrá una tarjeta NFC personalizada. Al acercar el teléfono, se abre el menú digital.',
  },
  {
    icon: Utensils,
    title: 'Consulta el menú',
    text: 'Tus clientes pueden explorar platos, bebidas, precios, descripciones y opciones disponibles.',
  },
  {
    icon: ShoppingBag,
    title: 'Realiza su pedido',
    text: 'Seleccionan lo que desean y envían su pedido desde su propio teléfono.',
  },
  {
    icon: ChefHat,
    title: 'Llega al personal',
    text: 'El equipo recibe el pedido y cocina puede visualizarlo y actualizar su estado.',
  },
  {
    icon: ReceiptText,
    title: 'Solicita su cuenta',
    text: 'Al terminar, el cliente envía una solicitud para que el personal prepare la cuenta.',
  },
]

const features = [
  [ClipboardList, 'Menú digital editable', 'Administra productos, precios, descripciones y opciones.'],
  [BellRing, 'Recepción de pedidos', 'Visualiza pedidos pendientes y en preparación.'],
  [ChefHat, 'Panel para cocina', 'Consulta los pedidos recibidos y actualiza su estado.'],
  [Table2, 'Control de mesas', 'Identifica cada mesa y asocia sus pedidos.'],
  [ReceiptText, 'Solicitud de cuenta', 'Recibe solicitudes de cuenta desde el teléfono del cliente.'],
  [CreditCard, 'Facturación y gestión', 'Herramientas para apoyar las operaciones del restaurante.'],
]

const menuItems = [
  { id: 'pasta', name: 'Pasta cremosa', description: 'Salsa de la casa, parmesano y hierbas.', price: 520 },
  { id: 'burger', name: 'Burger artesanal', description: 'Carne a la parrilla, queso y vegetales.', price: 650 },
  { id: 'limonada', name: 'Limonada natural', description: 'Limón fresco, servida fría.', price: 180 },
]

const whatsappMessage = 'Hola, estoy interesado en el paquete Restaurant NFC de JBMweb por RD$20,000. Quiero recibir más información'
const restaurantWhatsapp = `${profileConfig.whatsapp.url}?text=${encodeURIComponent(whatsappMessage)}`

export default function RestaurantNfc() {
  const [stage, setStage] = useState('idle')
  const [cart, setCart] = useState({})
  const [kitchenStatus, setKitchenStatus] = useState('Pendiente')
  const [billRequested, setBillRequested] = useState(false)
  const [isSmallScreen, setIsSmallScreen] = useState(false)
  const transitionTimer = useRef(null)
  const reduceMotion = useReducedMotion()
  const quantity = Object.values(cart).reduce((sum, count) => sum + count, 0)
  const total = menuItems.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0)
  const orderSent = ['sent', 'bill'].includes(stage)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 640px)')
    const updateViewport = () => setIsSmallScreen(mediaQuery.matches)
    updateViewport()
    mediaQuery.addEventListener('change', updateViewport)
    return () => {
      mediaQuery.removeEventListener('change', updateViewport)
      clearTimeout(transitionTimer.current)
    }
  }, [])

  const resetDemo = () => {
    clearTimeout(transitionTimer.current)
    setStage('idle')
    setCart({})
    setKitchenStatus('Pendiente')
    setBillRequested(false)
  }

  const approachCard = () => {
    if (stage !== 'idle') return
    setStage('approaching')
    transitionTimer.current = setTimeout(() => setStage('menu'), 700)
  }

  const changeQuantity = (id, difference) => {
    setCart((current) => {
      const next = Math.max(0, (current[id] || 0) + difference)
      return { ...current, [id]: next }
    })
  }

  const sendOrder = () => {
    if (!quantity) return
    setStage('sent')
    setKitchenStatus('Pendiente')
  }

  const requestBill = () => {
    setBillRequested(true)
    setStage('bill')
  }

  const nextKitchenStatus = () => {
    setKitchenStatus((current) => current === 'Pendiente' ? 'En preparación' : 'Listo para servir')
  }

  const isApproaching = stage === 'approaching' && !reduceMotion
  const phonePosition = isApproaching
    ? isSmallScreen ? { x: 0, y: -82 } : { x: -105, y: 3 }
    : { x: 0, y: 0 }

  return (
    <section id="restaurant-nfc" className="restaurant-section">
      <div className="restaurant-container">
        <div className="restaurant-intro">
          <p className="eyebrow"><Utensils size={15} /> JBMweb Restaurant NFC</p>
          <h2>Transforma tu restaurante con <span>tecnología NFC</span></h2>
          <p>Permite que tus clientes consulten el menú, realicen pedidos y soliciten su cuenta directamente desde su teléfono, sin descargar aplicaciones.</p>
          <a className="primary-button restaurant-intro-cta" href="#restaurant-demo">PROBAR LA DEMOSTRACIÓN <ArrowDown size={17} /></a>
        </div>

        <div className="restaurant-steps">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <article className="restaurant-step" key={title}>
              <span className="restaurant-step-number">0{index + 1}</span>
              <span className="restaurant-step-icon"><Icon size={22} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="restaurant-features">
          <div className="restaurant-subheading">
            <p className="eyebrow"><Settings2 size={15} /> Funcionalidades del paquete</p>
            <h3>Tu operación, más conectada</h3>
            <p>Estas son las herramientas incluidas en la oferta del sistema.</p>
          </div>
          <div className="restaurant-feature-grid">
            {features.map(([Icon, title, text]) => (
              <article className="restaurant-feature" key={title}>
                <Icon size={20} />
                <div><h4>{title}</h4><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>

        <div id="restaurant-demo" className="restaurant-demo">
          <div className="restaurant-demo-heading">
            <div>
              <p className="eyebrow"><Smartphone size={15} /> Pruébalo aquí</p>
              <h3>De la mesa a la cocina</h3>
              <p>Explora un recorrido de demostración con un menú ficticio.</p>
            </div>
            {stage !== 'idle' && (
              <button type="button" className="restaurant-reset" onClick={resetDemo}><RotateCcw size={15} /> Reiniciar</button>
            )}
          </div>

          <div className={`restaurant-demo-grid demo-${stage}`}>
            <div className="restaurant-table">
              <div className="table-label"><Table2 size={16} /> MESA 08</div>
              <div className="table-setting">
                <div className="plate"><span>JBM</span></div>
                <div className="table-card">
                  <div className="table-card-logo">JBM</div>
                  <Radio size={21} />
                  <small>ACÉRCAME</small>
                  <strong>Menú digital</strong>
                </div>
              </div>
              <p>Mesa de demostración</p>
            </div>

            <motion.div
              className="restaurant-phone-wrap"
              animate={{ ...phonePosition, scale: stage === 'approaching' ? 1.025 : 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="restaurant-phone">
                <div className="restaurant-phone-notch" />
                <div className="restaurant-phone-screen">
                  <div className="restaurant-phone-status"><span>9:41</span><span>● ● ▰</span></div>
                  {stage === 'idle' || stage === 'approaching' ? (
                    <div className="restaurant-phone-welcome" aria-live="polite">
                      <div className="restaurant-phone-mark"><Utensils size={25} /></div>
                      <span>{stage === 'approaching' ? 'CONECTANDO AL MENÚ' : 'MESA 08'}</span>
                      <strong>{stage === 'approaching' ? 'Abriendo menú…' : 'Menú de demostración'}</strong>
                      <p>Acerca el teléfono a la tarjeta NFC para comenzar.</p>
                    </div>
                  ) : (
                    <div className="restaurant-menu">
                      <div className="menu-title">
                        <div><span>MENÚ DE DEMOSTRACIÓN</span><h4>Sabor de la Casa</h4></div>
                        <span className="menu-table">M08</span>
                      </div>
                      {orderSent ? (
                        <div className="order-confirmation" aria-live="polite">
                          <span className="confirmation-check"><Check size={23} /></span>
                          <strong>{billRequested ? 'Cuenta solicitada' : 'Pedido recibido'}</strong>
                          <p>{billRequested ? 'El personal recibió tu solicitud de cuenta.' : 'Tu pedido de demostración llegó al personal.'}</p>
                          <span className="order-ticket">PEDIDO #084 · {quantity} ARTÍCULOS</span>
                          <div className="order-summary">
                            {menuItems.filter((item) => cart[item.id]).map((item) => (
                              <span key={item.id}>{cart[item.id]} × {item.name}</span>
                            ))}
                            <strong>Total demo: RD${total.toLocaleString('es-DO')}</strong>
                          </div>
                        </div>
                      ) : (
                        <div className="restaurant-menu-items">
                          {menuItems.map((item) => (
                            <article className="restaurant-menu-item" key={item.id}>
                              <div className="menu-item-art"><Utensils size={16} /></div>
                              <div className="menu-item-copy"><strong>{item.name}</strong><small>{item.description}</small><b>RD${item.price}</b></div>
                              <button type="button" className="quantity-button" onClick={() => changeQuantity(item.id, -1)} aria-label={`Quitar ${item.name}`} disabled={!cart[item.id]}><Minus size={14} /></button>
                              <button type="button" className="quantity-button" onClick={() => changeQuantity(item.id, 1)} aria-label={`Agregar ${item.name}`}><Plus size={15} /></button>
                              {cart[item.id] > 0 && <span className="item-quantity">{cart[item.id]}</span>}
                            </article>
                          ))}
                        </div>
                      )}
                      <div className="restaurant-cart">
                        <div className="cart-total">
                          <span><ShoppingBag size={14} /> Carrito ({quantity})</span>
                          <strong>RD${total.toLocaleString('es-DO')}</strong>
                        </div>
                        {!orderSent ? (
                          <button type="button" className="restaurant-order-button" onClick={sendOrder} disabled={!quantity}>ENVIAR PEDIDO <ArrowRight size={14} /></button>
                        ) : (
                          <button type="button" className="restaurant-bill-button" onClick={requestBill} disabled={billRequested}>
                            {billRequested ? <><Check size={14} /> CUENTA SOLICITADA</> : <><ReceiptText size={14} /> SOLICITAR LA CUENTA</>}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                  <div className="restaurant-phone-home" />
                </div>
              </div>
            </motion.div>

            <div className={`restaurant-dashboard ${orderSent ? 'has-order' : ''}`}>
              <div className="dashboard-topbar"><span className="dashboard-brand"><span className="dashboard-dot" /> PANEL DEL RESTAURANTE</span><span className="dashboard-live">DEMO</span></div>
              <div className="dashboard-tabs"><span className="active"><BellRing size={13} /> Camarero</span><span><ChefHat size={14} /> Cocina</span></div>
              {orderSent ? (
                <div className="dashboard-order" aria-live="polite">
                  <div className="dashboard-order-head"><div><span>ORDEN DE MESA</span><strong>#084 · Mesa 08</strong></div><b className={kitchenStatus === 'Pendiente' ? 'status-pending' : 'status-preparing'}>{kitchenStatus}</b></div>
                  <div className="dashboard-order-items">
                    {menuItems.filter((item) => cart[item.id]).map((item) => (
                      <div key={item.id}><span>{cart[item.id]} × {item.name}</span><b>RD${(item.price * cart[item.id]).toLocaleString('es-DO')}</b></div>
                    ))}
                  </div>
                  <div className="dashboard-order-total"><span>Total demostrativo</span><strong>RD${total.toLocaleString('es-DO')}</strong></div>
                  {billRequested && <div className="bill-alert"><ReceiptText size={15} /> Solicitud de cuenta · Mesa 08</div>}
                  {!billRequested && (
                    <button type="button" className="kitchen-action" onClick={nextKitchenStatus} disabled={kitchenStatus === 'Listo para servir'}>
                      {kitchenStatus === 'Pendiente' ? 'Marcar en preparación' : 'Marcar listo para servir'}
                    </button>
                  )}
                </div>
              ) : (
                <div className="dashboard-empty">
                  <ClipboardList size={28} />
                  <strong>Panel de pedidos</strong>
                  <p>El pedido aparecerá aquí después de enviarlo desde el menú.</p>
                  <span><span className="dashboard-dot" /> Esperando pedido de demostración</span>
                </div>
              )}
              <div className="dashboard-footnote">Panel visual de demostración</div>
            </div>
          </div>

          <div className="restaurant-demo-controls">
            {stage === 'idle' ? (
              <button type="button" className="primary-button" onClick={approachCard}><Radio size={18} /> ACERCAR TELÉFONO A LA TARJETA</button>
            ) : (
              <span className="demo-disclaimer">Demostración local · No se envían pedidos ni se realizan cobros reales.</span>
            )}
          </div>
        </div>

        <div className="restaurant-offer">
          <div className="offer-orbit offer-orbit-one" />
          <div className="offer-orbit offer-orbit-two" />
          <div className="restaurant-offer-copy">
            <p className="eyebrow"><Utensils size={15} /> Paquete restaurante NFC</p>
            <h3>Tu restaurante, conectado mesa por mesa.</h3>
            <p>Un flujo digital para el menú, los pedidos y la atención al cliente.</p>
            <div className="restaurant-price">RD$20,000 <span>paquete especial</span></div>
            <div className="restaurant-offer-actions">
              <a className="primary-button" href={restaurantWhatsapp} target="_blank" rel="noopener noreferrer">QUIERO MI SISTEMA NFC <ArrowRight size={17} /></a>
              <a className="secondary-button" href={restaurantWhatsapp} target="_blank" rel="noopener noreferrer">SOLICITAR INFORMACIÓN</a>
            </div>
          </div>
          <div className="restaurant-includes">
            <h4>El paquete incluye</h4>
            {[
              'Sistema de pedidos digitales mediante NFC',
              '10 tarjetas NFC personalizadas para las mesas',
              'Menú digital del restaurante',
              'Recepción y gestión de pedidos',
              'Flujo entre camareros y cocina',
              'Solicitud de cuenta desde el teléfono',
              'Sistema de facturación',
              'Panel de administración del restaurante',
            ].map((item) => <span key={item}><Check size={15} /> {item}</span>)}
          </div>
          <p className="restaurant-availability">Las funcionalidades descritas forman parte del paquete ofrecido. La demostración anterior usa datos ficticios y no procesa operaciones reales.</p>
        </div>
      </div>
    </section>
  )
}
