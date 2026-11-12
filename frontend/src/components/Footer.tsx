import React, { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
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
      <footer className="gp-footer">
        <div className="gp-container gp-footer__skeleton" aria-hidden="true">
          <span style={{ width: "60%" }} />
          <span style={{ width: "40%" }} />
          <span style={{ width: "50%" }} />
        </div>
      </footer>
    );
  }

  return (
    <footer className="gp-footer">
      <div className="gp-container">
        <div className="gp-footer__main">
          {/* Company Info */}
          <div>
            <img src={logoImg} alt="GooglyPet" className="gp-logo" style={{ height: 40 }} />
            <p className="gp-footer__about">
              Providing premium care for your beloved pets since 2016.
              Your furry family member deserves the very best.
            </p>
            <div className="gp-socials">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.platform}
                  aria-label={link.platform}
                  className="gp-social"
                >
                  {getSocialIcon(link.platform)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="gp-footer__title">Quick Links</h3>
            <ul className="gp-footer__list">
              <li>
                <button type="button" onClick={() => onNavigate("home")} className="gp-footer__link">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate("services")} className="gp-footer__link">
                  Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate("gallery")} className="gp-footer__link">
                  Gallery
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate("about")} className="gp-footer__link">
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="gp-footer__title">Services</h3>
            <ul className="gp-footer__list">
              {services.map((service) => (
                <li key={service.id} style={{ fontSize: "0.95rem" }}>
                  {service.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="gp-footer__title">Contact Info</h3>
            <ul className="gp-footer__list" style={{ gap: 18 }}>
              <li className="gp-footer__contact">
                <Phone />
                <div>
                  <div className="gp-footer__contact-main">{contactInfo?.phone}</div>
                  <div className="gp-footer__contact-sub">
                    Mon-Fri: {contactInfo?.hours_monday_friday}
                  </div>
                </div>
              </li>
              <li className="gp-footer__contact">
                <Mail />
                <div>
                  <div className="gp-footer__contact-main">{contactInfo?.email}</div>
                  <div className="gp-footer__contact-sub">Quick Response</div>
                </div>
              </li>
              <li className="gp-footer__contact">
                <MapPin />
                <div>
                  <div className="gp-footer__contact-main">{contactInfo?.address}</div>
                  <div className="gp-footer__contact-sub">
                    {contactInfo?.city}, {contactInfo?.state} {contactInfo?.postal_code}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="gp-footer__bottom">
          <p>© 2024 googlypet. All rights reserved. | Licensed &amp; Insured Pet Care Facility</p>
          <div className="gp-footer__bottom-links">
            <button type="button" onClick={() => onNavigate("privacy")} className="gp-footer__link">
              Privacy Policy
            </button>
            <button type="button" onClick={() => onNavigate("terms")} className="gp-footer__link">
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: "contact", section: "contact-forms" } as any)}
              className="gp-footer__link"
            >
              Contact
            </button>
          </div>
        </div>
      </div>

      {/* Emergency Contact Banner */}
      <div className="gp-footer__emergency">
        <Phone />
        <span>{bottomBar?.content || contactInfo?.emergency_note}</span>
      </div>
    </footer>
  );
}
