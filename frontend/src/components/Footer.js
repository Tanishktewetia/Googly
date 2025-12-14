import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "./ui/button";
// @ts-ignore
import logoImg from "../assets/logo.png";
export function Footer({ onNavigate }) {
    const [socialLinks, setSocialLinks] = useState([]);
    const [services, setServices] = useState([]);
    const [contactInfo, setContactInfo] = useState(null);
    const [bottomBar, setBottomBar] = useState(null);
    const [loading, setLoading] = useState(true);
    // Default values as fallback
    const defaultContactInfo = {
        phone: "+91 8265838679",
        email: "goooglypetboarding@gmail.com",
        address: "UPSIDC Site C, Surajpur",
        city: "Greater Noida",
        state: "Uttar Pradesh",
        postal_code: "201311",
        hours_monday_friday: "7AM - 7PM",
        hours_saturday: "7AM - 7PM",
        hours_sunday: "7AM - 7PM",
        emergency_note: "24/7 Emergency Available"
    };
    const defaultServices = [
        { id: 1, name: "Luxury Boarding", description: "", is_active: true },
        { id: 2, name: "Social Daycare", description: "", is_active: true },
        { id: 3, name: "Premium Grooming", description: "", is_active: true },
        { id: 4, name: "Adventure Walks", description: "", is_active: true },
        { id: 5, name: "Puppy Training", description: "", is_active: true },
        { id: 6, name: "Senior Dog Care", description: "", is_active: true }
    ];
    const defaultSocialLinks = [
        { id: 1, platform: "Facebook", url: "https://facebook.com/googlypet", icon_name: "facebook", is_active: true },
        { id: 2, platform: "Instagram", url: "https://www.instagram.com/googlypet", icon_name: "instagram", is_active: true },
        { id: 3, platform: "Twitter", url: "https://twitter.com/googlypet", icon_name: "twitter", is_active: true }
    ];
    useEffect(() => {
        fetchFooterData();
    }, []);
    const fetchFooterData = async () => {
        try {
            setLoading(true);
            const API_URL = import.meta.env?.VITE_API_URL || "https://googlypet.onrender.com";
            const [socialRes, servicesRes, contactRes, bottomBarRes] = await Promise.all([
                fetch(`${API_URL}/api/footer/social-links`).catch(() => null),
                fetch(`${API_URL}/api/footer/services`).catch(() => null),
                fetch(`${API_URL}/api/footer/contact-info`).catch(() => null),
                fetch(`${API_URL}/api/footer/bottom-bar`).catch(() => null)
            ]);
            // Fetch social links
            if (socialRes?.ok) {
                const data = await socialRes.json();
                setSocialLinks(Array.isArray(data) ? data : []);
            }
            else {
                setSocialLinks(defaultSocialLinks);
            }
            // Fetch services
            if (servicesRes?.ok) {
                const data = await servicesRes.json();
                setServices(Array.isArray(data) ? data : defaultServices);
            }
            else {
                setServices(defaultServices);
            }
            // Fetch contact info
            if (contactRes?.ok) {
                const data = await contactRes.json();
                setContactInfo(data || defaultContactInfo);
            }
            else {
                setContactInfo(defaultContactInfo);
            }
            // Fetch bottom bar
            if (bottomBarRes?.ok) {
                const data = await bottomBarRes.json();
                setBottomBar(data || { content: defaultContactInfo.emergency_note });
            }
            else {
                setBottomBar({ content: defaultContactInfo.emergency_note });
            }
        }
        catch (error) {
            console.error("Error fetching footer data:", error);
            // Use defaults if fetch fails
            setSocialLinks(defaultSocialLinks);
            setServices(defaultServices);
            setContactInfo(defaultContactInfo);
            setBottomBar({ content: defaultContactInfo.emergency_note });
        }
        finally {
            setLoading(false);
        }
    };
    const getSocialIcon = (platform) => {
        switch (platform.toLowerCase()) {
            case "facebook":
                return _jsx(Facebook, { className: "w-5 h-5" });
            case "instagram":
                return _jsx(Instagram, { className: "w-5 h-5" });
            case "twitter":
            case "x":
                return _jsx(Twitter, { className: "w-5 h-5" });
            default:
                return null;
        }
    };
    if (loading) {
        return (_jsx("footer", { className: "bg-card text-foreground border-t border-border", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: _jsxs("div", { className: "animate-pulse space-y-4", children: [_jsx("div", { className: "h-4 bg-muted rounded w-3/4" }), _jsx("div", { className: "h-4 bg-muted rounded w-1/2" })] }) }) }));
    }
    return (_jsxs("footer", { className: "bg-card text-foreground border-t border-border", children: [_jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: _jsxs("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8", children: [_jsxs("div", { className: "lg:col-span-1", children: [_jsx("div", { className: "flex items-center mb-4", children: _jsx("img", { src: logoImg, alt: "GooglyPet", className: "h-12 w-auto" }) }), _jsx("p", { className: "text-muted-foreground mb-6 leading-relaxed", children: "Providing premium care for your beloved pets since 2016. Your furry family member deserves the very best." }), _jsx("div", { className: "flex space-x-4", children: socialLinks.map((link) => (_jsx(Button, { asChild: true, variant: "ghost", size: "icon", className: "text-muted-foreground hover:text-foreground hover:bg-muted", children: _jsx("a", { href: link.url, target: "_blank", rel: "noopener noreferrer", title: link.platform, children: getSocialIcon(link.platform) }) }, link.id))) })] }), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold mb-4 text-foreground", children: "Quick Links" }), _jsxs("ul", { className: "space-y-3", children: [_jsx("li", { children: _jsx("button", { onClick: () => onNavigate("home"), className: "text-muted-foreground hover:text-foreground transition-colors text-left", children: "Home" }) }), _jsx("li", { children: _jsx("button", { onClick: () => onNavigate("services"), className: "text-muted-foreground hover:text-foreground transition-colors text-left", children: "Services" }) }), _jsx("li", { children: _jsx("button", { onClick: () => onNavigate("gallery"), className: "text-muted-foreground hover:text-foreground transition-colors text-left", children: "Gallery" }) }), _jsx("li", { children: _jsx("button", { onClick: () => onNavigate("about"), className: "text-muted-foreground hover:text-foreground transition-colors text-left", children: "About Us" }) })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold mb-4 text-foreground", children: "Services" }), _jsx("ul", { className: "space-y-3 text-muted-foreground", children: services.map((service) => (_jsx("li", { children: service.name }, service.id))) })] }), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold mb-4 text-foreground", children: "Contact Info" }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Phone, { className: "w-5 h-5 text-violet-400 shrink-0" }), _jsxs("div", { children: [_jsx("p", { className: "text-foreground", children: contactInfo?.phone }), _jsxs("p", { className: "text-sm text-muted-foreground", children: ["Mon-Fri: ", contactInfo?.hours_monday_friday] })] })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Mail, { className: "w-5 h-5 text-cyan-400 shrink-0" }), _jsxs("div", { children: [_jsx("p", { className: "text-foreground", children: contactInfo?.email }), _jsx("p", { className: "text-sm text-muted-foreground", children: "Quick Response" })] })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(MapPin, { className: "w-5 h-5 text-pink-400 shrink-0" }), _jsxs("div", { children: [_jsx("p", { className: "text-foreground", children: contactInfo?.address }), _jsxs("p", { className: "text-sm text-muted-foreground", children: [contactInfo?.city, ", ", contactInfo?.state, " ", contactInfo?.postal_code] })] })] })] })] })] }) }), _jsx("div", { className: "border-t border-border", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: _jsxs("div", { className: "flex flex-col md:flex-row items-center justify-between gap-4", children: [_jsx("p", { className: "text-muted-foreground text-sm", children: "\u00A9 2024 googlypet. All rights reserved. | Licensed & Insured Pet Care Facility" }), _jsxs("div", { className: "flex items-center gap-6 text-sm text-muted-foreground", children: [_jsx("button", { onClick: () => onNavigate("privacy"), className: "hover:text-foreground transition-colors", children: "Privacy Policy" }), _jsx("button", { onClick: () => onNavigate("terms"), className: "hover:text-foreground transition-colors", children: "Terms of Service" }), _jsx("button", { onClick: () => onNavigate({ page: "contact", section: "contact-forms" }), className: "hover:text-foreground transition-colors", children: "Contact" })] })] }) }) }), _jsx("div", { className: "bg-gradient-to-r from-red-600 to-red-700 text-white", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3", children: _jsxs("div", { className: "flex items-center justify-center gap-2 text-center", children: [_jsx(Phone, { className: "w-4 h-4" }), _jsx("span", { className: "text-sm font-medium", children: bottomBar?.content || contactInfo?.emergency_note })] }) }) })] }));
}
