import { I18nProvider } from './i18n/index.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import TradeCards from './components/TradeCards.jsx'
import Products from './components/Products.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import Markets from './components/Markets.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ScrollTop from './components/ScrollTop.jsx'

export default function App() {
  return (
    <I18nProvider>
      <Header />
      <main>
        <Hero />
        <TradeCards />
        <Products />
        <Services />
        <About />
        <Markets />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </I18nProvider>
  )
}
