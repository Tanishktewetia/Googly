import { useEffect, useState } from "react";
import { X, Sparkles, Tag, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";

interface DealItem {
  text: string;
}

interface Deal {
  id: number;
  title: string;
  description: string;
  discount_percentage: number;
  main_text: string;
  items: DealItem[];
  cta_text: string;
  footer_text: string;
  is_active: boolean;
}

interface DealsPopupProps {
  onNavigate: (page: any) => void;
}

export function DealsPopup({ onNavigate }: DealsPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch deals from backend
    const fetchDeal = async () => {
      try {
        const API_URL = (import.meta as any).env?.VITE_API_URL || "https://googlypet.onrender.com";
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
            const activeDeal = deals.find((d: Deal) => d.is_active) || deals[0];
            console.log('🎯 DealsPopup: Using deal:', activeDeal);
            setDeal(activeDeal);
          } else {
            console.warn('⚠️ DealsPopup: No deals found in database');
            setError('No deals available in database');
          }
        } else {
          console.error('❌ DealsPopup: Response not ok, status:', response.status);
          setError(`Failed to fetch deals: ${response.status} ${response.statusText}`);
        }
      } catch (error) {
        console.error('❌ DealsPopup: Fetch error:', error);
        if (error instanceof Error) {
          setError(`Failed to fetch deals: ${error.message}`);
          console.error('Error details:', error);
        } else {
          setError('Failed to fetch deals: Unknown error');
        }
      } finally {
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
    } else if (hasSeenPopup) {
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

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="gp-deal">
        <DialogTitle className="sr-only">{deal.title}</DialogTitle>
        <DialogDescription className="sr-only">
          {deal.main_text}
        </DialogDescription>

        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          className="gp-modal__close"
          aria-label="Close offer"
        >
          <X />
        </button>

        {/* Offer header */}
        <div className="gp-deal__top">
          <span className="gp-eyebrow gp-eyebrow--light">
            <Sparkles />
            Limited Time Offer
          </span>
          <div className="gp-deal__pct">{deal.discount_percentage}% OFF</div>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.975rem" }}>
            {deal.main_text}
          </p>
          <p
            style={{
              marginTop: 12,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "var(--gp-sun)",
              fontSize: "0.85rem",
              fontWeight: 700,
            }}
          >
            <Clock style={{ width: 15, height: 15 }} />
            Offer ends soon!
          </p>
        </div>

        {/* Deal details */}
        <div className="gp-deal__body">
          <div className="gp-row" style={{ flexWrap: "nowrap", alignItems: "flex-start" }}>
            <span className="gp-icon-tile gp-icon-tile--sm">
              <Tag />
            </span>
            <div>
              <h2 className="gp-h4">{deal.title}</h2>
              <p className="gp-small">{deal.description}</p>
            </div>
          </div>

          {deal.items?.length > 0 && (
            <ul className="gp-check-list">
              {deal.items.map((item, idx) => (
                <li key={idx}>
                  <CheckCircle2 />
                  {item.text}
                </li>
              ))}
            </ul>
          )}

          <div className="gp-stack" style={{ gap: 10 }}>
            <button type="button" onClick={handleBookNow} className="gp-btn gp-btn--primary gp-btn--lg gp-btn--block">
              {deal.cta_text}
              <ArrowRight className="gp-btn__arrow" />
            </button>
            <button type="button" onClick={handleClose} className="gp-btn gp-btn--outline gp-btn--block">
              Maybe Later
            </button>
          </div>

          {deal.footer_text && (
            <p className="gp-small" style={{ textAlign: "center", fontSize: "0.8rem" }}>
              {deal.footer_text}
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
