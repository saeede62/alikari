import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { I18nProvider, useI18n } from './i18n/I18nProvider'
import Header from './components/Header'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import WhatsAppFab from './components/WhatsAppFab'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Export from './pages/Export'
import ExportCategory from './pages/ExportCategory'
import Import from './pages/Import'
import ImportDetail from './pages/ImportDetail'
import Products from './pages/Products'
import Services from './pages/Services'
import Markets from './pages/Markets'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function Shell() {
  const { locale } = useI18n()
  const location = useLocation()
  const [fading, setFading] = useState(false)

  // A short cross-fade whenever the language (and with it the writing direction) changes.
  useEffect(() => {
    setFading(true)
    const frame = requestAnimationFrame(() => setFading(false))
    return () => cancelAnimationFrame(frame)
  }, [locale])

  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <Preloader />
      <ScrollToTop />
      <Header />
      <main
        key={location.pathname}
        className={`flex-1 transition-opacity duration-500 ease-silk ${fading ? 'opacity-40' : 'opacity-100'}`}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/export" element={<Export />} />
          <Route path="/export/:slug" element={<ExportCategory />} />
          <Route path="/import" element={<Import />} />
          <Route path="/import/:slug" element={<ImportDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/markets" element={<Markets />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <Shell />
    </I18nProvider>
  )
}
