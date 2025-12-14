import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Helmet } from "react-helmet";
export function NotFoundPage({ onNavigate }) {
    const allowedPages = [
        { label: "Services", path: "services" },
        { label: "Gallery", path: "gallery" },
        { label: "About Us", path: "about" },
        { label: "Reviews", path: "testimonials" },
        { label: "Contact", path: "contact" },
        { label: "Privacy Policy", path: "privacy" },
        { label: "Terms of Service", path: "terms" },
    ];
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Page Not Found | Googly Pet" }), _jsx("meta", { name: "robots", content: "noindex, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/404" }), _jsx("meta", { name: "description", content: "The page you requested was not found on Googly Pet." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Greater Noida, Googlypet Noida" })] }), _jsx("div", { className: "min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4", children: _jsxs("div", { className: "text-center max-w-2xl", children: [_jsx("div", { className: "text-8xl sm:text-9xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600", children: "404" }), _jsx("h1", { className: "text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-white", children: "Page Not Found" }), _jsx("p", { className: "text-lg sm:text-xl text-gray-300 mb-8", children: "Oops! The page you're looking for doesn't exist. Please navigate using the links below." }), _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-12", children: allowedPages.map((page) => (_jsx("button", { onClick: () => onNavigate(page.path), className: "px-6 py-3 rounded-lg font-semibold bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl", children: page.label }, page.path))) }), _jsx("button", { onClick: () => onNavigate("home"), className: "px-8 py-4 rounded-lg font-bold bg-white hover:bg-gray-100 text-gray-900 transition-all duration-300 text-lg", children: "\u2190 Back to Home" })] }) })] }));
}
