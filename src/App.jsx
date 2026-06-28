import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Work from './pages/Work'
import Services from './pages/Services'
import ProcessPage from './pages/Process'
import About from './pages/About'
import ContactPage from './pages/Contact'

export default function App() {
  return (
    <BrowserRouter>
      <div id="app-scroll" className="h-screen overflow-y-auto overflow-x-hidden bg-[#111113]">
        <ScrollToTop />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/services" element={<Services />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
