import { useState } from "react";
import { Camera, Play, Heart, Users, Filter, Grid, Image as ImageIcon, Video, Award, Eye } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ImageWithFallback } from "../images/ImageWithFallback";
import { PageType } from "../Router";

interface GalleryPageProps {
  onNavigate: (page: PageType) => void;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  const galleryCategories = {
    facilities: {
      title: "Our Premium Facilities",
      description: "Take a virtual tour of our state-of-the-art pet care facility",
      items: [
        {
          image: "https://images.unsplash.com/photo-1745722498574-7e1bd54a693d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkb2clMjBib2FyZGluZyUyMGZhY2lsaXR5fGVufDF8fHx8MTc1OTc2NjkyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Luxury Boarding Suites",
          description: "Climate-controlled private suites with premium amenities",
          tags: ["boarding", "luxury", "featured"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1620021030259-977a6aa9006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBkYXljYXJlJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1OTc2NjkyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Indoor Play Paradise",
          description: "Spacious climate-controlled play areas for all weather",
          tags: ["daycare", "play", "indoor"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1596787693095-1731f91546f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB3YWxraW5nJTIwcGFya3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Outdoor Adventure Yards",
          description: "Secure outdoor spaces with agility equipment",
          tags: ["outdoor", "exercise", "featured"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1735597403677-2029485b4547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2clMjBncm9vbWluZ3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Premium Grooming Spa",
          description: "Professional grooming stations with luxury amenities",
          tags: ["grooming", "spa", "luxury"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1745722498574-7e1bd54a693d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkb2clMjBib2FyZGluZyUyMGZhY2lsaXR5fGVufDF8fHx8MTc1OTc2NjkyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Reception & Lobby",
          description: "Welcoming entrance with comfortable waiting areas",
          tags: ["reception", "lobby"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1620021030259-977a6aa9006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBkYXljYXJlJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1OTc2NjkyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Training & Enrichment Room",
          description: "Dedicated space for behavioral training and mental stimulation",
          tags: ["training", "enrichment"],
          type: "image"
        }
      ]
    },
    happy_pets: {
      title: "Happy Pets in Action",
      description: "See the joy and excitement on our furry guests' faces",
      items: [
        {
          image: "https://images.unsplash.com/photo-1695071319752-371dcee7bb97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMHBsYXlpbmd8ZW58MXx8fHwxNzU5NzY2OTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Max's Playtime Joy",
          description: "Golden Retriever Max loving his favorite squeaky toy",
          tags: ["golden-retriever", "playtime", "featured"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1706745262357-5ecaa3154433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Luna's First Day",
          description: "Puppy Luna making new friends on her first daycare visit",
          tags: ["puppy", "socialization", "first-day"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1620021030259-977a6aa9006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBkYXljYXJlJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1OTc2NjkyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Group Play Session",
          description: "Dogs of all sizes enjoying supervised playtime together",
          tags: ["group-play", "socialization", "featured"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1596787693095-1731f91546f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB3YWxraW5nJTIwcGFya3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Adventure Walk Time",
          description: "Daily outdoor adventures and exploration",
          tags: ["walking", "outdoor", "exercise"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1735597403677-2029485b4547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2clMjBncm9vbWluZ3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Grooming Transformation",
          description: "Before and after spa day makeovers",
          tags: ["grooming", "transformation", "spa"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1695071319752-371dcee7bb97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMHBsYXlpbmd8ZW58MXx8fHwxNzU5NzY2OTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Nap Time Comfort",
          description: "Peaceful rest time in our cozy boarding suites",
          tags: ["boarding", "rest", "comfort"],
          type: "image"
        }
      ]
    },
    behind_scenes: {
      title: "Behind the Scenes",
      description: "See how our dedicated team provides exceptional care",
      items: [
        {
          image: "https://images.unsplash.com/photo-1735597403677-2029485b4547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2clMjBncm9vbWluZ3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib-rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Professional Grooming in Action",
          description: "Our certified groomers providing gentle, expert care",
          tags: ["staff", "grooming", "professional"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1620021030259-977a6aa9006f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBkYXljYXJlJTIwcGxheWluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc1OTc2NjkyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Meal Prep & Nutrition",
          description: "Custom meal preparation for special dietary needs",
          tags: ["nutrition", "meal-prep", "care"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1596787693095-1731f91546f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjB3YWxraW5nJTIwcGFya3xlbnwxfHx8fDE3NTk3NjY5MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Training Sessions",
          description: "Positive reinforcement training and socialization",
          tags: ["training", "education", "staff"],
          type: "image"
        },
        {
          image: "https://images.unsplash.com/photo-1745722498574-7e1bd54a693d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkb2clMjBib2FyZGluZyUyMGZhY2lsaXR5fGVufDF8fHx8MTc1OTc2NjkyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          title: "Daily Health Checks",
          description: "Regular wellness monitoring and health assessments",
          tags: ["health", "monitoring", "care"],
          type: "image"
        }
      ]
    }
  };

  const filters = [
    { id: "all", label: "All Media", icon: Grid },
    { id: "featured", label: "Featured", icon: Award },
    { id: "video", label: "Videos", icon: Video },
    { id: "image", label: "Photos", icon: ImageIcon }
  ];

  const getAllItems = () => {
    return Object.values(galleryCategories).flatMap(category => category.items);
  };

  const getFilteredItems = () => {
    const allItems = getAllItems();
    if (activeFilter === "all") return allItems;
    if (activeFilter === "video" || activeFilter === "image") {
      return allItems.filter(item => item.type === activeFilter);
    }
    return allItems.filter(item => item.tags.includes(activeFilter));
  };

  return (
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
                googlypet Difference
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Take a visual journey through our premium facilities and witness the joy and happiness 
              of our furry guests in their home away from home.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {[
              { number: "5,000+", label: "Photos Shared", icon: Camera },
              { number: "500+", label: "Video Updates", icon: Video },
              { number: "2,000+", label: "Happy Moments", icon: Heart },
              { number: "50+", label: "Virtual Tours", icon: Eye }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="facilities" className="w-full">
            {/* Tab Navigation */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
              <TabsList className="grid w-full lg:w-auto grid-cols-3 bg-card/50 rounded-2xl p-2">
                <TabsTrigger 
                  value="facilities"
                  className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Facilities
                </TabsTrigger>
                <TabsTrigger 
                  value="happy_pets"
                  className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Happy Pets
                </TabsTrigger>
                <TabsTrigger 
                  value="behind_scenes"
                  className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Behind Scenes
                </TabsTrigger>
              </TabsList>


            </div>

            {/* Tab Content */}
            {Object.entries(galleryCategories).map(([categoryKey, category]) => (
              <TabsContent key={categoryKey} value={categoryKey} className="mt-0">
                <div className="mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{category.title}</h2>
                  <p className="text-lg text-muted-foreground max-w-3xl">{category.description}</p>
                </div>

                {/* Gallery Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item, index) => (
                    <Card key={index} className="group overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-2xl">
                      <div className="relative h-64 overflow-hidden">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                        {/* Media Type Indicator */}
                        <div className="absolute top-4 right-4">
                          <Badge className={`${item.type === 'video' ? 'bg-red-500/80' : 'bg-blue-500/80'} text-white border-0`}>
                            {item.type === 'video' ? <Video className="w-3 h-3 mr-1" /> : <Camera className="w-3 h-3 mr-1" />}
                            {item.type === 'video' ? 'Video' : 'Photo'}
                          </Badge>
                        </div>

                        {/* Play Button for Videos */}
                        {item.type === 'video' && (
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                              <Play className="w-8 h-8 text-white fill-current ml-1" />
                            </div>
                          </div>
                        )}

                        {/* Content Overlay */}
                        <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                          <h3 className="font-semibold mb-2">{item.title}</h3>
                          <p className="text-sm opacity-90 mb-3">{item.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {item.tags.slice(0, 2).map((tag, tagIndex) => (
                              <Badge key={tagIndex} variant="secondary" className="text-xs bg-white/20 text-white border-0">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Featured Badge */}
                        {item.tags.includes('featured') && (
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-yellow-500/80 text-white border-0">
                              <Award className="w-3 h-3 mr-1" />
                              Featured
                            </Badge>
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* All Media Section */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Explore
              <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent"> All Media</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Browse through our complete collection of photos and videos.
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {getFilteredItems().map((item, index) => (
              <Card key={index} className="break-inside-avoid group overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                      index % 4 === 0 ? 'h-64' : index % 4 === 1 ? 'h-48' : index % 4 === 2 ? 'h-56' : 'h-52'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="absolute top-3 right-3">
                    <Badge className={`${item.type === 'video' ? 'bg-red-500/80' : 'bg-blue-500/80'} text-white border-0 text-xs`}>
                      {item.type === 'video' ? <Video className="w-3 h-3" /> : <Camera className="w-3 h-3" />}
                    </Badge>
                  </div>

                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Play className="w-6 h-6 text-white fill-current ml-1" />
                      </div>
                    </div>
                  )}
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 3).map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-20 bg-gradient-to-br from-violet-900/20 to-cyan-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-card/50 backdrop-blur-sm rounded-3xl p-12 border border-primary/20">
            <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Eye className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready for a
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent"> Personal Tour?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Pictures can only show so much. Come visit us in person and see why so many pets and families choose googlypet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => onNavigate({ page: "contact", section: "contact-forms" } as any)}
                size="lg"
                className="bg-gradient-to-r from-violet-500 to-cyan-500 hover:from-violet-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl shadow-xl"
              >
                Schedule a Visit
              </Button>
              <Button
                onClick={() => onNavigate({ page: "services", section: "services-top" } as any)}
                variant="outline"
                size="lg"
                className="border-2 border-primary/30 hover:border-primary px-8 py-4 rounded-2xl backdrop-blur-sm"
              >
                View Services
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}