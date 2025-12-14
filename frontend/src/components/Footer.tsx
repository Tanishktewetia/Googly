import React, { useState, useEffect } from "react";
import { Heart, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "./ui/button";
import { PageType } from "./Router";
// @ts-ignore
import logoImg from "../assets/logo.png";

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

interface SocialLink {
  id: number;
  platform: string;
  url: string;
  icon_name: string;
  is_active: boolean;
}

interface FooterService {
  id: number;
  name: string;
  description: string;
  is_active: boolean;
}

interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  hours_monday_friday: string;
  hours_saturday: string;
  hours_sunday: string;
  emergency_note: string;
}

interface BottomBar {
  content: string;
}

export function Footer({ onNavigate }: FooterProps) {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [services, setServices] = useState<FooterService[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [bottomBar, setBottomBar] = useState<BottomBar | null>(null);
  const [loading, setLoading] = useState(true);

  // Default values as fallback
  const defaultContactInfo: ContactInfo = {
    phone: "+91 8265838679",
    email: "goooglypetboarding@gmail.com",
    address: "UPSIDC Site C, Surajpur",
    city: "Greater Noida",
    state: "Uttar Pradesh",
    postal_code: "201311",
    hours_monday_friday: "7AM - 7PM",
    hours_saturday: "7AM - 7PM",
    hours_sunday: "7AM - 7PM",
    emergency_note: "24/7 Emergency Available"
  };

  const defaultServices = [
    { id: 1, name: "Luxury Boarding", description: "", is_active: true },
    { id: 2, name: "Social Daycare", description: "", is_active: true },
    { id: 3, name: "Premium Grooming", description: "", is_active: true },
    { id: 4, name: "Adventure Walks", description: "", is_active: true },
    { id: 5, name: "Puppy Training", description: "", is_active: true },
    { id: 6, name: "Senior Dog Care", description: "", is_active: true }
  ];

  const defaultSocialLinks = [
    { id: 1, platform: "Facebook", url: "https://facebook.com/googlypet", icon_name: "facebook", is_active: true },
    { id: 2, platform: "Instagram", url: "https://www.instagram.com/googlypet", icon_name: "instagram", is_active: true },
    { id: 3, platform: "Twitter", url: "https://twitter.com/googlypet", icon_name: "twitter", is_active: true }
  ];

  useEffect(() => {
    fetchFooterData();
  }, []);

  const fetchFooterData = async () => {
    try {
      setLoading(true);
      const API_URL = (import.meta as any).env?.VITE_API_URL || "https://googlypet.onrender.com";
      
      const [socialRes, servicesRes, contactRes, bottomBarRes] = await Promise.all([
  fetch(`${API_URL}/api/footer/social-links`).catch(() => null),
  fetch(`${API_URL}/api/footer/services`).catch(() => null),
  fetch(`${API_URL}/api/footer/contact-info`).catch(() => null),
  fetch(`${API_URL}/api/footer/bottom-bar`).catch(() => null)
      ]);

      // Fetch social links
      if (socialRes?.ok) {
        const data = await socialRes.json();
        setSocialLinks(Array.isArray(data) ? data : []);
      } else {
        setSocialLinks(defaultSocialLinks);
      }

      // Fetch services
      if (servicesRes?.ok) {
        const data = await servicesRes.json();
        setServices(Array.isArray(data) ? data : defaultServices);
      } else {
        setServices(defaultServices);
      }

      // Fetch contact info
      if (contactRes?.ok) {
        const data = await contactRes.json();
        setContactInfo(data || defaultContactInfo);
      } else {
        setContactInfo(defaultContactInfo);
      }

      // Fetch bottom bar
      if (bottomBarRes?.ok) {
        const data = await bottomBarRes.json();
        setBottomBar(data || { content: defaultContactInfo.emergency_note });
      } else {
        setBottomBar({ content: defaultContactInfo.emergency_note });
      }
    } catch (error) {
      console.error("Error fetching footer data:", error);
      // Use defaults if fetch fails
      setSocialLinks(defaultSocialLinks);
      setServices(defaultServices);
      setContactInfo(defaultContactInfo);
      setBottomBar({ content: defaultContactInfo.emergency_note });
    } finally {
      setLoading(false);
    }
  };

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "facebook":
        return <Facebook className="w-5 h-5" />;
      case "instagram":
        return <Instagram className="w-5 h-5" />;
      case "twitter":
      case "x":
        return <Twitter className="w-5 h-5" />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <footer className="bg-card text-foreground border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
          </div>
        </div>
      </footer>
    );
  }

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
              {socialLinks.map((link) => (
                <Button
                  key={link.id}
                  asChild
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-foreground hover:bg-muted"
                >
                  <a href={link.url} target="_blank" rel="noopener noreferrer" title={link.platform}>
                    {getSocialIcon(link.platform)}
                  </a>
                </Button>
              ))}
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
              {services.map((service) => (
                <li key={service.id}>{service.name}</li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-violet-400 shrink-0" />
                <div>
                  <p className="text-foreground">{contactInfo?.phone}</p>
                  <p className="text-sm text-muted-foreground">
                    Mon-Fri: {contactInfo?.hours_monday_friday}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-400 shrink-0" />
                <div>
                  <p className="text-foreground">{contactInfo?.email}</p>
                  <p className="text-sm text-muted-foreground">Quick Response</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-pink-400 shrink-0" />
                <div>
                  <p className="text-foreground">
                    {contactInfo?.address}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {contactInfo?.city}, {contactInfo?.state} {contactInfo?.postal_code}
                  </p>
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
                onClick={() => onNavigate({ page: "contact", section: "contact-forms" } as any)}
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
            <span className="text-sm font-medium">{bottomBar?.content || contactInfo?.emergency_note}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
