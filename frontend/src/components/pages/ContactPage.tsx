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
  ArrowRight,
  Plus,
} from "lucide-react";
import { Helmet } from "react-helmet";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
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

  const methodTints = ["gp-icon-tile--teal", "", "gp-icon-tile--berry"];

  const errorBox = error && (
    <div className="gp-alert gp-alert--error" role="alert">
      <AlertCircle />
      <span>{error}</span>
    </div>
  );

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
      <div style={{ width: "100%", overflowX: "hidden" }}>
        {/* Hero Section */}
        <section className="gp-page-hero">
          <div className="gp-container">
            <div className="gp-page-hero__head">
              <span className="gp-eyebrow gp-reveal">
                <Phone />
                Get in Touch
              </span>
              <h1 className="gp-h1 gp-reveal gp-reveal--2">
                Let's Start Your Pet's <span className="gp-scribble">Journey with Us</span>
              </h1>
              <p className="gp-lead gp-reveal gp-reveal--3">
                Ready to give your furry friend the premium care they deserve?
                We're here to answer your questions and help you get started
                with our exceptional services.
              </p>
            </div>

            {/* Contact Methods Grid */}
            <div className="gp-grid gp-grid--3 gp-reveal gp-reveal--4">
              {contactMethods.length === 0
                ? [1, 2, 3].map((index) => (
                    <div key={index} className="gp-card gp-contact-method">
                      <div className="gp-skel" style={{ width: 52, height: 52, borderRadius: 16 }} />
                      <div className="gp-skel" style={{ height: 18, width: "40%" }} />
                      <div className="gp-skel" style={{ height: 22, width: "75%" }} />
                      <div className="gp-skel" style={{ height: 14, width: "60%" }} />
                      <div className="gp-skel" style={{ height: 44, width: "100%", borderRadius: 999 }} />
                    </div>
                  ))
                : contactMethods.map((method, index) => (
                    <div key={index} className="gp-card gp-card--hover gp-contact-method">
                      <div className="gp-row" style={{ justifyContent: "space-between" }}>
                        <span className={`gp-icon-tile ${methodTints[index % methodTints.length]}`}>
                          <method.icon />
                        </span>
                        <span className="gp-small" style={{ fontWeight: 700 }}>
                          {method.title}
                        </span>
                      </div>
                      <div className="gp-stack" style={{ gap: 4 }}>
                        <div className="gp-contact-method__primary">{method.primary}</div>
                        <div className="gp-small">{method.secondary}</div>
                        <div className="gp-small" style={{ fontSize: "0.8rem" }}>
                          {method.tertiary}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={method.onClick}
                        className="gp-btn gp-btn--outline gp-btn--sm gp-btn--block"
                      >
                        {method.action}
                        <ArrowRight className="gp-btn__arrow" />
                      </button>
                    </div>
                  ))}
            </div>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="gp-section gp-section--white" data-section="contact-forms">
          <div className="gp-container">
            <div className="gp-contact-layout">
              {/* Contact Forms */}
              <div ref={contactFormsRef}>
                <Tabs value={activeForm} onValueChange={setActiveForm} className="w-full">
                  <TabsList className="gp-tabs-list">
                    <TabsTrigger value="contact" className="gp-tab">
                      <MessageSquare />
                      General
                    </TabsTrigger>
                    <TabsTrigger value="booking" className="gp-tab">
                      <Calendar />
                      Booking
                    </TabsTrigger>
                    <TabsTrigger value="emergency" className="gp-tab gp-tab--emergency">
                      <Shield />
                      Emergency
                    </TabsTrigger>
                  </TabsList>

                  {/* General Contact Form */}
                  <TabsContent value="contact">
                    <div className="gp-card gp-form-card">
                      <div className="gp-form-card__head">
                        <h2 className="gp-h3">Contact Us</h2>
                        <p className="gp-body">
                          Fill out the form below and we'll get back to you
                          within 2 hours.
                        </p>
                      </div>
                      {errorBox}
                      {isSubmitted ? (
                        <div className="gp-success">
                          <span className="gp-success__icon">
                            <CheckCircle />
                          </span>
                          <h3 className="gp-h3">Thank You!</h3>
                          <p className="gp-body">Your message has been sent successfully.</p>
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit} className="gp-form">
                          <div className="gp-form-grid gp-form-grid--2">
                            <div className="gp-field">
                              <Label htmlFor="name" className="gp-label">
                                Your Name <span className="gp-req">*</span>
                              </Label>
                              <Input
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                required
                                className="gp-input"
                              />
                            </div>
                            <div className="gp-field">
                              <Label htmlFor="email" className="gp-label">
                                Email Address <span className="gp-req">*</span>
                              </Label>
                              <Input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@example.com"
                                required
                                className="gp-input"
                              />
                            </div>
                            <div className="gp-field">
                              <Label htmlFor="phone" className="gp-label">
                                Phone Number
                              </Label>
                              <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="(555) 123-4567"
                                className="gp-input"
                              />
                            </div>
                            <div className="gp-field">
                              <Label htmlFor="dogName" className="gp-label">
                                Pet's Name
                              </Label>
                              <Input
                                id="dogName"
                                name="dogName"
                                value={formData.dogName}
                                onChange={handleChange}
                                placeholder="Max"
                                className="gp-input"
                              />
                            </div>
                          </div>

                          <div className="gp-field">
                            <Label htmlFor="message" className="gp-label">
                              Message <span className="gp-req">*</span>
                            </Label>
                            <Textarea
                              id="message"
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              placeholder="Tell us about your pet and what you're looking for..."
                              rows={5}
                              className="gp-textarea"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={isLoading}
                            className="gp-btn gp-btn--primary gp-btn--lg gp-btn--block"
                          >
                            {isLoading ? (
                              <>
                                <span className="gp-spinner" aria-hidden="true" />
                                Sending...
                              </>
                            ) : (
                              <>
                                <Send />
                                Send Message
                              </>
                            )}
                          </button>
                        </form>
                      )}
                    </div>
                  </TabsContent>

                  {/* Booking Form */}
                  <TabsContent value="booking">
                    <div className="gp-card gp-form-card">
                      <div className="gp-form-card__head">
                        <h2 className="gp-h3">Book a Service</h2>
                        <p className="gp-body">
                          Schedule a service or consultation. We'll confirm your
                          appointment within 2 hours.
                        </p>
                      </div>
                      {errorBox}
                      {isSubmitted ? (
                        <div className="gp-success">
                          <span className="gp-success__icon">
                            <CheckCircle />
                          </span>
                          <h3 className="gp-h3">Booking Received!</h3>
                          <p className="gp-body">We'll confirm your appointment within 2 hours.</p>
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit} className="gp-form">
                          <div className="gp-form-grid gp-form-grid--2">
                            <div className="gp-field">
                              <Label htmlFor="bookingName" className="gp-label">
                                Your Name <span className="gp-req">*</span>
                              </Label>
                              <Input
                                id="bookingName"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Doe"
                                required
                                className="gp-input"
                              />
                            </div>
                            <div className="gp-field">
                              <Label htmlFor="bookingEmail" className="gp-label">
                                Email Address <span className="gp-req">*</span>
                              </Label>
                              <Input
                                id="bookingEmail"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                required
                                className="gp-input"
                              />
                            </div>
                            <div className="gp-field">
                              <Label htmlFor="bookingPhone" className="gp-label">
                                Phone Number <span className="gp-req">*</span>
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
                                className="gp-input"
                              />
                            </div>
                            <div className="gp-field">
                              <Label htmlFor="bookingDogName" className="gp-label">
                                Pet's Name <span className="gp-req">*</span>
                              </Label>
                              <Input
                                id="bookingDogName"
                                name="dogName"
                                value={formData.dogName}
                                onChange={handleChange}
                                placeholder="Max"
                                required
                                className="gp-input"
                              />
                            </div>
                          </div>

                          <div className="gp-form-grid gp-form-grid--3">
                            <div className="gp-field">
                              <Label htmlFor="dogBreed" className="gp-label">
                                Breed
                              </Label>
                              <Input
                                id="dogBreed"
                                name="dogBreed"
                                value={formData.dogBreed}
                                onChange={handleChange}
                                placeholder="Golden Retriever"
                                className="gp-input"
                              />
                            </div>
                            <div className="gp-field">
                              <Label htmlFor="dogAge" className="gp-label">
                                Age
                              </Label>
                              <Input
                                id="dogAge"
                                name="dogAge"
                                value={formData.dogAge}
                                onChange={handleChange}
                                placeholder="2 years"
                                className="gp-input"
                              />
                            </div>
                            <div className="gp-field">
                              <Label htmlFor="service" className="gp-label">
                                Service <span className="gp-req">*</span>
                              </Label>
                              <select
                                id="service"
                                name="service"
                                value={formData.service}
                                onChange={handleChange}
                                required
                                className="gp-select"
                              >
                                <option value="">Select a service</option>
                                <option value="bath-brush">Bath and Brush</option>
                                <option value="full-grooming">Full Grooming</option>
                                <option value="haircut">Hair Cut</option>
                                <option value="pet-park">Pet Park</option>
                                <option value="night-stay">Night Stay</option>
                                <option value="daycare">Daycare</option>
                                <option value="luxury-day-boarding">Luxury Day Boarding</option>
                                <option value="adventure-walk">Adventure Walk</option>
                                <option value="playing-session">Playing Session</option>
                                <option value="consultation">Consultation</option>
                              </select>
                            </div>
                          </div>

                          <div className="gp-field">
                            <Label htmlFor="premiumAddons" className="gp-label">
                              Premium Add-ons (Optional)
                            </Label>
                            <select
                              id="premiumAddons"
                              name="premiumAddons"
                              value={formData.premiumAddons}
                              onChange={handleChange}
                              className="gp-select"
                            >
                              <option value="">No add-ons</option>
                              <option value="photo-video">Photo and Video Package</option>
                              <option value="special-diet">Special Diet Preparation</option>
                              <option value="spa-bath">Spa Bath Upgrade</option>
                              <option value="extended-play">Extended Play Time</option>
                            </select>
                          </div>

                          <div className="gp-form-grid gp-form-grid--2">
                            <div className="gp-field">
                              <Label htmlFor="preferredDate" className="gp-label">
                                Preferred Date
                              </Label>
                              <Input
                                id="preferredDate"
                                name="preferredDate"
                                type="date"
                                value={formData.preferredDate}
                                onChange={handleChange}
                                className="gp-input"
                              />
                            </div>
                            <div className="gp-field">
                              <Label htmlFor="preferredTime" className="gp-label">
                                Preferred Time
                              </Label>
                              <select
                                id="preferredTime"
                                name="preferredTime"
                                value={formData.preferredTime}
                                onChange={handleChange}
                                className="gp-select"
                              >
                                <option value="">Select time</option>
                                <option value="morning">Morning (7AM - 12PM)</option>
                                <option value="afternoon">Afternoon (12PM - 5PM)</option>
                                <option value="evening">Evening (5PM - 7PM)</option>
                              </select>
                            </div>
                          </div>

                          <div className="gp-field">
                            <Label htmlFor="bookingMessage" className="gp-label">
                              Special Requests
                            </Label>
                            <Textarea
                              id="bookingMessage"
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              placeholder="Any special needs, allergies, or requests..."
                              rows={4}
                              className="gp-textarea"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={isLoading}
                            className="gp-btn gp-btn--primary gp-btn--lg gp-btn--block"
                          >
                            {isLoading ? (
                              <>
                                <span className="gp-spinner" aria-hidden="true" />
                                Scheduling...
                              </>
                            ) : (
                              <>
                                <Calendar />
                                Schedule Appointment
                              </>
                            )}
                          </button>
                        </form>
                      )}
                    </div>
                  </TabsContent>

                  {/* Emergency Contact */}
                  <TabsContent value="emergency">
                    <div className="gp-card gp-emergency gp-stack" style={{ gap: 24 }}>
                      <div className="gp-form-card__head" style={{ marginBottom: 0 }}>
                        <h2 className="gp-h3 gp-row" style={{ gap: 10 }}>
                          <span className="gp-icon-tile gp-icon-tile--sm gp-icon-tile--berry">
                            <Shield />
                          </span>
                          Emergency Contact
                        </h2>
                        <p className="gp-body">
                          For immediate assistance or pet emergencies, use these
                          priority contact methods.
                        </p>
                      </div>

                      <div className="gp-form-grid gp-form-grid--2">
                        <div className="gp-emergency__card">
                          <span className="gp-icon-tile gp-icon-tile--berry">
                            <Phone />
                          </span>
                          <h3 className="gp-h4">Emergency Hotline</h3>
                          <div className="gp-emergency__num">+91 8265838679</div>
                          <div className="gp-small">Available 24/7</div>
                          <a href="tel:+918265838679" className="gp-btn gp-btn--danger gp-btn--block" style={{ marginTop: 6 }}>
                            Call Emergency Line
                          </a>
                        </div>

                        <div className="gp-emergency__card">
                          <span className="gp-icon-tile gp-icon-tile--leaf">
                            <MessageSquare />
                          </span>
                          <h3 className="gp-h4">Urgent Text Line</h3>
                          <div className="gp-emergency__num" style={{ color: "var(--gp-leaf)" }}>
                            +91 8265838679
                          </div>
                          <div className="gp-small">Response within 5 min</div>
                          <a
                            href="https://wa.me/918265838679?text=I%20need%20an%20emergency%20service"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gp-btn gp-btn--whatsapp gp-btn--block"
                            style={{ marginTop: 6 }}
                          >
                            Send Urgent Text
                          </a>
                        </div>
                      </div>

                      <div className="gp-note">
                        <h4 className="gp-h4 gp-row" style={{ gap: 8, fontSize: "1rem" }}>
                          <AlertCircle style={{ width: 18, height: 18, color: "#b77900" }} />
                          What Constitutes an Emergency?
                        </h4>
                        <ul>
                          <li>Pet injury or illness requiring immediate attention</li>
                          <li>Difficulty breathing, choking, or unconsciousness</li>
                          <li>Severe allergic reactions or poisoning</li>
                          <li>Behavioral emergencies or aggression incidents</li>
                          <li>Any situation where your pet needs immediate medical care</li>
                        </ul>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar Information */}
              <aside className="gp-stack" style={{ gap: 20 }}>
                {/* Hours */}
                <div className="gp-card gp-card--pad">
                  <h3 className="gp-h4 gp-row" style={{ gap: 10, marginBottom: 18 }}>
                    <span className="gp-icon-tile gp-icon-tile--sm gp-icon-tile--teal">
                      <Clock />
                    </span>
                    Hours of Operation
                  </h3>
                  <div>
                    {hours.map((schedule, index) => (
                      <div key={index} className="gp-hours-row">
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 700, color: "var(--gp-ink)" }}>{schedule.day}</div>
                          <div className="gp-small">{schedule.hours}</div>
                        </div>
                        <span className={`gp-pill ${schedule.status === "Open" ? "gp-pill--leaf" : "gp-pill--sun"}`}>
                          {schedule.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Info */}
                <div className="gp-card gp-card--pad gp-card--cream">
                  <h3 className="gp-h4 gp-row" style={{ gap: 10, marginBottom: 18 }}>
                    <span className="gp-icon-tile gp-icon-tile--sm">
                      <Star />
                    </span>
                    Quick Facts
                  </h3>
                  <ul className="gp-check-list">
                    {displayQuickFacts.map((fact, index) => (
                      <li key={index}>
                        <CheckCircle />
                        <span>{fact.fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="gp-section">
          <div className="gp-container">
            <div className="gp-section-head">
              <span className="gp-eyebrow gp-eyebrow--teal">
                <MapPin />
                Find Us
              </span>
              <h2 className="gp-h2">
                Visit Our <span className="gp-accent">Facility</span>
              </h2>
              <p className="gp-lead">
                Come see where your furry friend will receive premium care in
                our state-of-the-art facility.
              </p>
            </div>

            <div className="gp-card gp-map" style={{ boxShadow: "var(--gp-shadow-lg)" }}>
              <div className="gp-map__info">
                <div className="gp-stack" style={{ gap: 10 }}>
                  <h3 className="gp-h3 gp-row" style={{ gap: 10 }}>
                    <span className="gp-icon-tile gp-icon-tile--sm">
                      <MapPin />
                    </span>
                    Our Location
                  </h3>
                  <div>
                    <div style={{ color: "#fff", fontWeight: 600 }}>UPSIDC Site C, Surajpur</div>
                    <div>Greater Noida, Tilpata Karanwas</div>
                    <div>Uttar Pradesh 201311</div>
                  </div>
                </div>

                <div className="gp-stack" style={{ gap: 8 }}>
                  <h4 className="gp-h4 gp-row" style={{ gap: 10 }}>
                    <span className="gp-icon-tile gp-icon-tile--sm">
                      <Phone />
                    </span>
                    Contact
                  </h4>
                  <div>+91 8265838679</div>
                </div>

                <div className="gp-stack" style={{ gap: 8 }}>
                  <h4 className="gp-h4 gp-row" style={{ gap: 10 }}>
                    <span className="gp-icon-tile gp-icon-tile--sm">
                      <Clock />
                    </span>
                    Hours
                  </h4>
                  <div className="gp-stack" style={{ gap: 2 }}>
                    <div>Mon-Fri: 7:00 AM - 7:00 PM</div>
                    <div>Sat: 8:00 AM - 6:00 PM</div>
                    <div>Sun: 9:00 AM - 5:00 PM</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    window.open(
                      "https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D",
                      "_blank"
                    )
                  }
                  className="gp-btn gp-btn--primary gp-btn--block"
                  style={{ marginTop: "auto" }}
                >
                  <MapPin />
                  Get Directions
                </button>
              </div>

              <div className="gp-map__frame">
                <iframe
                  title="Googlypet location map"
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
          </div>
        </section>

        {/* FAQ Section */}
        <section className="gp-section gp-section--tint">
          <div className="gp-container gp-container--narrow">
            <div className="gp-section-head">
              <span className="gp-eyebrow">
                <MessageSquare />
                FAQ
              </span>
              <h2 className="gp-h2">
                Frequently Asked <span className="gp-accent">Questions</span>
              </h2>
              <p className="gp-lead">
                Get quick answers to common questions about our services and
                facility.
              </p>
            </div>

            <div className="gp-faq">
              {displayFaqs.map((faq, index) => (
                <details key={index} className="gp-faq__item" open={index === 0}>
                  <summary className="gp-faq__q">
                    {faq.question}
                    <span className="gp-faq__icon" aria-hidden="true">
                      <Plus />
                    </span>
                  </summary>
                  <div className="gp-faq__a">{faq.answer}</div>
                </details>
              ))}
            </div>

            <div className="gp-stack" style={{ alignItems: "center", marginTop: 40, gap: 14 }}>
              <p className="gp-body">Still have questions?</p>
              <button
                type="button"
                onClick={() => {
                  setActiveForm("contact");
                  setTimeout(() => {
                    contactFormsRef.current?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }, 100);
                }}
                className="gp-btn gp-btn--dark gp-btn--lg"
              >
                Ask Us Anything
                <ArrowRight className="gp-btn__arrow" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
