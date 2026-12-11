import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import NFCSimulator from './components/NFCSimulator'
import HowItWorks from './components/HowItWorks'
import Benefits from './components/Benefits'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import PreviewModal from './components/PreviewModal'

function App() {
  const [preview, setPreview] = useState(null)

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <NFCSimulator onPreview={setPreview} />
        <HowItWorks />
        <Benefits />
        <Pricing onContact={setPreview} />
        <FAQ />
      </main>
      <Footer onContact={setPreview} />
      <PreviewModal item={preview} onClose={() => setPreview(null)} />
    </>
  )
}

export default App
