import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Camera, Play, Heart, Users, Grid, Image as ImageIcon, Video, Award, Eye, } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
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
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Gallery | Googly Pet" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/gallery" }), _jsx("meta", { name: "description", content: "See Googly Pet grooming results and happy clients. View premium pet spa, styling, and care in Greater Noida and Noida." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number" })] }), _jsxs("div", { className: "min-h-screen pt-8", "data-section": "gallery-top", children: [_jsx("section", { className: "py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs(Badge, { className: "bg-violet-500/20 text-violet-400 border-violet-500/30 mb-6", children: [_jsx(Camera, { className: "w-4 h-4 mr-2" }), "Visual Gallery"] }), _jsxs("h1", { className: "text-5xl md:text-6xl font-bold text-foreground mb-6", children: ["See the", _jsx("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent block pb-2", children: "Googlypet Difference" })] }), _jsx("p", { className: "text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed", children: "Take a visual journey through our premium facilities and witness the joy and happiness of our furry guests in their home away from home." })] }), statsLoading ? (_jsx("div", { className: "text-center py-8 text-muted-foreground", children: "Loading stats..." })) : stats.length > 0 ? (_jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8 mb-16", children: stats.map((stat) => {
                                        const IconComponent = getIconComponent(stat.icon);
                                        return (_jsxs("div", { className: "text-center group", children: [_jsxs("div", { className: "relative mb-4", children: [_jsx("div", { className: "w-16 h-16 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg", children: _jsx(IconComponent, { className: "w-8 h-8 text-white" }) }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" })] }), _jsx("div", { className: "text-2xl md:text-3xl font-bold text-foreground mb-1", children: stat.number }), _jsx("div", { className: "text-sm text-muted-foreground", children: stat.label })] }, stat.id));
                                    }) })) : (_jsx("div", { className: "text-center py-8 text-muted-foreground", children: "No stats available" }))] }) }), _jsx("section", { className: "py-20 bg-card/30", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Explore", _jsxs("span", { className: "bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent", children: [" ", "All Media"] })] }), _jsx("p", { className: "text-xl text-muted-foreground max-w-3xl mx-auto", children: "Browse through our complete collection of photos and videos." })] }), loading ? (_jsx("div", { className: "text-center py-12", children: _jsx("div", { className: "inline-block px-6 py-3 rounded-lg bg-card/50 backdrop-blur-sm", children: _jsx("p", { className: "text-muted-foreground", children: "Loading gallery..." }) }) })) : filteredItems.length === 0 ? (_jsx("div", { className: "text-center py-12", children: _jsx("p", { className: "text-muted-foreground", children: "No items found." }) })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "flex justify-center gap-3 mb-8 flex-wrap", children: filters.map((filter) => {
                                                const Icon = filter.icon;
                                                return (_jsxs(Button, { variant: activeFilter === filter.id ? "default" : "outline", className: "gap-2", onClick: () => setActiveFilter(filter.id), children: [_jsx(Icon, { className: "w-4 h-4" }), filter.label] }, filter.id));
                                            }) }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: filteredItems.map((item) => (_jsxs(Card, { className: "group overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-2xl", children: [_jsxs("div", { className: "relative h-64 overflow-hidden", children: [_jsx(ImageWithFallback, { src: item.image_url, alt: item.title, className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" }), _jsx("div", { className: "absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" }), item.is_featured && (_jsx("div", { className: "absolute top-4 left-4", children: _jsxs(Badge, { className: "bg-yellow-500/90 text-white border-0 flex items-center gap-1", children: [_jsx(Award, { className: "w-3 h-3" }), "Featured"] }) })), _jsx("div", { className: "absolute top-4 right-4", children: _jsxs(Badge, { className: "bg-blue-500/80 text-white border-0", children: [_jsx(Camera, { className: "w-3 h-3 mr-1" }), "Photo"] }) })] }), _jsxs(CardContent, { className: "pt-6", children: [_jsx("h3", { className: "text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors", children: item.title }), _jsx("p", { className: "text-sm text-muted-foreground mb-4", children: item.description }), item.tags.length > 0 && (_jsx("div", { className: "flex flex-wrap gap-2", children: item.tags.map((tag, idx) => (_jsx(Badge, { variant: "secondary", className: "text-xs", children: tag }, idx))) }))] })] }, item.id))) })] }))] }) })] })] }));
}
