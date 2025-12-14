import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Heart, Award, Shield, Clock, CheckCircle, Target, Lightbulb, Zap, } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { Helmet } from "react-helmet";
// Fallback values (core values)
const values = [
    {
        icon: Heart,
        title: "Compassionate Care",
        description: "Every pet receives individualized attention and love as if they were our own family members.",
        gradient: "from-pink-500 to-rose-500",
    },
    {
        icon: Shield,
        title: "Safety & Security",
        description: "State-of-the-art facilities with 24/7 monitoring and comprehensive safety protocols.",
        gradient: "from-blue-500 to-cyan-500",
    },
    {
        icon: Award,
        title: "Professional Excellence",
        description: "Certified professionals with continuous training and years of experience in animal care.",
        gradient: "from-violet-500 to-purple-500",
    },
    {
        icon: Clock,
        title: "Reliability",
        description: "Consistent, dependable service with flexible hours to accommodate your schedule.",
        gradient: "from-green-500 to-emerald-500",
    },
];
// Default placeholder values for team
const defaultTeam = [
    {
        name: "Vishal",
        title: "Founder & CEO",
        experience: "12+ years",
        specialization: "Animal Behavior & Facility Management",
        photo_url: "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA3ODczNDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        credentials: [
            "Certified Animal Behaviorist",
            "Licensed Facility Manager",
            "Pet First Aid Certified",
        ],
    },
    {
        name: "Rohit",
        title: "Caretaker",
        experience: "10+ years",
        specialization: "Training & Behavioral Support",
        photo_url: "https://images.unsplash.com/photo-1570170609489-43197f518df0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwZXJzb24lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA3ODU0MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        credentials: [
            "Certified Dog Trainer",
            "Behavioral Specialist",
            "Agility Instructor",
        ],
    },
];
// Vite exposes env on import.meta.env at runtime; cast to any to satisfy TypeScript
const API_BASE_URL = import.meta.env?.VITE_API_URL ?? "";
export function AboutPage({ onNavigate }) {
    // State for database data
    const [stats, setStats] = useState([]);
    const [teamMembers, setTeamMembers] = useState([]);
    const [journeyEvents, setJourneyEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [dataLoaded, setDataLoaded] = useState(false);
    // Fetch data from backend API
    const fetchAboutData = async () => {
        try {
            const [statsRes, teamRes, journeyRes] = await Promise.all([
                fetch(`${API_BASE_URL}/api/about/stats`),
                fetch(`${API_BASE_URL}/api/about/team`),
                fetch(`${API_BASE_URL}/api/about/journey`),
            ]);
            if (statsRes.ok) {
                const statsData = await statsRes.json();
                if (statsData.success && Array.isArray(statsData.data)) {
                    setStats(statsData.data);
                }
            }
            if (teamRes.ok) {
                const teamData = await teamRes.json();
                if (teamData.success && Array.isArray(teamData.data)) {
                    console.log("Loaded team members from backend:", teamData.data);
                    // Use backend data, but fall back to default team photos if photo_url is empty
                    const processedTeam = teamData.data.map((member, idx) => ({
                        ...member,
                        // If no photo_url or it's empty, use the default team photo
                        photo_url: member.photo_url && member.photo_url.trim()
                            ? member.photo_url
                            : defaultTeam[idx]?.photo_url || defaultTeam[0]?.photo_url,
                    }));
                    setTeamMembers(processedTeam);
                }
            }
            if (journeyRes.ok) {
                const journeyData = await journeyRes.json();
                if (journeyData.success && Array.isArray(journeyData.data)) {
                    setJourneyEvents(journeyData.data);
                }
            }
            setDataLoaded(true);
        }
        catch (error) {
            console.error("Error fetching about data:", error);
            setDataLoaded(true);
        }
        finally {
            setLoading(false);
        }
    };
    // Initial load only - fetch once on mount, don't auto-refresh to prevent blinking
    useEffect(() => {
        fetchAboutData();
    }, []);
    // Process credentials
    const parseCredentials = (creds) => {
        if (Array.isArray(creds))
            return creds;
        if (typeof creds === "string") {
            try {
                return JSON.parse(creds);
            }
            catch {
                return creds
                    .split(",")
                    .map((c) => c.trim())
                    .filter((c) => c.length > 0);
            }
        }
        return [];
    };
    // Skeleton loader for stats
    const StatsSkeleton = () => (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8", children: [1, 2, 3, 4].map((i) => (_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "relative mb-6", children: _jsx("div", { className: "w-20 h-20 bg-gray-300 dark:bg-gray-700 rounded-2xl mx-auto animate-pulse" }) }), _jsx("div", { className: "h-4 bg-gray-300 dark:bg-gray-700 rounded w-24 mx-auto animate-pulse" })] }, i))) }));
    // Skeleton loader for team
    const TeamSkeleton = () => (_jsx("div", { className: "grid md:grid-cols-2 gap-8", children: [1, 2].map((i) => (_jsxs("div", { className: "bg-card/50 rounded-lg overflow-hidden animate-pulse", children: [_jsx("div", { className: "h-64 bg-gray-300 dark:bg-gray-700" }), _jsxs("div", { className: "p-6 space-y-4", children: [_jsx("div", { className: "h-4 bg-gray-300 dark:bg-gray-700 rounded w-32" }), _jsx("div", { className: "h-3 bg-gray-300 dark:bg-gray-700 rounded w-24" }), _jsxs("div", { className: "space-y-2", children: [_jsx("div", { className: "h-2 bg-gray-300 dark:bg-gray-700 rounded" }), _jsx("div", { className: "h-2 bg-gray-300 dark:bg-gray-700 rounded" })] })] })] }, i))) }));
    // Skeleton loader for journey
    const JourneySkeleton = () => (_jsx("div", { className: "space-y-12", children: [1, 2, 3, 4, 5].map((i) => (_jsxs("div", { className: `flex items-center gap-8 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`, children: [_jsxs("div", { className: "flex-1 bg-card/50 rounded-lg p-6 animate-pulse", children: [_jsx("div", { className: "h-4 bg-gray-300 dark:bg-gray-700 rounded w-20 mb-3" }), _jsx("div", { className: "h-3 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2" }), _jsx("div", { className: "h-3 bg-gray-300 dark:bg-gray-700 rounded w-3/4" })] }), _jsx("div", { className: "relative z-10 w-6 h-6 bg-gray-300 dark:bg-gray-700 rounded-full" }), _jsx("div", { className: "flex-1" })] }, i))) }));
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "About Us | Googly Pet" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/about" }), _jsx("meta", { name: "description", content: "Learn about Googly Pet's compassionate care, professional team, and our journey in premium pet services in Greater Noida and Noida." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number" })] }), _jsxs("div", { className: "min-h-screen pt-8", "data-section": "about-top", children: [_jsx("section", { className: "py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-16 items-center", children: [_jsxs("div", { children: [_jsxs(Badge, { className: "bg-violet-500/20 text-violet-400 border-violet-500/30 mb-6", children: [_jsx(Heart, { className: "w-4 h-4 mr-2" }), "Our Story"] }), _jsxs("h1", { className: "text-5xl md:text-6xl font-bold text-foreground mb-6", children: ["Where", _jsx("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent block", children: "Passion Meets" }), "Purpose"] }), _jsx("p", { className: "text-xl text-muted-foreground mb-8 leading-relaxed", children: "Founded in 2016 by a team of passionate animal lovers, googlypet has grown from a simple vision to the region's premier pet care destination. We understand that pets are family, and we treat them accordingly." }), _jsxs("div", { className: "bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-primary/20 mb-8", children: [_jsxs("h3", { className: "text-xl font-semibold text-foreground mb-3 flex items-center gap-2", children: [_jsx(Target, { className: "w-5 h-5 text-primary" }), "Our Mission"] }), _jsx("p", { className: "text-muted-foreground leading-relaxed", children: "To provide exceptional, compassionate care that goes beyond basic needs, creating a nurturing environment where every pet feels loved, safe, and truly at home." })] }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4", children: [_jsx(Button, { onClick: () => onNavigate({
                                                            page: "services",
                                                            section: "services-top",
                                                        }), size: "lg", className: "bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl", children: "Our Services" }), _jsx(Button, { onClick: () => onNavigate({
                                                            page: "contact",
                                                            section: "contact-forms",
                                                        }), variant: "outline", size: "lg", className: "border-2 border-primary/30 hover:border-primary px-8 py-4 rounded-2xl backdrop-blur-sm", children: "Visit Us" })] })] }), _jsxs("div", { className: "relative", children: [_jsxs("div", { className: "rounded-3xl overflow-hidden shadow-2xl", children: [_jsx(ImageWithFallback, { src: "https://images.unsplash.com/photo-1706745262357-5ecaa3154433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "googlypet founder with a happy puppy", className: "w-full h-[500px] object-cover" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" })] }), _jsx("div", { className: "absolute -bottom-6 -left-6 bg-card/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-primary/20", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-3xl font-bold text-foreground", children: "2025" }), _jsx("div", { className: "text-sm text-muted-foreground", children: "Founded" })] }) }), _jsx("div", { className: "absolute -top-6 -right-6 bg-card/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-primary/20", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center", children: _jsx(Award, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { children: [_jsx("div", { className: "font-semibold text-foreground", children: "Award Winner" }), _jsx("div", { className: "text-sm text-muted-foreground", children: "Best Pet Care 2023" })] })] }) })] })] }) }) }), _jsx("section", { className: "py-20 bg-card/30", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: loading ? (_jsx(StatsSkeleton, {})) : stats.length > 0 ? (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8", children: stats.map((stat) => (_jsxs("div", { className: "text-center group", children: [_jsxs("div", { className: "relative mb-6", children: [_jsx("div", { className: "w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg", children: _jsx("div", { className: "text-2xl font-bold text-white", children: stat.value }) }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" })] }), _jsx("div", { className: "text-muted-foreground", children: stat.label })] }, stat.id))) })) : (_jsx(StatsSkeleton, {})) }) }), _jsx("section", { className: "py-20", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Our Core", _jsxs("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent", children: [" ", "Values"] })] }), _jsx("p", { className: "text-xl text-muted-foreground max-w-3xl mx-auto", children: "These principles guide everything we do and ensure every pet receives the exceptional care they deserve." })] }), _jsx("div", { className: "grid md:grid-cols-2 gap-8", children: values.map((value, index) => (_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-2xl group", children: [_jsx(CardHeader, { children: _jsxs("div", { className: "flex items-center gap-4", children: [_jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${value.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`, children: _jsx(value.icon, { className: "w-8 h-8 text-white" }) }), _jsx("div", { children: _jsx(CardTitle, { className: "text-2xl text-foreground", children: value.title }) })] }) }), _jsx(CardContent, { children: _jsx("p", { className: "text-muted-foreground leading-relaxed", children: value.description }) })] }, index))) })] }) }), _jsx("section", { className: "py-20 bg-card/30", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Meet Our", _jsxs("span", { className: "bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent", children: [" ", "Expert Team"] })] }), _jsx("p", { className: "text-xl text-muted-foreground max-w-3xl mx-auto", children: "Our certified professionals bring decades of combined experience and genuine passion for animal care." })] }), loading ? (_jsx(TeamSkeleton, {})) : teamMembers.length > 0 ? (_jsx("div", { className: "grid md:grid-cols-2 gap-8", children: teamMembers.map((member) => (_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-2xl group overflow-hidden", children: [_jsxs("div", { className: "relative h-64 overflow-hidden", children: [_jsx(ImageWithFallback, { src: member.photo_url || defaultTeam[0]?.photo_url, alt: member.name, className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" }), _jsxs("div", { className: "absolute bottom-4 left-4 right-4", children: [_jsx("h3", { className: "text-lg font-semibold text-white mb-1", children: member.name }), _jsx("p", { className: "text-sm text-white/80", children: member.title })] })] }), _jsxs(CardContent, { className: "p-6", children: [_jsxs("div", { className: "mb-4", children: [_jsx(Badge, { variant: "secondary", className: "mb-2", children: member.experience }), _jsx("p", { className: "text-sm text-muted-foreground mb-3", children: member.specialization })] }), _jsx("div", { className: "space-y-2", children: parseCredentials(member.credentials).map((credential, credIndex) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-3 h-3 text-green-500 shrink-0" }), _jsx("span", { className: "text-xs text-muted-foreground", children: credential })] }, credIndex))) })] })] }, member.id))) })) : (_jsx(TeamSkeleton, {}))] }) }), _jsx("section", { className: "py-20", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Our", _jsxs("span", { className: "bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent", children: [" ", "Journey"] })] }), _jsx("p", { className: "text-xs sm:text-sm md:text-base lg:text-lg text-muted-foreground", children: "From humble beginnings to becoming the region's premier pet care destination." })] }), _jsxs("div", { className: "relative", children: [_jsx("div", { className: "absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-violet-500 to-cyan-500 rounded-full" }), loading ? (_jsx(JourneySkeleton, {})) : journeyEvents.length > 0 ? (_jsx("div", { className: "space-y-4 sm:space-y-6 md:space-y-8 lg:space-y-12", children: journeyEvents.map((event, index) => (_jsxs("div", { className: `flex items-center gap-2 sm:gap-3 md:gap-5 lg:gap-8 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`, children: [_jsx("div", { className: `flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`, children: _jsx(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl", children: _jsxs(CardContent, { className: "p-2 sm:p-3 md:p-4 lg:p-6", children: [_jsxs("div", { className: "flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2 md:mb-3 flex-wrap", children: [_jsx(Badge, { className: "bg-gradient-to-r from-violet-500 to-cyan-500 text-white border-0 text-[10px] sm:text-xs md:text-sm", children: event.year }), event.event_type === "upcoming" && (_jsx(Badge, { className: "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 text-[10px] sm:text-xs md:text-sm", children: "Upcoming" }))] }), _jsx("h3", { className: "text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-foreground mb-1", children: event.title }), _jsx("p", { className: "text-[10px] sm:text-xs md:text-sm lg:text-base text-muted-foreground line-clamp-3", children: event.description })] }) }) }), _jsx("div", { className: "relative z-10 w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full shadow-lg shrink-0" }), _jsx("div", { className: "flex-1" })] }, event.id))) })) : (_jsx(JourneySkeleton, {}))] })] }) }), _jsx("section", { className: "py-20 bg-card/30", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("div", { className: "text-center mb-16", children: _jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Our", _jsxs("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent", children: [" ", "Philosophy"] })] }) }), _jsx("div", { className: "grid md:grid-cols-3 gap-8", children: [
                                        {
                                            icon: Lightbulb,
                                            title: "Innovation",
                                            description: "Continuously improving our services with the latest in pet care technology and methods.",
                                            gradient: "from-yellow-500 to-orange-500",
                                        },
                                        {
                                            icon: Heart,
                                            title: "Compassion",
                                            description: "Every interaction is guided by genuine love and understanding of each pet's unique needs.",
                                            gradient: "from-pink-500 to-rose-500",
                                        },
                                        {
                                            icon: Zap,
                                            title: "Excellence",
                                            description: "Striving for perfection in every aspect of care, from daily routines to emergency response.",
                                            gradient: "from-blue-500 to-cyan-500",
                                        },
                                    ].map((philosophy, index) => (_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-2xl group text-center", children: [_jsxs(CardHeader, { children: [_jsx("div", { className: `w-20 h-20 bg-gradient-to-br ${philosophy.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`, children: _jsx(philosophy.icon, { className: "w-10 h-10 text-white" }) }), _jsx(CardTitle, { className: "text-2xl text-foreground", children: philosophy.title })] }), _jsx(CardContent, { children: _jsx("p", { className: "text-muted-foreground leading-relaxed", children: philosophy.description }) })] }, index))) })] }) }), _jsx("section", { className: "py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Ready to Join Our", _jsxs("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent", children: [" ", "Family?"] })] }), _jsx("p", { className: "text-xl text-muted-foreground mb-12 max-w-2xl mx-auto", children: "Experience the googlypet difference and see why thousands of pet parents trust us with their beloved companions." }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [_jsx(Button, { onClick: () => onNavigate({
                                                page: "contact",
                                                section: "contact-forms",
                                            }), size: "lg", className: "bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl", children: "Schedule a Visit" }), _jsx(Button, { onClick: () => onNavigate({
                                                page: "testimonials",
                                                section: "reviews-top",
                                            }), variant: "outline", size: "lg", className: "border-2 border-primary/30 hover:border-primary px-8 py-4 rounded-2xl backdrop-blur-sm", children: "Read Reviews" })] })] }) })] })] }));
}
