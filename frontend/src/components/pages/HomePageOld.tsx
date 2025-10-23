import { useState, useEffect } from "react";
import { ArrowRight, Star, Users, Heart, Shield, Award, Clock, CreditCard, Calendar } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { PageType } from "../Router";
import { TestimonialsCarousel } from "../TestimonialsCarousel";
import { DealsPopup } from "../DealsPopup";

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

interface Stat {
  id: number
  stat_key: string
  label: string
  icon: string
  color: string
  gradient_from: string
  gradient_to: string
}

interface Service {
  id: number
  title: string
  subtitle: string
  description: string
  image_url: string
  icon: string
  old_price: string
  price: string
  display_order: number
  features?: Array<{ feature_text: string }>
}

interface Membership {
  id: number
  title: string
  price: string
  duration: string
  is_popular: boolean
  gradient_from: string
  gradient_to: string
  whatsapp_enabled: boolean
  display_order: number
  features?: Array<{ feature_text: string }>
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openServiceDialog = (service: Service) => {
    setSelectedService(service);
    setIsDialogOpen(true);
  };

  const services: Service[] = [
    {
      icon: Shield,
      title: "Bath & Brush",
      subtitle: "Essential grooming — quick & thorough",
      image: "https://images.unsplash.com/photo-1597603413826-cd1c06b05222?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBiYXRoJTIwZ3Jvb21pbmd8ZW58MXx8fHwxNzYwODA1NzU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      oldPrice: "₹999",
      price: "₹699",
      features: ["Bath With Shampoo", "Conditioning", "Blow Drying", "Basic Haircut"],
      description: "Our Bath & Brush service provides essential grooming to keep your pet clean, fresh, and comfortable. Includes professional shampooing, conditioning, thorough drying, and a basic haircut to maintain their coat."
    },
    {
      icon: Star,
      title: "Full Grooming",
      subtitle: "Complete salon-style grooming",
      image: "https://images.unsplash.com/photo-1730403257848-a38a393f1b60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBmdWxsJTIwZ3Jvb21pbmclMjBzYWxvbnxlbnwxfHx8fDE3NjA4MDU3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      oldPrice: "₹1499",
      price: "₹999",
      features: ["Bath With Shampoo & Conditioner", "Full Body Haircut", "Hygiene Haircut", "Nail Trimming"],
      description: "Experience our comprehensive Full Grooming package that includes everything your pet needs for a complete makeover. From luxurious bath and conditioning to professional full-body haircut, hygiene trimming, and nail care."
    },
    {
      icon: Users,
      title: "Hair Cut",
      subtitle: "Simple haircut & tidy-up",
      image: "https://images.unsplash.com/photo-1590503347339-ccd768ad83d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBoYWlyY3V0JTIwdHJpbW1pbmd8ZW58MXx8fHwxNzYwODA1NzU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      oldPrice: "₹999",
      price: "₹799",
      features: ["Dog Hair Cut", "Nail Clipping", "Ear Cleaning", "Face & Paws Haircut"],
      description: "Quick and professional haircut service that keeps your pet looking neat and tidy. Includes precision cutting, nail clipping, ear cleaning, and detailed attention to face and paw grooming."
    },
    {
      icon: Heart,
      title: "Pet Park",
      subtitle: "Safe outdoor play area",
      image: "https://images.unsplash.com/photo-1681541017597-ebc9051f8b28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBwYXJrJTIwcGxheWluZ3xlbnwxfHx8fDE3NjA4MDU3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      oldPrice: "₹699",
      price: "₹499",
      features: ["Supervised Play", "Secure Fenced Area", "Refreshments"],
      description: "Let your pet enjoy our secure, supervised outdoor play area. Perfect for exercise, socialization, and fun in a safe environment with trained staff supervision and complimentary refreshments."
    },
    {
      icon: Clock,
      title: "Night Stay",
      subtitle: "Comfortable overnight care",
      image: "https://images.unsplash.com/photo-1554745006-8b25b7aeb7cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBzbGVlcGluZyUyMGNvbWZvcnRhYmxlJTIwYmVkfGVufDF8fHx8MTc2MDgwNTc1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      oldPrice: "₹999",
      price: "₹799",
      features: ["Cozy Bedding", "Daily Walks", "Photo Updates"],
      description: "Comfortable overnight boarding with cozy bedding and personalized care. Your pet will enjoy evening walks, comfortable sleeping arrangements, and you'll receive regular photo updates for peace of mind."
    },
    {
      icon: Award,
      title: "Day Care",
      subtitle: "Long-term care in a home-like setting",
      image: "https://images.unsplash.com/photo-1743763959056-41bbb557272d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBib2FyZGluZyUyMGNhcmV8ZW58MXx8fHwxNzYwODA1NzU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      oldPrice: "₹1299",
      price: "₹899",
      features: ["Personalized Routines", "Daily Exercise", "Comfortable Stays"],
      description: "Professional day care services providing a home-like environment for your pet. Includes personalized daily routines, regular exercise, play time, and comfortable resting areas with loving care throughout the day."
    }
  ];

  const memberships = [
    {
      title: "Monthly Plan",
      price: "₹10,000",
      duration: "1 Month",
      features: [
        "4 Full Grooming Sessions",
        "8 Park Visits",
        "Daily Updates",
        "Priority Booking",
        "10% Discount on Add-ons"
      ],
      gradient: "from-violet-500 to-purple-500",
      popular: false
    },
    {
      title: "Quarterly Plan",
      price: "₹20,000",
      duration: "3 Months",
      features: [
        "12 Full Grooming Sessions",
        "Unlimited Park Visits",
        "Daily Photo/Video Updates",
        "Priority Booking",
        "15% Discount on Add-ons",
        "Free Health Check"
      ],
      gradient: "from-cyan-500 to-blue-500",
      popular: true
    },
    {
      title: "Half-Yearly Plan",
      price: "₹35,000",
      duration: "6 Months",
      features: [
        "24 Full Grooming Sessions",
        "Unlimited Park Visits",
        "24/7 Photo/Video Access",
        "VIP Priority Booking",
        "20% Discount on All Services",
        "Free Monthly Health Check",
        "Complimentary Training Sessions"
      ],
      gradient: "from-pink-500 to-rose-500",
      popular: false
    },
    {
      title: "Boarding Special",
      price: "₹1,500/day",
      duration: "Flexible",
      features: [
        "24/7 Supervision",
        "Climate Controlled Room",
        "3 Meals + Snacks",
        "Daily Exercise",
        "Photo Updates",
        "Emergency Vet Access"
      ],
      gradient: "from-orange-500 to-amber-500",
      popular: false
    }
  ];

  const getWhatsAppLink = (membership: typeof memberships[0]) => {
    const phoneNumber = "918265838679";
    const message = encodeURIComponent(
      `Hi! 👋 I'm interested in the ${membership.title} at ${membership.price}.\n\nCan you provide more details about this membership?\n\n🐾 Thank you!`
    );
    return `https://wa.me/${phoneNumber}?text=${message}`;
  };

  return (
    <div className="min-h-screen">
      {/* Deals Popup */}
      <DealsPopup onNavigate={onNavigate} />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-background to-background"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              {/* Floating Badge */}
              <div className="inline-flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-primary/20 shadow-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm font-medium bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  #1 Premium Pet Care
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                <span className="block text-foreground">Where</span>
                <span className="block bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
                  Love Meets
                </span>
                <span className="block text-foreground">Excellence</span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed">
                Experience the future of pet care with our premium boarding, daycare, and wellness services. 
                Your furry family deserves nothing less than extraordinary.
              </p>

              {/* Stats Unified Tile */}
              <div className="flex justify-center lg:justify-start mt-[0px] mr-[0px] mb-[48px] ml-[0px]">
                <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-3xl p-1 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 w-full max-w-lg h-[350px]">
                  <div className="grid grid-cols-2 gap-0 h-full">
                    {/* Top-Left Stat */}
                    <div className="flex flex-col items-center justify-center p-4 lg:p-5 border-r border-b border-border/30 rounded-tl-3xl group/stat">
                      <div className="mb-2">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center group-hover/stat:scale-110 transition-transform duration-300 shadow-lg">
                          <Heart className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                        </div>
                      </div>
                      <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1 tracking-tight">500+</div>
                      <div className="text-xs font-medium text-muted-foreground text-center">Pets Served</div>
                    </div>
                    
                    {/* Top-Right Stat */}
                    <div className="flex flex-col items-center justify-center p-4 lg:p-5 border-b border-border/30 rounded-tr-3xl group/stat">
                      <div className="mb-2">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-yellow-500 to-amber-500 rounded-2xl flex items-center justify-center group-hover/stat:scale-110 transition-transform duration-300 shadow-lg">
                          <Star className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                        </div>
                      </div>
                      <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1 tracking-tight">97%</div>
                      <div className="text-xs font-medium text-muted-foreground text-center">Client Retention</div>
                    </div>
                    
                    {/* Bottom-Left Stat */}
                    <div className="flex flex-col items-center justify-center p-4 lg:p-5 border-r border-border/30 rounded-bl-3xl group/stat">
                      <div className="mb-2">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover/stat:scale-110 transition-transform duration-300 shadow-lg">
                          <Shield className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                        </div>
                      </div>
                      <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1 tracking-tight">24/7</div>
                      <div className="text-xs font-medium text-muted-foreground text-center">Emergency Care</div>
                    </div>
                    
                    {/* Bottom-Right Stat */}
                    <div className="flex flex-col items-center justify-center p-4 lg:p-5 rounded-br-3xl group/stat">
                      <div className="mb-2">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl flex items-center justify-center group-hover/stat:scale-110 transition-transform duration-300 shadow-lg">
                          <Award className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                        </div>
                      </div>
                      <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1 tracking-tight">8+</div>
                      <div className="text-xs font-medium text-muted-foreground text-center">Years Experience</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={() => onNavigate("services")}
                  size="lg"
                  className="bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 group"
                >
                  Explore Services
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  onClick={() => onNavigate({ page: "contact", section: "contact-forms" } as any)}
                  variant="outline"
                  size="lg"
                  className="border-2 border-primary/30 hover:border-primary px-8 py-4 rounded-2xl backdrop-blur-sm transition-all duration-300"
                >
                  Schedule Visit
                </Button>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1695071319752-371dcee7bb97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMHBsYXlpbmd8ZW58MXx8fHwxNzU5NzY2OTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Happy Golden Retriever"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                
                {/* Floating Cards */}
                <div className="absolute top-6 right-6 bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-primary/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Live Updates</div>
                      <div className="text-sm text-muted-foreground">Real-time care tracking</div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-primary/20">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Premium Safety</div>
                      <div className="text-sm text-muted-foreground">Licensed & insured</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Glow Effects */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-br from-pink-500 to-violet-500 rounded-full opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Our Pet Care Services</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="bg-gradient-to-br from-purple-900/40 via-fuchsia-900/30 to-pink-900/40 backdrop-blur-sm border-fuchsia-500/30 hover:border-fuchsia-400/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-fuchsia-500/20 overflow-hidden">
                <div className="relative">
                  <div className="h-48 overflow-hidden rounded-t-lg">
                    <ImageWithFallback 
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                </div>
                <CardHeader className="text-center pb-3">
                  <CardTitle className="text-2xl text-foreground mb-1">{service.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{service.subtitle}</p>
                  <div className="flex items-center justify-center gap-2 mt-3">
                    <span className="text-sm text-muted-foreground line-through">{service.oldPrice}</span>
                    <div className="bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-1 rounded-full">
                      <span className="text-white">{service.price}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                        <span className="text-fuchsia-400 mt-0.5">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2 pt-2">
                    <Button 
                      variant="outline" 
                      className="flex-1 border-fuchsia-500/50 hover:bg-fuchsia-500/10 text-foreground"
                      onClick={() => openServiceDialog(service)}
                    >
                      Know More
                    </Button>
                    <Button className="flex-1 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white border-0">
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Membership
              <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent"> Plans</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the perfect plan for your pet and enjoy exclusive benefits with our membership packages.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {memberships.map((membership, index) => (
              <Card 
                key={index} 
                className={`relative overflow-hidden bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl ${
                  membership.popular 
                    ? 'border-primary shadow-xl scale-105' 
                    : 'border-primary/20 hover:border-primary/40'
                }`}
              >
                {membership.popular && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                )}
                <CardHeader className="text-center pb-4">
                  {membership.popular && (
                    <div className="absolute top-4 right-4">
                      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs px-3 py-1 rounded-full">
                        Popular
                      </div>
                    </div>
                  )}
                  <div className={`w-16 h-16 bg-gradient-to-r ${membership.gradient} rounded-2xl mx-auto mb-4 flex items-center justify-center`}>
                    <CreditCard className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-foreground mb-2">{membership.title}</CardTitle>
                  <div className="text-4xl font-bold text-foreground mb-2">{membership.price}</div>
                  <p className="text-sm text-muted-foreground">{membership.duration}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {membership.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Star className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${
                      membership.popular
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600'
                        : `bg-gradient-to-r ${membership.gradient} hover:opacity-90`
                    } text-white rounded-xl`}
                    onClick={() => window.open(getWhatsAppLink(membership), '_blank')}
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              What Our
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent"> Clients Say</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Don't just take our word for it - hear from pet parents who trust us with their furry family members.
            </p>
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-violet-900/20 to-cyan-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Ready to Give Your Pet the
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent"> Best Care?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Join thousands of happy pet parents who trust us with their furry family members.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => onNavigate({ page: "contact", section: "contact-forms" } as any)}
              size="lg"
              className="bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl"
            >
              Book Your Visit
            </Button>
            <Button
              onClick={() => onNavigate({ page: "testimonials", section: "reviews-top" } as any)}
              variant="outline"
              size="lg"
              className="border-2 border-primary/30 hover:border-primary px-8 py-4 rounded-2xl backdrop-blur-sm"
            >
              Read Reviews
            </Button>
          </div>
        </div>
      </section>

      {/* Service Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[95vw]! max-w-none! h-auto max-h-[70vh] overflow-y-auto p-4 sm:p-5 md:p-6 flex flex-col">
          <style>{`
            [data-slot="dialog-content"] [data-slot="dialog-close"] {
              top: 1rem;
              right: 1rem;
            }
          `}</style>
          {selectedService && (
            <>
              <DialogHeader className="gap-1 sm:gap-2 pr-8">
                <DialogTitle className="text-base sm:text-lg md:text-xl flex items-center gap-1.5 sm:gap-2">
                  <selectedService.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary shrink-0" />
                  <span className="line-clamp-2">{selectedService.title}</span>
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm">
                  {selectedService.subtitle}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-2.5 sm:space-y-3">
                <div className="relative h-36 sm:h-40 md:h-48 rounded-lg overflow-hidden">
                  <ImageWithFallback 
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="space-y-0.5">
                  <h4 className="font-semibold text-xs sm:text-sm text-foreground">About this service</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-tight">
                    {selectedService.description}
                  </p>
                </div>

                <div className="space-y-1">
                  <h4 className="font-semibold text-xs sm:text-sm text-foreground">What's included:</h4>
                  <ul className="space-y-0.5 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {selectedService.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 text-xs sm:text-sm text-muted-foreground">
                        <Star className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2.5 pt-2 border-t">
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-xs text-muted-foreground line-through">{selectedService.oldPrice}</p>
                    <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                      {selectedService.price}
                    </p>
                  </div>
                  <Button 
                    size="sm"
                    className="w-full sm:w-auto bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white rounded-md text-xs sm:text-sm px-4 py-2"
                    onClick={() => onNavigate("contact")}
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
