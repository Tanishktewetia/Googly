import { useEffect, useState } from "react";
import { X, Sparkles, Tag, Clock } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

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
      <DialogContent className="max-w-md sm:max-w-lg md:max-w-xl p-0 border-0 bg-transparent overflow-hidden">
        <DialogTitle className="sr-only">{deal.title}</DialogTitle>
        <DialogDescription className="sr-only">
          {deal.main_text}
        </DialogDescription>
        
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-50 rounded-full bg-background/80 backdrop-blur-sm p-2 hover:bg-background transition-colors border border-border"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Main Content */}
        <div className="relative bg-gradient-to-br from-violet-900/95 via-purple-900/95 to-fuchsia-900/95 backdrop-blur-xl rounded-3xl border border-violet-500/30 shadow-2xl overflow-hidden">
          {/* Animated background effects */}
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 via-purple-600/20 to-fuchsia-600/20 animate-pulse" />
          
          {/* Content */}
          <div className="relative z-10 p-8 md:p-10">
            {/* Header */}
            <div className="text-center mb-6">
              <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30 mb-4 px-4 py-1.5">
                <Sparkles className="w-4 h-4 mr-2" />
                Limited Time Offer
              </Badge>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Special Deal Alert! 🎉
              </h2>
              
              <div className="inline-flex items-center gap-2 text-yellow-300 mb-4">
                <Clock className="w-5 h-5" />
                <span className="text-sm font-medium">Offer ends soon!</span>
              </div>
            </div>

            {/* Deal Details */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                  <Tag className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{deal.title}</h3>
                  <p className="text-sm text-white/80">{deal.description}</p>
                </div>
              </div>
              
              <div className="text-center py-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl border border-yellow-500/30 mb-4">
                <div className="text-5xl md:text-6xl font-bold text-yellow-300 mb-2">
                  {deal.discount_percentage}% OFF
                </div>
                <p className="text-white/90 text-sm">{deal.main_text}</p>
              </div>

              <ul className="space-y-2 text-white/90 text-sm">
                {deal.items?.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleBookNow}
                className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold py-6 rounded-xl shadow-lg"
              >
                {deal.cta_text}
              </Button>
              <Button
                onClick={handleClose}
                variant="outline"
                className="sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/30 hover:border-white/50 py-6 rounded-xl backdrop-blur-sm"
              >
                Maybe Later
              </Button>
            </div>

            {/* Footer note */}
            <p className="text-center text-xs text-white/60 mt-4">
              {deal.footer_text}
            </p>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
