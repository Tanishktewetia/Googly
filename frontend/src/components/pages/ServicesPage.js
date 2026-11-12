import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Home, Calendar, Users, Heart, Shield, Clock, Star, CheckCircle, ArrowRight, Award, Play, Plane, Crown, PawPrint, } from "lucide-react";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { ServiceDetailsModal } from "../ServiceDetailsModal";
import { useIsMobile } from "../ui/use-mobile";
import { Helmet } from "react-helmet";
// Icon mapping
const iconMap = {
    Shield,
    Star,
    Users,
    Heart,
    Award,
    Clock,
};
const getIcon = (iconName) => iconMap[iconName || "Shield"] || Shield;
const API_URL = import.meta.env?.VITE_API_URL ? `${import.meta.env?.VITE_API_URL}/api/home-page` : "https://googlypet.onrender.com/api/home-page";
const SERVICES_API_URL = import.meta.env?.VITE_API_URL ? `${import.meta.env?.VITE_API_URL}/api/services-page` : "https://googlypet.onrender.com/api/services-page";
export function ServicesPage({ onNavigate }) {
    const isMobile = useIsMobile();
    const [services, setServices] = useState([]);
    const [stats, setStats] = useState([]);
    const [specialServices, setSpecialServices] = useState([]);
    const [premiumAddons, setPremiumAddons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statsLoading, setStatsLoading] = useState(true);
    const [specialServicesLoading, setSpecialServicesLoading] = useState(true);
    const [addonsLoading, setAddonsLoading] = useState(true);
    const [selectedService, setSelectedService] = useState(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    useEffect(() => {
        fetchServices();
        fetchStats();
        fetchSpecialServices();
        fetchPremiumAddons();
    }, []);
    const fetchStats = async () => {
        try {
            setStatsLoading(true);
            const response = await fetch(`${SERVICES_API_URL}/stats`);
            const data = await response.json();
            if (data.success && data.data) {
                setStats(data.data);
            }
        }
        catch (error) {
            console.error("Error fetching stats:", error);
        }
        finally {
            setStatsLoading(false);
        }
    };
    const fetchSpecialServices = async () => {
        try {
            setSpecialServicesLoading(true);
            const response = await fetch(`${SERVICES_API_URL}/special-services`);
            const data = await response.json();
            if (data.success && data.data) {
                setSpecialServices(data.data);
            }
        }
        catch (error) {
            console.error("Error fetching special services:", error);
        }
        finally {
            setSpecialServicesLoading(false);
        }
    };
    const fetchPremiumAddons = async () => {
        try {
            setAddonsLoading(true);
            const response = await fetch(`${SERVICES_API_URL}/premium-addons`);
            const data = await response.json();
            if (data.success && data.data) {
                setPremiumAddons(data.data);
            }
        }
        catch (error) {
            console.error("Error fetching premium addons:", error);
        }
        finally {
            setAddonsLoading(false);
        }
    };
    const fetchServices = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_URL}/services`);
            const data = await response.json();
            if (data.success && data.data) {
                setServices(data.data);
            }
        }
        catch (error) {
            console.error("Error fetching services:", error);
        }
        finally {
            setLoading(false);
        }
    };
    const openServiceDialog = (service) => {
        setSelectedService(service);
        setIsDialogOpen(true);
    };
    const luxuryDayBoarding = {
        icon: Crown,
        title: "Luxury Day Boarding",
        shortDescription: "Premium daycare experience for your pet",
        description: "Treat your pet to a luxurious day of pampering and care. Our premium boarding facility offers spacious play areas, comfortable rest zones, gourmet meals, and personalized attention to ensure your pet has the best day possible.",
        features: [
            "Spacious luxury suites",
            "Climate-controlled environment",
            "Gourmet meal options",
            "Individual attention & care",
            "Live camera access",
            "Premium bedding & toys",
            "Daily activity reports",
            "Spa amenities included",
        ],
        pricing: "₹800-₹1,200 per day",
        image: "https://images.unsplash.com/photo-1620021029770-6fd5abff5197?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkb2clMjBkYXljYXJlJTIwYm9hcmRpbmd8ZW58MXx8fHwxNzYwODYzNzQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        gradient: "from-purple-500 to-pink-500",
    };
    const adventurousWalk = {
        icon: Calendar,
        title: "Adventurous Walk",
        shortDescription: "Exciting outdoor adventures for your pet",
        description: "Take your pet on exciting outdoor adventures with our professional walking service. We offer customized routes, GPS tracking, and regular photo updates to keep you connected while your furry friend explores and exercises.",
        features: [
            "Customized walking routes",
            "GPS tracking and updates",
            "Weather-appropriate gear",
            "Solo or group walk options",
            "Adventure hiking trails",
            "Photo updates during walks",
            "Flexible scheduling",
            "Emergency contact protocols",
        ],
        pricing: "₹350-₹600 per walk",
        image: "https://images.unsplash.com/photo-1596787693095-1731f91546f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB3YWxraW5nJTIwcGFya3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        gradient: "from-green-500 to-emerald-500",
    };
    const playingSessions = {
        icon: Play,
        title: "Playing Sessions",
        shortDescription: "Interactive play and enrichment activities",
        description: "Specialized play sessions designed to keep your pet physically active and mentally stimulated. Our trained staff conducts supervised play activities tailored to your pet's age, breed, and energy level.",
        features: [
            "Interactive toy games",
            "Agility training activities",
            "Mental stimulation exercises",
            "Supervised group play",
            "Indoor/outdoor activities",
            "Energy-appropriate sessions",
            "Behavioral enrichment",
            "Progress tracking",
        ],
        pricing: "₹400-₹700 per session",
        image: "https://images.unsplash.com/photo-1620021030259-977a6aa9006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBkYXljYXJlJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1OTc2NjkyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        gradient: "from-orange-500 to-amber-500",
    };
    const petRelocation = {
        icon: Plane,
        title: "Pet Relocation",
        shortDescription: "Safe and stress-free pet transportation services",
        description: "Professional pet relocation services for domestic and international moves. We ensure your pet travels safely and comfortably.",
        features: [
            "Door-to-door service",
            "Flight booking assistance",
            "Health certificate coordination",
            "Custom travel crates",
            "Real-time tracking",
            "Documentation support",
        ],
        pricing: "Coming Soon",
        image: "https://images.unsplash.com/photo-1759846882524-861b2d666bf5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB0cmF2ZWxpbmclMjBjYXIlMjB0cmFuc3BvcnR8ZW58MXx8fHwxNzYwODY0OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        gradient: "from-sky-500 to-blue-500",
        comingSoon: true,
    };
    const addOnServices = [
        {
            name: "Photo & Video Package",
            price: "₹150",
            description: "Professional photos and videos of your pet",
            comingSoon: false,
        },
        {
            name: "Medication Administration",
            price: "",
            description: "Safe medication management",
            comingSoon: true,
        },
        {
            name: "Special Diet Preparation",
            price: "₹80/day",
            description: "Custom meal preparation",
            comingSoon: false,
        },
        {
            name: "Training Reinforcement",
            price: "",
            description: "Basic obedience practice",
            comingSoon: true,
        },
        {
            name: "Spa Bath Upgrade",
            price: "₹250",
            description: "Aromatherapy and premium products",
            comingSoon: false,
        },
        {
            name: "Extended Playtime",
            price: "₹150",
            description: "Additional one-on-one attention",
            comingSoon: false,
        },
    ];
    // Shared layout for the four feature sections (API data first, fallback copy otherwise)
    const renderSpecial = (index, fallback, apiCta, fallbackCta, reverse) => {
        if (specialServicesLoading) {
            return (_jsxs("div", { className: `gp-card gp-split ${reverse ? "gp-split--reverse" : ""}`, children: [_jsx("div", { className: "gp-split__media", children: _jsx("div", { className: "gp-skel", style: { position: "absolute", inset: 0, borderRadius: 0 } }) }), _jsxs("div", { className: "gp-split__body", style: { width: "100%" }, children: [_jsx("div", { className: "gp-skel", style: { height: 32, width: "70%" } }), _jsx("div", { className: "gp-skel", style: { height: 16, width: "100%" } }), _jsx("div", { className: "gp-skel", style: { height: 16, width: "85%" } }), _jsx("div", { className: "gp-skel", style: { height: 48, width: 180, borderRadius: 999 } })] })] }));
        }
        const api = specialServices.length > index ? specialServices[index] : null;
        const title = api ? api.title : fallback.title;
        const description = api ? api.description : fallback.description;
        const features = api ? api.features?.slice(0, 4) || [] : fallback.features;
        const price = api ? api.price_range : fallback.pricing;
        const image = api ? api.image_url || undefined : fallback.image;
        const comingSoon = !api && fallback.comingSoon;
        const Icon = fallback.icon;
        return (_jsxs("div", { className: `gp-card gp-split ${reverse ? "gp-split--reverse" : ""}`, children: [_jsxs("div", { className: "gp-split__media", children: [_jsx(ImageWithFallback, { src: image, alt: title }), _jsxs("div", { className: "gp-split__media-tags", children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--solid", children: _jsx(Icon, {}) }), price && _jsx("span", { className: "gp-pill gp-pill--glass", children: price })] })] }), _jsxs("div", { className: "gp-split__body", children: [_jsx("span", { className: "gp-split__index", children: String(index + 1).padStart(2, "0") }), _jsxs("div", { className: "gp-row", style: { gap: 12 }, children: [_jsx("h3", { className: "gp-h2", style: { fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)" }, children: title }), comingSoon && _jsx("span", { className: "gp-pill gp-pill--sun", children: "Coming Soon" })] }), _jsx("p", { className: "gp-lead", style: { fontSize: "1.05rem" }, children: description }), features.length > 0 && (_jsx("ul", { className: "gp-check-list gp-check-list--2", style: { width: "100%" }, children: features.map((feature, featureIndex) => (_jsxs("li", { children: [_jsx(CheckCircle, {}), _jsx("span", { children: feature })] }, featureIndex))) })), comingSoon ? (_jsxs("button", { type: "button", disabled: true, className: "gp-btn gp-btn--outline", children: ["Coming Soon", _jsx(Clock, {})] })) : (_jsxs("button", { type: "button", onClick: () => onNavigate({
                                page: "contact",
                                section: "contact-forms",
                            }), className: "gp-btn gp-btn--primary", children: [api ? apiCta : fallbackCta, _jsx(ArrowRight, { className: "gp-btn__arrow" })] }))] })] }));
    };
    const fallbackStats = [
        { icon: Home, number: "8+", label: "Service Categories" },
        { icon: Users, number: "500+", label: "Pets Cared For" },
        { icon: Award, number: "15+", label: "Certified Staff" },
        { icon: Shield, number: "24/7", label: "Emergency Care" },
    ];
    const statIcons = [Home, Users, Award, Shield];
    const statTints = ["", "gp-icon-tile--teal", "gp-icon-tile--sun", "gp-icon-tile--berry"];
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Pet Services | Googly Pet" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/services" }), _jsx("meta", { name: "description", content: "Explore premium pet services including luxury grooming, spa, walking, and more at Googly Pet in Greater Noida, Noida and Surajpur." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number" })] }), _jsxs("div", { "data-section": "services-top", children: [_jsx("section", { className: "gp-page-hero", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-page-hero__head", children: [_jsxs("span", { className: "gp-eyebrow gp-reveal", children: [_jsx(Heart, {}), "Professional Pet Care"] }), _jsxs("h1", { className: "gp-h1 gp-reveal gp-reveal--2", children: ["Comprehensive ", _jsx("span", { className: "gp-scribble", children: "Pet Care Services" })] }), _jsx("p", { className: "gp-lead gp-reveal gp-reveal--3", children: "From luxury boarding and professional grooming to specialized veterinary care, we provide comprehensive services designed to keep your furry family members happy, healthy, and loved." })] }), _jsx("div", { className: "gp-bigstats gp-reveal gp-reveal--4", children: statsLoading
                                        ? [1, 2, 3, 4].map((i) => (_jsxs("div", { className: "gp-bigstat", children: [_jsx("div", { className: "gp-skel", style: { width: 52, height: 52, borderRadius: 16 } }), _jsx("div", { className: "gp-skel", style: { width: "50%", height: 28 } }), _jsx("div", { className: "gp-skel", style: { width: "70%", height: 14 } })] }, i)))
                                        : stats.length > 0
                                            ? stats.map((stat, index) => {
                                                const Icon = statIcons[index % statIcons.length];
                                                return (_jsxs("div", { className: "gp-bigstat", children: [_jsx("span", { className: `gp-icon-tile ${statTints[index % statTints.length]}`, children: _jsx(Icon, {}) }), _jsxs("div", { children: [_jsx("div", { className: "gp-bigstat__value", children: stat.stat_value }), _jsx("div", { className: "gp-bigstat__label", children: stat.stat_label })] })] }, stat.id || index));
                                            })
                                            : fallbackStats.map((stat, index) => (_jsxs("div", { className: "gp-bigstat", children: [_jsx("span", { className: `gp-icon-tile ${statTints[index % statTints.length]}`, children: _jsx(stat.icon, {}) }), _jsxs("div", { children: [_jsx("div", { className: "gp-bigstat__value", children: stat.number }), _jsx("div", { className: "gp-bigstat__label", children: stat.label })] })] }, index))) })] }) }), _jsx("section", { className: "gp-section gp-section--white", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow", children: [_jsx(PawPrint, {}), "Packages"] }), _jsxs("h2", { className: "gp-h2", children: ["Choose Your ", _jsx("span", { className: "gp-accent", children: "Care Package" })] })] }), _jsx("div", { className: "gp-grid gp-grid--3", children: loading
                                        ? [1, 2, 3, 4, 5, 6].map((index) => (_jsxs("div", { className: "gp-card gp-service", children: [_jsx("div", { className: "gp-service__media", children: _jsx("div", { className: "gp-skel", style: { position: "absolute", inset: 0, borderRadius: 0 } }) }), _jsxs("div", { className: "gp-service__body", children: [_jsx("div", { className: "gp-skel", style: { height: 24, width: "60%" } }), _jsx("div", { className: "gp-skel", style: { height: 14, width: "80%" } }), _jsx("div", { className: "gp-skel", style: { height: 14, width: "70%" } }), _jsx("div", { className: "gp-skel", style: { height: 40, width: "100%", borderRadius: 999 } })] })] }, index)))
                                        : services.map((service) => (_jsxs("article", { className: "gp-card gp-card--hover gp-service", children: [_jsxs("div", { className: "gp-service__media", children: [_jsx(ImageWithFallback, { src: service.image_url, alt: service.title }), _jsxs("div", { className: "gp-service__price-tag", children: [_jsx("span", { className: "gp-price", children: service.price }), service.old_price && (_jsx("span", { className: "gp-price-old", children: service.old_price }))] })] }), _jsxs("div", { className: "gp-service__body", children: [_jsxs("div", { className: "gp-service__title", children: [_jsx("h3", { className: "gp-h4", style: { fontSize: "1.3rem" }, children: service.title }), _jsx("p", { className: "gp-small", children: service.subtitle })] }), service.features && service.features.length > 0 && (_jsx("ul", { className: "gp-check-list", children: service.features.map((feature, idx) => (_jsxs("li", { children: [_jsx(CheckCircle, {}), _jsx("span", { children: typeof feature === "string" ? feature : feature.feature_text })] }, idx))) })), _jsxs("div", { className: "gp-service__actions", children: [_jsx("button", { type: "button", className: "gp-btn gp-btn--outline gp-btn--sm", onClick: () => openServiceDialog(service), children: "Know More" }), _jsx("button", { type: "button", onClick: () => onNavigate({
                                                                        page: "contact",
                                                                        section: "contact-forms",
                                                                    }), className: "gp-btn gp-btn--primary gp-btn--sm", children: "Book Now" })] })] })] }, service.id))) })] }) }), _jsx("section", { className: "gp-section", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow gp-eyebrow--teal", children: [_jsx(Crown, {}), "Signature Experiences"] }), _jsxs("h2", { className: "gp-h2", children: ["More Ways to ", _jsx("span", { className: "gp-accent", children: "Pamper" })] })] }), _jsxs("div", { className: "gp-stack", style: { gap: 32 }, children: [renderSpecial(0, luxuryDayBoarding, "Book Service", "Book Luxury Boarding", true), renderSpecial(1, adventurousWalk, "Book Adventure Walk", "Book Adventure Walk", false), renderSpecial(2, playingSessions, "Book Session", "Book Playing Session", true), renderSpecial(3, petRelocation, "Book Service", "Coming Soon", false)] })] }) }), _jsx("section", { className: "gp-section gp-section--tint", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow", children: [_jsx(Star, { style: { fill: "currentColor" } }), "Extras"] }), _jsxs("h2", { className: "gp-h2", children: ["Premium ", _jsx("span", { className: "gp-accent", children: "Add-Ons" })] }), _jsx("p", { className: "gp-lead", children: "Enhance your pet's experience with our premium add-on services." })] }), _jsx("div", { className: "gp-grid gp-grid--3", children: addonsLoading
                                        ? [1, 2, 3, 4, 5, 6].map((index) => (_jsxs("div", { className: "gp-card gp-addon", children: [_jsx("div", { className: "gp-skel", style: { width: 40, height: 40 } }), _jsxs("div", { className: "gp-addon__body", children: [_jsx("div", { className: "gp-skel", style: { height: 18, width: "70%" } }), _jsx("div", { className: "gp-skel", style: { height: 14, width: "90%" } })] })] }, index)))
                                        : (premiumAddons.length > 0
                                            ? premiumAddons.map((addon) => ({
                                                key: addon.id,
                                                title: addon.title,
                                                description: addon.description,
                                                price: addon.price,
                                                status: addon.status,
                                            }))
                                            : addOnServices.map((addon, index) => ({
                                                key: index,
                                                title: addon.name,
                                                description: addon.description,
                                                price: addon.price,
                                                status: addon.comingSoon ? "coming-soon" : "active",
                                            }))).map((addon) => (_jsxs("div", { className: "gp-card gp-card--hover gp-addon", children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm", children: _jsx(Star, {}) }), _jsxs("div", { className: "gp-addon__body", children: [_jsxs("div", { className: "gp-addon__top", children: [_jsx("h3", { className: "gp-h4", style: { fontSize: "1.05rem" }, children: addon.title }), addon.status === "coming-soon" ? (_jsx("span", { className: "gp-pill gp-pill--sun", children: "Coming Soon" })) : addon.status === "inactive" ? (_jsx("span", { className: "gp-pill gp-pill--muted", children: "Inactive" })) : (addon.price && _jsx("span", { className: "gp-pill gp-pill--orange", children: addon.price }))] }), _jsx("p", { className: "gp-small", children: addon.description })] })] }, addon.key))) })] }) }), _jsx("section", { className: "gp-section", children: _jsx("div", { className: "gp-container", children: _jsxs("div", { className: "gp-cta gp-paws", children: [_jsxs("h2", { className: "gp-h2", children: ["Ready to Spoil Your ", _jsx("span", { className: "gp-accent", children: "Furry Friend?" })] }), _jsx("p", { className: "gp-lead", children: "Book a consultation today and let us create a personalized care plan for your beloved pet." }), _jsxs("div", { className: "gp-row gp-row--center", children: [_jsxs("button", { type: "button", onClick: () => onNavigate({
                                                    page: "contact",
                                                    section: "contact-forms",
                                                }), className: "gp-btn gp-btn--primary gp-btn--lg", children: ["Schedule Consultation", _jsx(ArrowRight, { className: "gp-btn__arrow" })] }), _jsx("button", { type: "button", onClick: () => onNavigate({ page: "gallery", section: "gallery-top" }), className: "gp-btn gp-btn--ghost-light gp-btn--lg", children: "View Our Facilities" })] })] }) }) }), _jsx(ServiceDetailsModal, { isOpen: isDialogOpen, onClose: () => setIsDialogOpen(false), service: selectedService
                            ? {
                                id: selectedService.id || 0,
                                title: selectedService.title,
                                subtitle: selectedService.subtitle,
                                description: selectedService.description || "",
                                image_url: selectedService.image_url || selectedService.image || "",
                                icon: selectedService.icon || "Shield",
                                old_price: selectedService.old_price || selectedService.oldPrice || "",
                                price: selectedService.price,
                                features: Array.isArray(selectedService.features)
                                    ? selectedService.features.map((f) => ({
                                        feature_text: typeof f === "string" ? f : f.feature_text,
                                    }))
                                    : [],
                            }
                            : null, onBookNow: () => {
                            setIsDialogOpen(false);
                            onNavigate({ page: "contact", section: "contact-forms" });
                        }, isMobile: isMobile })] })] }));
}
