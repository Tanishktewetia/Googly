import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Star, Heart, ChevronLeft, ChevronRight, Award, BadgeCheck, ArrowRight, } from "lucide-react";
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
    return (_jsxs(_Fragment, { children: [_jsxs(Helmet, { children: [_jsx("title", { children: "Testimonials | Googly Pet" }), _jsx("meta", { name: "robots", content: "index, follow" }), _jsx("meta", { name: "googlebot", content: "index, follow" }), _jsx("link", { rel: "canonical", href: "https://www.googlypet.in/testimonials" }), _jsx("meta", { name: "description", content: "Read testimonials from happy pet parents who trust Googly Pet for premium grooming and pet care in Greater Noida and Noida." }), _jsx("meta", { name: "keywords", content: "Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number" })] }), _jsxs("div", { "data-section": "reviews-top", children: [_jsx("section", { className: "gp-page-hero", children: _jsx("div", { className: "gp-container", children: _jsxs("div", { className: "gp-page-hero__head", children: [_jsxs("span", { className: "gp-eyebrow gp-reveal", children: [_jsx(Star, { style: { fill: "currentColor" } }), "Customer Reviews"] }), _jsxs("h1", { className: "gp-h1 gp-reveal gp-reveal--2", children: ["What Our ", _jsx("span", { className: "gp-scribble", children: "Families Say" })] }), _jsx("p", { className: "gp-lead gp-reveal gp-reveal--3", children: "Don't just take our word for it. Here's what the families who trust us with their beloved pets have to say about their googlypet experience." })] }) }) }), _jsx("section", { className: "gp-section--tight", style: { paddingTop: 0 }, children: _jsxs("div", { className: "gp-container", style: { maxWidth: 1080 }, children: [_jsxs("div", { className: "gp-card gp-feature-review", style: { boxShadow: "var(--gp-shadow-lg)" }, children: [_jsxs("div", { className: "gp-feature-review__media", children: [_jsx(ImageWithFallback, { src: currentTestimonial.image, alt: `${currentTestimonial.dogName}` }, currentTestimonial.id), _jsxs("div", { className: "gp-feature-review__badges", children: [currentTestimonial.featured ? (_jsxs("span", { className: "gp-pill gp-pill--sun", children: [_jsx(Award, {}), "Featured"] })) : (_jsx("span", {})), currentTestimonial.verified && (_jsxs("span", { className: "gp-pill gp-pill--leaf", style: { background: "#fff" }, children: [_jsx(BadgeCheck, {}), "Verified"] }))] })] }), _jsxs("div", { className: "gp-feature-review__body", children: [_jsxs("div", { className: "gp-row", style: { justifyContent: "space-between" }, children: [_jsx("div", { className: "gp-stars", "aria-label": `${currentTestimonial.rating} out of 5 stars`, children: [...Array(currentTestimonial.rating)].map((_, i) => (_jsx(Star, {}, i))) }), _jsxs("span", { className: "gp-pill", style: { textTransform: "capitalize" }, children: [currentTestimonial.service, " Service"] })] }), _jsxs("blockquote", { className: "gp-feature-review__quote", style: { margin: 0 }, children: ["\u201C", currentTestimonial.text, "\u201D"] }), _jsxs("span", { className: "gp-pill gp-pill--orange", style: { alignSelf: "flex-start" }, children: [_jsx(Heart, {}), currentTestimonial.highlight] }), _jsxs("div", { className: "gp-person", children: [_jsx("span", { className: "gp-person__avatar", children: currentTestimonial.dogName.charAt(0) }), _jsxs("div", { children: [_jsx("div", { className: "gp-person__name", children: currentTestimonial.name }), _jsxs("div", { className: "gp-person__role", children: [currentTestimonial.dogName, " \u2022 ", currentTestimonial.dogBreed, " \u00B7 ", currentTestimonial.location] })] })] })] })] }), _jsxs("div", { className: "gp-carousel-nav", children: [_jsx("button", { type: "button", onClick: prevTestimonial, className: "gp-icon-btn", "aria-label": "Previous review", children: _jsx(ChevronLeft, {}) }), _jsx("div", { className: "gp-dots", children: testimonials.slice(0, 5).map((_, index) => (_jsx("button", { type: "button", onClick: () => setCurrentIndex(index), className: "gp-dot", "aria-label": `Show review ${index + 1}`, "aria-current": index === currentIndex ? "true" : undefined }, index))) }), _jsx("button", { type: "button", onClick: nextTestimonial, className: "gp-icon-btn", "aria-label": "Next review", children: _jsx(ChevronRight, {}) })] })] }) }), _jsx("section", { className: "gp-section gp-section--tint", children: _jsxs("div", { className: "gp-container", children: [_jsx("div", { className: "gp-section-head", children: _jsxs("h2", { className: "gp-h2", children: ["All ", _jsx("span", { className: "gp-accent", children: "Reviews" })] }) }), _jsxs("div", { className: "gp-filters-bar", children: [_jsxs("select", { value: filterRating, onChange: (e) => setFilterRating(e.target.value), className: "gp-select", "aria-label": "Filter by rating", children: [_jsx("option", { value: "all", children: "All Ratings" }), _jsx("option", { value: "5", children: "5 Stars" }), _jsx("option", { value: "4", children: "4 Stars" }), _jsx("option", { value: "3", children: "3 Stars" })] }), _jsxs("select", { value: filterService, onChange: (e) => setFilterService(e.target.value), className: "gp-select", "aria-label": "Filter by service", children: [_jsx("option", { value: "all", children: "All Services" }), _jsx("option", { value: "boarding", children: "Boarding" }), _jsx("option", { value: "daycare", children: "Daycare" }), _jsx("option", { value: "grooming", children: "Grooming" }), _jsx("option", { value: "walking", children: "Walking" })] })] }), getFilteredTestimonials().length === 0 ? (_jsx("div", { className: "gp-empty", children: "No reviews match these filters." })) : (_jsx("div", { className: "gp-grid gp-grid--3", children: getFilteredTestimonials().map((testimonial) => (_jsxs("figure", { className: "gp-card gp-card--hover gp-quote-card", style: { margin: 0 }, children: [_jsxs("div", { className: "gp-row", style: { justifyContent: "space-between" }, children: [_jsx("div", { className: "gp-stars", "aria-label": `${testimonial.rating} out of 5 stars`, children: [...Array(5)].map((_, i) => (_jsx(Star, { className: i < testimonial.rating ? "" : "gp-stars--empty" }, i))) }), testimonial.verified && (_jsxs("span", { className: "gp-pill gp-pill--leaf", children: [_jsx(BadgeCheck, {}), "Verified"] }))] }), _jsxs("blockquote", { className: "gp-quote-card__text", style: { margin: 0, fontSize: "0.975rem" }, children: ["\u201C", testimonial.text.length > 150
                                                        ? testimonial.text.slice(0, 150) + "..."
                                                        : testimonial.text, "\u201D"] }), _jsxs("figcaption", { className: "gp-person", children: [_jsx("span", { className: "gp-person__avatar", children: testimonial.dogName.charAt(0) }), _jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [_jsx("div", { className: "gp-person__name", children: testimonial.name }), _jsxs("div", { className: "gp-person__role", children: [testimonial.dogName, " \u2022 ", testimonial.dogBreed] })] })] }), _jsxs("div", { className: "gp-row", style: { justifyContent: "space-between", borderTop: "1px solid var(--gp-line)", paddingTop: 14 }, children: [_jsx("span", { className: "gp-pill", style: { textTransform: "capitalize" }, children: testimonial.service }), _jsx("span", { className: "gp-small", children: new Date(testimonial.date).toLocaleDateString() })] })] }, testimonial.id))) }))] }) }), _jsx("section", { className: "gp-section", children: _jsx("div", { className: "gp-container", children: _jsxs("div", { className: "gp-cta gp-paws", children: [_jsxs("h2", { className: "gp-h2", children: ["Ready to Create Your Own ", _jsx("span", { className: "gp-accent", children: "Success Story?" })] }), _jsx("p", { className: "gp-lead", children: "Join thousands of happy pet parents who have discovered the PawCare difference. Your pet's happiness is just one visit away." }), _jsxs("div", { className: "gp-row gp-row--center", children: [_jsxs("button", { type: "button", onClick: () => onNavigate({
                                                    page: "contact",
                                                    section: "contact-forms",
                                                }), className: "gp-btn gp-btn--primary gp-btn--lg", children: ["Schedule Your Visit", _jsx(ArrowRight, { className: "gp-btn__arrow" })] }), _jsx("button", { type: "button", onClick: () => onNavigate({
                                                    page: "services",
                                                    section: "services-top",
                                                }), className: "gp-btn gp-btn--ghost-light gp-btn--lg", children: "View Our Services" })] })] }) }) })] })] }));
}
