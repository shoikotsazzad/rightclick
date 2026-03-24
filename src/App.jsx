import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Intro from './components/Intro'
import Stats from './components/Stats'
import CaseStudies from './components/CaseStudies'
import Services from './components/Services'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#111113]">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Intro />
        <Stats />
        <CaseStudies />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
