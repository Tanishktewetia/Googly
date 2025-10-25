import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopNavbar from "./components/TopNavbar";
import NotFound from "./components/NotFound";
import { ContactSubmissionsPage } from "./pages/ContactSubmissionsPage";
import DealsManager from "./pages/DealsManager";
import BannerManager from "./pages/BannerManager";
import NavbarManager from "./pages/NavbarManager";
import WhatsappManager from "./pages/WhatsappManager";
import FooterManager from "./pages/FooterManager";
import AboutUsManager from "./pages/AboutUsManager";
import ContactUsManager from "./pages/ContactUsManager";
import HomePageManager from "./pages/HomePageManager";
import ServicesPageManager from "./pages/ServicesPageManager";
import GalleryPageManager from "./pages/GalleryPageManager";
import { useTheme } from "./contexts/ThemeContext";

export default function AdminPanel() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark } = useTheme();
  // TODO: Re-enable inactivity timer after fixing re-render issue
  // const { remainingSeconds, isWarning } = useInactivity()

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <p className={isDark ? "text-gray-400" : "text-gray-600"}>
                    Welcome to Admin Dashboard
                  </p>
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="/bookings"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <ContactSubmissionsPage />
          </div>
        }
      />
      <Route
        path="/deals"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <DealsManager />
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="/ad-banner"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <BannerManager />
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="/navbar"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <NavbarManager />
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="/landing"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <HomePageManager />
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="/services"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <ServicesPageManager />
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="/gallery"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <GalleryPageManager />
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="/about"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <AboutUsManager />
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="/contact"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <ContactUsManager />
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="/footer"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <FooterManager />
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="/whatsapp"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <main
              className={`pt-20 pb-8 transition-colors overflow-x-hidden w-full ${
                isDark ? "bg-dark-bg" : "bg-gray-50"
              }`}
            >
              <div className={`ml-0 md:ml-72 px-4 md:px-8`}>
                <div className="max-w-7xl">
                  <WhatsappManager />
                </div>
              </div>
            </main>
          </div>
        }
      />
      <Route
        path="*"
        element={
          <div
            className={`min-h-screen w-screen overflow-x-hidden ${
              isDark ? "bg-dark-bg" : "bg-gray-50"
            } transition-colors`}
          >
            <TopNavbar
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              isMobileMenuOpen={isMobileMenuOpen}
            />
            <Sidebar
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            />
            <NotFound />
          </div>
        }
      />
    </Routes>
  );
}
