import { useState, useEffect } from "react";
import {
  Heart,
  Award,
  Shield,
  Clock,
  Users,
  Star,
  CheckCircle,
  Target,
  Lightbulb,
  Zap,
  ArrowRight,
} from "lucide-react";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { PageType } from "../Router";
import { Helmet } from "react-helmet";

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

interface Stat {
  id: number;
  value: string;
  label: string;
  description: string;
  display_order: number;
  is_active: boolean;
}

interface TeamMember {
  id: number;
  name: string;
  title: string;
  experience: string;
  specialization: string;
  credentials: string | string[];
  photo_url: string;
  photo_bucket_path: string;
  display_order: number;
  is_active: boolean;
}

interface JourneyEvent {
  id: number;
  year: string;
  title: string;
  description: string;
  event_type: "achievement" | "upcoming";
  display_order: number;
  is_active: boolean;
}

// Fallback values (core values)
const values = [
  {
    icon: Heart,
    title: "Compassionate Care",
    description:
      "Every pet receives individualized attention and love as if they were our own family members.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Shield,
    title: "Safety & Security",
    description:
      "State-of-the-art facilities with 24/7 monitoring and comprehensive safety protocols.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Award,
    title: "Professional Excellence",
    description:
      "Certified professionals with continuous training and years of experience in animal care.",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Clock,
    title: "Reliability",
    description:
      "Consistent, dependable service with flexible hours to accommodate your schedule.",
    gradient: "from-green-500 to-emerald-500",
  },
];

// Default placeholder values for team
const defaultTeam = [
  {
    name: "Vishal",
    title: "Founder & CEO",
    experience: "12+ years",
    specialization: "Animal Behavior & Facility Management",
    photo_url:
      "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA3ODczNDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    credentials: [
      "Certified Animal Behaviorist",
      "Licensed Facility Manager",
      "Pet First Aid Certified",
    ],
  },
  {
    name: "Rohit",
    title: "Caretaker",
    experience: "10+ years",
    specialization: "Training & Behavioral Support",
    photo_url:
      "https://images.unsplash.com/photo-1570170609489-43197f518df0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwZXJzb24lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA3ODU0MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    credentials: [
      "Certified Dog Trainer",
      "Behavioral Specialist",
      "Agility Instructor",
    ],
  },
];

// Vite exposes env on import.meta.env at runtime; cast to any to satisfy TypeScript
const API_BASE_URL = (import.meta as any).env?.VITE_API_URL ?? "";

export function AboutPage({ onNavigate }: AboutPageProps) {
  // State for database data
  const [stats, setStats] = useState<Stat[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [journeyEvents, setJourneyEvents] = useState<JourneyEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Fetch data from backend API
  const fetchAboutData = async () => {
    try {
      const [statsRes, teamRes, journeyRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/about/stats`),
        fetch(`${API_BASE_URL}/api/about/team`),
        fetch(`${API_BASE_URL}/api/about/journey`),
      ]);

      if (statsRes.ok) {
        const statsData = await statsRes.json();
        if (statsData.success && Array.isArray(statsData.data)) {
          setStats(statsData.data);
        }
      }

      if (teamRes.ok) {
        const teamData = await teamRes.json();
        if (teamData.success && Array.isArray(teamData.data)) {
          console.log("Loaded team members from backend:", teamData.data);
          // Use backend data, but fall back to default team photos if photo_url is empty
          const processedTeam = teamData.data.map(
            (member: TeamMember, idx: number) => ({
              ...member,
              // If no photo_url or it's empty, use the default team photo
              photo_url:
                member.photo_url && member.photo_url.trim()
                  ? member.photo_url
                  : defaultTeam[idx]?.photo_url || defaultTeam[0]?.photo_url,
            })
          );
          setTeamMembers(processedTeam);
        }
      }

      if (journeyRes.ok) {
        const journeyData = await journeyRes.json();
        if (journeyData.success && Array.isArray(journeyData.data)) {
          setJourneyEvents(journeyData.data);
        }
      }

      setDataLoaded(true);
    } catch (error) {
      console.error("Error fetching about data:", error);
      setDataLoaded(true);
    } finally {
      setLoading(false);
    }
  };

  // Initial load only - fetch once on mount, don't auto-refresh to prevent blinking
  useEffect(() => {
    fetchAboutData();
  }, []);

  // Process credentials
  const parseCredentials = (creds: string | string[]): string[] => {
    if (Array.isArray(creds)) return creds;
    if (typeof creds === "string") {
      try {
        return JSON.parse(creds);
      } catch {
        return creds
          .split(",")
          .map((c: string) => c.trim())
          .filter((c: string) => c.length > 0);
      }
    }
    return [];
  };

  // Skeleton loader for stats
  const StatsSkeleton = () => (
    <div className="gp-bigstats">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="gp-bigstat">
          <div className="gp-skel" style={{ width: "45%", height: 34 }} />
          <div className="gp-skel" style={{ width: "70%", height: 14 }} />
        </div>
      ))}
    </div>
  );

  // Skeleton loader for team
  const TeamSkeleton = () => (
    <div className="gp-grid gp-grid--2">
      {[1, 2].map((i) => (
        <div key={i} className="gp-card gp-team">
          <div className="gp-team__photo">
            <div className="gp-skel" style={{ position: "absolute", inset: 0, borderRadius: 0 }} />
          </div>
          <div className="gp-team__body">
            <div className="gp-skel" style={{ height: 22, width: "50%" }} />
            <div className="gp-skel" style={{ height: 14, width: "70%" }} />
            <div className="gp-skel" style={{ height: 14, width: "80%" }} />
          </div>
        </div>
      ))}
    </div>
  );

  // Skeleton loader for journey
  const JourneySkeleton = () => (
    <div className="gp-timeline">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="gp-timeline__item">
          <span className="gp-timeline__dot" />
          <div className="gp-card gp-timeline__card">
            <div className="gp-skel" style={{ height: 20, width: 70, borderRadius: 999 }} />
            <div className="gp-skel" style={{ height: 18, width: "60%" }} />
            <div className="gp-skel" style={{ height: 14, width: "90%" }} />
          </div>
        </div>
      ))}
    </div>
  );

  const valueTints = ["gp-icon-tile--berry", "gp-icon-tile--sky", "", "gp-icon-tile--leaf"];

  return (
    <>
      <Helmet>
        <title>About Us | Googly Pet</title>
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href="https://www.googlypet.in/about" />
        <meta
          name="description"
          content="Learn about Googly Pet's compassionate care, professional team, and our journey in premium pet services in Greater Noida and Noida."
        />
        <meta
          name="keywords"
          content="Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number"
        />
      </Helmet>
      <div data-section="about-top">
        {/* Hero Section */}
        <section className="gp-page-hero" style={{ paddingBottom: 96 }}>
          <div className="gp-container">
            <div className="gp-about-hero">
              {/* Left Content */}
              <div className="gp-stack" style={{ gap: 24, alignItems: "flex-start" }}>
                <span className="gp-eyebrow gp-reveal">
                  <Heart />
                  Our Story
                </span>
                <h1 className="gp-h1 gp-reveal gp-reveal--2">
                  Where <span className="gp-scribble">Passion Meets</span> Purpose
                </h1>
                <p className="gp-lead gp-reveal gp-reveal--3">
                  Founded in 2016 by a team of passionate animal lovers,
                  googlypet has grown from a simple vision to the region's
                  premier pet care destination. We understand that pets are
                  family, and we treat them accordingly.
                </p>

                {/* Mission Statement */}
                <div className="gp-mission gp-reveal gp-reveal--3">
                  <span className="gp-icon-tile gp-icon-tile--teal">
                    <Target />
                  </span>
                  <div className="gp-stack" style={{ gap: 6 }}>
                    <h3 className="gp-h4">Our Mission</h3>
                    <p className="gp-body">
                      To provide exceptional, compassionate care that goes beyond
                      basic needs, creating a nurturing environment where every
                      pet feels loved, safe, and truly at home.
                    </p>
                  </div>
                </div>

                <div className="gp-row gp-reveal gp-reveal--4" style={{ gap: 14 }}>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: "services",
                        section: "services-top",
                      } as any)
                    }
                    className="gp-btn gp-btn--primary gp-btn--lg"
                  >
                    Our Services
                    <ArrowRight className="gp-btn__arrow" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: "contact",
                        section: "contact-forms",
                      } as any)
                    }
                    className="gp-btn gp-btn--outline gp-btn--lg"
                  >
                    Visit Us
                  </button>
                </div>
              </div>

              {/* Right Content - Image */}
              <div className="gp-about-hero__media gp-reveal gp-reveal--2">
                <div className="gp-hero__blob" aria-hidden="true" style={{ borderRadius: 36 }} />
                <div className="gp-about-hero__img">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1706745262357-5ecaa3154433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="googlypet founder with a happy puppy"
                  />
                </div>

                <div className="gp-float gp-float--br" style={{ bottom: "-4%", right: "auto", left: "-6%" }}>
                  <div>
                    <div className="gp-stat__value">2025</div>
                    <div className="gp-float__sub">Founded</div>
                  </div>
                </div>

                <div className="gp-float gp-float--tl" style={{ left: "auto", right: "-6%", top: "6%" }}>
                  <span className="gp-icon-tile gp-icon-tile--sm gp-icon-tile--sun">
                    <Award />
                  </span>
                  <div>
                    <div className="gp-float__title">Award Winner</div>
                    <div className="gp-float__sub">Best Pet Care 2023</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ marginTop: 80 }}>
              {loading ? (
                <StatsSkeleton />
              ) : stats.length > 0 ? (
                <div className="gp-bigstats">
                  {stats.map((stat) => (
                    <div key={stat.id} className="gp-bigstat" style={{ textAlign: "center", alignItems: "center" }}>
                      <div className="gp-bigstat__value" style={{ color: "var(--gp-orange)" }}>
                        {stat.value}
                      </div>
                      <div className="gp-bigstat__label" style={{ marginTop: 0 }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <StatsSkeleton />
              )}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="gp-section gp-section--white">
          <div className="gp-container">
            <div className="gp-section-head">
              <span className="gp-eyebrow">
                <Heart />
                What we stand for
              </span>
              <h2 className="gp-h2">
                Our Core <span className="gp-accent">Values</span>
              </h2>
              <p className="gp-lead">
                These principles guide everything we do and ensure every pet
                receives the exceptional care they deserve.
              </p>
            </div>

            <div className="gp-grid gp-grid--4">
              {values.map((value, index) => (
                <div key={index} className="gp-card gp-card--hover gp-card--pad gp-stack">
                  <span className={`gp-icon-tile gp-icon-tile--lg ${valueTints[index % valueTints.length]}`}>
                    <value.icon />
                  </span>
                  <h3 className="gp-h4" style={{ fontSize: "1.2rem" }}>{value.title}</h3>
                  <p className="gp-body" style={{ fontSize: "0.95rem" }}>{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="gp-section">
          <div className="gp-container">
            <div className="gp-section-head">
              <span className="gp-eyebrow gp-eyebrow--teal">
                <Users />
                The team
              </span>
              <h2 className="gp-h2">
                Meet Our <span className="gp-accent">Expert Team</span>
              </h2>
              <p className="gp-lead">
                Our certified professionals bring decades of combined experience
                and genuine passion for animal care.
              </p>
            </div>

            {loading ? (
              <TeamSkeleton />
            ) : teamMembers.length > 0 ? (
              <div className="gp-grid gp-grid--2">
                {teamMembers.map((member) => (
                  <article key={member.id} className="gp-card gp-card--hover gp-team">
                    <div className="gp-team__photo">
                      <ImageWithFallback
                        src={member.photo_url || defaultTeam[0]?.photo_url}
                        alt={member.name}
                      />
                    </div>
                    <div className="gp-team__body">
                      <div>
                        <h3 className="gp-h3">{member.name}</h3>
                        <p className="gp-small" style={{ fontWeight: 600, color: "var(--gp-orange-600)" }}>
                          {member.title}
                        </p>
                      </div>
                      <div className="gp-row" style={{ gap: 8 }}>
                        <span className="gp-pill gp-pill--teal">{member.experience}</span>
                      </div>
                      <p className="gp-body" style={{ fontSize: "0.95rem" }}>{member.specialization}</p>
                      <ul className="gp-check-list">
                        {parseCredentials(member.credentials).map((credential, credIndex) => (
                          <li key={credIndex} style={{ fontSize: "0.9rem" }}>
                            <CheckCircle />
                            <span>{credential}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <TeamSkeleton />
            )}
          </div>
        </section>

        {/* Timeline Section */}
        <section className="gp-section gp-section--white">
          <div className="gp-container" style={{ maxWidth: 1000 }}>
            <div className="gp-section-head">
              <span className="gp-eyebrow">
                <Star style={{ fill: "currentColor" }} />
                Milestones
              </span>
              <h2 className="gp-h2">
                Our <span className="gp-accent">Journey</span>
              </h2>
              <p className="gp-lead">
                From humble beginnings to becoming the region's premier pet care
                destination.
              </p>
            </div>

            {loading ? (
              <JourneySkeleton />
            ) : journeyEvents.length > 0 ? (
              <div className="gp-timeline">
                {journeyEvents.map((event) => (
                  <div
                    key={event.id}
                    className={`gp-timeline__item ${event.event_type === "upcoming" ? "gp-timeline__item--upcoming" : ""}`}
                  >
                    <span className="gp-timeline__dot" />
                    <div className="gp-card gp-card--hover gp-timeline__card">
                      <div className="gp-row" style={{ gap: 8 }}>
                        <span className="gp-pill gp-pill--ink">{event.year}</span>
                        {event.event_type === "upcoming" && (
                          <span className="gp-pill gp-pill--sun">Upcoming</span>
                        )}
                      </div>
                      <h3 className="gp-h4">{event.title}</h3>
                      <p className="gp-small">{event.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <JourneySkeleton />
            )}
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="gp-section gp-section--tint">
          <div className="gp-container">
            <div className="gp-section-head">
              <h2 className="gp-h2">
                Our <span className="gp-accent">Philosophy</span>
              </h2>
            </div>

            <div className="gp-grid gp-grid--3">
              {[
                {
                  icon: Lightbulb,
                  title: "Innovation",
                  description:
                    "Continuously improving our services with the latest in pet care technology and methods.",
                  tint: "gp-icon-tile--sun",
                },
                {
                  icon: Heart,
                  title: "Compassion",
                  description:
                    "Every interaction is guided by genuine love and understanding of each pet's unique needs.",
                  tint: "gp-icon-tile--berry",
                },
                {
                  icon: Zap,
                  title: "Excellence",
                  description:
                    "Striving for perfection in every aspect of care, from daily routines to emergency response.",
                  tint: "gp-icon-tile--sky",
                },
              ].map((philosophy, index) => (
                <div
                  key={index}
                  className="gp-card gp-card--hover gp-card--pad gp-stack"
                  style={{ alignItems: "center", textAlign: "center" }}
                >
                  <span className={`gp-icon-tile gp-icon-tile--lg ${philosophy.tint}`}>
                    <philosophy.icon />
                  </span>
                  <h3 className="gp-h3">{philosophy.title}</h3>
                  <p className="gp-body">{philosophy.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="gp-section">
          <div className="gp-container">
            <div className="gp-cta gp-paws">
              <h2 className="gp-h2">
                Ready to Join Our <span className="gp-accent">Family?</span>
              </h2>
              <p className="gp-lead">
                Experience the googlypet difference and see why thousands of pet
                parents trust us with their beloved companions.
              </p>
              <div className="gp-row gp-row--center">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: "contact",
                      section: "contact-forms",
                    } as any)
                  }
                  className="gp-btn gp-btn--primary gp-btn--lg"
                >
                  Schedule a Visit
                  <ArrowRight className="gp-btn__arrow" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: "testimonials",
                      section: "reviews-top",
                    } as any)
                  }
                  className="gp-btn gp-btn--ghost-light gp-btn--lg"
                >
                  Read Reviews
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
