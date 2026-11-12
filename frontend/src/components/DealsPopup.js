import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { X, Sparkles, Tag, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
export function DealsPopup({ onNavigate }) {
    const [isOpen, setIsOpen] = useState(false);
    const [deal, setDeal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        // Fetch deals from backend
        const fetchDeal = async () => {
            try {
                const API_URL = import.meta.env?.VITE_API_URL || "https://googlypet.onrender.com";
                console.log('🔍 DealsPopup: Starting fetch from ' + API_URL + '/api/deals');
                setLoading(true);
                setError(null);
                const response = await fetch(`${API_URL}/api/deals`);
                console.log('✅ DealsPopup: Fetch response status:', response.status);
                if (response.ok) {
                    const deals = await response.json();
                    console.log('📦 DealsPopup: Received deals:', deals);
                    if (deals.length > 0) {
                        // Filter to active deals only
                        const activeDeal = deals.find((d) => d.is_active) || deals[0];
                        console.log('🎯 DealsPopup: Using deal:', activeDeal);
                        setDeal(activeDeal);
                    }
                    else {
                        console.warn('⚠️ DealsPopup: No deals found in database');
                        setError('No deals available in database');
                    }
                }
                else {
                    console.error('❌ DealsPopup: Response not ok, status:', response.status);
                    setError(`Failed to fetch deals: ${response.status} ${response.statusText}`);
                }
            }
            catch (error) {
                console.error('❌ DealsPopup: Fetch error:', error);
                if (error instanceof Error) {
                    setError(`Failed to fetch deals: ${error.message}`);
                    console.error('Error details:', error);
                }
                else {
                    setError('Failed to fetch deals: Unknown error');
                }
            }
            finally {
                setLoading(false);
            }
        };
        fetchDeal();
    }, []);
    useEffect(() => {
        // Check if user has already seen the popup in this session
        const hasSeenPopup = sessionStorage.getItem("dealsPopupSeen");
        console.log('📋 DealsPopup: Session check - hasSeenPopup:', hasSeenPopup, 'deal exists:', !!deal);
        if (!hasSeenPopup && deal) {
            console.log('⏱️ DealsPopup: Setting 5 second timer before showing popup...');
            // Show popup after 5 seconds
            const timer = setTimeout(() => {
                console.log('🎉 DealsPopup: Timer fired, opening popup');
                setIsOpen(true);
                sessionStorage.setItem("dealsPopupSeen", "true");
            }, 5000);
            return () => clearTimeout(timer);
        }
        else if (hasSeenPopup) {
            console.log('ℹ️ DealsPopup: User already saw popup in this session');
        }
    }, [deal]);
    const handleClose = () => {
        setIsOpen(false);
    };
    const handleBookNow = () => {
        setIsOpen(false);
        // Navigate to contact page and scroll to the contact form (same as Schedule Your Visit)
        onNavigate({ page: "contact", section: "contact-forms" });
    };
    if (loading || !deal) {
        console.log('🔲 DealsPopup: Returning null - loading:', loading, 'deal:', !!deal, 'error:', error);
        return null;
    }
    return (_jsx(Dialog, { open: isOpen, onOpenChange: setIsOpen, children: _jsxs(DialogContent, { className: "gp-deal", children: [_jsx(DialogTitle, { className: "sr-only", children: deal.title }), _jsx(DialogDescription, { className: "sr-only", children: deal.main_text }), _jsx("button", { type: "button", onClick: handleClose, className: "gp-modal__close", "aria-label": "Close offer", children: _jsx(X, {}) }), _jsxs("div", { className: "gp-deal__top", children: [_jsxs("span", { className: "gp-eyebrow gp-eyebrow--light", children: [_jsx(Sparkles, {}), "Limited Time Offer"] }), _jsxs("div", { className: "gp-deal__pct", children: [deal.discount_percentage, "% OFF"] }), _jsx("p", { style: { color: "rgba(255,255,255,0.8)", fontSize: "0.975rem" }, children: deal.main_text }), _jsxs("p", { style: {
                                marginTop: 12,
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                color: "var(--gp-sun)",
                                fontSize: "0.85rem",
                                fontWeight: 700,
                            }, children: [_jsx(Clock, { style: { width: 15, height: 15 } }), "Offer ends soon!"] })] }), _jsxs("div", { className: "gp-deal__body", children: [_jsxs("div", { className: "gp-row", style: { flexWrap: "nowrap", alignItems: "flex-start" }, children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm", children: _jsx(Tag, {}) }), _jsxs("div", { children: [_jsx("h2", { className: "gp-h4", children: deal.title }), _jsx("p", { className: "gp-small", children: deal.description })] })] }), deal.items?.length > 0 && (_jsx("ul", { className: "gp-check-list", children: deal.items.map((item, idx) => (_jsxs("li", { children: [_jsx(CheckCircle2, {}), item.text] }, idx))) })), _jsxs("div", { className: "gp-stack", style: { gap: 10 }, children: [_jsxs("button", { type: "button", onClick: handleBookNow, className: "gp-btn gp-btn--primary gp-btn--lg gp-btn--block", children: [deal.cta_text, _jsx(ArrowRight, { className: "gp-btn__arrow" })] }), _jsx("button", { type: "button", onClick: handleClose, className: "gp-btn gp-btn--outline gp-btn--block", children: "Maybe Later" })] }), deal.footer_text && (_jsx("p", { className: "gp-small", style: { textAlign: "center", fontSize: "0.8rem" }, children: deal.footer_text }))] })] }) }));
}
