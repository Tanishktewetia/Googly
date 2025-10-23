import { useState } from "react";
import { X, Star } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./images/ImageWithFallback";

interface ServiceDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: {
    id: number;
    title: string;
    subtitle: string;
    description: string;
    image_url: string;
    icon: string;
    old_price: string;
    price: string;
    features?: Array<{ feature_text: string }>;
  } | null;
  onBookNow: () => void;
  isMobile: boolean;
}

export function ServiceDetailsModal({
  isOpen,
  onClose,
  service,
  onBookNow,
  isMobile
}: ServiceDetailsModalProps) {
  if (!isOpen || !service) return null;

  // Mobile view - compact modal
  if (isMobile) {
    return (
      <div className="fixed inset-0 bg-black/40 z-50 flex items-end">
        <div className="w-full bg-card rounded-t-3xl p-4 sm:p-5 max-h-[80vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-foreground flex-1 line-clamp-2">
              {service.title}
            </h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground mb-3">{service.subtitle}</p>

          <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden mb-4">
            <ImageWithFallback
              src={service.image_url}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-sm text-foreground mb-1">About this service</h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-sm text-foreground mb-2">What's included:</h4>
              <ul className="space-y-1.5">
                {service.features?.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                    <Star className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{feature.feature_text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] text-muted-foreground line-through">{service.old_price}</p>
                <p className="text-xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  {service.price}
                </p>
              </div>
              <Button
                onClick={onBookNow}
                className="bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-4 py-2 text-sm"
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Desktop view - full modal with side-by-side layout
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-3xl max-w-4xl w-full max-h-[85vh] overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-primary/10">
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-foreground mb-2">{service.title}</h2>
            <p className="text-lg text-muted-foreground">{service.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors p-2 hover:bg-primary/10 rounded-full ml-4"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content - Two Column Layout */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 gap-8 p-8">
            {/* Left - Image and Price */}
            <div className="space-y-6">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl">
                <ImageWithFallback
                  src={service.image_url}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Price Section */}
              <div className="bg-primary/5 rounded-2xl p-6 border border-primary/15">
                <p className="text-sm text-muted-foreground mb-2">Current Price</p>
                <div className="flex items-center gap-3">
                  <p className="text-2xl font-bold text-foreground">{service.price}</p>
                  <p className="text-lg text-muted-foreground line-through">{service.old_price}</p>
                </div>
                <div className="mt-4 flex gap-3">
                  <Button
                    onClick={onBookNow}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white py-6 text-base font-semibold rounded-xl"
                  >
                    Book Now
                  </Button>
                  <Button
                    variant="outline"
                    onClick={onClose}
                    className="flex-1 border-primary/30 text-foreground py-6 text-base rounded-xl"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>

            {/* Right - Details */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">About this service</h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">What's included</h3>
                <ul className="space-y-3">
                  {service.features?.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 group">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                        <Star className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-base text-muted-foreground group-hover:text-foreground transition-colors pt-1">
                        {feature.feature_text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
