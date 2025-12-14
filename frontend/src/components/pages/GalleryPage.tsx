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
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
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
      <div className="min-h-screen pt-8" data-section="gallery-top">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30 mb-6">
                <Camera className="w-4 h-4 mr-2" />
                Visual Gallery
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                See the
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent block pb-2">
                  Googlypet Difference
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Take a visual journey through our premium facilities and witness
                the joy and happiness of our furry guests in their home away
                from home.
              </p>
            </div>

            {/* Stats */}
            {statsLoading ? (
              <div className="text-center py-8 text-muted-foreground">
                Loading stats...
              </div>
            ) : stats.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                {stats.map((stat) => {
                  const IconComponent = getIconComponent(stat.icon);
                  return (
                    <div key={stat.id} className="text-center group">
                      <div className="relative mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                        {stat.number}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No stats available
              </div>
            )}
          </div>
        </section>

        {/* All Media Section */}
        <section className="py-20 bg-card/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Explore
                <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
                  {" "}
                  All Media
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Browse through our complete collection of photos and videos.
              </p>
            </div>

            {/* Loading State */}
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block px-6 py-3 rounded-lg bg-card/50 backdrop-blur-sm">
                  <p className="text-muted-foreground">Loading gallery...</p>
                </div>
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No items found.</p>
              </div>
            ) : (
              <>
                {/* Filter Buttons */}
                <div className="flex justify-center gap-3 mb-8 flex-wrap">
                  {filters.map((filter) => {
                    const Icon = filter.icon;
                    return (
                      <Button
                        key={filter.id}
                        variant={
                          activeFilter === filter.id ? "default" : "outline"
                        }
                        className="gap-2"
                        onClick={() => setActiveFilter(filter.id)}
                      >
                        <Icon className="w-4 h-4" />
                        {filter.label}
                      </Button>
                    );
                  })}
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredItems.map((item) => (
                    <Card
                      key={item.id}
                      className="group overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-2xl"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <ImageWithFallback
                          src={item.image_url}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        {/* Featured Badge */}
                        {item.is_featured && (
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-yellow-500/90 text-white border-0 flex items-center gap-1">
                              <Award className="w-3 h-3" />
                              Featured
                            </Badge>
                          </div>
                        )}

                        {/* Media Type Indicator */}
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-blue-500/80 text-white border-0">
                            <Camera className="w-3 h-3 mr-1" />
                            Photo
                          </Badge>
                        </div>
                      </div>

                      <CardContent className="pt-6">
                        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          {item.description}
                        </p>

                        {/* Tags */}
                        {item.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {item.tags.map((tag, idx) => (
                              <Badge
                                key={idx}
                                variant="secondary"
                                className="text-xs"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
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
