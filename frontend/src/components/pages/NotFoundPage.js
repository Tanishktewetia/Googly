import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Helmet } from "react-helmet";
import { PawPrint, ArrowLeft } from "lucide-react";
// @ts-ignore
import logoImg from "../../assets/logo.png";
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
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Page Not Found | Googly Pet" }), _jsx("meta", { name: "robots", content: "noindex, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/404" }), _jsx("meta", { name: "description", content: "The page you requested was not found on Googly Pet." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Greater Noida, Googlypet Noida" })] }), _jsx("div", { className: "gp-404", children: _jsxs("div", { className: "gp-stack", style: { alignItems: "center", maxWidth: 640, gap: 18 }, children: [_jsx("img", { src: logoImg, alt: "GooglyPet", className: "gp-logo gp-logo--dark", style: { height: 40, marginBottom: 12 } }), _jsxs("div", { className: "gp-404__num", "aria-hidden": "true", children: ["4", _jsx(PawPrint, { style: { width: "0.8em", height: "0.8em", verticalAlign: "-0.05em", color: "var(--gp-sun)" } }), "4"] }), _jsx("h1", { className: "gp-h1", children: "Page Not Found" }), _jsx("p", { className: "gp-lead", children: "Oops! The page you're looking for doesn't exist. Please navigate using the links below." }), _jsx("div", { className: "gp-404__links", children: allowedPages.map((page) => (_jsx("button", { type: "button", onClick: () => onNavigate(page.path), className: "gp-btn gp-btn--outline gp-btn--sm", children: page.label }, page.path))) }), _jsxs("button", { type: "button", onClick: () => onNavigate("home"), className: "gp-btn gp-btn--primary gp-btn--lg", children: [_jsx(ArrowLeft, {}), "Back to Home"] })] }) })] }));
}
