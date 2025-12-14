import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "./ui/button";
// @ts-ignore
import logoImg from "../assets/logo.png";
export function Header({ currentPage, onNavigate }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [banner, setBanner] = useState(null);
    const [bannerLoading, setBannerLoading] = useState(true);
    const [navbarConfig, setNavbarConfig] = useState(null);
    const [navbarLoading, setNavbarLoading] = useState(true);
    useEffect(() => {
        // Set dark theme by default
        document.documentElement.classList.add("dark");
    }, []);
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
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: "fixed top-0 left-0 right-0 z-50 h-9 flex items-center justify-center text-center bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600", children: bannerLoading ? (
                // Loading skeleton
                _jsx("div", { className: "w-full h-full flex items-center justify-center", children: _jsx("div", { className: "w-96 h-4 bg-white/20 rounded animate-pulse" }) })) : (_jsxs("p", { className: "text-sm md:text-base", children: [_jsx("span", { className: "text-white/90", children: bannerTitle }), " ", _jsx("span", { className: "animate-pulse text-yellow-300 font-semibold", children: bannerSubtitle })] })) }), _jsx("header", { className: "fixed top-9 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-b border-border", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "flex items-center justify-between h-16", children: [_jsx("button", { onClick: () => handleNavigate("home"), className: "flex items-center hover:opacity-80 transition-opacity", children: _jsx("img", { src: logoImg, alt: "GooglyPet", className: "h-10 w-auto" }) }), _jsx("nav", { className: "hidden md:flex items-center space-x-1", children: navItems.map((item) => (_jsx("button", { onClick: () => handleNavigate(item.id), className: `px-4 py-2 rounded-xl transition-all duration-300 ${currentPage === item.id
                                            ? "bg-primary/20 text-primary font-medium"
                                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`, children: item.label }, item.id))) }), _jsxs("div", { className: "hidden md:flex items-center space-x-4", children: [navbarLoading ? (
                                        // Skeleton loading
                                        _jsxs("div", { className: "flex items-center space-x-2", children: [_jsx("div", { className: "w-4 h-4 bg-muted rounded animate-pulse" }), _jsx("div", { className: "w-32 h-4 bg-muted rounded animate-pulse" })] })) : (_jsxs("a", { href: `tel:${phoneNumberForLink}`, className: "flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors", children: [_jsx(Phone, { className: "w-4 h-4" }), _jsx("span", { children: phoneNumber })] })), _jsx(Button, { onClick: () => handleBookNow(), className: "bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white rounded-xl shadow-lg", children: "Book Now" })] }), _jsx("button", { onClick: () => setIsMenuOpen(!isMenuOpen), className: "md:hidden p-2", children: isMenuOpen ? _jsx(X, { className: "w-6 h-6" }) : _jsx(Menu, { className: "w-6 h-6" }) })] }), isMenuOpen && (_jsx("div", { className: "md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border shadow-lg backdrop-blur-md", children: _jsxs("div", { className: "px-4 py-6 space-y-4", children: [navItems.map((item) => (_jsx("button", { onClick: () => handleNavigate(item.id), className: `block w-full text-left px-4 py-3 rounded-xl transition-all duration-300 ${currentPage === item.id
                                            ? "bg-primary/20 text-primary font-medium"
                                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`, children: item.label }, item.id))), _jsxs("div", { className: "pt-4 border-t border-border space-y-3", children: [_jsxs("a", { href: `tel:${phoneNumberForLink}`, className: "flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors", children: [_jsx(Phone, { className: "w-4 h-4" }), _jsx("span", { children: phoneNumber })] }), _jsx(Button, { onClick: () => handleBookNow(), className: "w-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white rounded-xl", children: "Book Now" })] })] }) }))] }) })] }));
}
