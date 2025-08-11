import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Metrics from './components/Metrics.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import ContactCTA from './components/ContactCTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="font-display">
      <Navbar />
      <main>
        <Hero />
        <Metrics />
        <About />
        <Experience />
        <Projects />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  )
}
