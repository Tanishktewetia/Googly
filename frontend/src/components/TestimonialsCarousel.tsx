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

  return (
    <div>
      <div className="gp-grid gp-grid--3">
        {visibleTestimonials.map((testimonial, index) => (
          <figure key={`${currentIndex}-${index}`} className="gp-card gp-card--hover gp-quote-card gp-reveal" style={{ margin: 0 }}>
            <div className="gp-row" style={{ justifyContent: "space-between" }}>
              <div className="gp-stars" aria-label={`${testimonial.rating} out of 5 stars`}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <Quote className="gp-quote-card__mark" aria-hidden="true" />
            </div>
            <blockquote className="gp-quote-card__text" style={{ margin: 0 }}>
              {testimonial.content}
            </blockquote>
            <figcaption className="gp-person">
              <img src={testimonial.image} alt={testimonial.name} />
              <div>
                <div className="gp-person__name">{testimonial.name}</div>
                <div className="gp-person__role">{testimonial.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="gp-carousel-nav">
        <button type="button" onClick={prevSlide} className="gp-icon-btn" aria-label="Previous reviews">
          <ChevronLeft />
        </button>
        <div className="gp-dots">
          {[...Array(Math.ceil(testimonials.length / 3))].map((_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setCurrentIndex(index)}
              className="gp-dot"
              aria-label={`Show review set ${index + 1}`}
              aria-current={currentIndex === index ? "true" : undefined}
            />
          ))}
        </div>
        <button type="button" onClick={nextSlide} className="gp-icon-btn" aria-label="Next reviews">
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
