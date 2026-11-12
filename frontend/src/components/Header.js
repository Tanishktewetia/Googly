import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Menu, X, Phone, PawPrint, ChevronRight } from "lucide-react";
// @ts-ignore
import logoImg from "../assets/logo.png";
export function Header({ currentPage, onNavigate }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [banner, setBanner] = useState(null);
    const [bannerLoading, setBannerLoading] = useState(true);
    const [navbarConfig, setNavbarConfig] = useState(null);
    const [navbarLoading, setNavbarLoading] = useState(true);
    useEffect(() => {
        // Fetch banner from API - only once on mount
        const fetchBanner = async () => {
            try {
                const API_URL = import.meta.env?.VITE_API_URL || "https://googlypet.onrender.com";
                setBannerLoading(true);
                const response = await fetch(`${API_URL}/api/banners`);
                if (response.ok) {
                    const data = await response.json();
                    if (data && data.is_active) {
                        setBanner(data);
                    }
                }
            }
            catch (error) {
                console.error("Failed to fetch banner:", error);
                // Silently fail - use defaults
            }
            finally {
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
                const API_URL = import.meta.env?.VITE_API_URL || "https://googlypet.onrender.com";
                setNavbarLoading(true);
                const response = await fetch(`${API_URL}/api/navbars`);
                if (response.ok) {
                    const data = await response.json();
                    if (data && data.is_active) {
                        setNavbarConfig(data);
                    }
                }
            }
            catch (error) {
                console.error("Failed to fetch navbar config:", error);
                // Silently fail - use defaults
            }
            finally {
                setNavbarLoading(false);
            }
        };
        fetchNavbarConfig();
        // Don't auto-refresh - fetch only on mount to prevent blinking
    }, []);
    const handleNavigate = (page) => {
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
    ];
    const bannerTitle = banner?.title || "Limited period offer";
    const bannerSubtitle = banner?.subtitle || "Flat 30% OFF on Grooming";
    const phoneNumber = navbarConfig?.phone_number || "+91 8265838679";
    const phoneNumberForLink = phoneNumber.replace(/\s/g, ""); // Remove spaces for tel: link
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: "gp-topbar", role: "region", "aria-label": "Announcement", children: bannerLoading ? (_jsx("span", { className: "gp-topbar__skeleton" })) : (_jsxs("p", { className: "gp-topbar__inner", children: [_jsx("span", { className: "gp-topbar__dot", "aria-hidden": "true" }), _jsx("span", { children: bannerTitle }), _jsx("strong", { children: bannerSubtitle })] })) }), _jsx("header", { className: "gp-header", children: _jsxs("div", { className: "gp-container gp-header__inner", children: [_jsx("button", { type: "button", onClick: () => handleNavigate("home"), className: "gp-logo-btn", "aria-label": "GooglyPet home", children: _jsx("img", { src: logoImg, alt: "GooglyPet", className: "gp-logo gp-logo--dark" }) }), _jsx("nav", { className: "gp-nav", "aria-label": "Main", children: navItems.map((item) => (_jsx("button", { type: "button", onClick: () => handleNavigate(item.id), className: "gp-nav__link", "aria-current": currentPage === item.id ? "page" : undefined, children: item.label }, item.id))) }), _jsxs("div", { className: "gp-header__actions", children: [navbarLoading ? (_jsx("span", { className: "gp-skeleton-line" })) : (_jsxs("a", { href: `tel:${phoneNumberForLink}`, className: "gp-header__phone", children: [_jsx("span", { className: "gp-header__phone-icon", children: _jsx(Phone, {}) }), _jsx("span", { children: phoneNumber })] })), _jsxs("button", { type: "button", onClick: () => handleBookNow(), className: "gp-btn gp-btn--primary gp-btn--sm", children: [_jsx(PawPrint, {}), "Book Now"] })] }), _jsx("button", { type: "button", onClick: () => setIsMenuOpen(!isMenuOpen), className: "gp-burger", "aria-label": isMenuOpen ? "Close menu" : "Open menu", "aria-expanded": isMenuOpen, children: isMenuOpen ? _jsx(X, {}) : _jsx(Menu, {}) })] }) }), isMenuOpen && (_jsxs("div", { className: "gp-mobile-menu", children: [navItems.map((item) => (_jsxs("button", { type: "button", onClick: () => handleNavigate(item.id), className: "gp-mobile-menu__link", "aria-current": currentPage === item.id ? "page" : undefined, children: [item.label, _jsx(ChevronRight, {})] }, item.id))), _jsxs("div", { className: "gp-mobile-menu__foot", children: [_jsxs("a", { href: `tel:${phoneNumberForLink}`, className: "gp-btn gp-btn--outline gp-btn--block", children: [_jsx(Phone, {}), phoneNumber] }), _jsxs("button", { type: "button", onClick: () => handleBookNow(), className: "gp-btn gp-btn--primary gp-btn--block", children: [_jsx(PawPrint, {}), "Book Now"] })] })] }))] }));
}
