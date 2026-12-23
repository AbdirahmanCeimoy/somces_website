import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTopButton from './components/ScrollToTopButton'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'
import Services from './pages/Services'
import Projects from './pages/Projects'
import Sectors from './pages/Sectors'
import ProjectsConstruction from './pages/ProjectsConstruction'
import ProjectsConsultancy from './pages/ProjectsConsultancy'
import ServicesConstruction from './pages/ServicesConstruction'
import ServicesConsultancy from './pages/ServicesConsultancy'
import About from './pages/About'
import AboutVision from './pages/AboutVision'
import AboutOrganization from './pages/AboutOrganization'
import AboutTeam from './pages/AboutTeam'
import Contact from './pages/Contact'
import ProjectDetail from './pages/ProjectDetail'
import Clients from './pages/Clients'
import ClientsGovernment from './pages/ClientsGovernment'
import ClientsInternational from './pages/ClientsInternational'
import ClientsNGOs from './pages/ClientsNGOs'
import ClientsPrivate from './pages/ClientsPrivate'
import Careers from './pages/Careers'
import CareersOpenings from './pages/CareersOpenings'
import CareersWhyJoin from './pages/CareersWhyJoin'
import CareersSubmitCV from './pages/CareersSubmitCV'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/construction" element={<ServicesConstruction />} />
          <Route path="/services/consultancy" element={<ServicesConsultancy />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/construction" element={<ProjectsConstruction />} />
          <Route path="/projects/consultancy" element={<ProjectsConsultancy />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/vision" element={<AboutVision />} />
          <Route path="/about/organization" element={<AboutOrganization />} />
          <Route path="/about/team" element={<AboutTeam />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/government" element={<ClientsGovernment />} />
          <Route path="/clients/international" element={<ClientsInternational />} />
          <Route path="/clients/ngos" element={<ClientsNGOs />} />
          <Route path="/clients/private" element={<ClientsPrivate />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/openings" element={<CareersOpenings />} />
          <Route path="/careers/why-join" element={<CareersWhyJoin />} />
          <Route path="/careers/submit" element={<CareersSubmitCV />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <AnimatedRoutes />
      </main>
      <Footer />
      <ScrollToTopButton />
      <WhatsAppButton />
    </div>
  )
}
