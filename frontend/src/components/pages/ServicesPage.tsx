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
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Skeleton } from "../ui/skeleton";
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
      <div
        className="min-h-screen pt-8 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"
        data-section="services-top"
      >
        {/* Hero Section */}
        <section className="py-32 relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-purple-900/40 to-slate-900/50"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.2),transparent_50%)]"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Badge */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm rounded-full px-6 py-3 border border-purple-500/30">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-purple-300">
                  Professional Pet Care
                </span>
              </div>
            </div>

            {/* Main Title */}
            <div className="text-center mb-16">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white mb-8 leading-tight px-2 sm:px-4">
                Comprehensive
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent block">
                  Pet Care Services
                </span>
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed px-2 sm:px-4">
                From luxury boarding and professional grooming to specialized
                veterinary care, we provide comprehensive services designed to
                keep your furry family members happy, healthy, and loved.
              </p>
            </div>

            {/* Statistics Section */}
            <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {statsLoading
                ? // Skeleton loaders for stats
                  [1, 2, 3, 4].map((i) => (
                    <div key={i} className="text-center">
                      <div className="flex justify-center mb-6">
                        <Skeleton className="w-16 h-16 rounded-2xl" />
                      </div>
                      <div className="space-y-2">
                        <Skeleton className="h-10 w-20 mx-auto" />
                        <Skeleton className="h-6 w-32 mx-auto" />
                      </div>
                    </div>
                  ))
                : stats.length > 0
                ? // Display stats from database
                  stats.map((stat, index) => (
                    <div key={stat.id || index} className="text-center group">
                      {/* Icon Container */}
                      <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm rounded-2xl border border-white/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg shadow-black/20">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                          <Home className="w-5 h-5 text-white" />
                        </div>
                      </div>

                      {/* Statistics */}
                      <div className="space-y-2">
                        <div className="text-4xl md:text-5xl font-bold text-white">
                          {stat.stat_value}
                        </div>
                        <div className="text-lg text-slate-400 font-medium">
                          {stat.stat_label}
                        </div>
                      </div>
                    </div>
                  ))
                : // Fallback hardcoded stats if no database stats
                  [
                    {
                      icon: Home,
                      number: "8+",
                      label: "Service Categories",
                      bg: "from-blue-500/20 to-cyan-500/20",
                      iconBg: "from-blue-500 to-cyan-500",
                    },
                    {
                      icon: Users,
                      number: "500+",
                      label: "Pets Cared For",
                      bg: "from-purple-500/20 to-blue-500/20",
                      iconBg: "from-purple-500 to-blue-500",
                    },
                    {
                      icon: Award,
                      number: "15+",
                      label: "Certified Staff",
                      bg: "from-cyan-500/20 to-blue-500/20",
                      iconBg: "from-cyan-500 to-blue-500",
                    },
                    {
                      icon: Shield,
                      number: "24/7",
                      label: "Emergency Care",
                      bg: "from-blue-500/20 to-purple-500/20",
                      iconBg: "from-blue-500 to-purple-500",
                    },
                  ].map((stat, index) => (
                    <div key={index} className="text-center group">
                      {/* Icon Container */}
                      <div
                        className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${stat.bg} backdrop-blur-sm rounded-2xl border border-white/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg shadow-black/20`}
                      >
                        <div
                          className={`w-10 h-10 bg-gradient-to-br ${stat.iconBg} rounded-xl flex items-center justify-center`}
                        >
                          <stat.icon className="w-5 h-5 text-white" />
                        </div>
                      </div>

                      {/* Statistics */}
                      <div className="space-y-2">
                        <div className="text-4xl md:text-5xl font-bold text-white">
                          {stat.number}
                        </div>
                        <div className="text-lg text-slate-400 font-medium">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  ))}
            </div>
          </div>
        </section>

        {/* Service Tiles Section */}
        <section className="py-24 bg-card/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  Choose Your Care Package
                </span>
              </h2>
            </div>

            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((index) => (
                  <Card
                    key={index}
                    className="bg-gradient-to-br from-purple-900/40 via-fuchsia-900/30 to-pink-900/40 backdrop-blur-sm border-fuchsia-500/30 overflow-hidden"
                  >
                    <div className="relative">
                      <Skeleton className="h-48 w-full rounded-t-lg" />
                    </div>
                    <CardHeader className="text-center pb-3">
                      <Skeleton className="h-6 w-3/4 mx-auto mb-2" />
                      <Skeleton className="h-4 w-2/3 mx-auto mb-3" />
                      <div className="flex items-center justify-center gap-2">
                        <Skeleton className="h-4 w-12" />
                        <Skeleton className="h-6 w-20 rounded-full" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        {[1, 2, 3, 4].map((item) => (
                          <div key={item} className="flex items-center gap-2">
                            <Skeleton className="h-4 w-4 rounded" />
                            <Skeleton className="h-4 flex-1" />
                          </div>
                        ))}
                      </div>
                      <Skeleton className="h-10 w-full rounded-lg" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service) => {
                  const ServiceIcon = getIcon(service.icon);
                  return (
                    <Card
                      key={service.id}
                      className="bg-gradient-to-br from-purple-900/40 via-fuchsia-900/30 to-pink-900/40 backdrop-blur-sm border-fuchsia-500/30 hover:border-fuchsia-400/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-fuchsia-500/20 overflow-hidden"
                    >
                      <div className="relative">
                        <div className="h-48 overflow-hidden rounded-t-lg">
                          <ImageWithFallback
                            src={service.image_url}
                            alt={service.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                      </div>
                      <CardHeader className="text-center pb-3">
                        <CardTitle className="text-2xl text-foreground mb-1">
                          {service.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {service.subtitle}
                        </p>
                        <div className="flex items-center justify-center gap-2 mt-3">
                          <span className="text-sm text-muted-foreground line-through">
                            {service.old_price}
                          </span>
                          <div className="bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-1 rounded-full">
                            <span className="text-white">{service.price}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <ul className="space-y-2 text-sm">
                          {service.features?.map((feature, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-muted-foreground"
                            >
                              <span className="text-fuchsia-400 mt-0.5">✓</span>
                              <span>{feature.feature_text}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-col md:flex-row gap-2 pt-2 md:gap-3">
                          <Button
                            variant="outline"
                            className="md:w-2/5 border-fuchsia-500/50 hover:bg-fuchsia-500/10 text-foreground transition-all"
                            onClick={() => openServiceDialog(service)}
                          >
                            Know More
                          </Button>
                          <Button
                            onClick={() =>
                              onNavigate({
                                page: "contact",
                                section: "contact-forms",
                              } as any)
                            }
                            className="md:w-3/5 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white border-0 transition-all"
                          >
                            Book Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Luxury Day Boarding Section */}
        <section className="py-20 bg-card/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {specialServicesLoading ? (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="p-8 lg:p-12 order-2 lg:order-1 space-y-4">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <div className="grid md:grid-cols-2 gap-3 mt-6">
                      {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-5 w-full" />
                      ))}
                    </div>
                    <Skeleton className="h-10 w-40 mt-4" />
                  </div>
                  <div className="relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2">
                    <Skeleton className="w-full h-full" />
                  </div>
                </div>
              </Card>
            ) : specialServices.length > 0 ? (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Content */}
                  <div className="p-8 lg:p-12 order-2 lg:order-1">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-3xl font-bold text-foreground">
                        {specialServices[0]?.title}
                      </h3>
                      <Star className="w-6 h-6 text-yellow-500 fill-current" />
                    </div>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {specialServices[0]?.description}
                    </p>

                    {/* Features */}
                    <div className="grid md:grid-cols-2 gap-3 mb-8">
                      {specialServices[0]?.features
                        ?.slice(0, 4)
                        .map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center gap-2"
                          >
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                    </div>

                    <Button
                      onClick={() =>
                        onNavigate({
                          page: "contact",
                          section: "contact-forms",
                        } as any)
                      }
                      className={`bg-gradient-to-r ${luxuryDayBoarding.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`}
                    >
                      Book Service
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>

                  {/* Image */}
                  <div className="relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2">
                    <ImageWithFallback
                      src={specialServices[0]?.image_url}
                      alt={specialServices[0]?.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    <div className="absolute top-6 right-6">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${luxuryDayBoarding.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <luxuryDayBoarding.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-6 left-6">
                      <Badge
                        className={`bg-gradient-to-r ${luxuryDayBoarding.gradient} text-white border-0`}
                      >
                        {specialServices[0]?.price_range}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Content */}
                  <div className="p-8 lg:p-12 order-2 lg:order-1">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-3xl font-bold text-foreground">
                        {luxuryDayBoarding.title}
                      </h3>
                      <Star className="w-6 h-6 text-yellow-500 fill-current" />
                    </div>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {luxuryDayBoarding.description}
                    </p>

                    {/* Features */}
                    <div className="grid md:grid-cols-2 gap-3 mb-8">
                      {luxuryDayBoarding.features.map(
                        (feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center gap-2"
                          >
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {feature}
                            </span>
                          </div>
                        )
                      )}
                    </div>

                    <Button
                      onClick={() =>
                        onNavigate({
                          page: "contact",
                          section: "contact-forms",
                        } as any)
                      }
                      className={`bg-gradient-to-r ${luxuryDayBoarding.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`}
                    >
                      Book Luxury Boarding
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>

                  {/* Image */}
                  <div className="relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2">
                    <ImageWithFallback
                      src={luxuryDayBoarding.image}
                      alt={luxuryDayBoarding.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    <div className="absolute top-6 right-6">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${luxuryDayBoarding.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <luxuryDayBoarding.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-6 left-6">
                      <Badge
                        className={`bg-gradient-to-r ${luxuryDayBoarding.gradient} text-white border-0`}
                      >
                        {luxuryDayBoarding.pricing}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </section>

        {/* Adventurous Walk Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {specialServicesLoading ? (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-auto overflow-hidden order-1">
                    <Skeleton className="w-full h-full" />
                  </div>
                  <div className="p-8 lg:p-12 order-2 space-y-4">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <div className="grid md:grid-cols-2 gap-3 mt-6">
                      {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-5 w-full" />
                      ))}
                    </div>
                    <Skeleton className="h-10 w-40 mt-4" />
                  </div>
                </div>
              </Card>
            ) : specialServices.length > 1 ? (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-64 lg:h-auto overflow-hidden">
                    <ImageWithFallback
                      src={specialServices[1]?.image_url}
                      alt={specialServices[1]?.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    <div className="absolute top-6 left-6">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${adventurousWalk.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <adventurousWalk.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-6 right-6">
                      <Badge
                        className={`bg-gradient-to-r ${adventurousWalk.gradient} text-white border-0`}
                      >
                        {specialServices[1]?.price_range}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-3xl font-bold text-foreground">
                        {specialServices[1]?.title}
                      </h3>
                      <Star className="w-6 h-6 text-yellow-500 fill-current" />
                    </div>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {specialServices[1]?.description}
                    </p>

                    {/* Features */}
                    <div className="grid md:grid-cols-2 gap-3 mb-8">
                      {specialServices[1]?.features
                        ?.slice(0, 4)
                        .map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center gap-2"
                          >
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                    </div>

                    <Button
                      onClick={() =>
                        onNavigate({
                          page: "contact",
                          section: "contact-forms",
                        } as any)
                      }
                      className={`bg-gradient-to-r ${adventurousWalk.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`}
                    >
                      Book Adventure Walk
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-64 lg:h-auto overflow-hidden">
                    <ImageWithFallback
                      src={adventurousWalk.image}
                      alt={adventurousWalk.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    <div className="absolute top-6 left-6">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${adventurousWalk.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <adventurousWalk.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-6 right-6">
                      <Badge
                        className={`bg-gradient-to-r ${adventurousWalk.gradient} text-white border-0`}
                      >
                        {adventurousWalk.pricing}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-3xl font-bold text-foreground">
                        {adventurousWalk.title}
                      </h3>
                      <Star className="w-6 h-6 text-yellow-500 fill-current" />
                    </div>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {adventurousWalk.description}
                    </p>

                    {/* Features */}
                    <div className="grid md:grid-cols-2 gap-3 mb-8">
                      {adventurousWalk.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Button
                      onClick={() =>
                        onNavigate({
                          page: "contact",
                          section: "contact-forms",
                        } as any)
                      }
                      className={`bg-gradient-to-r ${adventurousWalk.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`}
                    >
                      Book Adventure Walk
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </section>

        {/* Playing Sessions Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {specialServicesLoading ? (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="p-8 lg:p-12 order-2 lg:order-1 space-y-4">
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <div className="grid md:grid-cols-2 gap-3 mt-6">
                      {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-5 w-full" />
                      ))}
                    </div>
                    <Skeleton className="h-10 w-40 mt-4" />
                  </div>
                  <div className="relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2">
                    <Skeleton className="w-full h-full" />
                  </div>
                </div>
              </Card>
            ) : specialServices.length > 2 ? (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Content */}
                  <div className="p-8 lg:p-12 order-2 lg:order-1">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-3xl font-bold text-foreground">
                        {specialServices[2]?.title}
                      </h3>
                      <Star className="w-6 h-6 text-yellow-500 fill-current" />
                    </div>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {specialServices[2]?.description}
                    </p>

                    {/* Features */}
                    <div className="grid md:grid-cols-2 gap-3 mb-8">
                      {specialServices[2]?.features
                        ?.slice(0, 4)
                        .map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center gap-2"
                          >
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                    </div>

                    <Button
                      onClick={() =>
                        onNavigate({
                          page: "contact",
                          section: "contact-forms",
                        } as any)
                      }
                      className={`bg-gradient-to-r ${playingSessions.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`}
                    >
                      Book Session
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>

                  {/* Image */}
                  <div className="relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2">
                    <ImageWithFallback
                      src={specialServices[2]?.image_url}
                      alt={specialServices[2]?.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    <div className="absolute top-6 right-6">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${playingSessions.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <playingSessions.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-6 left-6">
                      <Badge
                        className={`bg-gradient-to-r ${playingSessions.gradient} text-white border-0`}
                      >
                        {specialServices[2]?.price_range}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Content */}
                  <div className="p-8 lg:p-12 order-2 lg:order-1">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-3xl font-bold text-foreground">
                        {playingSessions.title}
                      </h3>
                      <Star className="w-6 h-6 text-yellow-500 fill-current" />
                    </div>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {playingSessions.description}
                    </p>

                    {/* Features */}
                    <div className="grid md:grid-cols-2 gap-3 mb-8">
                      {playingSessions.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Button
                      onClick={() =>
                        onNavigate({
                          page: "contact",
                          section: "contact-forms",
                        } as any)
                      }
                      className={`bg-gradient-to-r ${playingSessions.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`}
                    >
                      Book Playing Session
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>

                  {/* Image */}
                  <div className="relative h-64 lg:h-auto overflow-hidden order-1 lg:order-2">
                    <ImageWithFallback
                      src={playingSessions.image}
                      alt={playingSessions.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    <div className="absolute top-6 right-6">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${playingSessions.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <playingSessions.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-6 left-6">
                      <Badge
                        className={`bg-gradient-to-r ${playingSessions.gradient} text-white border-0`}
                      >
                        {playingSessions.pricing}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </section>

        {/* Pet Relocation Section */}
        <section className="py-20 bg-card/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {specialServicesLoading ? (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative h-64 lg:h-80 overflow-hidden order-1 lg:order-1">
                    <Skeleton className="w-full h-full" />
                  </div>
                  <div className="p-6 lg:p-8 order-2 lg:order-2 space-y-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Skeleton className="h-8 w-2/3" />
                      <Skeleton className="h-6 w-24" />
                    </div>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <div className="grid md:grid-cols-2 gap-3 mt-6">
                      {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-5 w-full" />
                      ))}
                    </div>
                    <Skeleton className="h-10 w-40 mt-4" />
                  </div>
                </div>
              </Card>
            ) : specialServices.length > 3 ? (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-64 lg:h-auto overflow-hidden order-1 lg:order-1">
                    <ImageWithFallback
                      src={specialServices[3]?.image_url}
                      alt={specialServices[3]?.title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    <div className="absolute top-6 left-6">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${petRelocation.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <petRelocation.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-6 right-6">
                      <Badge
                        className={`bg-gradient-to-r ${petRelocation.gradient} text-white border-0`}
                      >
                        {specialServices[3]?.price_range}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 lg:p-8 order-2 lg:order-2">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-3xl font-bold text-foreground">
                        {specialServices[3]?.title}
                      </h3>
                    </div>
                    <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                      {specialServices[3]?.description}
                    </p>

                    {/* Features */}
                    <div className="grid md:grid-cols-2 gap-3 mb-6">
                      {specialServices[3]?.features
                        ?.slice(0, 4)
                        .map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center gap-2"
                          >
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                    </div>

                    <Button
                      onClick={() =>
                        onNavigate({
                          page: "contact",
                          section: "contact-forms",
                        } as any)
                      }
                      className={`bg-gradient-to-r ${petRelocation.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg`}
                    >
                      Book Service
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-64 lg:h-80 overflow-hidden order-1 lg:order-1">
                    <ImageWithFallback
                      src={petRelocation.image}
                      alt={petRelocation.title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    <div className="absolute top-6 left-6">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${petRelocation.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <petRelocation.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-6 right-6">
                      <Badge className="bg-yellow-500/20 text-yellow-500 border border-yellow-500/30">
                        {petRelocation.pricing}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 lg:p-8 order-2 lg:order-2">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-3xl font-bold text-foreground">
                        {petRelocation.title}
                      </h3>
                      <Badge className="bg-yellow-500/20 text-yellow-500 border border-yellow-500/30">
                        Coming Soon
                      </Badge>
                    </div>
                    <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                      {petRelocation.description}
                    </p>

                    {/* Features */}
                    <div className="grid md:grid-cols-2 gap-3 mb-6">
                      {petRelocation.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Button
                      disabled
                      className={`bg-gradient-to-r ${petRelocation.gradient} hover:opacity-90 text-white px-6 py-3 rounded-xl shadow-lg opacity-60 cursor-not-allowed`}
                    >
                      Coming Soon
                      <Clock className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </section>

        {/* Add-On Services */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Premium
                <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
                  {" "}
                  Add-Ons
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Enhance your pet's experience with our premium add-on services.
              </p>
            </div>

            {addonsLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((index) => (
                  <Card
                    key={index}
                    className="bg-card/50 backdrop-blur-sm border-primary/20"
                  >
                    <CardHeader>
                      <Skeleton className="h-6 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-20" />
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : premiumAddons.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {premiumAddons.map((addon) => (
                  <Card
                    key={addon.id}
                    className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl group"
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg text-foreground group-hover:text-primary transition-colors">
                          {addon.title}
                        </CardTitle>
                        {addon.status === "coming-soon" ? (
                          <Badge
                            variant="secondary"
                            className="bg-yellow-500/20 text-yellow-500 border-yellow-500/30"
                          >
                            Coming Soon
                          </Badge>
                        ) : addon.status === "inactive" ? (
                          <Badge
                            variant="secondary"
                            className="bg-gray-500/20 text-gray-500 border-gray-500/30"
                          >
                            Inactive
                          </Badge>
                        ) : (
                          addon.price && (
                            <Badge
                              variant="secondary"
                              className="bg-primary/20 text-primary"
                            >
                              {addon.price}
                            </Badge>
                          )
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-muted-foreground">
                        {addon.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {addOnServices.map((addon, index) => (
                  <Card
                    key={index}
                    className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl group"
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg text-foreground group-hover:text-primary transition-colors">
                          {addon.name}
                        </CardTitle>
                        {addon.comingSoon ? (
                          <Badge
                            variant="secondary"
                            className="bg-yellow-500/20 text-yellow-500 border-yellow-500/30"
                          >
                            Coming Soon
                          </Badge>
                        ) : (
                          <Badge
                            variant="secondary"
                            className="bg-primary/20 text-primary"
                          >
                            {addon.price}
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-muted-foreground">
                        {addon.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Spoil Your
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}
                Furry Friend?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Book a consultation today and let us create a personalized care
              plan for your beloved pet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() =>
                  onNavigate({
                    page: "contact",
                    section: "contact-forms",
                  } as any)
                }
                size="lg"
                className="bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl"
              >
                Schedule Consultation
              </Button>
              <Button
                onClick={() =>
                  onNavigate({ page: "gallery", section: "gallery-top" } as any)
                }
                variant="outline"
                size="lg"
                className="border-2 border-primary/30 hover:border-primary px-8 py-4 rounded-2xl backdrop-blur-sm"
              >
                View Our Facilities
              </Button>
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
