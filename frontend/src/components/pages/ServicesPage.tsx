import { useState, useEffect } from "react";
import {
  Home,
  Scissors,
  Calendar,
  Users,
  Heart,
  Shield,
  Clock,
  Star,
  CheckCircle,
  ArrowRight,
  Award,
  Play,
  Plane,
  Crown,
  PawPrint,
} from "lucide-react";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { PageType } from "../Router";
import { ServiceDetailsModal } from "../ServiceDetailsModal";
import { useIsMobile } from "../ui/use-mobile";
import { Helmet } from "react-helmet";

interface ServicesPageProps {
  onNavigate: (page: PageType) => void;
}

interface Service {
  id?: number;
  icon?: any;
  title: string;
  subtitle: string;
  image?: string;
  image_url?: string;
  oldPrice?: string;
  old_price?: string;
  price: string;
  features?: string[] | Array<{ feature_text: string }>;
  description?: string;
  display_order?: number;
}

interface SpecialService {
  id: number;
  title: string;
  description: string;
  price_range: string;
  image_url: string | null;
  features: string[];
  status: "active" | "coming-soon" | "inactive";
  order_position: number;
}

interface PremiumAddon {
  id: number;
  title: string;
  description: string;
  price: string | null;
  status: "active" | "coming-soon" | "inactive";
  order_position: number;
}

// Icon mapping
const iconMap: Record<string, any> = {
  Shield,
  Star,
  Users,
  Heart,
  Award,
  Clock,
};

const getIcon = (iconName?: string) => iconMap[iconName || "Shield"] || Shield;

const API_URL = (import.meta as any).env?.VITE_API_URL ? `${(import.meta as any).env?.VITE_API_URL}/api/home-page` : "https://googlypet.onrender.com/api/home-page";
  const SERVICES_API_URL = (import.meta as any).env?.VITE_API_URL ? `${(import.meta as any).env?.VITE_API_URL}/api/services-page` : "https://googlypet.onrender.com/api/services-page";interface Stat {
  id: number;
  stat_value: string;
  stat_label: string;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const isMobile = useIsMobile();
  const [services, setServices] = useState<Service[]>([]);
  const [stats, setStats] = useState<Stat[]>([]);
  const [specialServices, setSpecialServices] = useState<SpecialService[]>([]);
  const [premiumAddons, setPremiumAddons] = useState<PremiumAddon[]>([]);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [specialServicesLoading, setSpecialServicesLoading] = useState(true);
  const [addonsLoading, setAddonsLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    fetchServices();
    fetchStats();
    fetchSpecialServices();
    fetchPremiumAddons();
  }, []);

  const fetchStats = async () => {
    try {
      setStatsLoading(true);
      const response = await fetch(`${SERVICES_API_URL}/stats`);
      const data = await response.json();

      if (data.success && data.data) {
        setStats(data.data);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setStatsLoading(false);
    }
  };

  const fetchSpecialServices = async () => {
    try {
      setSpecialServicesLoading(true);
      const response = await fetch(`${SERVICES_API_URL}/special-services`);
      const data = await response.json();

      if (data.success && data.data) {
        setSpecialServices(data.data);
      }
    } catch (error) {
      console.error("Error fetching special services:", error);
    } finally {
      setSpecialServicesLoading(false);
    }
  };

  const fetchPremiumAddons = async () => {
    try {
      setAddonsLoading(true);
      const response = await fetch(`${SERVICES_API_URL}/premium-addons`);
      const data = await response.json();

      if (data.success && data.data) {
        setPremiumAddons(data.data);
      }
    } catch (error) {
      console.error("Error fetching premium addons:", error);
    } finally {
      setAddonsLoading(false);
    }
  };

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/services`);
      const data = await response.json();

      if (data.success && data.data) {
        setServices(data.data);
      }
    } catch (error) {
      console.error("Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  const openServiceDialog = (service: Service) => {
    setSelectedService(service);
    setIsDialogOpen(true);
  };

  const luxuryDayBoarding = {
    icon: Crown,
    title: "Luxury Day Boarding",
    shortDescription: "Premium daycare experience for your pet",
    description:
      "Treat your pet to a luxurious day of pampering and care. Our premium boarding facility offers spacious play areas, comfortable rest zones, gourmet meals, and personalized attention to ensure your pet has the best day possible.",
    features: [
      "Spacious luxury suites",
      "Climate-controlled environment",
      "Gourmet meal options",
      "Individual attention & care",
      "Live camera access",
      "Premium bedding & toys",
      "Daily activity reports",
      "Spa amenities included",
    ],
    pricing: "₹800-₹1,200 per day",
    image:
      "https://images.unsplash.com/photo-1620021029770-6fd5abff5197?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkb2clMjBkYXljYXJlJTIwYm9hcmRpbmd8ZW58MXx8fHwxNzYwODYzNzQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-purple-500 to-pink-500",
  };

  const adventurousWalk = {
    icon: Calendar,
    title: "Adventurous Walk",
    shortDescription: "Exciting outdoor adventures for your pet",
    description:
      "Take your pet on exciting outdoor adventures with our professional walking service. We offer customized routes, GPS tracking, and regular photo updates to keep you connected while your furry friend explores and exercises.",
    features: [
      "Customized walking routes",
      "GPS tracking and updates",
      "Weather-appropriate gear",
      "Solo or group walk options",
      "Adventure hiking trails",
      "Photo updates during walks",
      "Flexible scheduling",
      "Emergency contact protocols",
    ],
    pricing: "₹350-₹600 per walk",
    image:
      "https://images.unsplash.com/photo-1596787693095-1731f91546f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB3YWxraW5nJTIwcGFya3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-green-500 to-emerald-500",
  };

  const playingSessions = {
    icon: Play,
    title: "Playing Sessions",
    shortDescription: "Interactive play and enrichment activities",
    description:
      "Specialized play sessions designed to keep your pet physically active and mentally stimulated. Our trained staff conducts supervised play activities tailored to your pet's age, breed, and energy level.",
    features: [
      "Interactive toy games",
      "Agility training activities",
      "Mental stimulation exercises",
      "Supervised group play",
      "Indoor/outdoor activities",
      "Energy-appropriate sessions",
      "Behavioral enrichment",
      "Progress tracking",
    ],
    pricing: "₹400-₹700 per session",
    image:
      "https://images.unsplash.com/photo-1620021030259-977a6aa9006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBkYXljYXJlJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1OTc2NjkyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-orange-500 to-amber-500",
  };

  const petRelocation = {
    icon: Plane,
    title: "Pet Relocation",
    shortDescription: "Safe and stress-free pet transportation services",
    description:
      "Professional pet relocation services for domestic and international moves. We ensure your pet travels safely and comfortably.",
    features: [
      "Door-to-door service",
      "Flight booking assistance",
      "Health certificate coordination",
      "Custom travel crates",
      "Real-time tracking",
      "Documentation support",
    ],
    pricing: "Coming Soon",
    image:
      "https://images.unsplash.com/photo-1759846882524-861b2d666bf5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB0cmF2ZWxpbmclMjBjYXIlMjB0cmFuc3BvcnR8ZW58MXx8fHwxNzYwODY0OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gradient: "from-sky-500 to-blue-500",
    comingSoon: true,
  };

  const addOnServices = [
    {
      name: "Photo & Video Package",
      price: "₹150",
      description: "Professional photos and videos of your pet",
      comingSoon: false,
    },
    {
      name: "Medication Administration",
      price: "",
      description: "Safe medication management",
      comingSoon: true,
    },
    {
      name: "Special Diet Preparation",
      price: "₹80/day",
      description: "Custom meal preparation",
      comingSoon: false,
    },
    {
      name: "Training Reinforcement",
      price: "",
      description: "Basic obedience practice",
      comingSoon: true,
    },
    {
      name: "Spa Bath Upgrade",
      price: "₹250",
      description: "Aromatherapy and premium products",
      comingSoon: false,
    },
    {
      name: "Extended Playtime",
      price: "₹150",
      description: "Additional one-on-one attention",
      comingSoon: false,
    },
  ];

  // Shared layout for the four feature sections (API data first, fallback copy otherwise)
  const renderSpecial = (
    index: number,
    fallback: {
      icon: any;
      title: string;
      description: string;
      features: string[];
      pricing: string;
      image: string;
      comingSoon?: boolean;
    },
    apiCta: string,
    fallbackCta: string,
    reverse: boolean
  ) => {
    if (specialServicesLoading) {
      return (
        <div className={`gp-card gp-split ${reverse ? "gp-split--reverse" : ""}`}>
          <div className="gp-split__media">
            <div className="gp-skel" style={{ position: "absolute", inset: 0, borderRadius: 0 }} />
          </div>
          <div className="gp-split__body" style={{ width: "100%" }}>
            <div className="gp-skel" style={{ height: 32, width: "70%" }} />
            <div className="gp-skel" style={{ height: 16, width: "100%" }} />
            <div className="gp-skel" style={{ height: 16, width: "85%" }} />
            <div className="gp-skel" style={{ height: 48, width: 180, borderRadius: 999 }} />
          </div>
        </div>
      );
    }

    const api = specialServices.length > index ? specialServices[index] : null;
    const title = api ? api.title : fallback.title;
    const description = api ? api.description : fallback.description;
    const features = api ? api.features?.slice(0, 4) || [] : fallback.features;
    const price = api ? api.price_range : fallback.pricing;
    const image = api ? api.image_url || undefined : fallback.image;
    const comingSoon = !api && fallback.comingSoon;
    const Icon = fallback.icon;

    return (
      <div className={`gp-card gp-split ${reverse ? "gp-split--reverse" : ""}`}>
        <div className="gp-split__media">
          <ImageWithFallback src={image} alt={title} />
          <div className="gp-split__media-tags">
            <span className="gp-icon-tile gp-icon-tile--solid">
              <Icon />
            </span>
            {price && <span className="gp-pill gp-pill--glass">{price}</span>}
          </div>
        </div>
        <div className="gp-split__body">
          <span className="gp-split__index">{String(index + 1).padStart(2, "0")}</span>
          <div className="gp-row" style={{ gap: 12 }}>
            <h3 className="gp-h2" style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)" }}>
              {title}
            </h3>
            {comingSoon && <span className="gp-pill gp-pill--sun">Coming Soon</span>}
          </div>
          <p className="gp-lead" style={{ fontSize: "1.05rem" }}>
            {description}
          </p>
          {features.length > 0 && (
            <ul className="gp-check-list gp-check-list--2" style={{ width: "100%" }}>
              {features.map((feature, featureIndex) => (
                <li key={featureIndex}>
                  <CheckCircle />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}
          {comingSoon ? (
            <button type="button" disabled className="gp-btn gp-btn--outline">
              Coming Soon
              <Clock />
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  page: "contact",
                  section: "contact-forms",
                } as any)
              }
              className="gp-btn gp-btn--primary"
            >
              {api ? apiCta : fallbackCta}
              <ArrowRight className="gp-btn__arrow" />
            </button>
          )}
        </div>
      </div>
    );
  };

  const fallbackStats = [
    { icon: Home, number: "8+", label: "Service Categories" },
    { icon: Users, number: "500+", label: "Pets Cared For" },
    { icon: Award, number: "15+", label: "Certified Staff" },
    { icon: Shield, number: "24/7", label: "Emergency Care" },
  ];
  const statIcons = [Home, Users, Award, Shield];
  const statTints = ["", "gp-icon-tile--teal", "gp-icon-tile--sun", "gp-icon-tile--berry"];

  return (
    <>
      <Helmet>
        <title>Pet Services | Googly Pet</title>
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href="https://www.googlypet.in/services" />
        <meta
          name="description"
          content="Explore premium pet services including luxury grooming, spa, walking, and more at Googly Pet in Greater Noida, Noida and Surajpur."
        />
        <meta
          name="keywords"
          content="Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number"
        />
      </Helmet>
      <div data-section="services-top">
        {/* Hero Section */}
        <section className="gp-page-hero">
          <div className="gp-container">
            <div className="gp-page-hero__head">
              <span className="gp-eyebrow gp-reveal">
                <Heart />
                Professional Pet Care
              </span>
              <h1 className="gp-h1 gp-reveal gp-reveal--2">
                Comprehensive <span className="gp-scribble">Pet Care Services</span>
              </h1>
              <p className="gp-lead gp-reveal gp-reveal--3">
                From luxury boarding and professional grooming to specialized
                veterinary care, we provide comprehensive services designed to
                keep your furry family members happy, healthy, and loved.
              </p>
            </div>

            {/* Statistics */}
            <div className="gp-bigstats gp-reveal gp-reveal--4">
              {statsLoading
                ? [1, 2, 3, 4].map((i) => (
                    <div key={i} className="gp-bigstat">
                      <div className="gp-skel" style={{ width: 52, height: 52, borderRadius: 16 }} />
                      <div className="gp-skel" style={{ width: "50%", height: 28 }} />
                      <div className="gp-skel" style={{ width: "70%", height: 14 }} />
                    </div>
                  ))
                : stats.length > 0
                ? stats.map((stat, index) => {
                    const Icon = statIcons[index % statIcons.length];
                    return (
                      <div key={stat.id || index} className="gp-bigstat">
                        <span className={`gp-icon-tile ${statTints[index % statTints.length]}`}>
                          <Icon />
                        </span>
                        <div>
                          <div className="gp-bigstat__value">{stat.stat_value}</div>
                          <div className="gp-bigstat__label">{stat.stat_label}</div>
                        </div>
                      </div>
                    );
                  })
                : fallbackStats.map((stat, index) => (
                    <div key={index} className="gp-bigstat">
                      <span className={`gp-icon-tile ${statTints[index % statTints.length]}`}>
                        <stat.icon />
                      </span>
                      <div>
                        <div className="gp-bigstat__value">{stat.number}</div>
                        <div className="gp-bigstat__label">{stat.label}</div>
                      </div>
                    </div>
                  ))}
            </div>
          </div>
        </section>

        {/* Service Tiles Section */}
        <section className="gp-section gp-section--white">
          <div className="gp-container">
            <div className="gp-section-head">
              <span className="gp-eyebrow">
                <PawPrint />
                Packages
              </span>
              <h2 className="gp-h2">
                Choose Your <span className="gp-accent">Care Package</span>
              </h2>
            </div>

            <div className="gp-grid gp-grid--3">
              {loading
                ? [1, 2, 3, 4, 5, 6].map((index) => (
                    <div key={index} className="gp-card gp-service">
                      <div className="gp-service__media">
                        <div className="gp-skel" style={{ position: "absolute", inset: 0, borderRadius: 0 }} />
                      </div>
                      <div className="gp-service__body">
                        <div className="gp-skel" style={{ height: 24, width: "60%" }} />
                        <div className="gp-skel" style={{ height: 14, width: "80%" }} />
                        <div className="gp-skel" style={{ height: 14, width: "70%" }} />
                        <div className="gp-skel" style={{ height: 40, width: "100%", borderRadius: 999 }} />
                      </div>
                    </div>
                  ))
                : services.map((service) => (
                    <article key={service.id} className="gp-card gp-card--hover gp-service">
                      <div className="gp-service__media">
                        <ImageWithFallback src={service.image_url} alt={service.title} />
                        <div className="gp-service__price-tag">
                          <span className="gp-price">{service.price}</span>
                          {service.old_price && (
                            <span className="gp-price-old">{service.old_price}</span>
                          )}
                        </div>
                      </div>
                      <div className="gp-service__body">
                        <div className="gp-service__title">
                          <h3 className="gp-h4" style={{ fontSize: "1.3rem" }}>
                            {service.title}
                          </h3>
                          <p className="gp-small">{service.subtitle}</p>
                        </div>
                        {service.features && service.features.length > 0 && (
                          <ul className="gp-check-list">
                            {service.features.map((feature: any, idx) => (
                              <li key={idx}>
                                <CheckCircle />
                                <span>
                                  {typeof feature === "string" ? feature : feature.feature_text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="gp-service__actions">
                          <button
                            type="button"
                            className="gp-btn gp-btn--outline gp-btn--sm"
                            onClick={() => openServiceDialog(service)}
                          >
                            Know More
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate({
                                page: "contact",
                                section: "contact-forms",
                              } as any)
                            }
                            className="gp-btn gp-btn--primary gp-btn--sm"
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
            </div>
          </div>
        </section>

        {/* Signature experiences */}
        <section className="gp-section">
          <div className="gp-container">
            <div className="gp-section-head">
              <span className="gp-eyebrow gp-eyebrow--teal">
                <Crown />
                Signature Experiences
              </span>
              <h2 className="gp-h2">
                More Ways to <span className="gp-accent">Pamper</span>
              </h2>
            </div>
            <div className="gp-stack" style={{ gap: 32 }}>
              {renderSpecial(0, luxuryDayBoarding, "Book Service", "Book Luxury Boarding", true)}
              {renderSpecial(1, adventurousWalk, "Book Adventure Walk", "Book Adventure Walk", false)}
              {renderSpecial(2, playingSessions, "Book Session", "Book Playing Session", true)}
              {renderSpecial(3, petRelocation, "Book Service", "Coming Soon", false)}
            </div>
          </div>
        </section>

        {/* Add-On Services */}
        <section className="gp-section gp-section--tint">
          <div className="gp-container">
            <div className="gp-section-head">
              <span className="gp-eyebrow">
                <Star style={{ fill: "currentColor" }} />
                Extras
              </span>
              <h2 className="gp-h2">
                Premium <span className="gp-accent">Add-Ons</span>
              </h2>
              <p className="gp-lead">
                Enhance your pet's experience with our premium add-on services.
              </p>
            </div>

            <div className="gp-grid gp-grid--3">
              {addonsLoading
                ? [1, 2, 3, 4, 5, 6].map((index) => (
                    <div key={index} className="gp-card gp-addon">
                      <div className="gp-skel" style={{ width: 40, height: 40 }} />
                      <div className="gp-addon__body">
                        <div className="gp-skel" style={{ height: 18, width: "70%" }} />
                        <div className="gp-skel" style={{ height: 14, width: "90%" }} />
                      </div>
                    </div>
                  ))
                : (premiumAddons.length > 0
                    ? premiumAddons.map((addon) => ({
                        key: addon.id,
                        title: addon.title,
                        description: addon.description,
                        price: addon.price,
                        status: addon.status,
                      }))
                    : addOnServices.map((addon, index) => ({
                        key: index,
                        title: addon.name,
                        description: addon.description,
                        price: addon.price,
                        status: addon.comingSoon ? "coming-soon" : "active",
                      }))
                  ).map((addon) => (
                    <div key={addon.key} className="gp-card gp-card--hover gp-addon">
                      <span className="gp-icon-tile gp-icon-tile--sm">
                        <Star />
                      </span>
                      <div className="gp-addon__body">
                        <div className="gp-addon__top">
                          <h3 className="gp-h4" style={{ fontSize: "1.05rem" }}>
                            {addon.title}
                          </h3>
                          {addon.status === "coming-soon" ? (
                            <span className="gp-pill gp-pill--sun">Coming Soon</span>
                          ) : addon.status === "inactive" ? (
                            <span className="gp-pill gp-pill--muted">Inactive</span>
                          ) : (
                            addon.price && <span className="gp-pill gp-pill--orange">{addon.price}</span>
                          )}
                        </div>
                        <p className="gp-small">{addon.description}</p>
                      </div>
                    </div>
                  ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="gp-section">
          <div className="gp-container">
            <div className="gp-cta gp-paws">
              <h2 className="gp-h2">
                Ready to Spoil Your <span className="gp-accent">Furry Friend?</span>
              </h2>
              <p className="gp-lead">
                Book a consultation today and let us create a personalized care
                plan for your beloved pet.
              </p>
              <div className="gp-row gp-row--center">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: "contact",
                      section: "contact-forms",
                    } as any)
                  }
                  className="gp-btn gp-btn--primary gp-btn--lg"
                >
                  Schedule Consultation
                  <ArrowRight className="gp-btn__arrow" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: "gallery", section: "gallery-top" } as any)
                  }
                  className="gp-btn gp-btn--ghost-light gp-btn--lg"
                >
                  View Our Facilities
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Service Details Modal */}
        <ServiceDetailsModal
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          service={
            selectedService
              ? {
                  id: selectedService.id || 0,
                  title: selectedService.title,
                  subtitle: selectedService.subtitle,
                  description: selectedService.description || "",
                  image_url:
                    selectedService.image_url || selectedService.image || "",
                  icon: selectedService.icon || "Shield",
                  old_price:
                    selectedService.old_price || selectedService.oldPrice || "",
                  price: selectedService.price,
                  features: Array.isArray(selectedService.features)
                    ? selectedService.features.map((f: any) => ({
                        feature_text:
                          typeof f === "string" ? f : f.feature_text,
                      }))
                    : [],
                }
              : null
          }
          onBookNow={() => {
            setIsDialogOpen(false);
            onNavigate({ page: "contact", section: "contact-forms" } as any);
          }}
          isMobile={isMobile}
        />
      </div>
    </>
  );
}
