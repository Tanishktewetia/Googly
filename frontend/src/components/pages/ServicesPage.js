import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Home, Calendar, Users, Heart, Shield, Clock, Star, CheckCircle, ArrowRight, Award, Play, Plane, Crown, } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Skeleton } from "../ui/skeleton";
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
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Pet Services | Googly Pet" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/services" }), _jsx("meta", { name: "description", content: "Explore premium pet services including luxury grooming, spa, walking, and more at Googly Pet in Greater Noida, Noida and Surajpur." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number" })] }), _jsxs("div", { className: "min-h-screen pt-8 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900", "data-section": "services-top", children: [_jsxs("section", { className: "py-32 relative overflow-hidden", children: [_jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-purple-900/40 to-slate-900/50" }), _jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent_50%)]" }), _jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.2),transparent_50%)]" }), _jsxs("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("div", { className: "text-center mb-12", children: _jsxs("div", { className: "inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm rounded-full px-6 py-3 border border-purple-500/30", children: [_jsx("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-pulse" }), _jsx("span", { className: "text-sm font-medium text-purple-300", children: "Professional Pet Care" })] }) }), _jsxs("div", { className: "text-center mb-16", children: [_jsxs("h1", { className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white mb-8 leading-tight px-2 sm:px-4", children: ["Comprehensive", _jsx("span", { className: "bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent block", children: "Pet Care Services" })] }), _jsx("p", { className: "text-lg sm:text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed px-2 sm:px-4", children: "From luxury boarding and professional grooming to specialized veterinary care, we provide comprehensive services designed to keep your furry family members happy, healthy, and loved." })] }), _jsx("div", { className: "grid md:grid-cols-4 gap-8 max-w-6xl mx-auto", children: statsLoading
                                            ? // Skeleton loaders for stats
                                                [1, 2, 3, 4].map((i) => (_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "flex justify-center mb-6", children: _jsx(Skeleton, { className: "w-16 h-16 rounded-2xl" }) }), _jsxs("div", { className: "space-y-2", children: [_jsx(Skeleton, { className: "h-10 w-20 mx-auto" }), _jsx(Skeleton, { className: "h-6 w-32 mx-auto" })] })] }, i)))
                                            : stats.length > 0
                                                ? // Display stats from database
                                                    stats.map((stat, index) => (_jsxs("div", { className: "text-center group", children: [_jsx("div", { className: "w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-2xl border border-white/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg shadow-black/20", children: _jsx("div", { className: "w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center", children: _jsx(Home, { className: "w-5 h-5 text-white" }) }) }), _jsxs("div", { className: "space-y-2", children: [_jsx("div", { className: "text-4xl md:text-5xl font-bold text-white", children: stat.stat_value }), _jsx("div", { className: "text-lg text-slate-400 font-medium", children: stat.stat_label })] })] }, stat.id || index)))
                                                : // Fallback hardcoded stats if no database stats
                                                    [
                                                        {
                                                            icon: Home,
                                                            number: "8+",
                                                            label: "Service Categories",
                                                            bg: "from-blue-500/20 to-cyan-500/20",
                                                            iconBg: "from-blue-500 to-cyan-500",
                                                        },
                                                        {
                                                            icon: Users,
                                                            number: "500+",
                                                            label: "Pets Cared For",
                                                            bg: "from-purple-500/20 to-blue-500/20",
                                                            iconBg: "from-purple-500 to-blue-500",
                                                        },
                                                        {
                                                            icon: Award,
                                                            number: "15+",
                                                            label: "Certified Staff",
                                                            bg: "from-cyan-500/20 to-blue-500/20",
                                                            iconBg: "from-cyan-500 to-blue-500",
                                                        },
                                                        {
                                                            icon: Shield,
                                                            number: "24/7",
                                                            label: "Emergency Care",
                                                            bg: "from-blue-500/20 to-purple-500/20",
                                                            iconBg: "from-blue-500 to-purple-500",
                                                        },
                                                    ].map((stat, index) => (_jsxs("div", { className: "text-center group", children: [_jsx("div", { className: `w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${stat.bg} backdrop-blur-sm rounded-2xl border border-white/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg shadow-black/20`, children: _jsx("div", { className: `w-10 h-10 bg-gradient-to-br ${stat.iconBg} rounded-xl flex items-center justify-center`, children: _jsx(stat.icon, { className: "w-5 h-5 text-white" }) }) }), _jsxs("div", { className: "space-y-2", children: [_jsx("div", { className: "text-4xl md:text-5xl font-bold text-white", children: stat.number }), _jsx("div", { className: "text-lg text-slate-400 font-medium", children: stat.label })] })] }, index))) })] })] }), _jsx("section", { className: "py-24 bg-card/30", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("div", { className: "text-center mb-16", children: _jsx("h2", { className: "text-4xl md:text-5xl font-bold mb-6", children: _jsx("span", { className: "bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent", children: "Choose Your Care Package" }) }) }), loading ? (_jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children: [1, 2, 3, 4, 5, 6].map((index) => (_jsxs(Card, { className: "bg-gradient-to-br from-purple-900/40 via-fuchsia-900/30 to-pink-900/40 backdrop-blur-sm border-fuchsia-500/30 overflow-hidden", children: [_jsx("div", { className: "relative", children: _jsx(Skeleton, { className: "h-48 w-full rounded-t-lg" }) }), _jsxs(CardHeader, { className: "text-center pb-3", children: [_jsx(Skeleton, { className: "h-6 w-3/4 mx-auto mb-2" }), _jsx(Skeleton, { className: "h-4 w-2/3 mx-auto mb-3" }), _jsxs("div", { className: "flex items-center justify-center gap-2", children: [_jsx(Skeleton, { className: "h-4 w-12" }), _jsx(Skeleton, { className: "h-6 w-20 rounded-full" })] })] }), _jsxs(CardContent, { className: "space-y-4", children: [_jsx("div", { className: "space-y-2", children: [1, 2, 3, 4].map((item) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Skeleton, { className: "h-4 w-4 rounded" }), _jsx(Skeleton, { className: "h-4 flex-1" })] }, item))) }), _jsx(Skeleton, { className: "h-10 w-full rounded-lg" })] })] }, index))) })) : (_jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children: services.map((service) => {
                                        const ServiceIcon = getIcon(service.icon);
                                        return (_jsxs(Card, { className: "bg-gradient-to-br from-purple-900/40 via-fuchsia-900/30 to-pink-900/40 backdrop-blur-sm border-fuchsia-500/30 hover:border-fuchsia-400/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-fuchsia-500/20 overflow-hidden", children: [_jsx("div", { className: "relative", children: _jsx("div", { className: "h-48 overflow-hidden rounded-t-lg", children: _jsx(ImageWithFallback, { src: service.image_url, alt: service.title, className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" }) }) }), _jsxs(CardHeader, { className: "text-center pb-3", children: [_jsx(CardTitle, { className: "text-2xl text-foreground mb-1", children: service.title }), _jsx("p", { className: "text-sm text-muted-foreground", children: service.subtitle }), _jsxs("div", { className: "flex items-center justify-center gap-2 mt-3", children: [_jsx("span", { className: "text-sm text-muted-foreground line-through", children: service.old_price }), _jsx("div", { className: "bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-1 rounded-full", children: _jsx("span", { className: "text-white", children: service.price }) })] })] }), _jsxs(CardContent, { className: "space-y-4", children: [_jsx("ul", { className: "space-y-2 text-sm", children: service.features?.map((feature, idx) => (_jsxs("li", { className: "flex items-start gap-2 text-muted-foreground", children: [_jsx("span", { className: "text-fuchsia-400 mt-0.5", children: "\u2713" }), _jsx("span", { children: feature.feature_text })] }, idx))) }), _jsxs("div", { className: "flex flex-col md:flex-row gap-2 pt-2 md:gap-3", children: [_jsx(Button, { variant: "outline", className: "md:w-2/5 border-fuchsia-500/50 hover:bg-fuchsia-500/10 text-foreground transition-all", onClick: () => openServiceDialog(service), children: "Know More" }), _jsx(Button, { onClick: () => onNavigate({
                                                                        page: "contact",
                                                                        section: "contact-forms",
                                                                    }), className: "md:w-3/5 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white border-0 transition-all", children: "Book Now" })] })] })] }, service.id));
                                    }) }))] }) }), _jsx("section", { className: "py-20 bg-card/30", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: specialServicesLoading ? (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsxs("div", { className: "p-8 lg:p-12 order-2 lg:order-1 space-y-4", children: [_jsx(Skeleton, { className: "h-8 w-3/4" }), _jsx(Skeleton, { className: "h-4 w-full" }), _jsx(Skeleton, { className: "h-4 w-5/6" }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mt-6", children: [1, 2, 3, 4].map((i) => (_jsx(Skeleton, { className: "h-5 w-full" }, i))) }), _jsx(Skeleton, { className: "h-10 w-40 mt-4" })] }), _jsx("div", { className: "relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2", children: _jsx(Skeleton, { className: "w-full h-full" }) })] }) })) : specialServices.length > 0 ? (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsxs("div", { className: "p-8 lg:p-12 order-2 lg:order-1", children: [_jsxs("div", { className: "flex items-center gap-3 mb-4", children: [_jsx("h3", { className: "text-3xl font-bold text-foreground", children: specialServices[0]?.title }), _jsx(Star, { className: "w-6 h-6 text-yellow-500 fill-current" })] }), _jsx("p", { className: "text-lg text-muted-foreground mb-6 leading-relaxed", children: specialServices[0]?.description }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mb-8", children: specialServices[0]?.features
                                                        ?.slice(0, 4)
                                                        .map((feature, featureIndex) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500 flex-shrink-0" }), _jsx("span", { className: "text-sm text-muted-foreground", children: feature })] }, featureIndex))) }), _jsxs(Button, { onClick: () => onNavigate({
                                                        page: "contact",
                                                        section: "contact-forms",
                                                    }), className: `bg-gradient-to-r ${luxuryDayBoarding.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`, children: ["Book Service", _jsx(ArrowRight, { className: "w-4 h-4 ml-2" })] })] }), _jsxs("div", { className: "relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2", children: [_jsx(ImageWithFallback, { src: specialServices[0]?.image_url, alt: specialServices[0]?.title, className: "w-full h-full object-cover" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" }), _jsx("div", { className: "absolute top-6 right-6", children: _jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${luxuryDayBoarding.gradient} rounded-2xl flex items-center justify-center shadow-lg`, children: _jsx(luxuryDayBoarding.icon, { className: "w-8 h-8 text-white" }) }) }), _jsx("div", { className: "absolute bottom-6 left-6", children: _jsx(Badge, { className: `bg-gradient-to-r ${luxuryDayBoarding.gradient} text-white border-0`, children: specialServices[0]?.price_range }) })] })] }) })) : (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsxs("div", { className: "p-8 lg:p-12 order-2 lg:order-1", children: [_jsxs("div", { className: "flex items-center gap-3 mb-4", children: [_jsx("h3", { className: "text-3xl font-bold text-foreground", children: luxuryDayBoarding.title }), _jsx(Star, { className: "w-6 h-6 text-yellow-500 fill-current" })] }), _jsx("p", { className: "text-lg text-muted-foreground mb-6 leading-relaxed", children: luxuryDayBoarding.description }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mb-8", children: luxuryDayBoarding.features.map((feature, featureIndex) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500 flex-shrink-0" }), _jsx("span", { className: "text-sm text-muted-foreground", children: feature })] }, featureIndex))) }), _jsxs(Button, { onClick: () => onNavigate({
                                                        page: "contact",
                                                        section: "contact-forms",
                                                    }), className: `bg-gradient-to-r ${luxuryDayBoarding.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`, children: ["Book Luxury Boarding", _jsx(ArrowRight, { className: "w-4 h-4 ml-2" })] })] }), _jsxs("div", { className: "relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2", children: [_jsx(ImageWithFallback, { src: luxuryDayBoarding.image, alt: luxuryDayBoarding.title, className: "w-full h-full object-cover" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" }), _jsx("div", { className: "absolute top-6 right-6", children: _jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${luxuryDayBoarding.gradient} rounded-2xl flex items-center justify-center shadow-lg`, children: _jsx(luxuryDayBoarding.icon, { className: "w-8 h-8 text-white" }) }) }), _jsx("div", { className: "absolute bottom-6 left-6", children: _jsx(Badge, { className: `bg-gradient-to-r ${luxuryDayBoarding.gradient} text-white border-0`, children: luxuryDayBoarding.pricing }) })] })] }) })) }) }), _jsx("section", { className: "py-20", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: specialServicesLoading ? (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsx("div", { className: "relative h-64 lg:h-auto overflow-hidden order-1", children: _jsx(Skeleton, { className: "w-full h-full" }) }), _jsxs("div", { className: "p-8 lg:p-12 order-2 space-y-4", children: [_jsx(Skeleton, { className: "h-8 w-3/4" }), _jsx(Skeleton, { className: "h-4 w-full" }), _jsx(Skeleton, { className: "h-4 w-5/6" }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mt-6", children: [1, 2, 3, 4].map((i) => (_jsx(Skeleton, { className: "h-5 w-full" }, i))) }), _jsx(Skeleton, { className: "h-10 w-40 mt-4" })] })] }) })) : specialServices.length > 1 ? (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsxs("div", { className: "relative h-64 lg:h-auto overflow-hidden", children: [_jsx(ImageWithFallback, { src: specialServices[1]?.image_url, alt: specialServices[1]?.title, className: "w-full h-full object-cover" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" }), _jsx("div", { className: "absolute top-6 left-6", children: _jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${adventurousWalk.gradient} rounded-2xl flex items-center justify-center shadow-lg`, children: _jsx(adventurousWalk.icon, { className: "w-8 h-8 text-white" }) }) }), _jsx("div", { className: "absolute bottom-6 right-6", children: _jsx(Badge, { className: `bg-gradient-to-r ${adventurousWalk.gradient} text-white border-0`, children: specialServices[1]?.price_range }) })] }), _jsxs("div", { className: "p-8 lg:p-12", children: [_jsxs("div", { className: "flex items-center gap-3 mb-4", children: [_jsx("h3", { className: "text-3xl font-bold text-foreground", children: specialServices[1]?.title }), _jsx(Star, { className: "w-6 h-6 text-yellow-500 fill-current" })] }), _jsx("p", { className: "text-lg text-muted-foreground mb-6 leading-relaxed", children: specialServices[1]?.description }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mb-8", children: specialServices[1]?.features
                                                        ?.slice(0, 4)
                                                        .map((feature, featureIndex) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500 flex-shrink-0" }), _jsx("span", { className: "text-sm text-muted-foreground", children: feature })] }, featureIndex))) }), _jsxs(Button, { onClick: () => onNavigate({
                                                        page: "contact",
                                                        section: "contact-forms",
                                                    }), className: `bg-gradient-to-r ${adventurousWalk.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`, children: ["Book Adventure Walk", _jsx(ArrowRight, { className: "w-4 h-4 ml-2" })] })] })] }) })) : (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsxs("div", { className: "relative h-64 lg:h-auto overflow-hidden", children: [_jsx(ImageWithFallback, { src: adventurousWalk.image, alt: adventurousWalk.title, className: "w-full h-full object-cover" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" }), _jsx("div", { className: "absolute top-6 left-6", children: _jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${adventurousWalk.gradient} rounded-2xl flex items-center justify-center shadow-lg`, children: _jsx(adventurousWalk.icon, { className: "w-8 h-8 text-white" }) }) }), _jsx("div", { className: "absolute bottom-6 right-6", children: _jsx(Badge, { className: `bg-gradient-to-r ${adventurousWalk.gradient} text-white border-0`, children: adventurousWalk.pricing }) })] }), _jsxs("div", { className: "p-8 lg:p-12", children: [_jsxs("div", { className: "flex items-center gap-3 mb-4", children: [_jsx("h3", { className: "text-3xl font-bold text-foreground", children: adventurousWalk.title }), _jsx(Star, { className: "w-6 h-6 text-yellow-500 fill-current" })] }), _jsx("p", { className: "text-lg text-muted-foreground mb-6 leading-relaxed", children: adventurousWalk.description }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mb-8", children: adventurousWalk.features.map((feature, featureIndex) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500 flex-shrink-0" }), _jsx("span", { className: "text-sm text-muted-foreground", children: feature })] }, featureIndex))) }), _jsxs(Button, { onClick: () => onNavigate({
                                                        page: "contact",
                                                        section: "contact-forms",
                                                    }), className: `bg-gradient-to-r ${adventurousWalk.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`, children: ["Book Adventure Walk", _jsx(ArrowRight, { className: "w-4 h-4 ml-2" })] })] })] }) })) }) }), _jsx("section", { className: "py-20", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: specialServicesLoading ? (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsxs("div", { className: "p-8 lg:p-12 order-2 lg:order-1 space-y-4", children: [_jsx(Skeleton, { className: "h-8 w-3/4" }), _jsx(Skeleton, { className: "h-4 w-full" }), _jsx(Skeleton, { className: "h-4 w-5/6" }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mt-6", children: [1, 2, 3, 4].map((i) => (_jsx(Skeleton, { className: "h-5 w-full" }, i))) }), _jsx(Skeleton, { className: "h-10 w-40 mt-4" })] }), _jsx("div", { className: "relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2", children: _jsx(Skeleton, { className: "w-full h-full" }) })] }) })) : specialServices.length > 2 ? (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsxs("div", { className: "p-8 lg:p-12 order-2 lg:order-1", children: [_jsxs("div", { className: "flex items-center gap-3 mb-4", children: [_jsx("h3", { className: "text-3xl font-bold text-foreground", children: specialServices[2]?.title }), _jsx(Star, { className: "w-6 h-6 text-yellow-500 fill-current" })] }), _jsx("p", { className: "text-lg text-muted-foreground mb-6 leading-relaxed", children: specialServices[2]?.description }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mb-8", children: specialServices[2]?.features
                                                        ?.slice(0, 4)
                                                        .map((feature, featureIndex) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500 flex-shrink-0" }), _jsx("span", { className: "text-sm text-muted-foreground", children: feature })] }, featureIndex))) }), _jsxs(Button, { onClick: () => onNavigate({
                                                        page: "contact",
                                                        section: "contact-forms",
                                                    }), className: `bg-gradient-to-r ${playingSessions.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`, children: ["Book Session", _jsx(ArrowRight, { className: "w-4 h-4 ml-2" })] })] }), _jsxs("div", { className: "relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2", children: [_jsx(ImageWithFallback, { src: specialServices[2]?.image_url, alt: specialServices[2]?.title, className: "w-full h-full object-cover" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" }), _jsx("div", { className: "absolute top-6 right-6", children: _jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${playingSessions.gradient} rounded-2xl flex items-center justify-center shadow-lg`, children: _jsx(playingSessions.icon, { className: "w-8 h-8 text-white" }) }) }), _jsx("div", { className: "absolute bottom-6 left-6", children: _jsx(Badge, { className: `bg-gradient-to-r ${playingSessions.gradient} text-white border-0`, children: specialServices[2]?.price_range }) })] })] }) })) : (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsxs("div", { className: "p-8 lg:p-12 order-2 lg:order-1", children: [_jsxs("div", { className: "flex items-center gap-3 mb-4", children: [_jsx("h3", { className: "text-3xl font-bold text-foreground", children: playingSessions.title }), _jsx(Star, { className: "w-6 h-6 text-yellow-500 fill-current" })] }), _jsx("p", { className: "text-lg text-muted-foreground mb-6 leading-relaxed", children: playingSessions.description }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mb-8", children: playingSessions.features.map((feature, featureIndex) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500 flex-shrink-0" }), _jsx("span", { className: "text-sm text-muted-foreground", children: feature })] }, featureIndex))) }), _jsxs(Button, { onClick: () => onNavigate({
                                                        page: "contact",
                                                        section: "contact-forms",
                                                    }), className: `bg-gradient-to-r ${playingSessions.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`, children: ["Book Playing Session", _jsx(ArrowRight, { className: "w-4 h-4 ml-2" })] })] }), _jsxs("div", { className: "relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2", children: [_jsx(ImageWithFallback, { src: playingSessions.image, alt: playingSessions.title, className: "w-full h-full object-cover" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" }), _jsx("div", { className: "absolute top-6 right-6", children: _jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${playingSessions.gradient} rounded-2xl flex items-center justify-center shadow-lg`, children: _jsx(playingSessions.icon, { className: "w-8 h-8 text-white" }) }) }), _jsx("div", { className: "absolute bottom-6 left-6", children: _jsx(Badge, { className: `bg-gradient-to-r ${playingSessions.gradient} text-white border-0`, children: playingSessions.pricing }) })] })] }) })) }) }), _jsx("section", { className: "py-20 bg-card/30", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: specialServicesLoading ? (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsx("div", { className: "relative h-64 lg:h-80 overflow-hidden order-1 lg:order-1", children: _jsx(Skeleton, { className: "w-full h-full" }) }), _jsxs("div", { className: "p-6 lg:p-8 order-2 lg:order-2 space-y-4", children: [_jsxs("div", { className: "flex items-center gap-3 mb-3", children: [_jsx(Skeleton, { className: "h-8 w-2/3" }), _jsx(Skeleton, { className: "h-6 w-24" })] }), _jsx(Skeleton, { className: "h-4 w-full" }), _jsx(Skeleton, { className: "h-4 w-5/6" }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mt-6", children: [1, 2, 3, 4].map((i) => (_jsx(Skeleton, { className: "h-5 w-full" }, i))) }), _jsx(Skeleton, { className: "h-10 w-40 mt-4" })] })] }) })) : specialServices.length > 3 ? (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsxs("div", { className: "relative h-64 lg:h-auto overflow-hidden order-1 lg:order-1", children: [_jsx(ImageWithFallback, { src: specialServices[3]?.image_url, alt: specialServices[3]?.title, className: "w-full h-full object-cover object-center" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" }), _jsx("div", { className: "absolute top-6 left-6", children: _jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${petRelocation.gradient} rounded-2xl flex items-center justify-center shadow-lg`, children: _jsx(petRelocation.icon, { className: "w-8 h-8 text-white" }) }) }), _jsx("div", { className: "absolute bottom-6 right-6", children: _jsx(Badge, { className: `bg-gradient-to-r ${petRelocation.gradient} text-white border-0`, children: specialServices[3]?.price_range }) })] }), _jsxs("div", { className: "p-6 lg:p-8 order-2 lg:order-2", children: [_jsx("div", { className: "flex items-center gap-3 mb-3", children: _jsx("h3", { className: "text-3xl font-bold text-foreground", children: specialServices[3]?.title }) }), _jsx("p", { className: "text-lg text-muted-foreground mb-4 leading-relaxed", children: specialServices[3]?.description }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mb-6", children: specialServices[3]?.features
                                                        ?.slice(0, 4)
                                                        .map((feature, featureIndex) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500 flex-shrink-0" }), _jsx("span", { className: "text-sm text-muted-foreground", children: feature })] }, featureIndex))) }), _jsxs(Button, { onClick: () => onNavigate({
                                                        page: "contact",
                                                        section: "contact-forms",
                                                    }), className: `bg-gradient-to-r ${petRelocation.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`, children: ["Book Service", _jsx(ArrowRight, { className: "w-4 h-4 ml-2" })] })] })] }) })) : (_jsx(Card, { className: "overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-0", children: [_jsxs("div", { className: "relative h-64 lg:h-80 overflow-hidden order-1 lg:order-1", children: [_jsx(ImageWithFallback, { src: petRelocation.image, alt: petRelocation.title, className: "w-full h-full object-cover object-center" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" }), _jsx("div", { className: "absolute top-6 left-6", children: _jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${petRelocation.gradient} rounded-2xl flex items-center justify-center shadow-lg`, children: _jsx(petRelocation.icon, { className: "w-8 h-8 text-white" }) }) }), _jsx("div", { className: "absolute bottom-6 right-6", children: _jsx(Badge, { className: "bg-yellow-500/20 text-yellow-500 border border-yellow-500/30", children: petRelocation.pricing }) })] }), _jsxs("div", { className: "p-6 lg:p-8 order-2 lg:order-2", children: [_jsxs("div", { className: "flex items-center gap-3 mb-3", children: [_jsx("h3", { className: "text-3xl font-bold text-foreground", children: petRelocation.title }), _jsx(Badge, { className: "bg-yellow-500/20 text-yellow-500 border border-yellow-500/30", children: "Coming Soon" })] }), _jsx("p", { className: "text-lg text-muted-foreground mb-4 leading-relaxed", children: petRelocation.description }), _jsx("div", { className: "grid md:grid-cols-2 gap-3 mb-6", children: petRelocation.features.map((feature, featureIndex) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500 flex-shrink-0" }), _jsx("span", { className: "text-sm text-muted-foreground", children: feature })] }, featureIndex))) }), _jsxs(Button, { disabled: true, className: `bg-gradient-to-r ${petRelocation.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg opacity-60 cursor-not-allowed`, children: ["Coming Soon", _jsx(Clock, { className: "w-4 h-4 ml-2" })] })] })] }) })) }) }), _jsx("section", { className: "py-20", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Premium", _jsxs("span", { className: "bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent", children: [" ", "Add-Ons"] })] }), _jsx("p", { className: "text-xl text-muted-foreground max-w-3xl mx-auto", children: "Enhance your pet's experience with our premium add-on services." })] }), addonsLoading ? (_jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: [1, 2, 3, 4, 5, 6].map((index) => (_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20", children: [_jsxs(CardHeader, { children: [_jsx(Skeleton, { className: "h-6 w-3/4 mb-2" }), _jsx(Skeleton, { className: "h-4 w-20" })] }), _jsx(CardContent, { children: _jsxs("div", { className: "space-y-2", children: [_jsx(Skeleton, { className: "h-4 w-full" }), _jsx(Skeleton, { className: "h-4 w-full" })] }) })] }, index))) })) : premiumAddons.length > 0 ? (_jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: premiumAddons.map((addon) => (_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl group", children: [_jsx(CardHeader, { children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsx(CardTitle, { className: "text-lg text-foreground group-hover:text-primary transition-colors", children: addon.title }), addon.status === "coming-soon" ? (_jsx(Badge, { variant: "secondary", className: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30", children: "Coming Soon" })) : addon.status === "inactive" ? (_jsx(Badge, { variant: "secondary", className: "bg-gray-500/20 text-gray-500 border-gray-500/30", children: "Inactive" })) : (addon.price && (_jsx(Badge, { variant: "secondary", className: "bg-primary/20 text-primary", children: addon.price })))] }) }), _jsx(CardContent, { children: _jsx(CardDescription, { className: "text-muted-foreground", children: addon.description }) })] }, addon.id))) })) : (_jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: addOnServices.map((addon, index) => (_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl group", children: [_jsx(CardHeader, { children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsx(CardTitle, { className: "text-lg text-foreground group-hover:text-primary transition-colors", children: addon.name }), addon.comingSoon ? (_jsx(Badge, { variant: "secondary", className: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30", children: "Coming Soon" })) : (_jsx(Badge, { variant: "secondary", className: "bg-primary/20 text-primary", children: addon.price }))] }) }), _jsx(CardContent, { children: _jsx(CardDescription, { className: "text-muted-foreground", children: addon.description }) })] }, index))) }))] }) }), _jsx("section", { className: "py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Ready to Spoil Your", _jsxs("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent", children: [" ", "Furry Friend?"] })] }), _jsx("p", { className: "text-xl text-muted-foreground mb-12 max-w-2xl mx-auto", children: "Book a consultation today and let us create a personalized care plan for your beloved pet." }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [_jsx(Button, { onClick: () => onNavigate({
                                                page: "contact",
                                                section: "contact-forms",
                                            }), size: "lg", className: "bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl", children: "Schedule Consultation" }), _jsx(Button, { onClick: () => onNavigate({ page: "gallery", section: "gallery-top" }), variant: "outline", size: "lg", className: "border-2 border-primary/30 hover:border-primary px-8 py-4 rounded-2xl backdrop-blur-sm", children: "View Our Facilities" })] })] }) }), _jsx(ServiceDetailsModal, { isOpen: isDialogOpen, onClose: () => setIsDialogOpen(false), service: selectedService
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
