import { useState, useRef, useEffect } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Calendar,
  Shield,
  Star,
  AlertCircle,
} from "lucide-react";
import { Helmet } from "react-helmet";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Skeleton } from "../ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { PageType } from "../Router";

interface ContactMethod {
  id: number;
  title: string;
  primary: string;
  secondary: string;
  tertiary: string;
  action: string;
  onClick?: () => void;
  gradient: string;
  icon: any;
}

interface Hour {
  id: number;
  day: string;
  hours: string;
  status: string;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

interface QuickFact {
  id: number;
  fact: string;
}

interface MapInfo {
  id: number;
  address: string;
  phone: string;
  hours: string;
}

interface ContactPageProps {
  onNavigate: (page: PageType) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const contactFormsRef = useRef<HTMLDivElement>(null);
  const [activeForm, setActiveForm] = useState("contact");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [contactMethods, setContactMethods] = useState<ContactMethod[]>([]);
  const [hours, setHours] = useState<Hour[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [quickFacts, setQuickFacts] = useState<QuickFact[]>([]);
  const [mapInfo, setMapInfo] = useState<MapInfo | null>(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dogName: "",
    dogBreed: "",
    dogAge: "",
    service: "",
    premiumAddons: "",
    message: "",
    preferredDate: "",
    preferredTime: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const isBookingForm = activeForm === "booking";
      const subject = isBookingForm
        ? `New booking request from ${formData.name} for ${
            formData.service || "service"
          }`
        : `New inquiry from ${formData.name}${
            formData.service ? ` about ${formData.service}` : ""
          }`;

      const message = isBookingForm
        ? `Booking Request Details:
        
Pet Information:
- Name: ${formData.dogName || "Not provided"}
- Breed: ${formData.dogBreed || "Not provided"}
- Age: ${formData.dogAge || "Not provided"}

Service Details:
- Service: ${formData.service || "Not specified"}
- Premium Add-ons: ${formData.premiumAddons || "None selected"}
- Preferred Date: ${formData.preferredDate || "Not specified"}
- Preferred Time: ${formData.preferredTime || "Not specified"}

Special Requests:
${formData.message || "None provided"}`
        : formData.message;

      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: formData.service,
        subject,
        message,
        submittedAt: new Date().toISOString(),
        formType: isBookingForm ? "booking" : "contact",
        additionalDetails: isBookingForm
          ? {
              dogName: formData.dogName,
              dogBreed: formData.dogBreed,
              dogAge: formData.dogAge,
              premiumAddons: formData.premiumAddons,
              preferredDate: formData.preferredDate,
              preferredTime: formData.preferredTime,
            }
          : undefined,
      };

      const API_URL = (import.meta as any).env?.VITE_API_URL || "https://googlypet.onrender.com";
      console.log(
        "📤 Sending form submission to " + API_URL + "/api/contact"
      );
      console.log("📦 Payload:", payload);

      const response = await fetch(
        `${API_URL}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      console.log("📊 Response status:", response.status);
      console.log("📊 Response ok:", response.ok);

      if (!response.ok) {
        const data = await response.json();
        console.error("❌ Error response:", data);
        throw new Error(data.message || "Failed to send message");
      }

      console.log("✅ Request successful!");
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        dogName: "",
        dogBreed: "",
        dogAge: "",
        service: "",
        premiumAddons: "",
        message: "",
        preferredDate: "",
        preferredTime: "",
      });

      // Reset form state after 4 seconds
      setTimeout(() => setIsSubmitted(false), 4000);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to send message";
      console.error("🔴 ERROR:", errorMessage, err);
      setError(errorMessage);
      setTimeout(() => setError(null), 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Fallback hardcoded data
  const fallbackContactMethods: ContactMethod[] = [
    {
      id: 1,
      icon: Phone,
      title: "Call Us",
      primary: "+91 8265838679",
      secondary: "Mon-Sun: 7AM - 7PM",
      tertiary: "24/7 Emergency Available",
      gradient: "from-blue-500 to-cyan-500",
      action: "Call Now",
      onClick: () => (window.location.href = "tel:+918265838679"),
    },
    {
      id: 2,
      icon: Mail,
      title: "Email Us",
      primary: "goooglypetboarding@gmail.com",
      secondary: "Quick Response",
      tertiary: "We reply within 24 hours",
      gradient: "from-violet-500 to-purple-500",
      action: "Send Email",
      onClick: () =>
        (window.location.href = "mailto:goooglypetboarding@gmail.com"),
    },
    {
      id: 3,
      icon: MapPin,
      title: "Visit Us",
      primary: "UPSIDC Site C, Surajpur",
      secondary: "Greater Noida, Tilpata Karanwas",
      tertiary: "Uttar Pradesh 201311",
      gradient: "from-pink-500 to-rose-500",
      action: "Get Directions",
      onClick: () =>
        window.open(
          "https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D",
          "_blank"
        ),
    },
  ];

  const fallbackHours: Hour[] = [
    {
      id: 1,
      day: "Monday - Friday",
      hours: "7:00 AM - 7:00 PM",
      status: "Open",
    },
    { id: 2, day: "Saturday", hours: "8:00 AM - 6:00 PM", status: "Open" },
    { id: 3, day: "Sunday", hours: "9:00 AM - 5:00 PM", status: "Open" },
    { id: 4, day: "Holidays", hours: "Limited Hours", status: "Call" },
  ];

  const fallbackFaqs: FAQ[] = [
    {
      id: 1,
      question: "What should I bring for my pet's first visit?",
      answer:
        "Please bring current vaccination records (rabies, DHPP, bordetella), any medications, your pet's favorite toy or blanket, and emergency contact information.",
    },
    {
      id: 2,
      question: "How do you handle pets with special dietary needs?",
      answer:
        "We create custom meal plans and can accommodate any dietary restrictions or special feeding schedules. Our staff is trained in nutrition management and medication administration.",
    },
    {
      id: 3,
      question: "What's your cancellation policy?",
      answer:
        "We require 24 hours notice for cancellations. Same-day cancellations may incur a fee unless it's an emergency situation.",
    },
    {
      id: 4,
      question: "Do you offer tours of the facility?",
      answer:
        "Absolutely! We encourage all new clients to tour our facility. Free tours are available during business hours, and we can schedule special appointments for your convenience.",
    },
    {
      id: 5,
      question: "What safety protocols do you have in place?",
      answer:
        "We maintain strict safety protocols including 24/7 monitoring, secure facility access, health screenings, emergency procedures, and certified staff training.",
    },
  ];

  const fallbackQuickFacts: QuickFact[] = [
    { id: 1, fact: "Licensed & insured facility" },
    { id: 2, fact: "Free initial consultation" },
    { id: 3, fact: "24/7 emergency support" },
    { id: 4, fact: "Real-time photo updates" },
    { id: 5, fact: "Certified staff members" },
    { id: 6, fact: "Free parking available" },
  ];

  // Fetch data from backend
  useEffect(() => {
    const fetchContactData = async () => {
      const API_URL = (import.meta as any).env?.VITE_API_URL || "https://googlypet.onrender.com";
      setDataLoading(true);
      try {
        // Fetch contact methods
        console.log("📡 Fetching contact methods...");
        const methodsRes = await fetch(
          `${API_URL}/api/contact/methods`
        );
        if (methodsRes.ok) {
          const responseData = await methodsRes.json();
          const methodsData = responseData.data || responseData;
          console.log("✅ Contact methods fetched:", methodsData);
          const methodsWithIcons = methodsData.map((method: any) => ({
            id: method.id,
            title: method.title,
            primary: method.primary_text,
            secondary: method.secondary_text,
            tertiary: method.tertiary_text,
            action: method.button_text,
            gradient: method.icon_color || "from-blue-500 to-cyan-500",
            icon: method.title.includes("Call")
              ? Phone
              : method.title.includes("Email")
              ? Mail
              : MapPin,
            onClick: method.title.includes("Call")
              ? () => (window.location.href = `tel:${method.primary_text}`)
              : method.title.includes("Email")
              ? () => (window.location.href = `mailto:${method.primary_text}`)
              : () =>
                  window.open(
                    method.button_link ||
                      "https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D",
                    "_blank"
                  ),
          }));
          setContactMethods(methodsWithIcons);
        } else {
          console.warn("Failed to fetch contact methods, using fallback");
          setContactMethods(fallbackContactMethods);
        }

        // Fetch hours
        console.log("📡 Fetching hours...");
        const hoursRes = await fetch(
          `${API_URL}/api/contact/hours`
        );
        if (hoursRes.ok) {
          const responseData = await hoursRes.json();
          const hoursData = responseData.data || responseData;
          console.log("✅ Hours fetched:", hoursData);
          // Map database format to component format
          const formattedHours = hoursData.map((hour: any) => ({
            id: hour.id,
            day: hour.day,
            hours: `${hour.opening_time} - ${hour.closing_time}`,
            status: hour.status,
          }));
          setHours(formattedHours);
        } else {
          console.warn("Failed to fetch hours, using fallback");
          setHours(fallbackHours);
        }

        // Fetch FAQs
        console.log("📡 Fetching FAQs...");
        const faqsRes = await fetch(
          `${API_URL}/api/contact/faq`
        );
        if (faqsRes.ok) {
          const responseData = await faqsRes.json();
          const faqsData = responseData.data || responseData;
          console.log("✅ FAQs fetched:", faqsData);
          setFaqs(faqsData);
        } else {
          console.warn("Failed to fetch FAQs, using fallback");
          setFaqs(fallbackFaqs);
        }

        // Fetch quick facts
        console.log("📡 Fetching quick facts...");
        const factsRes = await fetch(
          `${API_URL}/api/contact/quick-facts`
        );
        if (factsRes.ok) {
          const responseData = await factsRes.json();
          const factsData = responseData.data || responseData;
          console.log("✅ Quick facts fetched:", factsData);
          // Transform API response to match component interface
          const transformedFacts = factsData.map((f: any) => ({
            id: f.id,
            fact: f.fact_text || f.fact || "",
          }));
          setQuickFacts(transformedFacts);
        } else {
          console.warn("Failed to fetch quick facts, using fallback");
          setQuickFacts(fallbackQuickFacts);
        }

        // Fetch location info
        console.log("📡 Fetching location info...");
        const mapRes = await fetch(
          `${API_URL}/api/contact/location`
        );
        if (mapRes.ok) {
          const responseData = await mapRes.json();
          const mapData = responseData.data || responseData;
          console.log("✅ Location info fetched:", mapData);
          setMapInfo(mapData || null);
        } else {
          console.warn("Failed to fetch location info");
        }
      } catch (err) {
        console.error("❌ Failed to fetch contact data:", err);
        // Fall back to hardcoded data
        setContactMethods(fallbackContactMethods);
        setHours(fallbackHours);
        setFaqs(fallbackFaqs);
        setQuickFacts(fallbackQuickFacts);
      } finally {
        setDataLoading(false);
      }
    };

    fetchContactData();
  }, []);

  // Use fetched FAQs if available, otherwise use fallback
  const displayFaqs = faqs.length > 0 ? faqs : fallbackFaqs;
  const displayQuickFacts =
    quickFacts.length > 0 ? quickFacts : fallbackQuickFacts;

  return (
    <>
      <Helmet>
        <title>Contact Us | Googly Pet</title>
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href="https://www.googlypet.in/contact" />
        <meta
          name="description"
          content="Contact Googly Pet for inquiries, bookings, and support. Call, WhatsApp, email, or visit our premium pet care facility in Greater Noida."
        />
        <meta
          name="keywords"
          content="Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number"
        />
      </Helmet>
      <div className="min-h-screen pt-8 w-full overflow-x-hidden">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30 mb-6">
                <Phone className="w-4 h-4 mr-2" />
                Get in Touch
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                Let's Start Your Pet's
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent block">
                  Journey with Us
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Ready to give your furry friend the premium care they deserve?
                We're here to answer your questions and help you get started
                with our exceptional services.
              </p>
            </div>

            {/* Contact Methods Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {contactMethods.length === 0
                ? // Skeleton loaders
                  [1, 2, 3].map((index) => (
                    <Card
                      key={index}
                      className="bg-card/50 backdrop-blur-sm border-primary/20 text-center"
                    >
                      <CardHeader>
                        <Skeleton className="w-16 h-16 bg-accent rounded-2xl mx-auto mb-4" />
                        <Skeleton className="h-5 w-24 mx-auto" />
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Skeleton className="h-4 w-32 mx-auto" />
                        <Skeleton className="h-3 w-28 mx-auto" />
                        <Skeleton className="h-3 w-24 mx-auto" />
                        <Skeleton className="h-8 w-full mt-3 rounded" />
                      </CardContent>
                    </Card>
                  ))
                : // Actual contact methods
                  contactMethods.map((method, index) => (
                    <Card
                      key={index}
                      className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-2xl group text-center"
                    >
                      <CardHeader>
                        <div
                          className={`w-16 h-16 bg-gradient-to-br ${method.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                        >
                          <method.icon className="w-8 h-8 text-white" />
                        </div>
                        <CardTitle className="text-lg text-foreground">
                          {method.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="font-semibold text-foreground text-sm break-words">
                          {method.primary}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {method.secondary}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {method.tertiary}
                        </div>
                        <Button
                          onClick={method.onClick}
                          variant="outline"
                          size="sm"
                          className="w-full mt-3 border-primary/30 hover:border-primary"
                        >
                          {method.action}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
            </div>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="py-20" data-section="contact-forms">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
              {/* Contact Forms */}
              <div className="lg:col-span-2" ref={contactFormsRef}>
                <Tabs
                  value={activeForm}
                  onValueChange={setActiveForm}
                  className="w-full"
                >
                  <TabsList className="inline-flex w-full sm:w-auto gap-0.5 sm:gap-1 bg-card/50 backdrop-blur-sm border border-primary/20 rounded-full p-1 mb-3 sm:mb-6">
                    <TabsTrigger
                      value="contact"
                      className="h-7 sm:h-8 px-1.5 sm:px-3 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white transition-all duration-300 text-[10px] sm:text-xs md:text-sm"
                    >
                      <MessageSquare className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" />
                      <span className="hidden xs:inline">General</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="booking"
                      className="h-7 sm:h-8 px-1.5 sm:px-3 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-violet-500 data-[state=active]:text-white transition-all duration-300 text-[10px] sm:text-xs md:text-sm"
                    >
                      <Calendar className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" />
                      <span className="hidden xs:inline">Booking</span>
                    </TabsTrigger>
                    <TabsTrigger
                      value="emergency"
                      className="h-7 sm:h-8 px-1.5 sm:px-3 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-orange-500 data-[state=active]:text-white transition-all duration-300 text-[10px] sm:text-xs md:text-sm"
                    >
                      <Shield className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" />
                      <span className="hidden xs:inline">Emergency</span>
                    </TabsTrigger>
                  </TabsList>

                  {/* General Contact Form */}
                  <TabsContent value="contact">
                    <Card className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl min-h-[350px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[600px]">
                      <CardHeader className="pb-3 sm:pb-4 md:pb-6 lg:pb-8">
                        <CardTitle className="text-base sm:text-lg md:text-xl lg:text-2xl text-foreground">
                          Contact Us
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm md:text-base mt-2 sm:mt-3 md:mt-4">
                          Fill out the form below and we'll get back to you
                          within 2 hours.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="px-3 sm:px-4 md:px-6">
                        <div>
                          {error && (
                            <div className="mb-4 sm:mb-6 p-2 sm:p-4 bg-red-50/50 border border-red-200 rounded-lg backdrop-blur-sm">
                              <p className="text-red-600 text-xs sm:text-sm">
                                {error}
                              </p>
                            </div>
                          )}
                          {isSubmitted ? (
                            <div className="text-center py-6 sm:py-8 md:py-12">
                              <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-green-500 mx-auto mb-2 sm:mb-3 md:mb-4" />
                              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-foreground mb-1 sm:mb-2">
                                Thank You!
                              </h3>
                              <p className="text-xs sm:text-sm md:text-base text-muted-foreground">
                                Your message has been sent successfully.
                              </p>
                            </div>
                          ) : (
                            <form
                              onSubmit={handleSubmit}
                              className="space-y-4 sm:space-y-5 md:space-y-7 lg:space-y-9"
                            >
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 md:gap-7">
                                <div>
                                  <Label
                                    htmlFor="name"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Your Name *
                                  </Label>
                                  <Input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    required
                                    className="mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm"
                                  />
                                </div>
                                <div>
                                  <Label
                                    htmlFor="email"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Email Address *
                                  </Label>
                                  <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    required
                                    className="mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 md:gap-7">
                                <div>
                                  <Label
                                    htmlFor="phone"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Phone Number
                                  </Label>
                                  <Input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="(555) 123-4567"
                                    className="mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm"
                                  />
                                </div>
                                <div>
                                  <Label
                                    htmlFor="dogName"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Pet's Name
                                  </Label>
                                  <Input
                                    id="dogName"
                                    name="dogName"
                                    value={formData.dogName}
                                    onChange={handleChange}
                                    placeholder="Max"
                                    className="mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm"
                                  />
                                </div>
                              </div>

                              <div>
                                <Label
                                  htmlFor="message"
                                  className="text-xs sm:text-sm md:text-base"
                                >
                                  Message *
                                </Label>
                                <Textarea
                                  id="message"
                                  name="message"
                                  value={formData.message}
                                  onChange={handleChange}
                                  placeholder="Tell us about your pet and what you're looking for..."
                                  rows={3}
                                  className="mt-1 text-xs sm:text-sm md:text-base resize-none md:min-h-[120px] lg:min-h-[150px]"
                                />
                              </div>

                              <Button
                                type="submit"
                                size="sm"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white py-2 sm:py-2.5 md:py-3 lg:py-4 rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg text-xs sm:text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {isLoading ? (
                                  <>
                                    <svg
                                      className="animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-white"
                                      xmlns="http://www.w3.org/2000/svg"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                    >
                                      <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                      ></circle>
                                      <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                      ></path>
                                    </svg>
                                    Sending...
                                  </>
                                ) : (
                                  <>
                                    <Send className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 mr-1 sm:mr-2" />
                                    Send Message
                                  </>
                                )}
                              </Button>
                            </form>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Booking Form */}
                  <TabsContent value="booking">
                    <Card className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl min-h-[350px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[600px]">
                      <CardHeader className="pb-3 sm:pb-4 md:pb-6 lg:pb-8">
                        <CardTitle className="text-base sm:text-lg md:text-xl lg:text-2xl text-foreground">
                          Book a Service
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm md:text-base mt-2 sm:mt-3 md:mt-4">
                          Schedule a service or consultation. We'll confirm your
                          appointment within 2 hours.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="px-3 sm:px-4 md:px-6">
                        {error && (
                          <div className="mb-4 sm:mb-6 p-2 sm:p-4 bg-red-50 border-2 border-red-500 rounded-lg backdrop-blur-sm shadow-lg">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 shrink-0" />
                              <p className="text-red-700 font-semibold text-xs sm:text-sm">
                                {error}
                              </p>
                            </div>
                          </div>
                        )}
                        <div>
                          {isSubmitted ? (
                            <div className="text-center py-6 sm:py-8 md:py-12">
                              <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-green-500 mx-auto mb-2 sm:mb-3 md:mb-4" />
                              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-foreground mb-1 sm:mb-2">
                                Booking Received!
                              </h3>
                              <p className="text-xs sm:text-sm md:text-base text-muted-foreground">
                                We'll confirm your appointment within 2 hours.
                              </p>
                            </div>
                          ) : (
                            <form
                              onSubmit={handleSubmit}
                              className="space-y-4 sm:space-y-5 md:space-y-7 lg:space-y-9"
                            >
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 md:gap-7">
                                <div>
                                  <Label
                                    htmlFor="bookingName"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Your Name *
                                  </Label>
                                  <Input
                                    id="bookingName"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    required
                                    className="mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm"
                                  />
                                </div>
                                <div>
                                  <Label
                                    htmlFor="bookingEmail"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Email Address *
                                  </Label>
                                  <Input
                                    id="bookingEmail"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    required
                                    className="mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm"
                                  />
                                </div>
                                <div>
                                  <Label
                                    htmlFor="bookingPhone"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Phone Number *
                                  </Label>
                                  <Input
                                    id="bookingPhone"
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+91 1234567890"
                                    pattern="[+]?[0-9]{10,13}"
                                    title="Please enter a valid phone number"
                                    required
                                    className="mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm"
                                  />
                                </div>
                                <div>
                                  <Label
                                    htmlFor="bookingDogName"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Pet's Name *
                                  </Label>
                                  <Input
                                    id="bookingDogName"
                                    name="dogName"
                                    value={formData.dogName}
                                    onChange={handleChange}
                                    placeholder="Max"
                                    required
                                    className="mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm"
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 md:gap-7">
                                <div>
                                  <Label
                                    htmlFor="dogBreed"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Breed
                                  </Label>
                                  <Input
                                    id="dogBreed"
                                    name="dogBreed"
                                    value={formData.dogBreed}
                                    onChange={handleChange}
                                    placeholder="Golden Retriever"
                                    className="mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm"
                                  />
                                </div>
                                <div>
                                  <Label
                                    htmlFor="dogAge"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Age
                                  </Label>
                                  <Input
                                    id="dogAge"
                                    name="dogAge"
                                    value={formData.dogAge}
                                    onChange={handleChange}
                                    placeholder="2 years"
                                    className="mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm"
                                  />
                                </div>
                                <div className="sm:col-span-2 md:col-span-1">
                                  <Label
                                    htmlFor="service"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Service *
                                  </Label>
                                  <select
                                    id="service"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                    className="mt-1 w-full h-8 sm:h-9 md:h-10 lg:h-12 px-2 sm:px-3 border border-input bg-input-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-xs sm:text-sm md:text-base"
                                  >
                                    <option value="">Select a service</option>
                                    <option value="bath-brush">
                                      Bath and Brush
                                    </option>
                                    <option value="full-grooming">
                                      Full Grooming
                                    </option>
                                    <option value="haircut">Hair Cut</option>
                                    <option value="pet-park">Pet Park</option>
                                    <option value="night-stay">
                                      Night Stay
                                    </option>
                                    <option value="daycare">Daycare</option>
                                    <option value="luxury-day-boarding">
                                      Luxury Day Boarding
                                    </option>
                                    <option value="adventure-walk">
                                      Adventure Walk
                                    </option>
                                    <option value="playing-session">
                                      Playing Session
                                    </option>
                                    <option value="consultation">
                                      Consultation
                                    </option>
                                  </select>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 gap-3 sm:gap-5 md:gap-7">
                                <div>
                                  <Label
                                    htmlFor="premiumAddons"
                                    className="text-xs sm:text-sm md:text-base"
                                  >
                                    Premium Add-ons (Optional)
                                  </Label>
                                  <select
                                    id="premiumAddons"
                                    name="premiumAddons"
                                    value={formData.premiumAddons}
                                    onChange={handleChange}
                                    className="mt-1 w-full h-8 sm:h-9 md:h-10 lg:h-12 px-2 sm:px-3 border border-input bg-input-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-xs sm:text-sm md:text-base"
                                  >
                                    <option value="">No add-ons</option>
                                    <option value="photo-video">
                                      Photo and Video Package
                                    </option>
                                    <option value="special-diet">
                                      Special Diet Preparation
                                    </option>
                                    <option value="spa-bath">
                                      Spa Bath Upgrade
                                    </option>
                                    <option value="extended-play">
                                      Extended Play Time
                                    </option>
                                  </select>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 md:gap-6">
                                <div>
                                  <Label
                                    htmlFor="preferredDate"
                                    className="text-sm sm:text-base"
                                  >
                                    Preferred Date
                                  </Label>
                                  <Input
                                    id="preferredDate"
                                    name="preferredDate"
                                    type="date"
                                    value={formData.preferredDate}
                                    onChange={handleChange}
                                    className="mt-1 h-10 sm:h-12"
                                  />
                                </div>
                                <div>
                                  <Label
                                    htmlFor="preferredTime"
                                    className="text-sm sm:text-base"
                                  >
                                    Preferred Time
                                  </Label>
                                  <select
                                    id="preferredTime"
                                    name="preferredTime"
                                    value={formData.preferredTime}
                                    onChange={handleChange}
                                    className="mt-1 w-full h-10 sm:h-12 px-3 border border-input bg-input-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-sm sm:text-base"
                                  >
                                    <option value="">Select time</option>
                                    <option value="morning">
                                      Morning (7AM - 12PM)
                                    </option>
                                    <option value="afternoon">
                                      Afternoon (12PM - 5PM)
                                    </option>
                                    <option value="evening">
                                      Evening (5PM - 7PM)
                                    </option>
                                  </select>
                                </div>
                              </div>

                              <div>
                                <Label
                                  htmlFor="bookingMessage"
                                  className="text-sm sm:text-base"
                                >
                                  Special Requests
                                </Label>
                                <Textarea
                                  id="bookingMessage"
                                  name="message"
                                  value={formData.message}
                                  onChange={handleChange}
                                  placeholder="Any special needs, allergies, or requests..."
                                  rows={4}
                                  className="mt-1 sm:rows-5 lg:rows-6 md:min-h-[120px] lg:min-h-[150px]"
                                />
                              </div>

                              <Button
                                type="submit"
                                size="lg"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white py-4 sm:py-5 lg:py-6 rounded-2xl shadow-xl text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {isLoading ? (
                                  <>
                                    <svg
                                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                      xmlns="http://www.w3.org/2000/svg"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                    >
                                      <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                      ></circle>
                                      <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                      ></path>
                                    </svg>
                                    Scheduling...
                                  </>
                                ) : (
                                  <>
                                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                                    Schedule Appointment
                                  </>
                                )}
                              </Button>
                            </form>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Emergency Contact */}
                  <TabsContent value="emergency">
                    <Card className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border-red-500/30 shadow-xl min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]">
                      <CardHeader className="pb-4 sm:pb-6 lg:pb-8">
                        <CardTitle className="text-xl sm:text-2xl text-foreground flex items-center gap-2">
                          <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
                          Emergency Contact
                        </CardTitle>
                        <CardDescription className="text-sm sm:text-base mt-2 sm:mt-3 md:mt-4">
                          For immediate assistance or pet emergencies, use these
                          priority contact methods.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4 sm:space-y-6 lg:space-y-8">
                        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                          <Card className="bg-red-500/10 border-red-500/30">
                            <CardContent className="p-4 sm:p-6 lg:p-8 text-center">
                              <div>
                                <Phone className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-red-500 mx-auto mb-2 sm:mb-3 lg:mb-4" />
                                <h3 className="text-sm sm:text-base font-semibold text-foreground mb-2 sm:mb-3">
                                  Emergency Hotline
                                </h3>
                                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-red-500 mb-1 sm:mb-2">
                                  +91 8265838679
                                </div>
                                <div className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 lg:mb-4">
                                  Available 24/7
                                </div>
                                <Button
                                  asChild
                                  className="w-full mt-1 sm:mt-2 bg-red-500 hover:bg-red-600 h-9 sm:h-10 lg:h-12 text-xs sm:text-sm"
                                >
                                  <a href="tel:+918265838679">
                                    Call Emergency Line
                                  </a>
                                </Button>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="bg-orange-500/10 border-orange-500/30">
                            <CardContent className="p-4 sm:p-6 lg:p-8 text-center">
                              <div>
                                <MessageSquare className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-orange-500 mx-auto mb-2 sm:mb-3 lg:mb-4" />
                                <h3 className="text-sm sm:text-base font-semibold text-foreground mb-2 sm:mb-3">
                                  Urgent Text Line
                                </h3>
                                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-orange-500 mb-1 sm:mb-2">
                                  +91 8265838679
                                </div>
                                <div className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 lg:mb-4">
                                  Response within 5 min
                                </div>
                                <Button
                                  asChild
                                  className="w-full mt-1 sm:mt-2 bg-orange-500 hover:bg-orange-600 h-9 sm:h-10 lg:h-12 text-xs sm:text-sm"
                                >
                                  <a
                                    href="https://wa.me/918265838679?text=I%20need%20an%20emergency%20service"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Send Urgent Text
                                  </a>
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8">
                          <h4 className="text-sm sm:text-base font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 flex-shrink-0" />
                            What Constitutes an Emergency?
                          </h4>
                          <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-muted-foreground">
                            <li>
                              • Pet injury or illness requiring immediate
                              attention
                            </li>
                            <li>
                              • Difficulty breathing, choking, or
                              unconsciousness
                            </li>
                            <li>• Severe allergic reactions or poisoning</li>
                            <li>
                              • Behavioral emergencies or aggression incidents
                            </li>
                            <li>
                              • Any situation where your pet needs immediate
                              medical care
                            </li>
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
              {/* Sidebar Information */}
              <div className="space-y-4 sm:space-y-6 lg:space-y-8">
                {/* Hours */}
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                  <CardHeader className="pb-3 sm:pb-4 lg:pb-6">
                    <CardTitle className="text-lg sm:text-xl text-foreground flex items-center gap-2">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                      Hours of Operation
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 sm:space-y-3">
                    {hours.map((schedule, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center gap-2"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="text-sm sm:text-base font-medium text-foreground truncate">
                            {schedule.day}
                          </div>
                          <div className="text-xs sm:text-sm text-muted-foreground truncate">
                            {schedule.hours}
                          </div>
                        </div>
                        <Badge
                          variant={
                            schedule.status === "Open" ? "default" : "secondary"
                          }
                          className="flex-shrink-0 text-xs sm:text-sm"
                        >
                          {schedule.status}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Quick Info */}
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                  <CardHeader className="pb-3 sm:pb-4 lg:pb-6">
                    <CardTitle className="text-lg sm:text-xl text-foreground">
                      Quick Facts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 sm:space-y-3">
                    {displayQuickFacts.map((fact, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" />
                        <span className="text-xs sm:text-sm text-muted-foreground">
                          {fact.fact}
                        </span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-gradient-to-br from-violet-900/10 to-cyan-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30 mb-6">
                <MapPin className="w-4 h-4 mr-2" />
                Find Us
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Visit Our
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  {" "}
                  Facility
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Come see where your furry friend will receive premium care in
                our state-of-the-art facility.
              </p>
            </div>

            <Card className="bg-card/50 backdrop-blur-sm border-primary/20 shadow-2xl overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-3">
                  <div className="lg:col-span-1 p-8 bg-gradient-to-br from-violet-500/10 to-cyan-500/10">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                          <MapPin className="w-6 h-6 text-violet-400" />
                          Our Location
                        </h3>
                        <div className="space-y-2">
                          <div className="font-medium text-foreground">
                            UPSIDC Site C, Surajpur
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Greater Noida, Tilpata Karanwas
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Uttar Pradesh 201311
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Phone className="w-5 h-5 text-cyan-400" />
                          Contact
                        </h4>
                        <div className="text-sm text-muted-foreground">
                          +91 8265838679
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Clock className="w-5 h-5 text-pink-400" />
                          Hours
                        </h4>
                        <div className="text-sm text-muted-foreground space-y-1">
                          <div>Mon-Fri: 7:00 AM - 7:00 PM</div>
                          <div>Sat: 8:00 AM - 6:00 PM</div>
                          <div>Sun: 9:00 AM - 5:00 PM</div>
                        </div>
                      </div>

                      <Button
                        onClick={() =>
                          window.open(
                            "https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D",
                            "_blank"
                          )
                        }
                        className="w-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600"
                      >
                        <MapPin className="w-4 h-4 mr-2" />
                        Get Directions
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-2 h-[500px]">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.589054164285!2d77.5338793!3d28.522009200000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cebdee1fb682b%3A0x9822d36f82241f7!2sGooglypet!5e0!3m2!1sen!2sin!4v1760855371257!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-card/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Frequently Asked
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  {" "}
                  Questions
                </span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Get quick answers to common questions about our services and
                facility.
              </p>
            </div>

            <div className="space-y-6">
              {displayFaqs.map((faq, index) => (
                <Card
                  key={index}
                  className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300"
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground">
                      {faq.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-4">
                Still have questions?
              </p>
              <Button
                onClick={() => {
                  setActiveForm("contact");
                  setTimeout(() => {
                    contactFormsRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }, 100);
                }}
                variant="outline"
                size="lg"
                className="border-primary/30 hover:border-primary h-12"
              >
                Ask Us Anything
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
