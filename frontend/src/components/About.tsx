import { Heart, Award, Shield, Clock, Users, Star } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./images/ImageWithFallback";

export function About() {
  const values = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "Every dog receives individualized attention and love as if they were our own."
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Fully licensed, insured, and equipped with the latest safety protocols."
    },
    {
      icon: Award,
      title: "Professional Excellence",
      description: "Certified professionals with years of experience in animal care."
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Round-the-clock monitoring and emergency care when needed."
    }
  ];

  const stats = [
    { number: "8+", label: "Years Experience" },
    { number: "500+", label: "Dogs Cared For" },
    { number: "98%", label: "Customer Satisfaction" },
    { number: "24/7", label: "Care Available" }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 rounded-full px-4 py-2 mb-4">
            <Users className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-blue-800">About googlypet</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Passionate About
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Your Pet's Happiness</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Founded with a simple mission: to provide the highest quality care for your beloved pets 
            while giving you complete peace of mind.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Our Story & Mission
            </h3>
            <div className="space-y-4 text-gray-600 mb-8">
              <p>
                googlypet was founded in 2016 by a team of passionate animal lovers who recognized 
                the need for premium pet care services in our community. As pet parents ourselves, 
                we understand the anxiety that comes with leaving your furry family member.
              </p>
              <p>
                That's why we've created a facility and service model that prioritizes safety, 
                comfort, and fun. Our team consists of certified animal care professionals who 
                treat every dog as if they were their own.
              </p>
              <p>
                From our climate-controlled suites to our spacious play areas, every detail has 
                been designed with your dog's wellbeing in mind. We believe that happy dogs make 
                happy families, and that's exactly what we deliver.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-3">
              <div className="bg-white rounded-lg px-4 py-2 shadow-sm border">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm text-gray-700">Licensed Facility</span>
                </div>
              </div>
              <div className="bg-white rounded-lg px-4 py-2 shadow-sm border">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-700">Fully Insured</span>
                </div>
              </div>
              <div className="bg-white rounded-lg px-4 py-2 shadow-sm border">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-gray-700">5-Star Rated</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1706745262357-5ecaa3154433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Happy puppy at googlypet"
                className="w-full h-[500px] object-cover"
              />
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Sarah Johnson</div>
                  <div className="text-sm text-gray-600">Founder & CEO</div>
                </div>
              </div>
              <p className="text-sm text-gray-600 italic">
                "Every dog deserves to be treated like family. That's our promise to you."
              </p>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-20 blur-xl"></div>
          </div>
        </div>

        {/* Values Grid */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
            Our Core Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-3">{value.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Preview */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Meet Our Caring Team
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Our certified professionals are passionate about providing the best care for your pets. 
            Each team member is trained in pet first aid and specializes in animal behavior.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {[
              { name: "Sarah J.", role: "Founder" },
              { name: "Mike T.", role: "Lead Caregiver" },
              { name: "Emma L.", role: "Groomer" },
              { name: "David R.", role: "Trainer" }
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <div className="font-semibold text-gray-900">{member.name}</div>
                <div className="text-sm text-gray-600">{member.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}