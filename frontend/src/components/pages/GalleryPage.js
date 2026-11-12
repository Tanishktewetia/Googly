import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Camera, Play, Heart, Users, Grid, Image as ImageIcon, Video, Award, Eye, } from "lucide-react";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { Helmet } from "react-helmet";
const API_URL = import.meta.env?.VITE_API_URL ? `${import.meta.env?.VITE_API_URL}/api/gallery/items` : "https://googlypet.onrender.com/api/gallery/items";
const STATS_API_URL = import.meta.env?.VITE_API_URL ? `${import.meta.env?.VITE_API_URL}/api/gallery/stats` : "https://googlypet.onrender.com/api/gallery/stats";
const getIconComponent = (iconName) => {
    const icons = {
        Camera,
        Play,
        Heart,
        Users,
        Video,
        Award,
        Eye,
        Grid,
        ImageIcon,
    };
    return icons[iconName] || Camera;
};
export function GalleryPage({ onNavigate }) {
    const [items, setItems] = useState([]);
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statsLoading, setStatsLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState("all");
    const [viewMode, setViewMode] = useState("grid");
    useEffect(() => {
        const fetchGalleryItems = async () => {
            try {
                setLoading(true);
                const response = await fetch(API_URL);
                if (response.ok) {
                    const data = await response.json();
                    setItems(Array.isArray(data) ? data : []);
                }
            }
            catch (error) {
                console.error("Error fetching gallery items:", error);
            }
            finally {
                setLoading(false);
            }
        };
        fetchGalleryItems();
    }, []);
    useEffect(() => {
        const fetchStats = async () => {
            try {
                setStatsLoading(true);
                const response = await fetch(STATS_API_URL);
                if (response.ok) {
                    const data = await response.json();
                    setStats(Array.isArray(data) ? data : []);
                }
            }
            catch (error) {
                console.error("Error fetching stats:", error);
            }
            finally {
                setStatsLoading(false);
            }
        };
        fetchStats();
    }, []);
    const filters = [
        { id: "all", label: "All Media", icon: Grid },
        { id: "featured", label: "Featured", icon: Award },
    ];
    const getFilteredItems = () => {
        if (activeFilter === "all")
            return items;
        if (activeFilter === "featured")
            return items.filter((item) => item.is_featured);
        return items;
    };
    const filteredItems = getFilteredItems();
    const statTints = ["", "gp-icon-tile--teal", "gp-icon-tile--sun", "gp-icon-tile--berry"];
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Gallery | Googly Pet" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/gallery" }), _jsx("meta", { name: "description", content: "See Googly Pet grooming results and happy clients. View premium pet spa, styling, and care in Greater Noida and Noida." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number" })] }), _jsxs("div", { "data-section": "gallery-top", children: [_jsx("section", { className: "gp-page-hero", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-page-hero__head", children: [_jsxs("span", { className: "gp-eyebrow gp-reveal", children: [_jsx(Camera, {}), "Visual Gallery"] }), _jsxs("h1", { className: "gp-h1 gp-reveal gp-reveal--2", children: ["See the ", _jsx("span", { className: "gp-scribble", children: "Googlypet Difference" })] }), _jsx("p", { className: "gp-lead gp-reveal gp-reveal--3", children: "Take a visual journey through our premium facilities and witness the joy and happiness of our furry guests in their home away from home." })] }), statsLoading ? (_jsx("div", { className: "gp-bigstats", children: [1, 2, 3, 4].map((i) => (_jsxs("div", { className: "gp-bigstat", children: [_jsx("div", { className: "gp-skel", style: { width: 52, height: 52, borderRadius: 16 } }), _jsx("div", { className: "gp-skel", style: { width: "50%", height: 28 } })] }, i))) })) : stats.length > 0 ? (_jsx("div", { className: "gp-bigstats gp-reveal gp-reveal--4", children: stats.map((stat, index) => {
                                        const IconComponent = getIconComponent(stat.icon);
                                        return (_jsxs("div", { className: "gp-bigstat", children: [_jsx("span", { className: `gp-icon-tile ${statTints[index % statTints.length]}`, children: _jsx(IconComponent, {}) }), _jsxs("div", { children: [_jsx("div", { className: "gp-bigstat__value", children: stat.number }), _jsx("div", { className: "gp-bigstat__label", children: stat.label })] })] }, stat.id));
                                    }) })) : null] }) }), _jsx("section", { className: "gp-section gp-section--white", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("h2", { className: "gp-h2", children: ["Explore ", _jsx("span", { className: "gp-accent", children: "All Media" })] }), _jsx("p", { className: "gp-lead", children: "Browse through our complete collection of photos and videos." })] }), loading ? (_jsx("div", { className: "gp-grid gp-grid--3", children: [1, 2, 3, 4, 5, 6].map((i) => (_jsxs("div", { className: "gp-card", style: { overflow: "hidden" }, children: [_jsx("div", { className: "gp-skel", style: { aspectRatio: "4 / 3", borderRadius: 0 } }), _jsxs("div", { style: { padding: 22, display: "grid", gap: 10 }, children: [_jsx("div", { className: "gp-skel", style: { height: 20, width: "60%" } }), _jsx("div", { className: "gp-skel", style: { height: 14, width: "90%" } })] })] }, i))) })) : filteredItems.length === 0 ? (_jsx("div", { className: "gp-empty", children: "No items found." })) : (_jsxs(_Fragment, { children: [_jsx("div", { style: { display: "flex", justifyContent: "center" }, children: _jsx("div", { className: "gp-filter", role: "group", "aria-label": "Filter gallery", children: filters.map((filter) => {
                                                    const Icon = filter.icon;
                                                    return (_jsxs("button", { type: "button", className: "gp-filter__btn", "aria-pressed": activeFilter === filter.id, onClick: () => setActiveFilter(filter.id), children: [_jsx(Icon, {}), filter.label] }, filter.id));
                                                }) }) }), _jsx("div", { className: "gp-gallery", children: filteredItems.map((item) => (_jsxs("article", { className: "gp-card gp-card--hover gp-tile", children: [_jsxs("div", { className: "gp-tile__media", children: [_jsx(ImageWithFallback, { src: item.image_url, alt: item.title }), _jsxs("div", { className: "gp-tile__badges", children: [item.is_featured ? (_jsxs("span", { className: "gp-pill gp-pill--sun", children: [_jsx(Award, {}), "Featured"] })) : (_jsx("span", {})), _jsxs("span", { className: "gp-pill gp-pill--glass", children: [_jsx(Camera, {}), "Photo"] })] })] }), _jsxs("div", { className: "gp-tile__body", children: [_jsx("h3", { className: "gp-h4", children: item.title }), _jsx("p", { className: "gp-small", children: item.description }), item.tags.length > 0 && (_jsx("div", { className: "gp-tags", children: item.tags.map((tag, idx) => (_jsxs("span", { className: "gp-tag", children: ["#", tag] }, idx))) }))] })] }, item.id))) })] }))] }) })] })] }));
}
