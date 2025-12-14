import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
export function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        dogName: "",
        service: "",
        message: ""
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            const payload = {
                name: formData.name,
                email: formData.email,
                dogName: formData.dogName,
                phone: formData.phone,
                service: formData.service,
                subject: `New inquiry from ${formData.name} about ${formData.service}`,
                message: formData.message,
                submittedAt: new Date().toISOString(),
            };
            const API_URL = import.meta.env?.VITE_API_URL || "https://googlypet.onrender.com";
            const response = await fetch(`${API_URL}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || 'Failed to send message');
            }
            setIsSubmitted(true);
            setFormData({
                name: "",
                email: "",
                phone: "",
                dogName: "",
                service: "",
                message: ""
            });
            // Reset form state after 3 seconds
            setTimeout(() => setIsSubmitted(false), 3000);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to send message');
            setTimeout(() => setError(null), 5000);
        }
        finally {
            setIsLoading(false);
        }
    };
    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };
    const contactInfo = [
        {
            icon: Phone,
            title: "Call Us",
            details: "(826) 583-8679",
            subtext: "Mon-Sun: 7AM - 7PM",
            color: "bg-blue-500"
        },
        {
            icon: Mail,
            title: "Email Us",
            details: "hello@googlypet.com",
            subtext: "We respond within 2 hours",
            color: "bg-purple-500"
        },
        {
            icon: MapPin,
            title: "Visit Us",
            details: "123 Pet Care Lane",
            subtext: "San Francisco, CA 94102",
            color: "bg-pink-500"
        },
        {
            icon: Clock,
            title: "Hours",
            details: "7AM - 7PM",
            subtext: "Open 7 days a week",
            color: "bg-green-500"
        }
    ];
    return (_jsx("section", { id: "contact", className: "py-20 bg-gradient-to-br from-gray-50 to-blue-50", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsxs("div", { className: "inline-flex items-center gap-2 bg-blue-100 rounded-full px-4 py-2 mb-4", children: [_jsx(Phone, { className: "w-4 h-4 text-blue-600" }), _jsx("span", { className: "text-sm text-blue-800", children: "Contact Us" })] }), _jsxs("h2", { className: "text-3xl md:text-4xl font-bold text-gray-900 mb-4", children: ["Let's Get Your Dog", _jsx("span", { className: "bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent", children: " Started Today" })] }), _jsx("p", { className: "text-lg text-gray-600 max-w-3xl mx-auto", children: "Ready to give your furry friend the best care possible? Get in touch with us to schedule a visit or ask any questions you might have." })] }), _jsxs("div", { className: "grid lg:grid-cols-3 gap-12", children: [_jsxs("div", { "data-section": "contact-phone", className: "lg:col-span-1", children: [_jsx("h3", { className: "text-xl font-semibold text-gray-900 mb-8", children: "Get in Touch" }), _jsx("div", { className: "space-y-6 mb-8", children: contactInfo.map((info, index) => (_jsxs("div", { className: "flex items-start gap-4", children: [_jsx("div", { className: `w-12 h-12 ${info.color} rounded-lg flex items-center justify-center flex-shrink-0`, children: _jsx(info.icon, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { children: [_jsx("h4", { className: "font-semibold text-gray-900 mb-1", children: info.title }), _jsx("p", { className: "text-gray-700 mb-1", children: info.details }), _jsx("p", { className: "text-sm text-gray-500", children: info.subtext })] })] }, index))) }), _jsxs(Card, { className: "border-0 bg-white/80 backdrop-blur-sm", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { className: "text-lg", children: "Quick Facts" }) }), _jsxs(CardContent, { className: "space-y-3", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500" }), _jsx("span", { className: "text-sm text-gray-600", children: "Licensed & Insured Facility" })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500" }), _jsx("span", { className: "text-sm text-gray-600", children: "Free Initial Consultation" })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500" }), _jsx("span", { className: "text-sm text-gray-600", children: "24/7 Emergency Support" })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(CheckCircle, { className: "w-4 h-4 text-green-500" }), _jsx("span", { className: "text-sm text-gray-600", children: "Daily Photo Updates" })] })] })] })] }), _jsx("div", { className: "lg:col-span-2", children: _jsxs(Card, { className: "border-0 shadow-xl bg-white", children: [_jsxs(CardHeader, { children: [_jsx(CardTitle, { className: "text-xl", children: "Schedule a Visit or Ask Questions" }), _jsx("p", { className: "text-gray-600", children: "Fill out the form below and we'll get back to you within 2 hours." })] }), _jsxs(CardContent, { children: [error && (_jsx("div", { className: "mb-6 p-4 bg-red-50 border border-red-200 rounded-lg", children: _jsx("p", { className: "text-red-600 text-sm", children: error }) })), isSubmitted ? (_jsxs("div", { className: "text-center py-12", children: [_jsx(CheckCircle, { className: "w-16 h-16 text-green-500 mx-auto mb-4" }), _jsx("h3", { className: "text-xl font-semibold text-gray-900 mb-2", children: "Thank You!" }), _jsx("p", { className: "text-gray-600", children: "We've received your message and will get back to you within 2 hours." })] })) : (_jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "name", children: "Your Name" }), _jsx(Input, { id: "name", name: "name", value: formData.name, onChange: handleChange, placeholder: "John Doe", required: true, className: "mt-1" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "dogName", children: "Dog's Name" }), _jsx(Input, { id: "dogName", name: "dogName", value: formData.dogName, onChange: handleChange, placeholder: "Max", className: "mt-1" })] })] }), _jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "email", children: "Email Address" }), _jsx(Input, { id: "email", name: "email", type: "email", value: formData.email, onChange: handleChange, placeholder: "john@example.com", required: true, className: "mt-1" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "phone", children: "Phone Number" }), _jsx(Input, { id: "phone", name: "phone", type: "tel", value: formData.phone, onChange: handleChange, placeholder: "(555) 123-4567", className: "mt-1" })] })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "service", children: "Service Interested In" }), _jsxs("select", { id: "service", name: "service", value: formData.service, onChange: handleChange, className: "mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent", children: [_jsx("option", { value: "", children: "Select a service" }), _jsx("option", { value: "boarding", children: "Dog Boarding" }), _jsx("option", { value: "daycare", children: "Dog Daycare" }), _jsx("option", { value: "grooming", children: "Professional Grooming" }), _jsx("option", { value: "walking", children: "Dog Walking" }), _jsx("option", { value: "multiple", children: "Multiple Services" }), _jsx("option", { value: "consultation", children: "Just have questions" })] })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "message", children: "Message" }), _jsx(Textarea, { id: "message", name: "message", value: formData.message, onChange: handleChange, placeholder: "Tell us about your dog and what you're looking for...", rows: 4, className: "mt-1" })] }), _jsx(Button, { type: "submit", size: "lg", disabled: isLoading, className: "w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed", children: isLoading ? (_jsxs(_Fragment, { children: [_jsxs("svg", { className: "animate-spin -ml-1 mr-3 h-5 w-5 text-white", xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", children: [_jsx("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }), _jsx("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" })] }), "Sending..."] })) : (_jsxs(_Fragment, { children: [_jsx(Send, { className: "w-4 h-4 mr-2" }), "Send Message"] })) }), _jsx("p", { className: "text-sm text-gray-500 text-center", children: "By submitting this form, you agree to our privacy policy and terms of service." })] }))] })] }) })] }), _jsxs("div", { className: "mt-16 grid lg:grid-cols-2 gap-12", children: [_jsx("div", { className: "bg-gray-200 rounded-3xl h-64 flex items-center justify-center", children: _jsxs("div", { className: "text-center", children: [_jsx(MapPin, { className: "w-12 h-12 text-gray-400 mx-auto mb-2" }), _jsx("p", { className: "text-gray-600", children: "Interactive Map" }), _jsx("p", { className: "text-sm text-gray-500", children: "123 Pet Care Lane, San Francisco, CA" })] }) }), _jsxs("div", { className: "space-y-6", children: [_jsx("h3", { className: "text-xl font-semibold text-gray-900", children: "Before Your First Visit" }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-start gap-3", children: [_jsx("div", { className: "w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5", children: _jsx("span", { className: "text-white text-sm", children: "1" }) }), _jsxs("div", { children: [_jsx("h4", { className: "font-medium text-gray-900", children: "Bring Vaccination Records" }), _jsx("p", { className: "text-sm text-gray-600", children: "Current rabies, DHPP, and bordetella vaccinations required" })] })] }), _jsxs("div", { className: "flex items-start gap-3", children: [_jsx("div", { className: "w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5", children: _jsx("span", { className: "text-white text-sm", children: "2" }) }), _jsxs("div", { children: [_jsx("h4", { className: "font-medium text-gray-900", children: "Schedule a Meet & Greet" }), _jsx("p", { className: "text-sm text-gray-600", children: "Free consultation to ensure your dog is comfortable" })] })] }), _jsxs("div", { className: "flex items-start gap-3", children: [_jsx("div", { className: "w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5", children: _jsx("span", { className: "text-white text-sm", children: "3" }) }), _jsxs("div", { children: [_jsx("h4", { className: "font-medium text-gray-900", children: "Complete Intake Form" }), _jsx("p", { className: "text-sm text-gray-600", children: "Tell us about feeding, medication, and special needs" })] })] })] })] })] })] }) }));
}
