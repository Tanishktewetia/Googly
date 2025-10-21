import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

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
    <div className="relative">
      <div className="grid md:grid-cols-3 gap-8">
        {visibleTestimonials.map((testimonial, index) => (
          <Card key={index} className="bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-2xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed">{testimonial.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-8">
        <Button
          onClick={prevSlide}
          variant="outline"
          size="icon"
          className="rounded-full border-primary/30 hover:border-primary hover:bg-primary/10"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button
          onClick={nextSlide}
          variant="outline"
          size="icon"
          className="rounded-full border-primary/30 hover:border-primary hover:bg-primary/10"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {[...Array(Math.ceil(testimonials.length / 3))].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentIndex === index ? "bg-primary w-8" : "bg-primary/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
