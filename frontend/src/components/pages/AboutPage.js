import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Heart, Award, Shield, Clock, Users, Star, CheckCircle, Target, Lightbulb, Zap, ArrowRight, } from "lucide-react";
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
    const StatsSkeleton = () => (_jsx("div", { className: "gp-bigstats", children: [1, 2, 3, 4].map((i) => (_jsxs("div", { className: "gp-bigstat", children: [_jsx("div", { className: "gp-skel", style: { width: "45%", height: 34 } }), _jsx("div", { className: "gp-skel", style: { width: "70%", height: 14 } })] }, i))) }));
    // Skeleton loader for team
    const TeamSkeleton = () => (_jsx("div", { className: "gp-grid gp-grid--2", children: [1, 2].map((i) => (_jsxs("div", { className: "gp-card gp-team", children: [_jsx("div", { className: "gp-team__photo", children: _jsx("div", { className: "gp-skel", style: { position: "absolute", inset: 0, borderRadius: 0 } }) }), _jsxs("div", { className: "gp-team__body", children: [_jsx("div", { className: "gp-skel", style: { height: 22, width: "50%" } }), _jsx("div", { className: "gp-skel", style: { height: 14, width: "70%" } }), _jsx("div", { className: "gp-skel", style: { height: 14, width: "80%" } })] })] }, i))) }));
    // Skeleton loader for journey
    const JourneySkeleton = () => (_jsx("div", { className: "gp-timeline", children: [1, 2, 3, 4].map((i) => (_jsxs("div", { className: "gp-timeline__item", children: [_jsx("span", { className: "gp-timeline__dot" }), _jsxs("div", { className: "gp-card gp-timeline__card", children: [_jsx("div", { className: "gp-skel", style: { height: 20, width: 70, borderRadius: 999 } }), _jsx("div", { className: "gp-skel", style: { height: 18, width: "60%" } }), _jsx("div", { className: "gp-skel", style: { height: 14, width: "90%" } })] })] }, i))) }));
    const valueTints = ["gp-icon-tile--berry", "gp-icon-tile--sky", "", "gp-icon-tile--leaf"];
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "About Us | Googly Pet" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/about" }), _jsx("meta", { name: "description", content: "Learn about Googly Pet's compassionate care, professional team, and our journey in premium pet services in Greater Noida and Noida." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number" })] }), _jsxs("div", { "data-section": "about-top", children: [_jsx("section", { className: "gp-page-hero", style: { paddingBottom: 96 }, children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-about-hero", children: [_jsxs("div", { className: "gp-stack", style: { gap: 24, alignItems: "flex-start" }, children: [_jsxs("span", { className: "gp-eyebrow gp-reveal", children: [_jsx(Heart, {}), "Our Story"] }), _jsxs("h1", { className: "gp-h1 gp-reveal gp-reveal--2", children: ["Where ", _jsx("span", { className: "gp-scribble", children: "Passion Meets" }), " Purpose"] }), _jsx("p", { className: "gp-lead gp-reveal gp-reveal--3", children: "Founded in 2016 by a team of passionate animal lovers, googlypet has grown from a simple vision to the region's premier pet care destination. We understand that pets are family, and we treat them accordingly." }), _jsxs("div", { className: "gp-mission gp-reveal gp-reveal--3", children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--teal", children: _jsx(Target, {}) }), _jsxs("div", { className: "gp-stack", style: { gap: 6 }, children: [_jsx("h3", { className: "gp-h4", children: "Our Mission" }), _jsx("p", { className: "gp-body", children: "To provide exceptional, compassionate care that goes beyond basic needs, creating a nurturing environment where every pet feels loved, safe, and truly at home." })] })] }), _jsxs("div", { className: "gp-row gp-reveal gp-reveal--4", style: { gap: 14 }, children: [_jsxs("button", { type: "button", onClick: () => onNavigate({
                                                                page: "services",
                                                                section: "services-top",
                                                            }), className: "gp-btn gp-btn--primary gp-btn--lg", children: ["Our Services", _jsx(ArrowRight, { className: "gp-btn__arrow" })] }), _jsx("button", { type: "button", onClick: () => onNavigate({
                                                                page: "contact",
                                                                section: "contact-forms",
                                                            }), className: "gp-btn gp-btn--outline gp-btn--lg", children: "Visit Us" })] })] }), _jsxs("div", { className: "gp-about-hero__media gp-reveal gp-reveal--2", children: [_jsx("div", { className: "gp-hero__blob", "aria-hidden": "true", style: { borderRadius: 36 } }), _jsx("div", { className: "gp-about-hero__img", children: _jsx(ImageWithFallback, { src: "https://images.unsplash.com/photo-1706745262357-5ecaa3154433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral", alt: "googlypet founder with a happy puppy" }) }), _jsx("div", { className: "gp-float gp-float--br", style: { bottom: "-4%", right: "auto", left: "-6%" }, children: _jsxs("div", { children: [_jsx("div", { className: "gp-stat__value", children: "2025" }), _jsx("div", { className: "gp-float__sub", children: "Founded" })] }) }), _jsxs("div", { className: "gp-float gp-float--tl", style: { left: "auto", right: "-6%", top: "6%" }, children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm gp-icon-tile--sun", children: _jsx(Award, {}) }), _jsxs("div", { children: [_jsx("div", { className: "gp-float__title", children: "Award Winner" }), _jsx("div", { className: "gp-float__sub", children: "Best Pet Care 2023" })] })] })] })] }), _jsx("div", { style: { marginTop: 80 }, children: loading ? (_jsx(StatsSkeleton, {})) : stats.length > 0 ? (_jsx("div", { className: "gp-bigstats", children: stats.map((stat) => (_jsxs("div", { className: "gp-bigstat", style: { textAlign: "center", alignItems: "center" }, children: [_jsx("div", { className: "gp-bigstat__value", style: { color: "var(--gp-orange)" }, children: stat.value }), _jsx("div", { className: "gp-bigstat__label", style: { marginTop: 0 }, children: stat.label })] }, stat.id))) })) : (_jsx(StatsSkeleton, {})) })] }) }), _jsx("section", { className: "gp-section gp-section--white", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow", children: [_jsx(Heart, {}), "What we stand for"] }), _jsxs("h2", { className: "gp-h2", children: ["Our Core ", _jsx("span", { className: "gp-accent", children: "Values" })] }), _jsx("p", { className: "gp-lead", children: "These principles guide everything we do and ensure every pet receives the exceptional care they deserve." })] }), _jsx("div", { className: "gp-grid gp-grid--4", children: values.map((value, index) => (_jsxs("div", { className: "gp-card gp-card--hover gp-card--pad gp-stack", children: [_jsx("span", { className: `gp-icon-tile gp-icon-tile--lg ${valueTints[index % valueTints.length]}`, children: _jsx(value.icon, {}) }), _jsx("h3", { className: "gp-h4", style: { fontSize: "1.2rem" }, children: value.title }), _jsx("p", { className: "gp-body", style: { fontSize: "0.95rem" }, children: value.description })] }, index))) })] }) }), _jsx("section", { className: "gp-section", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow gp-eyebrow--teal", children: [_jsx(Users, {}), "The team"] }), _jsxs("h2", { className: "gp-h2", children: ["Meet Our ", _jsx("span", { className: "gp-accent", children: "Expert Team" })] }), _jsx("p", { className: "gp-lead", children: "Our certified professionals bring decades of combined experience and genuine passion for animal care." })] }), loading ? (_jsx(TeamSkeleton, {})) : teamMembers.length > 0 ? (_jsx("div", { className: "gp-grid gp-grid--2", children: teamMembers.map((member) => (_jsxs("article", { className: "gp-card gp-card--hover gp-team", children: [_jsx("div", { className: "gp-team__photo", children: _jsx(ImageWithFallback, { src: member.photo_url || defaultTeam[0]?.photo_url, alt: member.name }) }), _jsxs("div", { className: "gp-team__body", children: [_jsxs("div", { children: [_jsx("h3", { className: "gp-h3", children: member.name }), _jsx("p", { className: "gp-small", style: { fontWeight: 600, color: "var(--gp-orange-600)" }, children: member.title })] }), _jsx("div", { className: "gp-row", style: { gap: 8 }, children: _jsx("span", { className: "gp-pill gp-pill--teal", children: member.experience }) }), _jsx("p", { className: "gp-body", style: { fontSize: "0.95rem" }, children: member.specialization }), _jsx("ul", { className: "gp-check-list", children: parseCredentials(member.credentials).map((credential, credIndex) => (_jsxs("li", { style: { fontSize: "0.9rem" }, children: [_jsx(CheckCircle, {}), _jsx("span", { children: credential })] }, credIndex))) })] })] }, member.id))) })) : (_jsx(TeamSkeleton, {}))] }) }), _jsx("section", { className: "gp-section gp-section--white", children: _jsxs("div", { className: "gp-container", style: { maxWidth: 1000 }, children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow", children: [_jsx(Star, { style: { fill: "currentColor" } }), "Milestones"] }), _jsxs("h2", { className: "gp-h2", children: ["Our ", _jsx("span", { className: "gp-accent", children: "Journey" })] }), _jsx("p", { className: "gp-lead", children: "From humble beginnings to becoming the region's premier pet care destination." })] }), loading ? (_jsx(JourneySkeleton, {})) : journeyEvents.length > 0 ? (_jsx("div", { className: "gp-timeline", children: journeyEvents.map((event) => (_jsxs("div", { className: `gp-timeline__item ${event.event_type === "upcoming" ? "gp-timeline__item--upcoming" : ""}`, children: [_jsx("span", { className: "gp-timeline__dot" }), _jsxs("div", { className: "gp-card gp-card--hover gp-timeline__card", children: [_jsxs("div", { className: "gp-row", style: { gap: 8 }, children: [_jsx("span", { className: "gp-pill gp-pill--ink", children: event.year }), event.event_type === "upcoming" && (_jsx("span", { className: "gp-pill gp-pill--sun", children: "Upcoming" }))] }), _jsx("h3", { className: "gp-h4", children: event.title }), _jsx("p", { className: "gp-small", children: event.description })] })] }, event.id))) })) : (_jsx(JourneySkeleton, {}))] }) }), _jsx("section", { className: "gp-section gp-section--tint", children: _jsxs("div", { className: "gp-container", children: [_jsx("div", { className: "gp-section-head", children: _jsxs("h2", { className: "gp-h2", children: ["Our ", _jsx("span", { className: "gp-accent", children: "Philosophy" })] }) }), _jsx("div", { className: "gp-grid gp-grid--3", children: [
                                        {
                                            icon: Lightbulb,
                                            title: "Innovation",
                                            description: "Continuously improving our services with the latest in pet care technology and methods.",
                                            tint: "gp-icon-tile--sun",
                                        },
                                        {
                                            icon: Heart,
                                            title: "Compassion",
                                            description: "Every interaction is guided by genuine love and understanding of each pet's unique needs.",
                                            tint: "gp-icon-tile--berry",
                                        },
                                        {
                                            icon: Zap,
                                            title: "Excellence",
                                            description: "Striving for perfection in every aspect of care, from daily routines to emergency response.",
                                            tint: "gp-icon-tile--sky",
                                        },
                                    ].map((philosophy, index) => (_jsxs("div", { className: "gp-card gp-card--hover gp-card--pad gp-stack", style: { alignItems: "center", textAlign: "center" }, children: [_jsx("span", { className: `gp-icon-tile gp-icon-tile--lg ${philosophy.tint}`, children: _jsx(philosophy.icon, {}) }), _jsx("h3", { className: "gp-h3", children: philosophy.title }), _jsx("p", { className: "gp-body", children: philosophy.description })] }, index))) })] }) }), _jsx("section", { className: "gp-section", children: _jsx("div", { className: "gp-container", children: _jsxs("div", { className: "gp-cta gp-paws", children: [_jsxs("h2", { className: "gp-h2", children: ["Ready to Join Our ", _jsx("span", { className: "gp-accent", children: "Family?" })] }), _jsx("p", { className: "gp-lead", children: "Experience the googlypet difference and see why thousands of pet parents trust us with their beloved companions." }), _jsxs("div", { className: "gp-row gp-row--center", children: [_jsxs("button", { type: "button", onClick: () => onNavigate({
                                                    page: "contact",
                                                    section: "contact-forms",
                                                }), className: "gp-btn gp-btn--primary gp-btn--lg", children: ["Schedule a Visit", _jsx(ArrowRight, { className: "gp-btn__arrow" })] }), _jsx("button", { type: "button", onClick: () => onNavigate({
                                                    page: "testimonials",
                                                    section: "reviews-top",
                                                }), className: "gp-btn gp-btn--ghost-light gp-btn--lg", children: "Read Reviews" })] })] }) }) })] })] }));
}
