import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Star, Heart, ChevronLeft, ChevronRight, Quote, Award, } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { Helmet } from "react-helmet";
export function TestimonialsPage({ onNavigate }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [filterRating, setFilterRating] = useState("all");
    const [filterService, setFilterService] = useState("all");
    const testimonials = [
        {
            id: 1,
            name: "Priya & Max",
            location: "San Francisco, CA",
            dogName: "Max",
            dogBreed: "Golden Retriever",
            rating: 5,
            service: "boarding",
            date: "2024-01-15",
            text: "googlypet has been absolutely incredible! Max loves going there and the staff treats him like family. I never worry when I'm traveling for work because I know he's in the best hands possible. The daily photos and updates give me such peace of mind.",
            image: "https://images.unsplash.com/photo-1695071319752-371dcee7bb97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMHBsYXlpbmd8ZW58MXx8fHwxNzU5NzY2OTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            highlight: "Treats him like family",
            verified: true,
            featured: true,
        },
        {
            id: 2,
            name: "Arjun & Luna",
            location: "Oakland, CA",
            dogName: "Luna",
            dogBreed: "Border Collie Mix",
            rating: 5,
            service: "daycare",
            date: "2024-01-10",
            text: "Luna was very anxious when we first brought her to googlypet, but the team worked patiently with her. Now she gets excited every time we pull into the parking lot! The socialization has done wonders for her confidence.",
            image: "https://images.unsplash.com/photo-1706745262357-5ecaa3154433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            highlight: "Patient and caring approach",
            verified: true,
            featured: true,
        },
        {
            id: 3,
            name: "Anjali & Rocky",
            location: "Berkeley, CA",
            dogName: "Rocky",
            dogBreed: "German Shepherd",
            rating: 5,
            service: "grooming",
            date: "2024-01-08",
            text: "The grooming services are absolutely top-notch! Rocky comes home looking and smelling amazing every time. Emma, our groomer, knows exactly how Rocky likes to be styled. The spa treatments are an added bonus that Rocky absolutely loves.",
            image: "https://images.unsplash.com/photo-1735597403677-2029485b4547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2clMjBncm9vbWluZ3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            highlight: "Top-notch grooming services",
            verified: true,
            featured: false,
        },
        {
            id: 4,
            name: "Deepak & Bella",
            location: "San Jose, CA",
            dogName: "Bella",
            dogBreed: "Labrador",
            rating: 5,
            service: "boarding",
            date: "2024-01-05",
            text: "Bella has been going to googlypet for over 2 years now. The consistency in care and the genuine love the staff shows for all the dogs is remarkable. It's more than just a service - it's a community of dog lovers who truly care.",
            image: "https://images.unsplash.com/photo-1596787693095-1731f91546f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB3YWxraW5nJTIwcGFya3hlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            highlight: "Community of dog lovers",
            verified: true,
            featured: true,
        },
        {
            id: 5,
            name: "Divya & Charlie",
            location: "Palo Alto, CA",
            dogName: "Charlie",
            dogBreed: "French Bulldog",
            rating: 5,
            service: "boarding",
            date: "2024-01-03",
            text: "Charlie has special dietary needs and the team at googlypet follows his routine perfectly. They even send me photos during meal times! The level of personalized care is beyond what I expected. Highly recommend to anyone with special needs pets.",
            image: "https://images.unsplash.com/photo-1620021030259-977a6aa9006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBkYXljYXJlJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1OTc2NjkyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            highlight: "Personalized special care",
            verified: true,
            featured: false,
        },
        {
            id: 6,
            name: "Neha & Cooper",
            location: "Mountain View, CA",
            dogName: "Cooper",
            dogBreed: "Australian Shepherd",
            rating: 5,
            service: "walking",
            date: "2023-12-28",
            text: "The dog walking service has been a game-changer for us! Cooper gets his energy out with professional walkers who really understand his needs. The GPS tracking and photo updates during walks give me peace of mind while I'm at work.",
            image: "https://images.unsplash.com/photo-1596787693095-1731f91546f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB3YWxraW5nJTIwcGFya3hlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            highlight: "Professional walking service",
            verified: true,
            featured: false,
        },
        {
            id: 7,
            name: "Nikhil & Mia",
            location: "Fremont, CA",
            dogName: "Mia",
            dogBreed: "Poodle Mix",
            rating: 4,
            service: "grooming",
            date: "2023-12-20",
            text: "Great grooming service! Mia always looks beautiful after her spa days. The only reason I'm not giving 5 stars is because sometimes the appointment times run a little late, but the quality of work is always excellent.",
            image: "https://images.unsplash.com/photo-1735597403677-2029485b4547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2clMjBncm9vbWluZ3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            highlight: "Excellent grooming quality",
            verified: true,
            featured: false,
        },
        {
            id: 8,
            name: "Meera & Zeus",
            location: "Redwood City, CA",
            dogName: "Zeus",
            dogBreed: "Great Dane",
            rating: 5,
            service: "daycare",
            date: "2023-12-15",
            text: "Zeus is a gentle giant who needed careful socialization. googlypet's daycare program has been perfect for him. The staff understands large breed needs and Zeus has made so many friends there. He's much more confident now!",
            image: "https://images.unsplash.com/photo-1620021030259-977a6aa9006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBkYXljYXJlJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1OTc2NjkyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            highlight: "Great for large breeds",
            verified: true,
            featured: false,
        },
        {
            id: 9,
            name: "Ravi & Simba",
            location: "Sunnyvale, CA",
            dogName: "Simba",
            dogBreed: "German Shepherd Mix",
            rating: 4,
            service: "daycare",
            date: "2023-12-10",
            text: "Wonderful daycare experience for Simba! He's always eager to go and the staff is incredibly attentive. The only thing is that I wish they had more outdoor play time, but overall very satisfied with the care and attention he receives.",
            image: "https://images.unsplash.com/photo-1620021030259-977a6aa9006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBkYXljYXJlJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1OTc2NjkyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            highlight: "Attentive and caring staff",
            verified: true,
            featured: false,
        },
    ];
    const ratingStats = {
        5: { count: 156, percentage: 85 },
        4: { count: 23, percentage: 12 },
        3: { count: 4, percentage: 2 },
        2: { count: 1, percentage: 1 },
        1: { count: 0, percentage: 0 },
    };
    const serviceStats = [
        { service: "Boarding", count: 89, rating: 4.9 },
        { service: "Daycare", count: 67, rating: 4.8 },
        { service: "Grooming", count: 45, rating: 4.7 },
        { service: "Walking", count: 23, rating: 4.9 },
    ];
    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };
    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };
    const getFilteredTestimonials = () => {
        return testimonials.filter((testimonial) => {
            const ratingMatch = filterRating === "all" || testimonial.rating === parseInt(filterRating);
            const serviceMatch = filterService === "all" || testimonial.service === filterService;
            return ratingMatch && serviceMatch;
        });
    };
    const currentTestimonial = testimonials[currentIndex];
    const averageRating = 4.8;
    const totalReviews = Object.values(ratingStats).reduce((sum, stat) => sum + stat.count, 0);
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Testimonials | Googly Pet" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/testimonials" }), _jsx("meta", { name: "description", content: "Read testimonials from happy pet parents who trust Googly Pet for premium grooming and pet care in Greater Noida and Noida." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number" })] }), _jsxs("div", { className: "min-h-screen pt-8", "data-section": "reviews-top", children: [_jsx("section", { className: "py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: _jsxs("div", { className: "text-center mb-16", children: [_jsxs(Badge, { className: "bg-violet-500/20 text-violet-400 border-violet-500/30 mb-6", children: [_jsx(Star, { className: "w-4 h-4 mr-2" }), "Customer Reviews"] }), _jsxs("h1", { className: "text-5xl md:text-6xl font-bold text-foreground mb-6", children: ["What Our", _jsx("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent block", children: "Families Say" })] }), _jsx("p", { className: "text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed", children: "Don't just take our word for it. Here's what the families who trust us with their beloved pets have to say about their googlypet experience." })] }) }) }), _jsx("section", { className: "py-20", children: _jsxs("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("div", { className: "text-center mb-12", children: _jsxs("h2", { className: "text-3xl md:text-4xl font-bold text-foreground mb-4", children: ["Featured", _jsxs("span", { className: "bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent", children: [" ", "Review"] })] }) }), _jsx(Card, { className: "overflow-hidden border-0 shadow-2xl bg-card/50 backdrop-blur-sm", children: _jsxs("div", { className: "grid md:grid-cols-2 gap-0", children: [_jsxs("div", { className: "relative h-64 md:h-auto", children: [_jsx(ImageWithFallback, { src: currentTestimonial.image, alt: `${currentTestimonial.dogName}`, className: "w-full h-full object-cover" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" }), currentTestimonial.featured && (_jsx("div", { className: "absolute top-4 left-4", children: _jsxs(Badge, { className: "bg-yellow-500/90 text-white border-0", children: [_jsx(Award, { className: "w-3 h-3 mr-1" }), "Featured"] }) })), currentTestimonial.verified && (_jsx("div", { className: "absolute top-4 right-4", children: _jsx(Badge, { className: "bg-green-500/90 text-white border-0", children: "Verified" }) }))] }), _jsxs(CardContent, { className: "p-8 md:p-12 flex flex-col justify-center", children: [_jsxs("div", { className: "mb-6", children: [_jsx(Quote, { className: "w-10 h-10 text-primary mb-4" }), _jsxs("p", { className: "text-xl text-foreground leading-relaxed mb-6", children: ["\"", currentTestimonial.text, "\""] }), _jsxs("div", { className: "inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6", children: [_jsx(Heart, { className: "w-4 h-4 text-primary" }), _jsx("span", { className: "text-sm text-primary font-medium", children: currentTestimonial.highlight })] })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("div", { className: "font-semibold text-foreground mb-1", children: currentTestimonial.name }), _jsxs("div", { className: "text-sm text-muted-foreground mb-1", children: [currentTestimonial.dogName, " \u2022", " ", currentTestimonial.dogBreed] }), _jsx("div", { className: "text-sm text-muted-foreground", children: currentTestimonial.location })] }), _jsxs("div", { className: "text-right", children: [_jsx("div", { className: "flex items-center gap-1 mb-1", children: [...Array(currentTestimonial.rating)].map((_, i) => (_jsx(Star, { className: "w-4 h-4 text-yellow-500 fill-current" }, i))) }), _jsxs("div", { className: "text-xs text-muted-foreground capitalize", children: [currentTestimonial.service, " Service"] })] })] })] })] }) }), _jsxs("div", { className: "flex items-center justify-center gap-4 mt-8", children: [_jsx(Button, { onClick: prevTestimonial, variant: "outline", size: "icon", className: "rounded-full border-primary/30 hover:border-primary", children: _jsx(ChevronLeft, { className: "w-4 h-4" }) }), _jsx("div", { className: "flex gap-2", children: testimonials.slice(0, 5).map((_, index) => (_jsx("button", { onClick: () => setCurrentIndex(index), className: `w-3 h-3 rounded-full transition-colors ${index === currentIndex ? "bg-primary" : "bg-muted"}` }, index))) }), _jsx(Button, { onClick: nextTestimonial, variant: "outline", size: "icon", className: "rounded-full border-primary/30 hover:border-primary", children: _jsx(ChevronRight, { className: "w-4 h-4" }) })] })] }) }), _jsx("section", { className: "py-20", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-12", children: [_jsxs("h2", { className: "text-3xl md:text-4xl font-bold text-foreground mb-6", children: ["All", _jsxs("span", { className: "bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent", children: [" ", "Reviews"] })] }), _jsxs("div", { className: "flex flex-wrap justify-center gap-4 mb-8", children: [_jsxs("select", { value: filterRating, onChange: (e) => setFilterRating(e.target.value), className: "px-4 py-2 border border-input bg-input-background rounded-xl focus:outline-none focus:ring-2 focus:ring-ring", children: [_jsx("option", { value: "all", children: "All Ratings" }), _jsx("option", { value: "5", children: "5 Stars" }), _jsx("option", { value: "4", children: "4 Stars" }), _jsx("option", { value: "3", children: "3 Stars" })] }), _jsxs("select", { value: filterService, onChange: (e) => setFilterService(e.target.value), className: "px-4 py-2 border border-input bg-input-background rounded-xl focus:outline-none focus:ring-2 focus:ring-ring", children: [_jsx("option", { value: "all", children: "All Services" }), _jsx("option", { value: "boarding", children: "Boarding" }), _jsx("option", { value: "daycare", children: "Daycare" }), _jsx("option", { value: "grooming", children: "Grooming" }), _jsx("option", { value: "walking", children: "Walking" })] })] })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: getFilteredTestimonials().map((testimonial) => (_jsxs(Card, { className: "bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl", children: [_jsx(CardHeader, { children: _jsxs("div", { className: "flex items-start justify-between", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-12 h-12 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-full flex items-center justify-center", children: _jsx(Heart, { className: "w-6 h-6 text-white" }) }), _jsxs("div", { children: [_jsx(CardTitle, { className: "text-lg text-foreground", children: testimonial.name }), _jsxs("div", { className: "text-sm text-muted-foreground", children: [testimonial.dogName, " \u2022 ", testimonial.dogBreed] })] })] }), _jsxs("div", { className: "flex flex-col items-end gap-2", children: [_jsx("div", { className: "flex items-center gap-1", children: [...Array(5)].map((_, i) => (_jsx(Star, { className: `w-3 h-3 ${i < testimonial.rating
                                                                            ? "text-yellow-500 fill-current"
                                                                            : "text-gray-400"}` }, i))) }), testimonial.verified && (_jsx(Badge, { variant: "secondary", className: "text-xs", children: "Verified" }))] })] }) }), _jsxs(CardContent, { children: [_jsxs("p", { className: "text-muted-foreground text-sm leading-relaxed mb-4", children: ["\"", testimonial.text.length > 150
                                                                ? testimonial.text.slice(0, 150) + "..."
                                                                : testimonial.text, "\""] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx(Badge, { variant: "outline", className: "text-xs capitalize", children: testimonial.service }), _jsx("div", { className: "text-xs text-muted-foreground", children: new Date(testimonial.date).toLocaleDateString() })] })] })] }, testimonial.id))) })] }) }), _jsx("section", { className: "py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [_jsxs("h2", { className: "text-4xl md:text-5xl font-bold text-foreground mb-6", children: ["Ready to Create Your Own", _jsxs("span", { className: "bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent", children: [" ", "Success Story?"] })] }), _jsx("p", { className: "text-xl text-muted-foreground mb-12 max-w-2xl mx-auto", children: "Join thousands of happy pet parents who have discovered the PawCare difference. Your pet's happiness is just one visit away." }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [_jsx(Button, { onClick: () => onNavigate({
                                                page: "contact",
                                                section: "contact-forms",
                                            }), size: "lg", className: "bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl", children: "Schedule Your Visit" }), _jsx(Button, { onClick: () => onNavigate({
                                                page: "services",
                                                section: "services-top",
                                            }), variant: "outline", size: "lg", className: "border-2 border-primary/30 hover:border-primary px-8 py-4 rounded-2xl backdrop-blur-sm", children: "View Our Services" })] })] }) })] })] }));
}
