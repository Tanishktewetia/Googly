import { useState, useEffect } from "react";
import { Menu, X, Heart, Phone } from "lucide-react";
import { Button } from "./ui/button";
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
    // Set dark theme by default
    document.documentElement.classList.add("dark");
  }, []);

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
      {/* Advertisement Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-9 flex items-center justify-center text-center bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600">
        {bannerLoading ? (
          // Loading skeleton
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-96 h-4 bg-white/20 rounded animate-pulse"></div>
          </div>
        ) : (
          <p className="text-sm md:text-base">
            <span className="text-white/90">{bannerTitle}</span>
            {" "}
            <span className="animate-pulse text-yellow-300 font-semibold">{bannerSubtitle}</span>
          </p>
        )}
      </div>
      
      <header className="fixed top-9 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button 
              onClick={() => handleNavigate("home")}
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <img src={logoImg} alt="GooglyPet" className="h-10 w-auto" />
            </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id as PageType)}
                className={`px-4 py-2 rounded-xl transition-all duration-300 ${
                  currentPage === item.id
                    ? "bg-primary/20 text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            {navbarLoading ? (
              // Skeleton loading
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-muted rounded animate-pulse"></div>
                <div className="w-32 h-4 bg-muted rounded animate-pulse"></div>
              </div>
            ) : (
              <a href={`tel:${phoneNumberForLink}`} className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="w-4 h-4" />
                <span>{phoneNumber}</span>
              </a>
            )}
            <Button
              onClick={() => handleBookNow()}
              className="bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white rounded-xl shadow-lg"
            >
              Book Now
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border shadow-lg backdrop-blur-md">
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id as PageType)}
                  className={`block w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${
                    currentPage === item.id
                      ? "bg-primary/20 text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-border space-y-3">
                <a href={`tel:${phoneNumberForLink}`} className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>{phoneNumber}</span>
                </a>
                <Button
                  onClick={() => handleBookNow()}
                  className="w-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white rounded-xl"
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
    </>
  );
}