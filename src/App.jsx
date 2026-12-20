import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Story from './components/Story.jsx'
import Trade from './components/Trade.jsx'
import Products from './components/Products.jsx'
import Process from './components/Process.jsx'
import Sustainability from './components/Sustainability.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Story />
        <Trade />
        <Products />
        <Process />
        <Sustainability />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
