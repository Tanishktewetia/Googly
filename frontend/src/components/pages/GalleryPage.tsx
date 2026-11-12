import { useState, useEffect } from "react";
import {
  Camera,
  Play,
  Heart,
  Users,
  Filter,
  Grid,
  Image as ImageIcon,
  Video,
  Award,
  Eye,
} from "lucide-react";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { PageType } from "../Router";
import { Helmet } from "react-helmet";

interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image_url: string;
  tags: string[];
  is_featured: boolean;
  is_active: boolean;
}

interface Stat {
  id: number;
  number: string;
  label: string;
  icon: string;
  order_position: number;
}

interface GalleryPageProps {
  onNavigate: (page: PageType) => void;
}

const API_URL = (import.meta as any).env?.VITE_API_URL ? `${(import.meta as any).env?.VITE_API_URL}/api/gallery/items` : "https://googlypet.onrender.com/api/gallery/items";
  const STATS_API_URL = (import.meta as any).env?.VITE_API_URL ? `${(import.meta as any).env?.VITE_API_URL}/api/gallery/stats` : "https://googlypet.onrender.com/api/gallery/stats";const getIconComponent = (iconName: string) => {
  const icons: { [key: string]: typeof Camera } = {
    Camera,
    Play,
    Heart,
    Users,
    Video,
    Award,
    Eye,
    Grid,
    ImageIcon,
  };
  return icons[iconName] || Camera;
};

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [stats, setStats] = useState<Stat[]>([]);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  useEffect(() => {
    const fetchGalleryItems = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        if (response.ok) {
          const data = await response.json();
          setItems(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("Error fetching gallery items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryItems();
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setStatsLoading(true);
        const response = await fetch(STATS_API_URL);
        if (response.ok) {
          const data = await response.json();
          setStats(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setStatsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const filters = [
    { id: "all", label: "All Media", icon: Grid },
    { id: "featured", label: "Featured", icon: Award },
  ];

  const getFilteredItems = () => {
    if (activeFilter === "all") return items;
    if (activeFilter === "featured")
      return items.filter((item) => item.is_featured);
    return items;
  };

  const filteredItems = getFilteredItems();

  const statTints = ["", "gp-icon-tile--teal", "gp-icon-tile--sun", "gp-icon-tile--berry"];

  return (
    <>
      <Helmet>
        <title>Gallery | Googly Pet</title>
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href="https://www.googlypet.in/gallery" />
        <meta
          name="description"
          content="See Googly Pet grooming results and happy clients. View premium pet spa, styling, and care in Greater Noida and Noida."
        />
        <meta
          name="keywords"
          content="Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number"
        />
      </Helmet>
      <div data-section="gallery-top">
        {/* Hero Section */}
        <section className="gp-page-hero">
          <div className="gp-container">
            <div className="gp-page-hero__head">
              <span className="gp-eyebrow gp-reveal">
                <Camera />
                Visual Gallery
              </span>
              <h1 className="gp-h1 gp-reveal gp-reveal--2">
                See the <span className="gp-scribble">Googlypet Difference</span>
              </h1>
              <p className="gp-lead gp-reveal gp-reveal--3">
                Take a visual journey through our premium facilities and witness
                the joy and happiness of our furry guests in their home away
                from home.
              </p>
            </div>

            {/* Stats */}
            {statsLoading ? (
              <div className="gp-bigstats">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="gp-bigstat">
                    <div className="gp-skel" style={{ width: 52, height: 52, borderRadius: 16 }} />
                    <div className="gp-skel" style={{ width: "50%", height: 28 }} />
                  </div>
                ))}
              </div>
            ) : stats.length > 0 ? (
              <div className="gp-bigstats gp-reveal gp-reveal--4">
                {stats.map((stat, index) => {
                  const IconComponent = getIconComponent(stat.icon);
                  return (
                    <div key={stat.id} className="gp-bigstat">
                      <span className={`gp-icon-tile ${statTints[index % statTints.length]}`}>
                        <IconComponent />
                      </span>
                      <div>
                        <div className="gp-bigstat__value">{stat.number}</div>
                        <div className="gp-bigstat__label">{stat.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        </section>

        {/* All Media Section */}
        <section className="gp-section gp-section--white">
          <div className="gp-container">
            <div className="gp-section-head">
              <h2 className="gp-h2">
                Explore <span className="gp-accent">All Media</span>
              </h2>
              <p className="gp-lead">
                Browse through our complete collection of photos and videos.
              </p>
            </div>

            {loading ? (
              <div className="gp-grid gp-grid--3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="gp-card" style={{ overflow: "hidden" }}>
                    <div className="gp-skel" style={{ aspectRatio: "4 / 3", borderRadius: 0 }} />
                    <div style={{ padding: 22, display: "grid", gap: 10 }}>
                      <div className="gp-skel" style={{ height: 20, width: "60%" }} />
                      <div className="gp-skel" style={{ height: 14, width: "90%" }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="gp-empty">No items found.</div>
            ) : (
              <>
                {/* Filter Buttons */}
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <div className="gp-filter" role="group" aria-label="Filter gallery">
                    {filters.map((filter) => {
                      const Icon = filter.icon;
                      return (
                        <button
                          type="button"
                          key={filter.id}
                          className="gp-filter__btn"
                          aria-pressed={activeFilter === filter.id}
                          onClick={() => setActiveFilter(filter.id)}
                        >
                          <Icon />
                          {filter.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Masonry grid */}
                <div className="gp-gallery">
                  {filteredItems.map((item) => (
                    <article key={item.id} className="gp-card gp-card--hover gp-tile">
                      <div className="gp-tile__media">
                        <ImageWithFallback src={item.image_url} alt={item.title} />
                        <div className="gp-tile__badges">
                          {item.is_featured ? (
                            <span className="gp-pill gp-pill--sun">
                              <Award />
                              Featured
                            </span>
                          ) : (
                            <span />
                          )}
                          <span className="gp-pill gp-pill--glass">
                            <Camera />
                            Photo
                          </span>
                        </div>
                      </div>

                      <div className="gp-tile__body">
                        <h3 className="gp-h4">{item.title}</h3>
                        <p className="gp-small">{item.description}</p>
                        {item.tags.length > 0 && (
                          <div className="gp-tags">
                            {item.tags.map((tag, idx) => (
                              <span key={idx} className="gp-tag">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
