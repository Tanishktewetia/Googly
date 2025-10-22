import { useState, useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { GalleryPage } from "./pages/GalleryPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export type PageType = "home" | "services" | "gallery" | "about" | "contact" | "testimonials" | "privacy" | "terms" | "admin-login" | "admin-dashboard" | "notfound";

export function Router() {
  const validPages = ["home", "services", "gallery", "about", "contact", "testimonials", "privacy", "terms"];

  const getInitialPage = (): PageType => {
    const path = window.location.pathname.substring(1);
    if (path === "") return "home";
    if (validPages.includes(path)) return path as PageType;
    return "notfound";
  };

  const [currentPage, setCurrentPage] = useState<PageType>(getInitialPage());

  const handlePageChange = (page: PageType) => {
    setCurrentPage(page);
    const path = page === "home" ? "/" : `/${page}`;
    window.history.pushState(null, "", path);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getInitialPage());
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "services":
        return <ServicesPage onNavigate={setCurrentPage} />;
      case "gallery":
        return <GalleryPage onNavigate={setCurrentPage} />;
      case "about":
        return <AboutPage onNavigate={setCurrentPage} />;
      case "contact":
        return <ContactPage onNavigate={setCurrentPage} />;
      case "testimonials":
        return <TestimonialsPage onNavigate={setCurrentPage} />;
      case "privacy":
        return <PrivacyPage onNavigate={setCurrentPage} />;
      case "terms":
        return <TermsPage onNavigate={setCurrentPage} />;
      case "notfound":
        return <NotFoundPage onNavigate={setCurrentPage} />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {currentPage !== "notfound" && <Header currentPage={currentPage} onNavigate={handlePageChange} />}
      <main className={currentPage !== "notfound" ? "pt-26" : ""}>
        {renderPage()}
      </main>
      {currentPage !== "notfound" && <Footer onNavigate={handlePageChange} />}
    </div>
  );
}