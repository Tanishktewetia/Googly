import { X, CheckCircle2, ArrowRight } from "lucide-react";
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

  const details = (
    <>
      <div className="gp-stack" style={{ gap: 6 }}>
        <h2 className="gp-h3">{service.title}</h2>
        {service.subtitle && <p className="gp-body">{service.subtitle}</p>}
      </div>

      {service.description && (
        <div className="gp-stack" style={{ gap: 8 }}>
          <h3 className="gp-h4">About this service</h3>
          <p className="gp-body">{service.description}</p>
        </div>
      )}

      {service.features && service.features.length > 0 && (
        <div className="gp-stack" style={{ gap: 12 }}>
          <h3 className="gp-h4">What's included</h3>
          <ul className="gp-check-list">
            {service.features.map((feature, idx) => (
              <li key={idx}>
                <CheckCircle2 />
                <span>{feature.feature_text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="gp-modal__pricebox">
        <div>
          <p className="gp-small">Current price</p>
          <div className="gp-row" style={{ gap: 10 }}>
            <span className="gp-price" style={{ fontSize: "1.6rem" }}>{service.price}</span>
            {service.old_price && <span className="gp-price-old">{service.old_price}</span>}
          </div>
        </div>
        <button type="button" onClick={onBookNow} className="gp-btn gp-btn--primary">
          Book Now
          <ArrowRight className="gp-btn__arrow" />
        </button>
      </div>
    </>
  );

  // Mobile view - bottom sheet
  if (isMobile) {
    return (
      <div className="gp-modal-overlay gp-modal-overlay--sheet" onClick={onClose}>
        <div
          className="gp-modal gp-modal--sheet"
          role="dialog"
          aria-modal="true"
          aria-label={service.title}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="gp-modal__grabber" />
          <button type="button" onClick={onClose} className="gp-modal__close" aria-label="Close">
            <X />
          </button>
          <div className="gp-modal__body">
            <div className="gp-modal__media" style={{ borderRadius: 18, overflow: "hidden", minHeight: 200 }}>
              <ImageWithFallback src={service.image_url} alt={service.title} />
            </div>
            {details}
          </div>
        </div>
      </div>
    );
  }

  // Desktop view - side-by-side layout
  return (
    <div className="gp-modal-overlay" onClick={onClose}>
      <div
        className="gp-modal"
        role="dialog"
        aria-modal="true"
        aria-label={service.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" onClick={onClose} className="gp-modal__close" aria-label="Close">
          <X />
        </button>
        <div className="gp-modal__media">
          <ImageWithFallback src={service.image_url} alt={service.title} />
        </div>
        <div className="gp-modal__body">{details}</div>
      </div>
    </div>
  );
}
