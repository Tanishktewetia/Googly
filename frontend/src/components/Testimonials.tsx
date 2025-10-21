import { useState } from "react";
import { Star, Heart, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./images/ImageWithFallback";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah & Max",
      location: "San Francisco, CA",
      dogBreed: "Golden Retriever",
      rating: 5,
      text: "googlypet has been absolutely incredible! Max loves going there and the staff treats him like family. I never worry when I'm traveling for work because I know he's in the best hands possible.",
      image: "https://images.unsplash.com/photo-1695071319752-371dcee7bb97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMHBsYXlpbmd8ZW58MXx8fHwxNzU5NzY2OTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      highlight: "Treats him like family"
    },
    {
      name: "Mike & Luna",
      location: "Oakland, CA",
      dogBreed: "Border Collie Mix",
      rating: 5,
      text: "Luna was very anxious when we first brought her to googlypet, but the team worked patiently with her. Now she gets excited every time we pull into the parking lot! The daily photos and updates give me such peace of mind.",
      image: "https://images.unsplash.com/photo-1706745262357-5ecaa3154433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      highlight: "Patient and caring"
    },
    {
      name: "Jennifer & Rocky",
      location: "Berkeley, CA",
      dogBreed: "German Shepherd",
      rating: 5,
      text: "The grooming services are top-notch! Rocky comes home looking and smelling amazing. The facility is always clean and the staff is so professional. I've recommended googlypet to all my friends with dogs.",
      image: "https://images.unsplash.com/photo-1620021030259-977a6aa9006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBkYXljYXJlJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1OTc2NjkyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      highlight: "Top-notch grooming"
    },
    {
      name: "David & Bella",
      location: "San Jose, CA",
      dogBreed: "Labrador",
      rating: 5,
      text: "Bella has been going to googlypet for over 2 years now. The consistency in care and the genuine love the staff shows for all the dogs is remarkable. It's more than just a service - it's a community of dog lovers.",
      image: "https://images.unsplash.com/photo-1596787693095-1731f91546f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB3YWxraW5nJTIwcGFya3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      highlight: "Community of dog lovers"
    },
    {
      name: "Amanda & Charlie",
      location: "Palo Alto, CA",
      dogBreed: "French Bulldog",
      rating: 5,
      text: "Charlie has special dietary needs and the team at googlypet follows his routine perfectly. They even send me photos during meal times! The level of personalized care is beyond what I expected.",
      image: "https://images.unsplash.com/photo-1735597403677-2029485b4547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2clMjBncm9vbWluZ3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      highlight: "Personalized care"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-pink-100 rounded-full px-4 py-2 mb-4">
            <Heart className="w-4 h-4 text-pink-600" />
            <span className="text-sm text-pink-800">Hear from Families</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our
            <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"> Families Say</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what the families who trust us with their beloved pets have to say.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="overflow-hidden border-0 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative h-64 md:h-auto">
                <ImageWithFallback
                  src={currentTestimonial.image}
                  alt={`${currentTestimonial.name}'s dog`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Content */}
              <CardContent className="p-8 md:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <Quote className="w-8 h-8 text-pink-500 mb-4" />
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    "{currentTestimonial.text}"
                  </p>
                  
                  {/* Highlight */}
                  <div className="inline-flex items-center gap-2 bg-pink-50 rounded-full px-4 py-2 mb-6">
                    <Heart className="w-4 h-4 text-pink-500" />
                    <span className="text-sm text-pink-700 font-medium">{currentTestimonial.highlight}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">{currentTestimonial.name}</div>
                    <div className="text-sm text-gray-600 mb-1">{currentTestimonial.dogBreed}</div>
                    <div className="text-sm text-gray-500">{currentTestimonial.location}</div>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              onClick={prevTestimonial}
              variant="outline"
              size="icon"
              className="rounded-full"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? "bg-pink-500" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
            
            <Button
              onClick={nextTestimonial}
              variant="outline"
              size="icon"
              className="rounded-full"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">98%</div>
            <div className="text-sm text-gray-600">Customer Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">4.9★</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">200+</div>
            <div className="text-sm text-gray-600">Families Trust Us</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">95%</div>
            <div className="text-sm text-gray-600">Return Rate</div>
          </div>
        </div>

        {/* Mini testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-0 bg-gray-50">
              <CardContent className="p-0">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                  "{testimonial.text.slice(0, 120)}..."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">{testimonial.name}</div>
                    <div className="text-xs text-gray-600">{testimonial.dogBreed}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Ready to join our happy family of pet parents?</p>
          <Button 
            onClick={() => {
              const element = document.getElementById("contact");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            size="lg" 
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
          >
            Start Your Journey
          </Button>
        </div>
      </div>
    </section>
  );
}