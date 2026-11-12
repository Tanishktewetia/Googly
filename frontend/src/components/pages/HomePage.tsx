import { useState, useEffect } from "react";
import {
  ArrowRight,
  Star,
  Users,
  Heart,
  Shield,
  Award,
  Clock,
  CreditCard,
  CheckCircle2,
  PawPrint,
} from "lucide-react";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { PageType } from "../Router";
import { TestimonialsCarousel } from "../TestimonialsCarousel";
import { DealsPopup } from "../DealsPopup";
import { ServiceDetailsModal } from "../ServiceDetailsModal";
import { useIsMobile } from "../ui/use-mobile";
import { Helmet } from "react-helmet";
const SEO_KEYWORDS = [
  "Googlypet",
  "Googly pet",
  "Googlypet grooming",
  "Googlypet pet grooming",
  "Googlypet Surajpur",
  "Googlypet Greater Noida",
  "Googlypet Noida",
  "Googlypet Dadri",
  "Googlypet Pari Chowk",
  "Googlypet dog grooming",
  "Googlypet cat grooming",
  "Googlypet pet salon",
  "Googlypet pet spa",
  "Best pet grooming in Greater Noida",
  "Best pet grooming in Noida",
  "Pet grooming Surajpur",
  "Pet grooming Greater Noida",
  "Pet grooming Noida",
  "Dog spa Greater Noida",
  "Cat grooming Greater Noida",
  "Mobile pet grooming Greater Noida",
  "Home pet grooming Surajpur",
  "Googlypet reviews",
  "Googlypet price list",
  "Googlypet contact number",
];

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

interface Stat {
  id: number;
  stat_key: string;
  label: string;
  icon: string;
  color: string;
  gradient_from: string;
  gradient_to: string;
}

interface Service {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image_url: string;
  icon: string;
  old_price: string;
  price: string;
  display_order: number;
  features?: Array<{ feature_text: string }>;
}

interface Membership {
  id: number;
  title: string;
  price: string;
  duration: string;
  is_popular: boolean;
  gradient_from: string;
  gradient_to: string;
  whatsapp_enabled: boolean;
  display_order: number;
  features?: Array<{ feature_text: string }>;
}

const API_URL = (import.meta as any).env?.VITE_API_URL ? `${(import.meta as any).env?.VITE_API_URL}/api/home-page` : "https://googlypet.onrender.com/api/home-page";

// Icon mapping
const iconMap: Record<string, any> = {
  Shield,
  Star,
  Users,
  Heart,
  Award,
  Clock,
};

const getIcon = (iconName: string) => iconMap[iconName] || Shield;

export function HomePage({ onNavigate }: HomePageProps) {
  const isMobile = useIsMobile();
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [stats, setStats] = useState<Stat[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, servicesRes, membershipsRes] = await Promise.all([
        fetch(`${API_URL}/stats`),
        fetch(`${API_URL}/services`),
        fetch(`${API_URL}/memberships`),
      ]);

      const statsData = await statsRes.json();
      const servicesData = await servicesRes.json();
      const membershipsData = await membershipsRes.json();

      if (statsData.success) setStats(statsData.data);
      if (servicesData.success) setServices(servicesData.data);
      if (membershipsData.success) setMemberships(membershipsData.data);
    } catch (error) {
      console.error("Error fetching home page data:", error);
    } finally {
      setLoading(false);
    }
  };

  const openServiceDialog = (service: Service) => {
    setSelectedService(service);
    setIsDialogOpen(true);
  };

  const getWhatsAppLink = (membership: Membership) => {
    const phoneNumber = "918265838679";
    const message = encodeURIComponent(
      `Hi! 👋 I'm interested in the ${membership.title} at ${membership.price}.\n\nCan you provide more details about this membership?\n\n🐾 Thank you!`
    );
    return `https://wa.me/${phoneNumber}?text=${message}`;
  };

  if (loading) {
    return (
      <div className="gp-loader" role="status" aria-label="Loading">
        <span className="gp-loader__paw">
          <PawPrint />
        </span>
      </div>
    );
  }

  const tints = ["", "gp-icon-tile--teal", "gp-icon-tile--sun", "gp-icon-tile--berry"];

  return (
    <>
      <Helmet>
        <title>Googly Pet | Premium Pet Care</title>
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href="https://www.googlypet.in/" />
        <meta
          name="description"
          content="Googly Pet – premium pet grooming and care in Surajpur, Greater Noida and Noida. Luxury spa, professional groomers, and home/mobile grooming."
        />
        <meta name="keywords" content={SEO_KEYWORDS.join(", ")} />
      </Helmet>
      <div>
        {/* Deals Popup */}
        <DealsPopup onNavigate={onNavigate} />

        {/* Hero Section */}
        <section className="gp-hero">
          <div className="gp-container">
            <div className="gp-hero__grid">
              {/* Left Content */}
              <div className="gp-hero__copy">
                <span className="gp-eyebrow gp-reveal">
                  <Star style={{ fill: "currentColor" }} />
                  #1 Premium Pet Care
                </span>

                <h1 className="gp-display gp-reveal gp-reveal--2">
                  Where <span className="gp-scribble">Love Meets</span> Excellence
                </h1>

                <p className="gp-lead gp-reveal gp-reveal--3">
                  Experience the future of pet care with our premium boarding,
                  daycare, and wellness services. Your furry family deserves
                  nothing less than extraordinary.
                </p>

                {/* CTA Buttons */}
                <div className="gp-row gp-reveal gp-reveal--4" style={{ gap: 14 }}>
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
                    Schedule Visit
                    <ArrowRight className="gp-btn__arrow" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("services")}
                    className="gp-btn gp-btn--outline gp-btn--lg"
                  >
                    Explore Services
                  </button>
                </div>
              </div>

              {/* Right Content - Hero Image */}
              <div className="gp-hero__media gp-reveal gp-reveal--2">
                <div className="gp-hero__blob" aria-hidden="true" />
                <div className="gp-hero__frame">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1695071319752-371dcee7bb97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMHBsYXlpbmd8ZW58MXx8fHwxNzU5NzY2OTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Happy Golden Retriever"
                  />
                </div>

                {/* Floating Cards */}
                <div className="gp-float gp-float--tl">
                  <span className="gp-icon-tile gp-icon-tile--sm gp-icon-tile--leaf">
                    <Heart />
                  </span>
                  <div>
                    <div className="gp-float__title">Live Updates</div>
                    <div className="gp-float__sub">Real-time care tracking</div>
                  </div>
                </div>

                <div className="gp-float gp-float--br">
                  <span className="gp-icon-tile gp-icon-tile--sm gp-icon-tile--teal">
                    <Shield />
                  </span>
                  <div>
                    <div className="gp-float__title">Premium Safety</div>
                    <div className="gp-float__sub">Licensed &amp; insured</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats (managed from the admin panel) */}
            {stats.length > 0 && (
              <div className="gp-stats gp-reveal gp-reveal--4" style={{ marginTop: 64 }}>
                {stats.map((stat, index) => {
                  const IconComponent = getIcon(stat.icon);
                  return (
                    <div key={stat.id} className="gp-stat">
                      <span
                        className={`gp-icon-tile ${tints[index % tints.length]}`}
                        style={
                          stat.gradient_from && stat.gradient_to
                            ? {
                                backgroundImage: `linear-gradient(to bottom right, var(--color-${stat.gradient_from}), var(--color-${stat.gradient_to}))`,
                                color: "#fff",
                              }
                            : undefined
                        }
                      >
                        <IconComponent />
                      </span>
                      <div>
                        <div className="gp-stat__value">{stat.label.split("+")[0]}+</div>
                        <div className="gp-stat__label">{stat.label.split("+")[1]?.trim() || ""}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Services */}
        <section className="gp-section gp-section--white">
          <div className="gp-container">
            <div className="gp-section-head">
              <span className="gp-eyebrow">
                <PawPrint />
                Services
              </span>
              <h2 className="gp-h2">
                Our Pet Care <span className="gp-accent">Services</span>
              </h2>
            </div>

            <div className="gp-grid gp-grid--3">
              {services.map((service) => (
                <article key={service.id} className="gp-card gp-card--hover gp-service">
                  <div className="gp-service__media">
                    <ImageWithFallback src={service.image_url} alt={service.title} />
                    <div className="gp-service__price-tag">
                      <span className="gp-price">{service.price}</span>
                      {service.old_price && <span className="gp-price-old">{service.old_price}</span>}
                    </div>
                  </div>
                  <div className="gp-service__body">
                    <div className="gp-service__title">
                      <h3 className="gp-h4" style={{ fontSize: "1.3rem" }}>{service.title}</h3>
                      <p className="gp-small">{service.subtitle}</p>
                    </div>
                    {service.features && service.features.length > 0 && (
                      <ul className="gp-check-list">
                        {service.features.map((feature, idx) => (
                          <li key={idx}>
                            <CheckCircle2 />
                            <span>{feature.feature_text}</span>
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

        {/* Membership Plans Section */}
        <section className="gp-section">
          <div className="gp-container">
            <div className="gp-section-head">
              <span className="gp-eyebrow gp-eyebrow--teal">
                <CreditCard />
                Memberships
              </span>
              <h2 className="gp-h2">
                Membership <span className="gp-accent">Plans</span>
              </h2>
              <p className="gp-lead">
                Choose the perfect plan for your pet and enjoy exclusive
                benefits with our membership packages.
              </p>
            </div>

            <div className="gp-grid gp-grid--4" style={{ alignItems: "stretch" }}>
              {memberships.map((membership) => (
                <div
                  key={membership.id}
                  className={`gp-card gp-card--hover gp-plan ${membership.is_popular ? "gp-plan--popular" : ""}`}
                >
                  <div className="gp-plan__head">
                    <span
                      className="gp-plan__swatch"
                      style={
                        membership.gradient_from && membership.gradient_to
                          ? {
                              backgroundImage: `linear-gradient(135deg, var(--color-${membership.gradient_from}), var(--color-${membership.gradient_to}))`,
                            }
                          : undefined
                      }
                    >
                      <CreditCard />
                    </span>
                    {membership.is_popular && (
                      <span className="gp-pill gp-pill--sun">
                        <Star style={{ fill: "currentColor" }} />
                        Popular
                      </span>
                    )}
                  </div>
                  <div className="gp-stack" style={{ gap: 10 }}>
                    <h3 className="gp-h4">{membership.title}</h3>
                    <div className="gp-plan__price">{membership.price}</div>
                    <p className="gp-small">{membership.duration}</p>
                  </div>
                  <div className="gp-plan__divider" />
                  <ul className="gp-check-list">
                    {membership.features?.map((feature, idx) => (
                      <li key={idx}>
                        <CheckCircle2 />
                        <span>{feature.feature_text}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`gp-btn gp-btn--block ${membership.is_popular ? "gp-btn--primary" : "gp-btn--dark"}`}
                    onClick={() =>
                      window.open(getWhatsAppLink(membership), "_blank")
                    }
                  >
                    Book Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Carousel */}
        <section className="gp-section gp-section--tint">
          <div className="gp-container">
            <div className="gp-section-head">
              <span className="gp-eyebrow">
                <Star style={{ fill: "currentColor" }} />
                Reviews
              </span>
              <h2 className="gp-h2">
                What Our <span className="gp-accent">Clients Say</span>
              </h2>
              <p className="gp-lead">
                Don't just take our word for it - hear from pet parents who
                trust us with their furry family members.
              </p>
            </div>

            <TestimonialsCarousel />
          </div>
        </section>

        {/* CTA Section */}
        <section className="gp-section">
          <div className="gp-container">
            <div className="gp-cta gp-paws">
              <h2 className="gp-h2">
                Ready to Give Your Pet the <span className="gp-accent">Best Care?</span>
              </h2>
              <p className="gp-lead">
                Join thousands of happy pet parents who trust us with their furry
                family members.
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
                  Book Your Visit
                  <ArrowRight className="gp-btn__arrow" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: "testimonials",
                      section: "reviews-top",
                    } as any)
                  }
                  className="gp-btn gp-btn--ghost-light gp-btn--lg"
                >
                  Read Reviews
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Service Details Modal */}
        <ServiceDetailsModal
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          service={selectedService}
          onBookNow={() =>
            onNavigate({ page: "contact", section: "contact-forms" } as any)
          }
          isMobile={isMobile}
        />
      </div>
    </>
  );
}
