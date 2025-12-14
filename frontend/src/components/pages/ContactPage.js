import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useRef, useEffect } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageSquare, Calendar, Shield, AlertCircle, } from "lucide-react";
import { Helmet } from "react-helmet";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Skeleton } from "../ui/skeleton";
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
                    setQuickFacts(factsData);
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
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Contact Us | Googly Pet" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/contact" }), _jsx("meta", { name: "description", content: "Contact Googly Pet for inquiries, bookings, and support. Call, WhatsApp, email, or visit our premium pet care facility in Greater Noida." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number" })] }), _jsxs("div", { className: "min-h-screen pt-8 w-full overflow-x-hidden", children: [_jsx("section", { className: "py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs(Badge, { className: "bg-violet-500/20 text-violet-400 border-violet-500/30 mb-6", children: [_jsx(Phone, { className: "w-4 h-4 mr-2" }), "Get in Touch"] }), _jsxs("h1", { className: "text-5xl md:text-6xl font-bold text-foreground mb-6", children: ["Let's Start Your Pet's", _jsx("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent block", children: "Journey with Us" })] }), _jsx("p", { className: "text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed", children: "Ready to give your furry friend the premium care they deserve? We're here to answer your questions and help you get started with our exceptional services." })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16", children: contactMethods.length === 0
                                        ? // Skeleton loaders
                                            [1, 2, 3].map((index) => (_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 text-center", children: [_jsxs(CardHeader, { children: [_jsx(Skeleton, { className: "w-16 h-16 bg-accent rounded-2xl mx-auto mb-4" }), _jsx(Skeleton, { className: "h-5 w-24 mx-auto" })] }), _jsxs(CardContent, { className: "space-y-3", children: [_jsx(Skeleton, { className: "h-4 w-32 mx-auto" }), _jsx(Skeleton, { className: "h-3 w-28 mx-auto" }), _jsx(Skeleton, { className: "h-3 w-24 mx-auto" }), _jsx(Skeleton, { className: "h-8 w-full mt-3 rounded" })] })] }, index)))
                                        : // Actual contact methods
                                            contactMethods.map((method, index) => (_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-2xl group text-center", children: [_jsxs(CardHeader, { children: [_jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${method.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`, children: _jsx(method.icon, { className: "w-8 h-8 text-white" }) }), _jsx(CardTitle, { className: "text-lg text-foreground", children: method.title })] }), _jsxs(CardContent, { className: "space-y-2", children: [_jsx("div", { className: "font-semibold text-foreground text-sm break-words", children: method.primary }), _jsx("div", { className: "text-sm text-muted-foreground", children: method.secondary }), _jsx("div", { className: "text-xs text-muted-foreground", children: method.tertiary }), _jsx(Button, { onClick: method.onClick, variant: "outline", size: "sm", className: "w-full mt-3 border-primary/30 hover:border-primary", children: method.action })] })] }, index))) })] }) }), _jsx("section", { className: "py-20", "data-section": "contact-forms", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "grid lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12", children: [_jsx("div", { className: "lg:col-span-2", ref: contactFormsRef, children: _jsxs(Tabs, { value: activeForm, onValueChange: setActiveForm, className: "w-full", children: [_jsxs(TabsList, { className: "inline-flex w-full sm:w-auto gap-0.5 sm:gap-1 bg-card/50 backdrop-blur-sm border border-primary/20 rounded-full p-1 mb-3 sm:mb-6", children: [_jsxs(TabsTrigger, { value: "contact", className: "h-7 sm:h-8 px-1.5 sm:px-3 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-500 data-[state=active]:to-cyan-500 data-[state=active]:text-white transition-all duration-300 text-[10px] sm:text-xs md:text-sm", children: [_jsx(MessageSquare, { className: "w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" }), _jsx("span", { className: "hidden xs:inline", children: "General" })] }), _jsxs(TabsTrigger, { value: "booking", className: "h-7 sm:h-8 px-1.5 sm:px-3 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-violet-500 data-[state=active]:text-white transition-all duration-300 text-[10px] sm:text-xs md:text-sm", children: [_jsx(Calendar, { className: "w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" }), _jsx("span", { className: "hidden xs:inline", children: "Booking" })] }), _jsxs(TabsTrigger, { value: "emergency", className: "h-7 sm:h-8 px-1.5 sm:px-3 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-orange-500 data-[state=active]:text-white transition-all duration-300 text-[10px] sm:text-xs md:text-sm", children: [_jsx(Shield, { className: "w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" }), _jsx("span", { className: "hidden xs:inline", children: "Emergency" })] })] }), _jsx(TabsContent, { value: "contact", children: _jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl min-h-[350px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[600px]", children: [_jsxs(CardHeader, { className: "pb-3 sm:pb-4 md:pb-6 lg:pb-8", children: [_jsx(CardTitle, { className: "text-base sm:text-lg md:text-xl lg:text-2xl text-foreground", children: "Contact Us" }), _jsx(CardDescription, { className: "text-xs sm:text-sm md:text-base mt-2 sm:mt-3 md:mt-4", children: "Fill out the form below and we'll get back to you within 2 hours." })] }), _jsx(CardContent, { className: "px-3 sm:px-4 md:px-6", children: _jsxs("div", { children: [error && (_jsx("div", { className: "mb-4 sm:mb-6 p-2 sm:p-4 bg-red-50/50 border border-red-200 rounded-lg backdrop-blur-sm", children: _jsx("p", { className: "text-red-600 text-xs sm:text-sm", children: error }) })), isSubmitted ? (_jsxs("div", { className: "text-center py-6 sm:py-8 md:py-12", children: [_jsx(CheckCircle, { className: "w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-green-500 mx-auto mb-2 sm:mb-3 md:mb-4" }), _jsx("h3", { className: "text-base sm:text-lg md:text-xl font-semibold text-foreground mb-1 sm:mb-2", children: "Thank You!" }), _jsx("p", { className: "text-xs sm:text-sm md:text-base text-muted-foreground", children: "Your message has been sent successfully." })] })) : (_jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 sm:space-y-5 md:space-y-7 lg:space-y-9", children: [_jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 md:gap-7", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "name", className: "text-xs sm:text-sm md:text-base", children: "Your Name *" }), _jsx(Input, { id: "name", name: "name", value: formData.name, onChange: handleChange, placeholder: "John Doe", required: true, className: "mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "email", className: "text-xs sm:text-sm md:text-base", children: "Email Address *" }), _jsx(Input, { id: "email", name: "email", type: "email", value: formData.email, onChange: handleChange, placeholder: "john@example.com", required: true, className: "mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm" })] })] }), _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 md:gap-7", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "phone", className: "text-xs sm:text-sm md:text-base", children: "Phone Number" }), _jsx(Input, { id: "phone", name: "phone", type: "tel", value: formData.phone, onChange: handleChange, placeholder: "(555) 123-4567", className: "mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "dogName", className: "text-xs sm:text-sm md:text-base", children: "Pet's Name" }), _jsx(Input, { id: "dogName", name: "dogName", value: formData.dogName, onChange: handleChange, placeholder: "Max", className: "mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm" })] })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "message", className: "text-xs sm:text-sm md:text-base", children: "Message *" }), _jsx(Textarea, { id: "message", name: "message", value: formData.message, onChange: handleChange, placeholder: "Tell us about your pet and what you're looking for...", rows: 3, className: "mt-1 text-xs sm:text-sm md:text-base resize-none md:min-h-[120px] lg:min-h-[150px]" })] }), _jsx(Button, { type: "submit", size: "sm", disabled: isLoading, className: "w-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white py-2 sm:py-2.5 md:py-3 lg:py-4 rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg text-xs sm:text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed", children: isLoading ? (_jsxs(_Fragment, { children: [_jsxs("svg", { className: "animate-spin -ml-1 mr-2 h-3 w-3 sm:h-4 sm:w-4 text-white", xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", children: [_jsx("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }), _jsx("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" })] }), "Sending..."] })) : (_jsxs(_Fragment, { children: [_jsx(Send, { className: "w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 mr-1 sm:mr-2" }), "Send Message"] })) })] }))] }) })] }) }), _jsx(TabsContent, { value: "booking", children: _jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl min-h-[350px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[600px]", children: [_jsxs(CardHeader, { className: "pb-3 sm:pb-4 md:pb-6 lg:pb-8", children: [_jsx(CardTitle, { className: "text-base sm:text-lg md:text-xl lg:text-2xl text-foreground", children: "Book a Service" }), _jsx(CardDescription, { className: "text-xs sm:text-sm md:text-base mt-2 sm:mt-3 md:mt-4", children: "Schedule a service or consultation. We'll confirm your appointment within 2 hours." })] }), _jsxs(CardContent, { className: "px-3 sm:px-4 md:px-6", children: [error && (_jsx("div", { className: "mb-4 sm:mb-6 p-2 sm:p-4 bg-red-50 border-2 border-red-500 rounded-lg backdrop-blur-sm shadow-lg", children: _jsxs("div", { className: "flex items-center gap-2 sm:gap-3", children: [_jsx(AlertCircle, { className: "w-4 h-4 sm:w-5 sm:h-5 text-red-600 shrink-0" }), _jsx("p", { className: "text-red-700 font-semibold text-xs sm:text-sm", children: error })] }) })), _jsx("div", { children: isSubmitted ? (_jsxs("div", { className: "text-center py-6 sm:py-8 md:py-12", children: [_jsx(CheckCircle, { className: "w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-green-500 mx-auto mb-2 sm:mb-3 md:mb-4" }), _jsx("h3", { className: "text-base sm:text-lg md:text-xl font-semibold text-foreground mb-1 sm:mb-2", children: "Booking Received!" }), _jsx("p", { className: "text-xs sm:text-sm md:text-base text-muted-foreground", children: "We'll confirm your appointment within 2 hours." })] })) : (_jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 sm:space-y-5 md:space-y-7 lg:space-y-9", children: [_jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 md:gap-7", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "bookingName", className: "text-xs sm:text-sm md:text-base", children: "Your Name *" }), _jsx(Input, { id: "bookingName", name: "name", value: formData.name, onChange: handleChange, placeholder: "John Doe", required: true, className: "mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "bookingEmail", className: "text-xs sm:text-sm md:text-base", children: "Email Address *" }), _jsx(Input, { id: "bookingEmail", name: "email", type: "email", value: formData.email, onChange: handleChange, placeholder: "you@example.com", required: true, className: "mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "bookingPhone", className: "text-xs sm:text-sm md:text-base", children: "Phone Number *" }), _jsx(Input, { id: "bookingPhone", name: "phone", type: "tel", value: formData.phone, onChange: handleChange, placeholder: "+91 1234567890", pattern: "[+]?[0-9]{10,13}", title: "Please enter a valid phone number", required: true, className: "mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "bookingDogName", className: "text-xs sm:text-sm md:text-base", children: "Pet's Name *" }), _jsx(Input, { id: "bookingDogName", name: "dogName", value: formData.dogName, onChange: handleChange, placeholder: "Max", required: true, className: "mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm" })] })] }), _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 md:gap-7", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "dogBreed", className: "text-xs sm:text-sm md:text-base", children: "Breed" }), _jsx(Input, { id: "dogBreed", name: "dogBreed", value: formData.dogBreed, onChange: handleChange, placeholder: "Golden Retriever", className: "mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "dogAge", className: "text-xs sm:text-sm md:text-base", children: "Age" }), _jsx(Input, { id: "dogAge", name: "dogAge", value: formData.dogAge, onChange: handleChange, placeholder: "2 years", className: "mt-1 h-8 sm:h-9 md:h-10 lg:h-12 text-xs sm:text-sm" })] }), _jsxs("div", { className: "sm:col-span-2 md:col-span-1", children: [_jsx(Label, { htmlFor: "service", className: "text-xs sm:text-sm md:text-base", children: "Service *" }), _jsxs("select", { id: "service", name: "service", value: formData.service, onChange: handleChange, required: true, className: "mt-1 w-full h-8 sm:h-9 md:h-10 lg:h-12 px-2 sm:px-3 border border-input bg-input-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-xs sm:text-sm md:text-base", children: [_jsx("option", { value: "", children: "Select a service" }), _jsx("option", { value: "bath-brush", children: "Bath and Brush" }), _jsx("option", { value: "full-grooming", children: "Full Grooming" }), _jsx("option", { value: "haircut", children: "Hair Cut" }), _jsx("option", { value: "pet-park", children: "Pet Park" }), _jsx("option", { value: "night-stay", children: "Night Stay" }), _jsx("option", { value: "daycare", children: "Daycare" }), _jsx("option", { value: "luxury-day-boarding", children: "Luxury Day Boarding" }), _jsx("option", { value: "adventure-walk", children: "Adventure Walk" }), _jsx("option", { value: "playing-session", children: "Playing Session" }), _jsx("option", { value: "consultation", children: "Consultation" })] })] })] }), _jsx("div", { className: "grid grid-cols-1 gap-3 sm:gap-5 md:gap-7", children: _jsxs("div", { children: [_jsx(Label, { htmlFor: "premiumAddons", className: "text-xs sm:text-sm md:text-base", children: "Premium Add-ons (Optional)" }), _jsxs("select", { id: "premiumAddons", name: "premiumAddons", value: formData.premiumAddons, onChange: handleChange, className: "mt-1 w-full h-8 sm:h-9 md:h-10 lg:h-12 px-2 sm:px-3 border border-input bg-input-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-xs sm:text-sm md:text-base", children: [_jsx("option", { value: "", children: "No add-ons" }), _jsx("option", { value: "photo-video", children: "Photo and Video Package" }), _jsx("option", { value: "special-diet", children: "Special Diet Preparation" }), _jsx("option", { value: "spa-bath", children: "Spa Bath Upgrade" }), _jsx("option", { value: "extended-play", children: "Extended Play Time" })] })] }) }), _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 md:gap-6", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "preferredDate", className: "text-sm sm:text-base", children: "Preferred Date" }), _jsx(Input, { id: "preferredDate", name: "preferredDate", type: "date", value: formData.preferredDate, onChange: handleChange, className: "mt-1 h-10 sm:h-12" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "preferredTime", className: "text-sm sm:text-base", children: "Preferred Time" }), _jsxs("select", { id: "preferredTime", name: "preferredTime", value: formData.preferredTime, onChange: handleChange, className: "mt-1 w-full h-10 sm:h-12 px-3 border border-input bg-input-background rounded-md focus:outline-none focus:ring-2 focus:ring-ring text-sm sm:text-base", children: [_jsx("option", { value: "", children: "Select time" }), _jsx("option", { value: "morning", children: "Morning (7AM - 12PM)" }), _jsx("option", { value: "afternoon", children: "Afternoon (12PM - 5PM)" }), _jsx("option", { value: "evening", children: "Evening (5PM - 7PM)" })] })] })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "bookingMessage", className: "text-sm sm:text-base", children: "Special Requests" }), _jsx(Textarea, { id: "bookingMessage", name: "message", value: formData.message, onChange: handleChange, placeholder: "Any special needs, allergies, or requests...", rows: 4, className: "mt-1 sm:rows-5 lg:rows-6 md:min-h-[120px] lg:min-h-[150px]" })] }), _jsx(Button, { type: "submit", size: "lg", disabled: isLoading, className: "w-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white py-4 sm:py-5 lg:py-6 rounded-2xl shadow-xl text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed", children: isLoading ? (_jsxs(_Fragment, { children: [_jsxs("svg", { className: "animate-spin -ml-1 mr-3 h-5 w-5 text-white", xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", children: [_jsx("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }), _jsx("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" })] }), "Scheduling..."] })) : (_jsxs(_Fragment, { children: [_jsx(Calendar, { className: "w-3 h-3 sm:w-4 sm:h-4 mr-2" }), "Schedule Appointment"] })) })] })) })] })] }) }), _jsx(TabsContent, { value: "emergency", children: _jsxs(Card, { className: "bg-gradient-to-br from-red-500/10 to-orange-500/10 border-red-500/30 shadow-xl min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]", children: [_jsxs(CardHeader, { className: "pb-4 sm:pb-6 lg:pb-8", children: [_jsxs(CardTitle, { className: "text-xl sm:text-2xl text-foreground flex items-center gap-2", children: [_jsx(Shield, { className: "w-5 h-5 sm:w-6 sm:h-6 text-red-500" }), "Emergency Contact"] }), _jsx(CardDescription, { className: "text-sm sm:text-base mt-2 sm:mt-3 md:mt-4", children: "For immediate assistance or pet emergencies, use these priority contact methods." })] }), _jsxs(CardContent, { className: "space-y-4 sm:space-y-6 lg:space-y-8", children: [_jsxs("div", { className: "grid md:grid-cols-2 gap-4 sm:gap-6", children: [_jsx(Card, { className: "bg-red-500/10 border-red-500/30", children: _jsx(CardContent, { className: "p-4 sm:p-6 lg:p-8 text-center", children: _jsxs("div", { children: [_jsx(Phone, { className: "w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-red-500 mx-auto mb-2 sm:mb-3 lg:mb-4" }), _jsx("h3", { className: "text-sm sm:text-base font-semibold text-foreground mb-2 sm:mb-3", children: "Emergency Hotline" }), _jsx("div", { className: "text-lg sm:text-xl lg:text-2xl font-bold text-red-500 mb-1 sm:mb-2", children: "+91 8265838679" }), _jsx("div", { className: "text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 lg:mb-4", children: "Available 24/7" }), _jsx(Button, { asChild: true, className: "w-full mt-1 sm:mt-2 bg-red-500 hover:bg-red-600 h-9 sm:h-10 lg:h-12 text-xs sm:text-sm", children: _jsx("a", { href: "tel:+918265838679", children: "Call Emergency Line" }) })] }) }) }), _jsx(Card, { className: "bg-orange-500/10 border-orange-500/30", children: _jsx(CardContent, { className: "p-4 sm:p-6 lg:p-8 text-center", children: _jsxs("div", { children: [_jsx(MessageSquare, { className: "w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 text-orange-500 mx-auto mb-2 sm:mb-3 lg:mb-4" }), _jsx("h3", { className: "text-sm sm:text-base font-semibold text-foreground mb-2 sm:mb-3", children: "Urgent Text Line" }), _jsx("div", { className: "text-lg sm:text-xl lg:text-2xl font-bold text-orange-500 mb-1 sm:mb-2", children: "+91 8265838679" }), _jsx("div", { className: "text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 lg:mb-4", children: "Response within 5 min" }), _jsx(Button, { asChild: true, className: "w-full mt-1 sm:mt-2 bg-orange-500 hover:bg-orange-600 h-9 sm:h-10 lg:h-12 text-xs sm:text-sm", children: _jsx("a", { href: "https://wa.me/918265838679?text=I%20need%20an%20emergency%20service", target: "_blank", rel: "noopener noreferrer", children: "Send Urgent Text" }) })] }) }) })] }), _jsxs("div", { className: "bg-yellow-500/10 border border-yellow-500/30 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8", children: [_jsxs("h4", { className: "text-sm sm:text-base font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 flex-shrink-0" }), "What Constitutes an Emergency?"] }), _jsxs("ul", { className: "space-y-2 sm:space-y-3 text-xs sm:text-sm text-muted-foreground", children: [_jsx("li", { children: "\u2022 Pet injury or illness requiring immediate attention" }), _jsx("li", { children: "\u2022 Difficulty breathing, choking, or unconsciousness" }), _jsx("li", { children: "\u2022 Severe allergic reactions or poisoning" }), _jsx("li", { children: "\u2022 Behavioral emergencies or aggression incidents" }), _jsx("li", { children: "\u2022 Any situation where your pet needs immediate medical care" })] })] })] })] }) })] }) }), _jsxs("div", { className: "space-y-4 sm:space-y-6 lg:space-y-8", children: [_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20", children: [_jsx(CardHeader, { className: "pb-3 sm:pb-4 lg:pb-6", children: _jsxs(CardTitle, { className: "text-lg sm:text-xl text-foreground flex items-center gap-2", children: [_jsx(Clock, { className: "w-4 h-4 sm:w-5 sm:h-5" }), "Hours of Operation"] }) }), _jsx(CardContent, { className: "space-y-2 sm:space-y-3", children: hours.map((schedule, index) => (_jsxs("div", { className: "flex justify-between items-center gap-2", children: [_jsxs("div", { className: "flex-1 min-w-0", children: [_jsx("div", { className: "text-sm sm:text-base font-medium text-foreground truncate", children: schedule.day }), _jsx("div", { className: "text-xs sm:text-sm text-muted-foreground truncate", children: schedule.hours })] }), _jsx(Badge, { variant: schedule.status === "Open" ? "default" : "secondary", className: "flex-shrink-0 text-xs sm:text-sm", children: schedule.status })] }, index))) })] }), _jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20", children: [_jsx(CardHeader, { className: "pb-3 sm:pb-4 lg:pb-6", children: _jsx(CardTitle, { className: "text-lg sm:text-xl text-foreground", children: "Quick Facts" }) }), _jsx(CardContent, { className: "space-y-2 sm:space-y-3", children: displayQuickFacts.map((fact, index) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-3 h-3 sm:w-4 sm:h-4 text-green-500 flex-shrink-0" }), _jsx("span", { className: "text-xs sm:text-sm text-muted-foreground", children: fact.fact })] }, index))) })] })] })] }) }) }), _jsx("section", { className: "py-20 bg-gradient-to-br from-violet-900/10 to-cyan-900/10", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-12", children: [_jsxs(Badge, { className: "bg-violet-500/20 text-violet-400 border-violet-500/30 mb-6", children: [_jsx(MapPin, { className: "w-4 h-4 mr-2" }), "Find Us"] }), _jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Visit Our", _jsxs("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent", children: [" ", "Facility"] })] }), _jsx("p", { className: "text-xl text-muted-foreground max-w-3xl mx-auto", children: "Come see where your furry friend will receive premium care in our state-of-the-art facility." })] }), _jsx(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 shadow-2xl overflow-hidden", children: _jsx(CardContent, { className: "p-0", children: _jsxs("div", { className: "grid lg:grid-cols-3", children: [_jsx("div", { className: "lg:col-span-1 p-8 bg-gradient-to-br from-violet-500/10 to-cyan-500/10", children: _jsxs("div", { className: "space-y-6", children: [_jsxs("div", { children: [_jsxs("h3", { className: "text-2xl font-bold text-foreground mb-4 flex items-center gap-2", children: [_jsx(MapPin, { className: "w-6 h-6 text-violet-400" }), "Our Location"] }), _jsxs("div", { className: "space-y-2", children: [_jsx("div", { className: "font-medium text-foreground", children: "UPSIDC Site C, Surajpur" }), _jsx("div", { className: "text-sm text-muted-foreground", children: "Greater Noida, Tilpata Karanwas" }), _jsx("div", { className: "text-sm text-muted-foreground", children: "Uttar Pradesh 201311" })] })] }), _jsxs("div", { children: [_jsxs("h4", { className: "font-semibold text-foreground mb-2 flex items-center gap-2", children: [_jsx(Phone, { className: "w-5 h-5 text-cyan-400" }), "Contact"] }), _jsx("div", { className: "text-sm text-muted-foreground", children: "+91 8265838679" })] }), _jsxs("div", { children: [_jsxs("h4", { className: "font-semibold text-foreground mb-2 flex items-center gap-2", children: [_jsx(Clock, { className: "w-5 h-5 text-pink-400" }), "Hours"] }), _jsxs("div", { className: "text-sm text-muted-foreground space-y-1", children: [_jsx("div", { children: "Mon-Fri: 7:00 AM - 7:00 PM" }), _jsx("div", { children: "Sat: 8:00 AM - 6:00 PM" }), _jsx("div", { children: "Sun: 9:00 AM - 5:00 PM" })] })] }), _jsxs(Button, { onClick: () => window.open("https://www.google.com/maps/place/Googlypet/@28.522009,77.533879,16z/data=!4m6!3m5!1s0x390cebdee1fb682b:0x9822d36f82241f7!8m2!3d28.5220092!4d77.5338793!16s%2Fg%2F11ykh84_kn!5m1!1e1?hl=en&entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D", "_blank"), className: "w-full bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600", children: [_jsx(MapPin, { className: "w-4 h-4 mr-2" }), "Get Directions"] })] }) }), _jsx("div", { className: "lg:col-span-2 h-[500px]", children: _jsx("iframe", { src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.589054164285!2d77.5338793!3d28.522009200000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cebdee1fb682b%3A0x9822d36f82241f7!2sGooglypet!5e0!3m2!1sen!2sin!4v1760855371257!5m2!1sen!2sin", width: "100%", height: "100%", style: { border: 0 }, allowFullScreen: true, loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }) })] }) }) })] }) }), _jsx("section", { className: "py-20 bg-card/30", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Frequently Asked", _jsxs("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent", children: [" ", "Questions"] })] }), _jsx("p", { className: "text-xl text-muted-foreground", children: "Get quick answers to common questions about our services and facility." })] }), _jsx("div", { className: "space-y-6", children: displayFaqs.map((faq, index) => (_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { className: "text-lg text-foreground", children: faq.question }) }), _jsx(CardContent, { children: _jsx("p", { className: "text-muted-foreground leading-relaxed", children: faq.answer }) })] }, index))) }), _jsxs("div", { className: "text-center mt-12", children: [_jsx("p", { className: "text-muted-foreground mb-4", children: "Still have questions?" }), _jsx(Button, { onClick: () => {
                                                setActiveForm("contact");
                                                setTimeout(() => {
                                                    contactFormsRef.current?.scrollIntoView({
                                                        behavior: "smooth",
                                                        block: "start",
                                                    });
                                                }, 100);
                                            }, variant: "outline", size: "lg", className: "border-primary/30 hover:border-primary h-12", children: "Ask Us Anything" })] })] }) })] })] }));
}
