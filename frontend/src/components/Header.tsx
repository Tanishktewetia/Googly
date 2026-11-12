import { useState, useEffect } from "react";
import { Menu, X, Phone, PawPrint, ChevronRight } from "lucide-react";
import { PageType } from "./Router";
import type { NavigationTarget } from "./Router";
// @ts-ignore
import logoImg from "../assets/logo.png";

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType | NavigationTarget) => void;
}

interface Banner {
  id: number;
  title: string;
  subtitle: string;
  is_active: boolean;
}

interface NavbarConfig {
  id: number;
  phone_number: string;
  is_active: boolean;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [banner, setBanner] = useState<Banner | null>(null);
  const [bannerLoading, setBannerLoading] = useState(true);
  const [navbarConfig, setNavbarConfig] = useState<NavbarConfig | null>(null);
  const [navbarLoading, setNavbarLoading] = useState(true);

  useEffect(() => {
    // Fetch banner from API - only once on mount
    const fetchBanner = async () => {
      try {
        const API_URL = (import.meta as any).env?.VITE_API_URL || "https://googlypet.onrender.com";
        setBannerLoading(true);
  const response = await fetch(`${API_URL}/api/banners`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.is_active) {
            setBanner(data);
          }
        }
      } catch (error) {
        console.error("Failed to fetch banner:", error);
        // Silently fail - use defaults
      } finally {
        setBannerLoading(false);
      }
    };

    fetchBanner();
    // Don't auto-refresh - fetch only on mount to prevent blinking
  }, []);

  useEffect(() => {
    // Fetch navbar config from API - only once on mount
    const fetchNavbarConfig = async () => {
      try {
        const API_URL = (import.meta as any).env?.VITE_API_URL || "https://googlypet.onrender.com";
        setNavbarLoading(true);
  const response = await fetch(`${API_URL}/api/navbars`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.is_active) {
            setNavbarConfig(data);
          }
        }
      } catch (error) {
        console.error("Failed to fetch navbar config:", error);
        // Silently fail - use defaults
      } finally {
        setNavbarLoading(false);
      }
    };

    fetchNavbarConfig();
    // Don't auto-refresh - fetch only on mount to prevent blinking
  }, []);

  const handleNavigate = (page: PageType) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  const handleBookNow = () => {
    // Navigate to contact page and scroll to the contact form section (same behavior as "Schedule Your Visit")
    onNavigate({
      page: "contact",
      section: "contact-forms"
    });
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "gallery", label: "Gallery" },
    { id: "about", label: "About Us" },
    { id: "testimonials", label: "Reviews" },
    { id: "contact", label: "Contact Us" }
  ] as const;

  const bannerTitle = banner?.title || "Limited period offer";
  const bannerSubtitle = banner?.subtitle || "Flat 30% OFF on Grooming";
  const phoneNumber = navbarConfig?.phone_number || "+91 8265838679";
  const phoneNumberForLink = phoneNumber.replace(/\s/g, ""); // Remove spaces for tel: link

  return (
    <>
      {/* Announcement bar (managed from the admin panel) */}
      <div className="gp-topbar" role="region" aria-label="Announcement">
        {bannerLoading ? (
          <span className="gp-topbar__skeleton" />
        ) : (
          <p className="gp-topbar__inner">
            <span className="gp-topbar__dot" aria-hidden="true" />
            <span>{bannerTitle}</span>
            <strong>{bannerSubtitle}</strong>
          </p>
        )}
      </div>

      <header className="gp-header">
        <div className="gp-container gp-header__inner">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavigate("home")}
            className="gp-logo-btn"
            aria-label="GooglyPet home"
          >
            <img src={logoImg} alt="GooglyPet" className="gp-logo gp-logo--dark" />
          </button>

          {/* Desktop Navigation */}
          <nav className="gp-nav" aria-label="Main">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => handleNavigate(item.id as PageType)}
                className="gp-nav__link"
                aria-current={currentPage === item.id ? "page" : undefined}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="gp-header__actions">
            {navbarLoading ? (
              <span className="gp-skeleton-line" />
            ) : (
              <a href={`tel:${phoneNumberForLink}`} className="gp-header__phone">
                <span className="gp-header__phone-icon">
                  <Phone />
                </span>
                <span>{phoneNumber}</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => handleBookNow()}
              className="gp-btn gp-btn--primary gp-btn--sm"
            >
              <PawPrint />
              Book Now
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="gp-burger"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="gp-mobile-menu">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => handleNavigate(item.id as PageType)}
              className="gp-mobile-menu__link"
              aria-current={currentPage === item.id ? "page" : undefined}
            >
              {item.label}
              <ChevronRight />
            </button>
          ))}
          <div className="gp-mobile-menu__foot">
            <a href={`tel:${phoneNumberForLink}`} className="gp-btn gp-btn--outline gp-btn--block">
              <Phone />
              {phoneNumber}
            </a>
            <button
              type="button"
              onClick={() => handleBookNow()}
              className="gp-btn gp-btn--primary gp-btn--block"
            >
              <PawPrint />
              Book Now
            </button>
          </div>
        </div>
      )}
    </>
  );
}
