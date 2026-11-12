import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { ArrowRight, Star, Users, Heart, Shield, Award, Clock, CreditCard, CheckCircle2, PawPrint, } from "lucide-react";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { TestimonialsCarousel } from "../TestimonialsCarousel";
import { DealsPopup } from "../DealsPopup";
import { ServiceDetailsModal } from "../ServiceDetailsModal";
import { useIsMobile } from "../ui/use-mobile";
import { Helmet } from "react-helmet";
const SEO_KEYWORDS = [
    "Googlypet",
    "Googly pet",
    "Googlypet grooming",
    "Googlypet pet grooming",
    "Googlypet Surajpur",
    "Googlypet Greater Noida",
    "Googlypet Noida",
    "Googlypet Dadri",
    "Googlypet Pari Chowk",
    "Googlypet dog grooming",
    "Googlypet cat grooming",
    "Googlypet pet salon",
    "Googlypet pet spa",
    "Best pet grooming in Greater Noida",
    "Best pet grooming in Noida",
    "Pet grooming Surajpur",
    "Pet grooming Greater Noida",
    "Pet grooming Noida",
    "Dog spa Greater Noida",
    "Cat grooming Greater Noida",
    "Mobile pet grooming Greater Noida",
    "Home pet grooming Surajpur",
    "Googlypet reviews",
    "Googlypet price list",
    "Googlypet contact number",
];
const API_URL = import.meta.env?.VITE_API_URL ? `${import.meta.env?.VITE_API_URL}/api/home-page` : "https://googlypet.onrender.com/api/home-page";
// Icon mapping
const iconMap = {
    Shield,
    Star,
    Users,
    Heart,
    Award,
    Clock,
};
const getIcon = (iconName) => iconMap[iconName] || Shield;
export function HomePage({ onNavigate }) {
    const isMobile = useIsMobile();
    const [selectedService, setSelectedService] = useState(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [stats, setStats] = useState([]);
    const [services, setServices] = useState([]);
    const [memberships, setMemberships] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            setLoading(true);
            const [statsRes, servicesRes, membershipsRes] = await Promise.all([
                fetch(`${API_URL}/stats`),
                fetch(`${API_URL}/services`),
                fetch(`${API_URL}/memberships`),
            ]);
            const statsData = await statsRes.json();
            const servicesData = await servicesRes.json();
            const membershipsData = await membershipsRes.json();
            if (statsData.success)
                setStats(statsData.data);
            if (servicesData.success)
                setServices(servicesData.data);
            if (membershipsData.success)
                setMemberships(membershipsData.data);
        }
        catch (error) {
            console.error("Error fetching home page data:", error);
        }
        finally {
            setLoading(false);
        }
    };
    const openServiceDialog = (service) => {
        setSelectedService(service);
        setIsDialogOpen(true);
    };
    const getWhatsAppLink = (membership) => {
        const phoneNumber = "918265838679";
        const message = encodeURIComponent(`Hi! 👋 I'm interested in the ${membership.title} at ${membership.price}.\n\nCan you provide more details about this membership?\n\n🐾 Thank you!`);
        return `https://wa.me/${phoneNumber}?text=${message}`;
    };
    if (loading) {
        return (_jsx("div", { className: "gp-loader", role: "status", "aria-label": "Loading", children: _jsx("span", { className: "gp-loader__paw", children: _jsx(PawPrint, {}) }) }));
    }
    const tints = ["", "gp-icon-tile--teal", "gp-icon-tile--sun", "gp-icon-tile--berry"];
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Googly Pet | Premium Pet Care" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/" }), _jsx("meta", { name: "description", content: "Googly Pet \u2013 premium pet grooming and care in Surajpur, Greater Noida and Noida. Luxury spa, professional groomers, and home/mobile grooming." }), _jsx("meta", { name: "keywords", content: SEO_KEYWORDS.join(", ") })] }), _jsxs("div", { children: [_jsx(DealsPopup, { onNavigate: onNavigate }), _jsx("section", { className: "gp-hero", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-hero__grid", children: [_jsxs("div", { className: "gp-hero__copy", children: [_jsxs("span", { className: "gp-eyebrow gp-reveal", children: [_jsx(Star, { style: { fill: "currentColor" } }), "#1 Premium Pet Care"] }), _jsxs("h1", { className: "gp-display gp-reveal gp-reveal--2", children: ["Where ", _jsx("span", { className: "gp-scribble", children: "Love Meets" }), " Excellence"] }), _jsx("p", { className: "gp-lead gp-reveal gp-reveal--3", children: "Experience the future of pet care with our premium boarding, daycare, and wellness services. Your furry family deserves nothing less than extraordinary." }), _jsxs("div", { className: "gp-row gp-reveal gp-reveal--4", style: { gap: 14 }, children: [_jsxs("button", { type: "button", onClick: () => onNavigate({
                                                                page: "contact",
                                                                section: "contact-forms",
                                                            }), className: "gp-btn gp-btn--primary gp-btn--lg", children: ["Schedule Visit", _jsx(ArrowRight, { className: "gp-btn__arrow" })] }), _jsx("button", { type: "button", onClick: () => onNavigate("services"), className: "gp-btn gp-btn--outline gp-btn--lg", children: "Explore Services" })] })] }), _jsxs("div", { className: "gp-hero__media gp-reveal gp-reveal--2", children: [_jsx("div", { className: "gp-hero__blob", "aria-hidden": "true" }), _jsx("div", { className: "gp-hero__frame", children: _jsx(ImageWithFallback, { src: "https://images.unsplash.com/photo-1695071319752-371dcee7bb97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMHBsYXlpbmd8ZW58MXx8fHwxNzU5NzY2OTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Happy Golden Retriever" }) }), _jsxs("div", { className: "gp-float gp-float--tl", children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm gp-icon-tile--leaf", children: _jsx(Heart, {}) }), _jsxs("div", { children: [_jsx("div", { className: "gp-float__title", children: "Live Updates" }), _jsx("div", { className: "gp-float__sub", children: "Real-time care tracking" })] })] }), _jsxs("div", { className: "gp-float gp-float--br", children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm gp-icon-tile--teal", children: _jsx(Shield, {}) }), _jsxs("div", { children: [_jsx("div", { className: "gp-float__title", children: "Premium Safety" }), _jsx("div", { className: "gp-float__sub", children: "Licensed & insured" })] })] })] })] }), stats.length > 0 && (_jsx("div", { className: "gp-stats gp-reveal gp-reveal--4", style: { marginTop: 64 }, children: stats.map((stat, index) => {
                                        const IconComponent = getIcon(stat.icon);
                                        return (_jsxs("div", { className: "gp-stat", children: [_jsx("span", { className: `gp-icon-tile ${tints[index % tints.length]}`, style: stat.gradient_from && stat.gradient_to
                                                        ? {
                                                            backgroundImage: `linear-gradient(to bottom right, var(--color-${stat.gradient_from}), var(--color-${stat.gradient_to}))`,
                                                            color: "#fff",
                                                        }
                                                        : undefined, children: _jsx(IconComponent, {}) }), _jsxs("div", { children: [_jsxs("div", { className: "gp-stat__value", children: [stat.label.split("+")[0], "+"] }), _jsx("div", { className: "gp-stat__label", children: stat.label.split("+")[1]?.trim() || "" })] })] }, stat.id));
                                    }) }))] }) }), _jsx("section", { className: "gp-section gp-section--white", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow", children: [_jsx(PawPrint, {}), "Services"] }), _jsxs("h2", { className: "gp-h2", children: ["Our Pet Care ", _jsx("span", { className: "gp-accent", children: "Services" })] })] }), _jsx("div", { className: "gp-grid gp-grid--3", children: services.map((service) => (_jsxs("article", { className: "gp-card gp-card--hover gp-service", children: [_jsxs("div", { className: "gp-service__media", children: [_jsx(ImageWithFallback, { src: service.image_url, alt: service.title }), _jsxs("div", { className: "gp-service__price-tag", children: [_jsx("span", { className: "gp-price", children: service.price }), service.old_price && _jsx("span", { className: "gp-price-old", children: service.old_price })] })] }), _jsxs("div", { className: "gp-service__body", children: [_jsxs("div", { className: "gp-service__title", children: [_jsx("h3", { className: "gp-h4", style: { fontSize: "1.3rem" }, children: service.title }), _jsx("p", { className: "gp-small", children: service.subtitle })] }), service.features && service.features.length > 0 && (_jsx("ul", { className: "gp-check-list", children: service.features.map((feature, idx) => (_jsxs("li", { children: [_jsx(CheckCircle2, {}), _jsx("span", { children: feature.feature_text })] }, idx))) })), _jsxs("div", { className: "gp-service__actions", children: [_jsx("button", { type: "button", className: "gp-btn gp-btn--outline gp-btn--sm", onClick: () => openServiceDialog(service), children: "Know More" }), _jsx("button", { type: "button", onClick: () => onNavigate({
                                                                    page: "contact",
                                                                    section: "contact-forms",
                                                                }), className: "gp-btn gp-btn--primary gp-btn--sm", children: "Book Now" })] })] })] }, service.id))) })] }) }), _jsx("section", { className: "gp-section", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow gp-eyebrow--teal", children: [_jsx(CreditCard, {}), "Memberships"] }), _jsxs("h2", { className: "gp-h2", children: ["Membership ", _jsx("span", { className: "gp-accent", children: "Plans" })] }), _jsx("p", { className: "gp-lead", children: "Choose the perfect plan for your pet and enjoy exclusive benefits with our membership packages." })] }), _jsx("div", { className: "gp-grid gp-grid--4", style: { alignItems: "stretch" }, children: memberships.map((membership) => (_jsxs("div", { className: `gp-card gp-card--hover gp-plan ${membership.is_popular ? "gp-plan--popular" : ""}`, children: [_jsxs("div", { className: "gp-plan__head", children: [_jsx("span", { className: "gp-plan__swatch", style: membership.gradient_from && membership.gradient_to
                                                            ? {
                                                                backgroundImage: `linear-gradient(135deg, var(--color-${membership.gradient_from}), var(--color-${membership.gradient_to}))`,
                                                            }
                                                            : undefined, children: _jsx(CreditCard, {}) }), membership.is_popular && (_jsxs("span", { className: "gp-pill gp-pill--sun", children: [_jsx(Star, { style: { fill: "currentColor" } }), "Popular"] }))] }), _jsxs("div", { className: "gp-stack", style: { gap: 10 }, children: [_jsx("h3", { className: "gp-h4", children: membership.title }), _jsx("div", { className: "gp-plan__price", children: membership.price }), _jsx("p", { className: "gp-small", children: membership.duration })] }), _jsx("div", { className: "gp-plan__divider" }), _jsx("ul", { className: "gp-check-list", children: membership.features?.map((feature, idx) => (_jsxs("li", { children: [_jsx(CheckCircle2, {}), _jsx("span", { children: feature.feature_text })] }, idx))) }), _jsx("button", { type: "button", className: `gp-btn gp-btn--block ${membership.is_popular ? "gp-btn--primary" : "gp-btn--dark"}`, onClick: () => window.open(getWhatsAppLink(membership), "_blank"), children: "Book Now" })] }, membership.id))) })] }) }), _jsx("section", { className: "gp-section gp-section--tint", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow", children: [_jsx(Star, { style: { fill: "currentColor" } }), "Reviews"] }), _jsxs("h2", { className: "gp-h2", children: ["What Our ", _jsx("span", { className: "gp-accent", children: "Clients Say" })] }), _jsx("p", { className: "gp-lead", children: "Don't just take our word for it - hear from pet parents who trust us with their furry family members." })] }), _jsx(TestimonialsCarousel, {})] }) }), _jsx("section", { className: "gp-section", children: _jsx("div", { className: "gp-container", children: _jsxs("div", { className: "gp-cta gp-paws", children: [_jsxs("h2", { className: "gp-h2", children: ["Ready to Give Your Pet the ", _jsx("span", { className: "gp-accent", children: "Best Care?" })] }), _jsx("p", { className: "gp-lead", children: "Join thousands of happy pet parents who trust us with their furry family members." }), _jsxs("div", { className: "gp-row gp-row--center", children: [_jsxs("button", { type: "button", onClick: () => onNavigate({
                                                    page: "contact",
                                                    section: "contact-forms",
                                                }), className: "gp-btn gp-btn--primary gp-btn--lg", children: ["Book Your Visit", _jsx(ArrowRight, { className: "gp-btn__arrow" })] }), _jsx("button", { type: "button", onClick: () => onNavigate({
                                                    page: "testimonials",
                                                    section: "reviews-top",
                                                }), className: "gp-btn gp-btn--ghost-light gp-btn--lg", children: "Read Reviews" })] })] }) }) }), _jsx(ServiceDetailsModal, { isOpen: isDialogOpen, onClose: () => setIsDialogOpen(false), service: selectedService, onBookNow: () => onNavigate({ page: "contact", section: "contact-forms" }), isMobile: isMobile })] })] }));
}
