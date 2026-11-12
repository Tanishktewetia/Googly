import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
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
        return (_jsx("footer", { className: "gp-footer", children: _jsxs("div", { className: "gp-container gp-footer__skeleton", "aria-hidden": "true", children: [_jsx("span", { style: { width: "60%" } }), _jsx("span", { style: { width: "40%" } }), _jsx("span", { style: { width: "50%" } })] }) }));
    }
    return (_jsxs("footer", { className: "gp-footer", children: [_jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-footer__main", children: [_jsxs("div", { children: [_jsx("img", { src: logoImg, alt: "GooglyPet", className: "gp-logo", style: { height: 40 } }), _jsx("p", { className: "gp-footer__about", children: "Providing premium care for your beloved pets since 2016. Your furry family member deserves the very best." }), _jsx("div", { className: "gp-socials", children: socialLinks.map((link) => (_jsx("a", { href: link.url, target: "_blank", rel: "noopener noreferrer", title: link.platform, "aria-label": link.platform, className: "gp-social", children: getSocialIcon(link.platform) }, link.id))) })] }), _jsxs("div", { children: [_jsx("h3", { className: "gp-footer__title", children: "Quick Links" }), _jsxs("ul", { className: "gp-footer__list", children: [_jsx("li", { children: _jsx("button", { type: "button", onClick: () => onNavigate("home"), className: "gp-footer__link", children: "Home" }) }), _jsx("li", { children: _jsx("button", { type: "button", onClick: () => onNavigate("services"), className: "gp-footer__link", children: "Services" }) }), _jsx("li", { children: _jsx("button", { type: "button", onClick: () => onNavigate("gallery"), className: "gp-footer__link", children: "Gallery" }) }), _jsx("li", { children: _jsx("button", { type: "button", onClick: () => onNavigate("about"), className: "gp-footer__link", children: "About Us" }) })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "gp-footer__title", children: "Services" }), _jsx("ul", { className: "gp-footer__list", children: services.map((service) => (_jsx("li", { style: { fontSize: "0.95rem" }, children: service.name }, service.id))) })] }), _jsxs("div", { children: [_jsx("h3", { className: "gp-footer__title", children: "Contact Info" }), _jsxs("ul", { className: "gp-footer__list", style: { gap: 18 }, children: [_jsxs("li", { className: "gp-footer__contact", children: [_jsx(Phone, {}), _jsxs("div", { children: [_jsx("div", { className: "gp-footer__contact-main", children: contactInfo?.phone }), _jsxs("div", { className: "gp-footer__contact-sub", children: ["Mon-Fri: ", contactInfo?.hours_monday_friday] })] })] }), _jsxs("li", { className: "gp-footer__contact", children: [_jsx(Mail, {}), _jsxs("div", { children: [_jsx("div", { className: "gp-footer__contact-main", children: contactInfo?.email }), _jsx("div", { className: "gp-footer__contact-sub", children: "Quick Response" })] })] }), _jsxs("li", { className: "gp-footer__contact", children: [_jsx(MapPin, {}), _jsxs("div", { children: [_jsx("div", { className: "gp-footer__contact-main", children: contactInfo?.address }), _jsxs("div", { className: "gp-footer__contact-sub", children: [contactInfo?.city, ", ", contactInfo?.state, " ", contactInfo?.postal_code] })] })] })] })] })] }), _jsxs("div", { className: "gp-footer__bottom", children: [_jsx("p", { children: "\u00A9 2024 googlypet. All rights reserved. | Licensed & Insured Pet Care Facility" }), _jsxs("div", { className: "gp-footer__bottom-links", children: [_jsx("button", { type: "button", onClick: () => onNavigate("privacy"), className: "gp-footer__link", children: "Privacy Policy" }), _jsx("button", { type: "button", onClick: () => onNavigate("terms"), className: "gp-footer__link", children: "Terms of Service" }), _jsx("button", { type: "button", onClick: () => onNavigate({ page: "contact", section: "contact-forms" }), className: "gp-footer__link", children: "Contact" })] })] })] }), _jsxs("div", { className: "gp-footer__emergency", children: [_jsx(Phone, {}), _jsx("span", { children: bottomBar?.content || contactInfo?.emergency_note })] })] }));
}
