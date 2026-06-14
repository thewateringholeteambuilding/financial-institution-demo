import { Routes, Route, useLocation } from 'react-router-dom'
import SkipLink from './components/SkipLink'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import CookieBanner from './components/CookieBanner'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Approach from './pages/Approach'
import Faq from './pages/Faq'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

const NAV_HIDDEN_ROUTES = ['/legal']

export default function App() {
  const location = useLocation()
  const showNav = !NAV_HIDDEN_ROUTES.includes(location.pathname)

  return (
    <>
      <SkipLink />
      <ScrollToTop />
      {showNav && <Nav />}
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/approach" element={<Approach />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {showNav && <Footer />}
      <CookieBanner />
    </>
  )
}
