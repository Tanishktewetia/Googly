import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import TopNavbar from './components/TopNavbar'
import DashboardCards from './components/DashboardCards'
import Charts from './components/Charts'
import NotFound from './components/NotFound'
import { ContactSubmissionsPage } from './pages/ContactSubmissionsPage'
import DealsManager from './pages/DealsManager'
import BannerManager from './pages/BannerManager'
import NavbarManager from './pages/NavbarManager'
import WhatsappManager from './pages/WhatsappManager'
import FooterManager from './pages/FooterManager'
import AboutUsManager from './pages/AboutUsManager'
import ContactUsManager from './pages/ContactUsManager'
import HomePageManager from './pages/HomePageManager'
import ServicesPageManager from './pages/ServicesPageManager'
import GalleryPageManager from './pages/GalleryPageManager'
import { useTheme } from './contexts/ThemeContext'

export default function AdminPanel() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [resetKey, setResetKey] = useState(0) // Force re-render of charts
  const { isDark } = useTheme()
  // TODO: Re-enable inactivity timer after fixing re-render issue
  // const { remainingSeconds, isWarning } = useInactivity()

  // Mock stats data with randomization
  const generateStats = () => ({
    totalVisits: Math.floor(Math.random() * 100) + 30,
    currentHour: Math.floor(Math.random() * 10) + 1,
    today: Math.floor(Math.random() * 20) + 1,
  })

  const [stats, setStats] = useState(generateStats())

  const handleReset = () => {
    setStats(generateStats())
    setResetKey((prev) => prev + 1) // Trigger chart re-render
  }

  const Dashboard = () => (
    <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
      <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
        <div className="max-w-7xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0 mt-2 sm:mt-0">
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Dashboard
            </h2>
            <button
              onClick={handleReset}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                isDark
                  ? 'bg-accent-orange hover:bg-orange-600 text-white'
                  : 'bg-orange-600 hover:bg-orange-700 text-white'
              }`}
            >
              ↻ Reset Data
            </button>
          </div>
          <DashboardCards stats={stats} />
          <Charts key={resetKey} />
        </div>
      </div>
    </main>
  )

  return (
    <Routes>
      <Route path="/" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar 
            onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            isMobileMenuOpen={isMobileMenuOpen}
          />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <Dashboard />
        </div>
      } />
      <Route path="/bookings" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar 
            onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            isMobileMenuOpen={isMobileMenuOpen}
          />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <ContactSubmissionsPage />
        </div>
      } />
      <Route path="/deals" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar 
            onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            isMobileMenuOpen={isMobileMenuOpen}
          />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
            <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
              <div className="max-w-7xl">
                <DealsManager />
              </div>
            </div>
          </main>
        </div>
      } />
      <Route path="/ad-banner" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} isMobileMenuOpen={isMobileMenuOpen} />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
            <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
              <div className="max-w-7xl">
                <BannerManager />
              </div>
            </div>
          </main>
        </div>
      } />
      <Route path="/navbar" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} isMobileMenuOpen={isMobileMenuOpen} />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
            <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
              <div className="max-w-7xl">
                <NavbarManager />
              </div>
            </div>
          </main>
        </div>
      } />
      <Route path="/landing" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar 
            onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            isMobileMenuOpen={isMobileMenuOpen}
          />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
            <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
              <div className="max-w-7xl">
                <HomePageManager />
              </div>
            </div>
          </main>
        </div>
      } />
      <Route path="/services" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar 
            onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            isMobileMenuOpen={isMobileMenuOpen}
          />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
            <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
              <div className="max-w-7xl">
                <ServicesPageManager />
              </div>
            </div>
          </main>
        </div>
      } />
      <Route path="/gallery" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar 
            onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            isMobileMenuOpen={isMobileMenuOpen}
          />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
            <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
              <div className="max-w-7xl">
                <GalleryPageManager />
              </div>
            </div>
          </main>
        </div>
      } />
      <Route path="/about" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar 
            onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            isMobileMenuOpen={isMobileMenuOpen}
          />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
            <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
              <div className="max-w-7xl">
                <AboutUsManager />
              </div>
            </div>
          </main>
        </div>
      } />
      <Route path="/contact" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar 
            onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            isMobileMenuOpen={isMobileMenuOpen}
          />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
            <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
              <div className="max-w-7xl">
                <ContactUsManager />
              </div>
            </div>
          </main>
        </div>
      } />
      <Route path="/footer" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} isMobileMenuOpen={isMobileMenuOpen} />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
            <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
              <div className="max-w-7xl">
                <FooterManager />
              </div>
            </div>
          </main>
        </div>
      } />
      <Route path="/whatsapp" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} isMobileMenuOpen={isMobileMenuOpen} />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <main className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
            <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
              <div className="max-w-7xl">
                <WhatsappManager />
              </div>
            </div>
          </main>
        </div>
      } />
      <Route path="*" element={
        <div className={`min-h-screen w-screen overflow-x-hidden ${isDark ? 'bg-dark-bg' : 'bg-gray-50'} transition-colors`}>
          <TopNavbar 
            onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            isMobileMenuOpen={isMobileMenuOpen}
          />
          <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
          <NotFound />
        </div>
      } />
    </Routes>
  )
}
