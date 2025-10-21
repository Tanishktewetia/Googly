import { useEffect, useState } from "react";
import { X, Sparkles, Tag, Clock } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface DealsPopupProps {
  onNavigate: (page: any) => void;
}

export function DealsPopup({ onNavigate }: DealsPopupProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user has already seen the popup in this session
    const hasSeenPopup = sessionStorage.getItem("dealsPopupSeen");
    
    if (!hasSeenPopup) {
      // Show popup after 5 seconds
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem("dealsPopupSeen", "true");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleBookNow = () => {
    setIsOpen(false);
    onNavigate("contact");
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-md sm:max-w-lg md:max-w-xl p-0 border-0 bg-transparent overflow-hidden">
        <DialogTitle className="sr-only">Special Deals and Offers</DialogTitle>
        <DialogDescription className="sr-only">
          Limited time offer: Get 30% off on all grooming services including Bath and Brush, Full Grooming, and Hair Cut packages.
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
                  <h3 className="text-xl font-bold text-white">Grooming Services</h3>
                  <p className="text-sm text-white/80">All grooming packages</p>
                </div>
              </div>
              
              <div className="text-center py-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl border border-yellow-500/30 mb-4">
                <div className="text-5xl md:text-6xl font-bold text-yellow-300 mb-2">
                  30% OFF
                </div>
                <p className="text-white/90 text-sm">On all grooming services</p>
              </div>

              <ul className="space-y-2 text-white/90 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                  Bath and Brush - Now ₹699 (was ₹999)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                  Full Grooming - Starting from ₹1,049
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                  Hair Cut - Professional styling
                </li>
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleBookNow}
                className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-semibold py-6 rounded-xl shadow-lg"
              >
                Book Now & Save 30%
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
              *Offer valid for new and existing customers. T&C apply.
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
