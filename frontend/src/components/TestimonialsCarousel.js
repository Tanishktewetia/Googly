import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
const testimonials = [
    {
        name: "Priya Sharma",
        role: "Golden Retriever Owner",
        content: "GooglyPet has been a game-changer for us! Max absolutely loves going there. The staff is incredibly caring and professional. I can see how happy he is through their daily photo updates!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    },
    {
        name: "Rajesh Kumar",
        role: "Labrador Parent",
        content: "The grooming service here is exceptional! My Luna looks and smells amazing after every visit. The team knows exactly how to handle her, and she's never been happier. Highly recommended!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
    },
    {
        name: "Anita Desai",
        role: "Beagle Mom",
        content: "I was nervous about leaving Bruno for the first time, but GooglyPet made it so easy. The facility is spotless, the staff is amazing, and I got constant updates. Bruno had the time of his life!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
    },
    {
        name: "Vikram Patel",
        role: "German Shepherd Dad",
        content: "Best pet care center in the city! The boarding facilities are top-notch, and I love how they customize care for each pet. My Rocky gets his special diet and exercise routine every time.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
    },
    {
        name: "Sneha Reddy",
        role: "Poodle Parent",
        content: "GooglyPet's daycare is fantastic! Coco comes home tired and happy every day. The play areas are safe and fun, and I can tell the staff genuinely cares about all the pets. Worth every rupee!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop"
    },
    {
        name: "Arjun Mehta",
        role: "Husky Owner",
        content: "Outstanding service! The staff at GooglyPet treats my Simba like their own. The 24/7 emergency care gives me peace of mind. I wouldn't trust anyone else with my furry friend!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop"
    }
];
export function TestimonialsCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / 3));
    };
    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + Math.ceil(testimonials.length / 3)) % Math.ceil(testimonials.length / 3));
    };
    // Auto-transition every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(interval);
    }, [currentIndex]);
    const visibleTestimonials = testimonials.slice(currentIndex * 3, currentIndex * 3 + 3);
    return (_jsxs("div", { children: [_jsx("div", { className: "gp-grid gp-grid--3", children: visibleTestimonials.map((testimonial, index) => (_jsxs("figure", { className: "gp-card gp-card--hover gp-quote-card gp-reveal", style: { margin: 0 }, children: [_jsxs("div", { className: "gp-row", style: { justifyContent: "space-between" }, children: [_jsx("div", { className: "gp-stars", "aria-label": `${testimonial.rating} out of 5 stars`, children: [...Array(testimonial.rating)].map((_, i) => (_jsx(Star, {}, i))) }), _jsx(Quote, { className: "gp-quote-card__mark", "aria-hidden": "true" })] }), _jsx("blockquote", { className: "gp-quote-card__text", style: { margin: 0 }, children: testimonial.content }), _jsxs("figcaption", { className: "gp-person", children: [_jsx("img", { src: testimonial.image, alt: testimonial.name }), _jsxs("div", { children: [_jsx("div", { className: "gp-person__name", children: testimonial.name }), _jsx("div", { className: "gp-person__role", children: testimonial.role })] })] })] }, `${currentIndex}-${index}`))) }), _jsxs("div", { className: "gp-carousel-nav", children: [_jsx("button", { type: "button", onClick: prevSlide, className: "gp-icon-btn", "aria-label": "Previous reviews", children: _jsx(ChevronLeft, {}) }), _jsx("div", { className: "gp-dots", children: [...Array(Math.ceil(testimonials.length / 3))].map((_, index) => (_jsx("button", { type: "button", onClick: () => setCurrentIndex(index), className: "gp-dot", "aria-label": `Show review set ${index + 1}`, "aria-current": currentIndex === index ? "true" : undefined }, index))) }), _jsx("button", { type: "button", onClick: nextSlide, className: "gp-icon-btn", "aria-label": "Next reviews", children: _jsx(ChevronRight, {}) })] })] }));
}
