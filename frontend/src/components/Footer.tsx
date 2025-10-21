import { Heart, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "./ui/button";
import { PageType } from "./Router";
// @ts-ignore
import logoImg from "../assets/logo.png";

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export function Footer({ onNavigate }: FooterProps) {

  return (
    <footer className="bg-card text-foreground border-t border-border">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <img src={logoImg} alt="GooglyPet" className="h-12 w-auto" />
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Providing premium care for your beloved pets since 2016. 
              Your furry family member deserves the very best.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-muted">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-muted">
                <a href="https://www.instagram.com/googlypet?igsh=ajEybzNkd3QybnI=" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground hover:bg-muted">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => onNavigate("home")}
                  className="text-muted-foreground hover:text-foreground transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("services")}
                  className="text-muted-foreground hover:text-foreground transition-colors text-left"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("gallery")}
                  className="text-muted-foreground hover:text-foreground transition-colors text-left"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("about")}
                  className="text-muted-foreground hover:text-foreground transition-colors text-left"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Services</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>Luxury Boarding</li>
              <li>Social Daycare</li>
              <li>Premium Grooming</li>
              <li>Adventure Walks</li>
              <li>Puppy Training</li>
              <li>Senior Dog Care</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-violet-400 flex-shrink-0" />
                <div>
                  <p className="text-foreground">+91 8265838679</p>
                  <p className="text-sm text-muted-foreground">Mon-Sun: 7AM - 7PM</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <div>
                  <p className="text-foreground">goooglypetboarding@gmail.com</p>
                  <p className="text-sm text-muted-foreground">Quick Response</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-pink-400 flex-shrink-0" />
                <div>
                  <p className="text-foreground">UPSIDC Site C, Surajpur</p>
                  <p className="text-sm text-muted-foreground">Greater Noida, Tilpata Karanwas, Uttar Pradesh 201311</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © 2024 googlypet. All rights reserved. | Licensed & Insured Pet Care Facility
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <button 
                onClick={() => onNavigate("privacy")}
                className="hover:text-foreground transition-colors"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => onNavigate("terms")}
                className="hover:text-foreground transition-colors"
              >
                Terms of Service
              </button>
              <button 
                onClick={() => onNavigate("contact")}
                className="hover:text-foreground transition-colors"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contact Banner */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-center gap-2 text-center">
            <Phone className="w-4 h-4" />
            <span className="text-sm font-medium">24/7 Emergency: +91 8265838679</span>
          </div>
        </div>
      </div>
    </footer>
  );
}