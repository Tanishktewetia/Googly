import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { ArrowRight, Star, Users, Heart, Shield, Award, Clock, CreditCard, } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle, } from "../ui/card";
import { Skeleton } from "../ui/skeleton";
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
        return (_jsx("div", { className: "min-h-screen flex items-center justify-center", children: _jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary" }) }));
    }
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Googly Pet | Premium Pet Care" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/" }), _jsx("meta", { name: "description", content: "Googly Pet \u2013 premium pet grooming and care in Surajpur, Greater Noida and Noida. Luxury spa, professional groomers, and home/mobile grooming." }), _jsx("meta", { name: "keywords", content: SEO_KEYWORDS.join(", ") })] }), _jsxs("div", { className: "min-h-screen", children: [_jsx(DealsPopup, { onNavigate: onNavigate }), _jsxs("section", { className: "relative min-h-screen flex items-center justify-center overflow-hidden", children: [_jsxs("div", { className: "absolute inset-0", children: [_jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-background to-background" }), _jsx("div", { className: "absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse" }), _jsx("div", { className: "absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" }), _jsx("div", { className: "absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000" })] }), _jsx("div", { className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [_jsxs("div", { className: "text-center lg:text-left", children: [_jsxs("div", { className: "inline-flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-primary/20 shadow-lg", children: [_jsx("div", { className: "w-2 h-2 bg-green-500 rounded-full animate-pulse" }), _jsx(Star, { className: "w-4 h-4 text-yellow-500 fill-current" }), _jsx("span", { className: "text-sm font-medium bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent", children: "#1 Premium Pet Care" })] }), _jsxs("h1", { className: "text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight", children: [_jsx("span", { className: "block text-foreground", children: "Where" }), _jsx("span", { className: "block bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent", children: "Love Meets" }), _jsx("span", { className: "block text-foreground", children: "Excellence" })] }), _jsx("p", { className: "text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed", children: "Experience the future of pet care with our premium boarding, daycare, and wellness services. Your furry family deserves nothing less than extraordinary." }), _jsx("div", { className: "flex justify-center lg:justify-start mt-[0px] mr-[0px] mb-[48px] ml-[0px]", children: _jsx("div", { className: "bg-card/60 backdrop-blur-sm border border-border/50 rounded-3xl p-1 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 w-full max-w-lg h-[350px]", children: _jsx("div", { className: "grid grid-cols-2 gap-0 h-full", children: stats.map((stat, index) => {
                                                                const IconComponent = getIcon(stat.icon);
                                                                return (_jsxs("div", { className: `flex flex-col items-center justify-center p-4 lg:p-5 ${index === 0
                                                                        ? "border-r border-b border-border/30 rounded-tl-3xl"
                                                                        : index === 1
                                                                            ? "border-b border-border/30 rounded-tr-3xl"
                                                                            : index === 2
                                                                                ? "border-r border-border/30 rounded-bl-3xl"
                                                                                : "rounded-br-3xl"} group/stat`, children: [_jsx("div", { className: "mb-2", children: _jsx("div", { className: `w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-${stat.gradient_from} to-${stat.gradient_to} rounded-2xl flex items-center justify-center group-hover/stat:scale-110 transition-transform duration-300 shadow-lg`, style: {
                                                                                    backgroundImage: `linear-gradient(to bottom right, var(--color-${stat.gradient_from}), var(--color-${stat.gradient_to}))`,
                                                                                }, children: _jsx(IconComponent, { className: "w-5 h-5 lg:w-6 lg:h-6 text-white" }) }) }), _jsxs("div", { className: "text-2xl lg:text-3xl font-bold text-foreground mb-1 tracking-tight", children: [stat.label.split("+")[0], "+"] }), _jsx("div", { className: "text-xs font-medium text-muted-foreground text-center", children: stat.label.split("+")[1]?.trim() || "" })] }, stat.id));
                                                            }) }) }) }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center lg:justify-start", children: [_jsxs(Button, { onClick: () => onNavigate("services"), size: "lg", className: "bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 group", children: ["Explore Services", _jsx(ArrowRight, { className: "w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" })] }), _jsx(Button, { onClick: () => onNavigate({
                                                                page: "contact",
                                                                section: "contact-forms",
                                                            }), variant: "outline", size: "lg", className: "border-2 border-primary/30 hover:border-primary px-8 py-4 rounded-2xl backdrop-blur-sm transition-all duration-300", children: "Schedule Visit" })] })] }), _jsxs("div", { className: "relative", children: [_jsxs("div", { className: "relative rounded-3xl overflow-hidden shadow-2xl", children: [_jsx(ImageWithFallback, { src: "https://images.unsplash.com/photo-1695071319752-371dcee7bb97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMHBsYXlpbmd8ZW58MXx8fHwxNzU5NzY2OTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "Happy Golden Retriever", className: "w-full h-[600px] object-cover" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" }), _jsx("div", { className: "absolute top-6 right-6 bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-primary/20", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center", children: _jsx(Heart, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { children: [_jsx("div", { className: "font-semibold text-foreground", children: "Live Updates" }), _jsx("div", { className: "text-sm text-muted-foreground", children: "Real-time care tracking" })] })] }) }), _jsx("div", { className: "absolute bottom-6 left-6 bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-primary/20", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center", children: _jsx(Shield, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { children: [_jsx("div", { className: "font-semibold text-foreground", children: "Premium Safety" }), _jsx("div", { className: "text-sm text-muted-foreground", children: "Licensed & insured" })] })] }) })] }), _jsx("div", { className: "absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-full opacity-20 blur-2xl" }), _jsx("div", { className: "absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-br from-pink-500 to-violet-500 rounded-full opacity-20 blur-3xl" })] })] }) })] }), _jsx("section", { className: "py-24 bg-card/30", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("div", { className: "text-center mb-16", children: _jsx("h2", { className: "text-4xl md:text-5xl font-bold mb-6", children: _jsx("span", { className: "bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent", children: "Our Pet Care Services" }) }) }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children: loading
                                        ? // Skeleton loaders
                                            [1, 2, 3, 4, 5, 6].map((index) => (_jsxs(Card, { className: "bg-gradient-to-br from-purple-900/40 via-fuchsia-900/30 to-pink-900/40 backdrop-blur-sm border-fuchsia-500/30 overflow-hidden", children: [_jsx("div", { className: "relative", children: _jsx(Skeleton, { className: "h-48 w-full rounded-t-lg" }) }), _jsxs(CardHeader, { className: "text-center pb-3", children: [_jsx(Skeleton, { className: "h-6 w-3/4 mx-auto mb-2" }), _jsx(Skeleton, { className: "h-4 w-2/3 mx-auto mb-3" }), _jsxs("div", { className: "flex items-center justify-center gap-2", children: [_jsx(Skeleton, { className: "h-4 w-12" }), _jsx(Skeleton, { className: "h-6 w-20 rounded-full" })] })] }), _jsxs(CardContent, { className: "space-y-4", children: [_jsx("div", { className: "space-y-2", children: [1, 2, 3, 4].map((item) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Skeleton, { className: "h-4 w-4 rounded" }), _jsx(Skeleton, { className: "h-4 flex-1" })] }, item))) }), _jsxs("div", { className: "flex gap-3", children: [_jsx(Skeleton, { className: "h-10 w-2/5 rounded-lg" }), _jsx(Skeleton, { className: "h-10 w-3/5 rounded-lg" })] })] })] }, index)))
                                        : // Actual services
                                            services.map((service) => {
                                                const ServiceIcon = getIcon(service.icon);
                                                return (_jsxs(Card, { className: "bg-gradient-to-br from-purple-900/40 via-fuchsia-900/30 to-pink-900/40 backdrop-blur-sm border-fuchsia-500/30 hover:border-fuchsia-400/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-fuchsia-500/20 overflow-hidden", children: [_jsx("div", { className: "relative", children: _jsx("div", { className: "h-48 overflow-hidden rounded-t-lg", children: _jsx(ImageWithFallback, { src: service.image_url, alt: service.title, className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" }) }) }), _jsxs(CardHeader, { className: "text-center pb-3", children: [_jsx(CardTitle, { className: "text-2xl text-foreground mb-1", children: service.title }), _jsx("p", { className: "text-sm text-muted-foreground", children: service.subtitle }), _jsxs("div", { className: "flex items-center justify-center gap-2 mt-3", children: [_jsx("span", { className: "text-sm text-muted-foreground line-through", children: service.old_price }), _jsx("div", { className: "bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-1 rounded-full", children: _jsx("span", { className: "text-white", children: service.price }) })] })] }), _jsxs(CardContent, { className: "space-y-4", children: [_jsx("ul", { className: "space-y-2 text-sm", children: service.features?.map((feature, idx) => (_jsxs("li", { className: "flex items-start gap-2 text-muted-foreground", children: [_jsx("span", { className: "text-fuchsia-400 mt-0.5", children: "\u2713" }), _jsx("span", { children: feature.feature_text })] }, idx))) }), _jsxs("div", { className: "flex flex-col md:flex-row gap-2 pt-2 md:gap-3", children: [_jsx(Button, { variant: "outline", className: "md:w-2/5 border-fuchsia-500/50 hover:bg-fuchsia-500/10 text-foreground transition-all", onClick: () => openServiceDialog(service), children: "Know More" }), _jsx(Button, { onClick: () => onNavigate({
                                                                                page: "contact",
                                                                                section: "contact-forms",
                                                                            }), className: "md:w-3/5 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white border-0 transition-all", children: "Book Now" })] })] })] }, service.id));
                                            }) })] }) }), _jsx("section", { className: "py-24", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Membership", _jsxs("span", { className: "bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent", children: [" ", "Plans"] })] }), _jsx("p", { className: "text-xl text-muted-foreground max-w-3xl mx-auto", children: "Choose the perfect plan for your pet and enjoy exclusive benefits with our membership packages." })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8", children: memberships.map((membership) => (_jsxs(Card, { className: `relative overflow-hidden bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl ${membership.is_popular
                                            ? "border-primary shadow-xl scale-105"
                                            : "border-primary/20 hover:border-primary/40"}`, children: [membership.is_popular && (_jsx("div", { className: "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500" })), _jsxs(CardHeader, { className: "text-center pb-4", children: [membership.is_popular && (_jsx("div", { className: "absolute top-4 right-4", children: _jsx("div", { className: "bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs px-3 py-1 rounded-full", children: "Popular" }) })), _jsx("div", { className: `w-16 h-16 bg-gradient-to-r from-${membership.gradient_from} to-${membership.gradient_to} rounded-2xl mx-auto mb-4 flex items-center justify-center`, style: {
                                                            backgroundImage: `linear-gradient(to right, var(--color-${membership.gradient_from}), var(--color-${membership.gradient_to}))`,
                                                        }, children: _jsx(CreditCard, { className: "w-8 h-8 text-white" }) }), _jsx(CardTitle, { className: "text-2xl text-foreground mb-2", children: membership.title }), _jsx("div", { className: "text-4xl font-bold text-foreground mb-2", children: membership.price }), _jsx("p", { className: "text-sm text-muted-foreground", children: membership.duration })] }), _jsxs(CardContent, { children: [_jsx("ul", { className: "space-y-3 mb-6", children: membership.features?.map((feature, idx) => (_jsxs("li", { className: "flex items-start gap-2 text-sm text-muted-foreground", children: [_jsx(Star, { className: "w-4 h-4 text-primary shrink-0 mt-0.5" }), _jsx("span", { children: feature.feature_text })] }, idx))) }), _jsx(Button, { className: `w-full text-white rounded-xl`, onClick: () => window.open(getWhatsAppLink(membership), "_blank"), style: {
                                                            backgroundImage: `linear-gradient(to right, var(--color-${membership.gradient_from}), var(--color-${membership.gradient_to}))`,
                                                        }, children: "Book Now" })] })] }, membership.id))) })] }) }), _jsx("section", { className: "py-24 bg-card/30", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["What Our", _jsxs("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent", children: [" ", "Clients Say"] })] }), _jsx("p", { className: "text-xl text-muted-foreground max-w-3xl mx-auto", children: "Don't just take our word for it - hear from pet parents who trust us with their furry family members." })] }), _jsx(TestimonialsCarousel, {})] }) }), _jsx("section", { className: "py-24 bg-gradient-to-br from-violet-900/20 to-cyan-900/20", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Ready to Give Your Pet the", _jsxs("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent", children: [" ", "Best Care?"] })] }), _jsx("p", { className: "text-xl text-muted-foreground mb-12 max-w-2xl mx-auto", children: "Join thousands of happy pet parents who trust us with their furry family members." }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [_jsx(Button, { onClick: () => onNavigate({
                                                page: "contact",
                                                section: "contact-forms",
                                            }), size: "lg", className: "bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl", children: "Book Your Visit" }), _jsx(Button, { onClick: () => onNavigate({
                                                page: "testimonials",
                                                section: "reviews-top",
                                            }), variant: "outline", size: "lg", className: "border-2 border-primary/30 hover:border-primary px-8 py-4 rounded-2xl backdrop-blur-sm", children: "Read Reviews" })] })] }) }), _jsx(ServiceDetailsModal, { isOpen: isDialogOpen, onClose: () => setIsDialogOpen(false), service: selectedService, onBookNow: () => onNavigate({ page: "contact", section: "contact-forms" }), isMobile: isMobile })] })] }));
}
