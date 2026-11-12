import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useRef, useEffect } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageSquare, Calendar, Shield, Star, AlertCircle, ArrowRight, Plus, } from "lucide-react";
import { Helmet } from "react-helmet";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
export function ContactPage({ onNavigate }) {
    const contactFormsRef = useRef(null);
    const [activeForm, setActiveForm] = useState("contact");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [contactMethods, setContactMethods] = useState([]);
    const [hours, setHours] = useState([]);
    const [faqs, setFaqs] = useState([]);
    const [quickFacts, setQuickFacts] = useState([]);
    const [mapInfo, setMapInfo] = useState(null);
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
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            const isBookingForm = activeForm === "booking";
            const subject = isBookingForm
                ? `New booking request from ${formData.name} for ${formData.service || "service"}`
                : `New inquiry from ${formData.name}${formData.service ? ` about ${formData.service}` : ""}`;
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
            const API_URL = import.meta.env?.VITE_API_URL || "https://googlypet.onrender.com";
            console.log("📤 Sending form submission to " + API_URL + "/api/contact");
            console.log("📦 Payload:", payload);
            const response = await fetch(`${API_URL}/api/contact`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });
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
        }
        catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Failed to send message";
            console.error("🔴 ERROR:", errorMessage, err);
            setError(errorMessage);
            setTimeout(() => setError(null), 5000);
        }
        finally {
            setIsLoading(false);
        }
    };
    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };
    // Fallback hardcoded data
    const fallbackContactMethods = [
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
            onClick: () => (window.location.href = "mailto:goooglypetboarding@gmail.com"),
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
            onClick: () => window.open("https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D", "_blank"),
        },
    ];
    const fallbackHours = [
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
    const fallbackFaqs = [
        {
            id: 1,
            question: "What should I bring for my pet's first visit?",
            answer: "Please bring current vaccination records (rabies, DHPP, bordetella), any medications, your pet's favorite toy or blanket, and emergency contact information.",
        },
        {
            id: 2,
            question: "How do you handle pets with special dietary needs?",
            answer: "We create custom meal plans and can accommodate any dietary restrictions or special feeding schedules. Our staff is trained in nutrition management and medication administration.",
        },
        {
            id: 3,
            question: "What's your cancellation policy?",
            answer: "We require 24 hours notice for cancellations. Same-day cancellations may incur a fee unless it's an emergency situation.",
        },
        {
            id: 4,
            question: "Do you offer tours of the facility?",
            answer: "Absolutely! We encourage all new clients to tour our facility. Free tours are available during business hours, and we can schedule special appointments for your convenience.",
        },
        {
            id: 5,
            question: "What safety protocols do you have in place?",
            answer: "We maintain strict safety protocols including 24/7 monitoring, secure facility access, health screenings, emergency procedures, and certified staff training.",
        },
    ];
    const fallbackQuickFacts = [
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
            const API_URL = import.meta.env?.VITE_API_URL || "https://googlypet.onrender.com";
            setDataLoading(true);
            try {
                // Fetch contact methods
                console.log("📡 Fetching contact methods...");
                const methodsRes = await fetch(`${API_URL}/api/contact/methods`);
                if (methodsRes.ok) {
                    const responseData = await methodsRes.json();
                    const methodsData = responseData.data || responseData;
                    console.log("✅ Contact methods fetched:", methodsData);
                    const methodsWithIcons = methodsData.map((method) => ({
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
                                : () => window.open(method.button_link ||
                                    "https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D", "_blank"),
                    }));
                    setContactMethods(methodsWithIcons);
                }
                else {
                    console.warn("Failed to fetch contact methods, using fallback");
                    setContactMethods(fallbackContactMethods);
                }
                // Fetch hours
                console.log("📡 Fetching hours...");
                const hoursRes = await fetch(`${API_URL}/api/contact/hours`);
                if (hoursRes.ok) {
                    const responseData = await hoursRes.json();
                    const hoursData = responseData.data || responseData;
                    console.log("✅ Hours fetched:", hoursData);
                    // Map database format to component format
                    const formattedHours = hoursData.map((hour) => ({
                        id: hour.id,
                        day: hour.day,
                        hours: `${hour.opening_time} - ${hour.closing_time}`,
                        status: hour.status,
                    }));
                    setHours(formattedHours);
                }
                else {
                    console.warn("Failed to fetch hours, using fallback");
                    setHours(fallbackHours);
                }
                // Fetch FAQs
                console.log("📡 Fetching FAQs...");
                const faqsRes = await fetch(`${API_URL}/api/contact/faq`);
                if (faqsRes.ok) {
                    const responseData = await faqsRes.json();
                    const faqsData = responseData.data || responseData;
                    console.log("✅ FAQs fetched:", faqsData);
                    setFaqs(faqsData);
                }
                else {
                    console.warn("Failed to fetch FAQs, using fallback");
                    setFaqs(fallbackFaqs);
                }
                // Fetch quick facts
                console.log("📡 Fetching quick facts...");
                const factsRes = await fetch(`${API_URL}/api/contact/quick-facts`);
                if (factsRes.ok) {
                    const responseData = await factsRes.json();
                    const factsData = responseData.data || responseData;
                    console.log("✅ Quick facts fetched:", factsData);
                    // Transform API response to match component interface
                    const transformedFacts = factsData.map((f) => ({
                        id: f.id,
                        fact: f.fact_text || f.fact || "",
                    }));
                    setQuickFacts(transformedFacts);
                }
                else {
                    console.warn("Failed to fetch quick facts, using fallback");
                    setQuickFacts(fallbackQuickFacts);
                }
                // Fetch location info
                console.log("📡 Fetching location info...");
                const mapRes = await fetch(`${API_URL}/api/contact/location`);
                if (mapRes.ok) {
                    const responseData = await mapRes.json();
                    const mapData = responseData.data || responseData;
                    console.log("✅ Location info fetched:", mapData);
                    setMapInfo(mapData || null);
                }
                else {
                    console.warn("Failed to fetch location info");
                }
            }
            catch (err) {
                console.error("❌ Failed to fetch contact data:", err);
                // Fall back to hardcoded data
                setContactMethods(fallbackContactMethods);
                setHours(fallbackHours);
                setFaqs(fallbackFaqs);
                setQuickFacts(fallbackQuickFacts);
            }
            finally {
                setDataLoading(false);
            }
        };
        fetchContactData();
    }, []);
    // Use fetched FAQs if available, otherwise use fallback
    const displayFaqs = faqs.length > 0 ? faqs : fallbackFaqs;
    const displayQuickFacts = quickFacts.length > 0 ? quickFacts : fallbackQuickFacts;
    const methodTints = ["gp-icon-tile--teal", "", "gp-icon-tile--berry"];
    const errorBox = error && (_jsxs("div", { className: "gp-alert gp-alert--error", role: "alert", children: [_jsx(AlertCircle, {}), _jsx("span", { children: error })] }));
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Contact Us | Googly Pet" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/contact" }), _jsx("meta", { name: "description", content: "Contact Googly Pet for inquiries, bookings, and support. Call, WhatsApp, email, or visit our premium pet care facility in Greater Noida." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number" })] }), _jsxs("div", { style: { width: "100%", overflowX: "hidden" }, children: [_jsx("section", { className: "gp-page-hero", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-page-hero__head", children: [_jsxs("span", { className: "gp-eyebrow gp-reveal", children: [_jsx(Phone, {}), "Get in Touch"] }), _jsxs("h1", { className: "gp-h1 gp-reveal gp-reveal--2", children: ["Let's Start Your Pet's ", _jsx("span", { className: "gp-scribble", children: "Journey with Us" })] }), _jsx("p", { className: "gp-lead gp-reveal gp-reveal--3", children: "Ready to give your furry friend the premium care they deserve? We're here to answer your questions and help you get started with our exceptional services." })] }), _jsx("div", { className: "gp-grid gp-grid--3 gp-reveal gp-reveal--4", children: contactMethods.length === 0
                                        ? [1, 2, 3].map((index) => (_jsxs("div", { className: "gp-card gp-contact-method", children: [_jsx("div", { className: "gp-skel", style: { width: 52, height: 52, borderRadius: 16 } }), _jsx("div", { className: "gp-skel", style: { height: 18, width: "40%" } }), _jsx("div", { className: "gp-skel", style: { height: 22, width: "75%" } }), _jsx("div", { className: "gp-skel", style: { height: 14, width: "60%" } }), _jsx("div", { className: "gp-skel", style: { height: 44, width: "100%", borderRadius: 999 } })] }, index)))
                                        : contactMethods.map((method, index) => (_jsxs("div", { className: "gp-card gp-card--hover gp-contact-method", children: [_jsxs("div", { className: "gp-row", style: { justifyContent: "space-between" }, children: [_jsx("span", { className: `gp-icon-tile ${methodTints[index % methodTints.length]}`, children: _jsx(method.icon, {}) }), _jsx("span", { className: "gp-small", style: { fontWeight: 700 }, children: method.title })] }), _jsxs("div", { className: "gp-stack", style: { gap: 4 }, children: [_jsx("div", { className: "gp-contact-method__primary", children: method.primary }), _jsx("div", { className: "gp-small", children: method.secondary }), _jsx("div", { className: "gp-small", style: { fontSize: "0.8rem" }, children: method.tertiary })] }), _jsxs("button", { type: "button", onClick: method.onClick, className: "gp-btn gp-btn--outline gp-btn--sm gp-btn--block", children: [method.action, _jsx(ArrowRight, { className: "gp-btn__arrow" })] })] }, index))) })] }) }), _jsx("section", { className: "gp-section gp-section--white", "data-section": "contact-forms", children: _jsx("div", { className: "gp-container", children: _jsxs("div", { className: "gp-contact-layout", children: [_jsx("div", { ref: contactFormsRef, children: _jsxs(Tabs, { value: activeForm, onValueChange: setActiveForm, className: "w-full", children: [_jsxs(TabsList, { className: "gp-tabs-list", children: [_jsxs(TabsTrigger, { value: "contact", className: "gp-tab", children: [_jsx(MessageSquare, {}), "General"] }), _jsxs(TabsTrigger, { value: "booking", className: "gp-tab", children: [_jsx(Calendar, {}), "Booking"] }), _jsxs(TabsTrigger, { value: "emergency", className: "gp-tab gp-tab--emergency", children: [_jsx(Shield, {}), "Emergency"] })] }), _jsx(TabsContent, { value: "contact", children: _jsxs("div", { className: "gp-card gp-form-card", children: [_jsxs("div", { className: "gp-form-card__head", children: [_jsx("h2", { className: "gp-h3", children: "Contact Us" }), _jsx("p", { className: "gp-body", children: "Fill out the form below and we'll get back to you within 2 hours." })] }), errorBox, isSubmitted ? (_jsxs("div", { className: "gp-success", children: [_jsx("span", { className: "gp-success__icon", children: _jsx(CheckCircle, {}) }), _jsx("h3", { className: "gp-h3", children: "Thank You!" }), _jsx("p", { className: "gp-body", children: "Your message has been sent successfully." })] })) : (_jsxs("form", { onSubmit: handleSubmit, className: "gp-form", children: [_jsxs("div", { className: "gp-form-grid gp-form-grid--2", children: [_jsxs("div", { className: "gp-field", children: [_jsxs(Label, { htmlFor: "name", className: "gp-label", children: ["Your Name ", _jsx("span", { className: "gp-req", children: "*" })] }), _jsx(Input, { id: "name", name: "name", value: formData.name, onChange: handleChange, placeholder: "John Doe", required: true, className: "gp-input" })] }), _jsxs("div", { className: "gp-field", children: [_jsxs(Label, { htmlFor: "email", className: "gp-label", children: ["Email Address ", _jsx("span", { className: "gp-req", children: "*" })] }), _jsx(Input, { id: "email", name: "email", type: "email", value: formData.email, onChange: handleChange, placeholder: "john@example.com", required: true, className: "gp-input" })] }), _jsxs("div", { className: "gp-field", children: [_jsx(Label, { htmlFor: "phone", className: "gp-label", children: "Phone Number" }), _jsx(Input, { id: "phone", name: "phone", type: "tel", value: formData.phone, onChange: handleChange, placeholder: "(555) 123-4567", className: "gp-input" })] }), _jsxs("div", { className: "gp-field", children: [_jsx(Label, { htmlFor: "dogName", className: "gp-label", children: "Pet's Name" }), _jsx(Input, { id: "dogName", name: "dogName", value: formData.dogName, onChange: handleChange, placeholder: "Max", className: "gp-input" })] })] }), _jsxs("div", { className: "gp-field", children: [_jsxs(Label, { htmlFor: "message", className: "gp-label", children: ["Message ", _jsx("span", { className: "gp-req", children: "*" })] }), _jsx(Textarea, { id: "message", name: "message", value: formData.message, onChange: handleChange, placeholder: "Tell us about your pet and what you're looking for...", rows: 5, className: "gp-textarea" })] }), _jsx("button", { type: "submit", disabled: isLoading, className: "gp-btn gp-btn--primary gp-btn--lg gp-btn--block", children: isLoading ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "gp-spinner", "aria-hidden": "true" }), "Sending..."] })) : (_jsxs(_Fragment, { children: [_jsx(Send, {}), "Send Message"] })) })] }))] }) }), _jsx(TabsContent, { value: "booking", children: _jsxs("div", { className: "gp-card gp-form-card", children: [_jsxs("div", { className: "gp-form-card__head", children: [_jsx("h2", { className: "gp-h3", children: "Book a Service" }), _jsx("p", { className: "gp-body", children: "Schedule a service or consultation. We'll confirm your appointment within 2 hours." })] }), errorBox, isSubmitted ? (_jsxs("div", { className: "gp-success", children: [_jsx("span", { className: "gp-success__icon", children: _jsx(CheckCircle, {}) }), _jsx("h3", { className: "gp-h3", children: "Booking Received!" }), _jsx("p", { className: "gp-body", children: "We'll confirm your appointment within 2 hours." })] })) : (_jsxs("form", { onSubmit: handleSubmit, className: "gp-form", children: [_jsxs("div", { className: "gp-form-grid gp-form-grid--2", children: [_jsxs("div", { className: "gp-field", children: [_jsxs(Label, { htmlFor: "bookingName", className: "gp-label", children: ["Your Name ", _jsx("span", { className: "gp-req", children: "*" })] }), _jsx(Input, { id: "bookingName", name: "name", value: formData.name, onChange: handleChange, placeholder: "John Doe", required: true, className: "gp-input" })] }), _jsxs("div", { className: "gp-field", children: [_jsxs(Label, { htmlFor: "bookingEmail", className: "gp-label", children: ["Email Address ", _jsx("span", { className: "gp-req", children: "*" })] }), _jsx(Input, { id: "bookingEmail", name: "email", type: "email", value: formData.email, onChange: handleChange, placeholder: "you@example.com", required: true, className: "gp-input" })] }), _jsxs("div", { className: "gp-field", children: [_jsxs(Label, { htmlFor: "bookingPhone", className: "gp-label", children: ["Phone Number ", _jsx("span", { className: "gp-req", children: "*" })] }), _jsx(Input, { id: "bookingPhone", name: "phone", type: "tel", value: formData.phone, onChange: handleChange, placeholder: "+91 1234567890", pattern: "[+]?[0-9]{10,13}", title: "Please enter a valid phone number", required: true, className: "gp-input" })] }), _jsxs("div", { className: "gp-field", children: [_jsxs(Label, { htmlFor: "bookingDogName", className: "gp-label", children: ["Pet's Name ", _jsx("span", { className: "gp-req", children: "*" })] }), _jsx(Input, { id: "bookingDogName", name: "dogName", value: formData.dogName, onChange: handleChange, placeholder: "Max", required: true, className: "gp-input" })] })] }), _jsxs("div", { className: "gp-form-grid gp-form-grid--3", children: [_jsxs("div", { className: "gp-field", children: [_jsx(Label, { htmlFor: "dogBreed", className: "gp-label", children: "Breed" }), _jsx(Input, { id: "dogBreed", name: "dogBreed", value: formData.dogBreed, onChange: handleChange, placeholder: "Golden Retriever", className: "gp-input" })] }), _jsxs("div", { className: "gp-field", children: [_jsx(Label, { htmlFor: "dogAge", className: "gp-label", children: "Age" }), _jsx(Input, { id: "dogAge", name: "dogAge", value: formData.dogAge, onChange: handleChange, placeholder: "2 years", className: "gp-input" })] }), _jsxs("div", { className: "gp-field", children: [_jsxs(Label, { htmlFor: "service", className: "gp-label", children: ["Service ", _jsx("span", { className: "gp-req", children: "*" })] }), _jsxs("select", { id: "service", name: "service", value: formData.service, onChange: handleChange, required: true, className: "gp-select", children: [_jsx("option", { value: "", children: "Select a service" }), _jsx("option", { value: "bath-brush", children: "Bath and Brush" }), _jsx("option", { value: "full-grooming", children: "Full Grooming" }), _jsx("option", { value: "haircut", children: "Hair Cut" }), _jsx("option", { value: "pet-park", children: "Pet Park" }), _jsx("option", { value: "night-stay", children: "Night Stay" }), _jsx("option", { value: "daycare", children: "Daycare" }), _jsx("option", { value: "luxury-day-boarding", children: "Luxury Day Boarding" }), _jsx("option", { value: "adventure-walk", children: "Adventure Walk" }), _jsx("option", { value: "playing-session", children: "Playing Session" }), _jsx("option", { value: "consultation", children: "Consultation" })] })] })] }), _jsxs("div", { className: "gp-field", children: [_jsx(Label, { htmlFor: "premiumAddons", className: "gp-label", children: "Premium Add-ons (Optional)" }), _jsxs("select", { id: "premiumAddons", name: "premiumAddons", value: formData.premiumAddons, onChange: handleChange, className: "gp-select", children: [_jsx("option", { value: "", children: "No add-ons" }), _jsx("option", { value: "photo-video", children: "Photo and Video Package" }), _jsx("option", { value: "special-diet", children: "Special Diet Preparation" }), _jsx("option", { value: "spa-bath", children: "Spa Bath Upgrade" }), _jsx("option", { value: "extended-play", children: "Extended Play Time" })] })] }), _jsxs("div", { className: "gp-form-grid gp-form-grid--2", children: [_jsxs("div", { className: "gp-field", children: [_jsx(Label, { htmlFor: "preferredDate", className: "gp-label", children: "Preferred Date" }), _jsx(Input, { id: "preferredDate", name: "preferredDate", type: "date", value: formData.preferredDate, onChange: handleChange, className: "gp-input" })] }), _jsxs("div", { className: "gp-field", children: [_jsx(Label, { htmlFor: "preferredTime", className: "gp-label", children: "Preferred Time" }), _jsxs("select", { id: "preferredTime", name: "preferredTime", value: formData.preferredTime, onChange: handleChange, className: "gp-select", children: [_jsx("option", { value: "", children: "Select time" }), _jsx("option", { value: "morning", children: "Morning (7AM - 12PM)" }), _jsx("option", { value: "afternoon", children: "Afternoon (12PM - 5PM)" }), _jsx("option", { value: "evening", children: "Evening (5PM - 7PM)" })] })] })] }), _jsxs("div", { className: "gp-field", children: [_jsx(Label, { htmlFor: "bookingMessage", className: "gp-label", children: "Special Requests" }), _jsx(Textarea, { id: "bookingMessage", name: "message", value: formData.message, onChange: handleChange, placeholder: "Any special needs, allergies, or requests...", rows: 4, className: "gp-textarea" })] }), _jsx("button", { type: "submit", disabled: isLoading, className: "gp-btn gp-btn--primary gp-btn--lg gp-btn--block", children: isLoading ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "gp-spinner", "aria-hidden": "true" }), "Scheduling..."] })) : (_jsxs(_Fragment, { children: [_jsx(Calendar, {}), "Schedule Appointment"] })) })] }))] }) }), _jsx(TabsContent, { value: "emergency", children: _jsxs("div", { className: "gp-card gp-emergency gp-stack", style: { gap: 24 }, children: [_jsxs("div", { className: "gp-form-card__head", style: { marginBottom: 0 }, children: [_jsxs("h2", { className: "gp-h3 gp-row", style: { gap: 10 }, children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm gp-icon-tile--berry", children: _jsx(Shield, {}) }), "Emergency Contact"] }), _jsx("p", { className: "gp-body", children: "For immediate assistance or pet emergencies, use these priority contact methods." })] }), _jsxs("div", { className: "gp-form-grid gp-form-grid--2", children: [_jsxs("div", { className: "gp-emergency__card", children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--berry", children: _jsx(Phone, {}) }), _jsx("h3", { className: "gp-h4", children: "Emergency Hotline" }), _jsx("div", { className: "gp-emergency__num", children: "+91 8265838679" }), _jsx("div", { className: "gp-small", children: "Available 24/7" }), _jsx("a", { href: "tel:+918265838679", className: "gp-btn gp-btn--danger gp-btn--block", style: { marginTop: 6 }, children: "Call Emergency Line" })] }), _jsxs("div", { className: "gp-emergency__card", children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--leaf", children: _jsx(MessageSquare, {}) }), _jsx("h3", { className: "gp-h4", children: "Urgent Text Line" }), _jsx("div", { className: "gp-emergency__num", style: { color: "var(--gp-leaf)" }, children: "+91 8265838679" }), _jsx("div", { className: "gp-small", children: "Response within 5 min" }), _jsx("a", { href: "https://wa.me/918265838679?text=I%20need%20an%20emergency%20service", target: "_blank", rel: "noopener noreferrer", className: "gp-btn gp-btn--whatsapp gp-btn--block", style: { marginTop: 6 }, children: "Send Urgent Text" })] })] }), _jsxs("div", { className: "gp-note", children: [_jsxs("h4", { className: "gp-h4 gp-row", style: { gap: 8, fontSize: "1rem" }, children: [_jsx(AlertCircle, { style: { width: 18, height: 18, color: "#b77900" } }), "What Constitutes an Emergency?"] }), _jsxs("ul", { children: [_jsx("li", { children: "Pet injury or illness requiring immediate attention" }), _jsx("li", { children: "Difficulty breathing, choking, or unconsciousness" }), _jsx("li", { children: "Severe allergic reactions or poisoning" }), _jsx("li", { children: "Behavioral emergencies or aggression incidents" }), _jsx("li", { children: "Any situation where your pet needs immediate medical care" })] })] })] }) })] }) }), _jsxs("aside", { className: "gp-stack", style: { gap: 20 }, children: [_jsxs("div", { className: "gp-card gp-card--pad", children: [_jsxs("h3", { className: "gp-h4 gp-row", style: { gap: 10, marginBottom: 18 }, children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm gp-icon-tile--teal", children: _jsx(Clock, {}) }), "Hours of Operation"] }), _jsx("div", { children: hours.map((schedule, index) => (_jsxs("div", { className: "gp-hours-row", children: [_jsxs("div", { style: { minWidth: 0 }, children: [_jsx("div", { style: { fontWeight: 700, color: "var(--gp-ink)" }, children: schedule.day }), _jsx("div", { className: "gp-small", children: schedule.hours })] }), _jsx("span", { className: `gp-pill ${schedule.status === "Open" ? "gp-pill--leaf" : "gp-pill--sun"}`, children: schedule.status })] }, index))) })] }), _jsxs("div", { className: "gp-card gp-card--pad gp-card--cream", children: [_jsxs("h3", { className: "gp-h4 gp-row", style: { gap: 10, marginBottom: 18 }, children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm", children: _jsx(Star, {}) }), "Quick Facts"] }), _jsx("ul", { className: "gp-check-list", children: displayQuickFacts.map((fact, index) => (_jsxs("li", { children: [_jsx(CheckCircle, {}), _jsx("span", { children: fact.fact })] }, index))) })] })] })] }) }) }), _jsx("section", { className: "gp-section", children: _jsxs("div", { className: "gp-container", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow gp-eyebrow--teal", children: [_jsx(MapPin, {}), "Find Us"] }), _jsxs("h2", { className: "gp-h2", children: ["Visit Our ", _jsx("span", { className: "gp-accent", children: "Facility" })] }), _jsx("p", { className: "gp-lead", children: "Come see where your furry friend will receive premium care in our state-of-the-art facility." })] }), _jsxs("div", { className: "gp-card gp-map", style: { boxShadow: "var(--gp-shadow-lg)" }, children: [_jsxs("div", { className: "gp-map__info", children: [_jsxs("div", { className: "gp-stack", style: { gap: 10 }, children: [_jsxs("h3", { className: "gp-h3 gp-row", style: { gap: 10 }, children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm", children: _jsx(MapPin, {}) }), "Our Location"] }), _jsxs("div", { children: [_jsx("div", { style: { color: "#fff", fontWeight: 600 }, children: "UPSIDC Site C, Surajpur" }), _jsx("div", { children: "Greater Noida, Tilpata Karanwas" }), _jsx("div", { children: "Uttar Pradesh 201311" })] })] }), _jsxs("div", { className: "gp-stack", style: { gap: 8 }, children: [_jsxs("h4", { className: "gp-h4 gp-row", style: { gap: 10 }, children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm", children: _jsx(Phone, {}) }), "Contact"] }), _jsx("div", { children: "+91 8265838679" })] }), _jsxs("div", { className: "gp-stack", style: { gap: 8 }, children: [_jsxs("h4", { className: "gp-h4 gp-row", style: { gap: 10 }, children: [_jsx("span", { className: "gp-icon-tile gp-icon-tile--sm", children: _jsx(Clock, {}) }), "Hours"] }), _jsxs("div", { className: "gp-stack", style: { gap: 2 }, children: [_jsx("div", { children: "Mon-Fri: 7:00 AM - 7:00 PM" }), _jsx("div", { children: "Sat: 8:00 AM - 6:00 PM" }), _jsx("div", { children: "Sun: 9:00 AM - 5:00 PM" })] })] }), _jsxs("button", { type: "button", onClick: () => window.open("https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D", "_blank"), className: "gp-btn gp-btn--primary gp-btn--block", style: { marginTop: "auto" }, children: [_jsx(MapPin, {}), "Get Directions"] })] }), _jsx("div", { className: "gp-map__frame", children: _jsx("iframe", { title: "Googlypet location map", src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.589054164285!2d77.5338793!3d28.522009200000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cebdee1fb682b%3A0x9822d36f82241f7!2sGooglypet!5e0!3m2!1sen!2sin!4v1760855371257!5m2!1sen!2sin", width: "100%", height: "100%", style: { border: 0 }, allowFullScreen: true, loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }) })] })] }) }), _jsx("section", { className: "gp-section gp-section--tint", children: _jsxs("div", { className: "gp-container gp-container--narrow", children: [_jsxs("div", { className: "gp-section-head", children: [_jsxs("span", { className: "gp-eyebrow", children: [_jsx(MessageSquare, {}), "FAQ"] }), _jsxs("h2", { className: "gp-h2", children: ["Frequently Asked ", _jsx("span", { className: "gp-accent", children: "Questions" })] }), _jsx("p", { className: "gp-lead", children: "Get quick answers to common questions about our services and facility." })] }), _jsx("div", { className: "gp-faq", children: displayFaqs.map((faq, index) => (_jsxs("details", { className: "gp-faq__item", open: index === 0, children: [_jsxs("summary", { className: "gp-faq__q", children: [faq.question, _jsx("span", { className: "gp-faq__icon", "aria-hidden": "true", children: _jsx(Plus, {}) })] }), _jsx("div", { className: "gp-faq__a", children: faq.answer })] }, index))) }), _jsxs("div", { className: "gp-stack", style: { alignItems: "center", marginTop: 40, gap: 14 }, children: [_jsx("p", { className: "gp-body", children: "Still have questions?" }), _jsxs("button", { type: "button", onClick: () => {
                                                setActiveForm("contact");
                                                setTimeout(() => {
                                                    contactFormsRef.current?.scrollIntoView({
                                                        behavior: "smooth",
                                                        block: "start",
                                                    });
                                                }, 100);
                                            }, className: "gp-btn gp-btn--dark gp-btn--lg", children: ["Ask Us Anything", _jsx(ArrowRight, { className: "gp-btn__arrow" })] })] })] }) })] })] }));
}
