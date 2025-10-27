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

export interface NavigationTarget {
  page: PageType;
  section?: string;
}

export function Router() {
  const validPages = ["home", "services", "gallery", "about", "contact", "testimonials", "privacy", "terms"];

  const getInitialPage = (): PageType => {
    const path = window.location.pathname.substring(1);
    if (path === "") return "home";
    if (validPages.includes(path)) return path as PageType;
    return "notfound";
  };

  const [currentPage, setCurrentPage] = useState<PageType>(getInitialPage());
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);

  const handlePageChange = (page: PageType | NavigationTarget) => {
    if (typeof page === "string") {
      setCurrentPage(page);
      const path = page === "home" ? "/" : `/${page}`;
      window.history.pushState(null, "", path);
      window.scrollTo(0, 0);
      setScrollTarget(null);
    } else {
      setCurrentPage(page.page);
      const path = page.page === "home" ? "/" : `/${page.page}`;
      window.history.pushState(null, "", path);
      window.scrollTo(0, 0);
      if (page.section) {
        setScrollTarget(page.section);
      }
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      const newPage = getInitialPage();
      setCurrentPage(newPage);
      window.scrollTo(0, 0);
      setScrollTarget(null);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Handle scroll to target after page renders
  useEffect(() => {
    if (scrollTarget) {
      const timer = setTimeout(() => {
        const element = document.querySelector(`[data-section="${scrollTarget}"]`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setScrollTarget(null);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [scrollTarget, currentPage]);

  useEffect(() => {
    // Set page title dynamically
    let pageTitle = "Googlypet";
    switch (currentPage) {
      case "home":
        pageTitle = "Googlypet-Home";
        break;
      case "gallery":
        pageTitle = "Googlypet-Gallery";
        break;
      case "services":
        pageTitle = "Googlypet-Services";
        break;
      case "about":
        pageTitle = "Googlypet-About";
        break;
      case "contact":
        pageTitle = "Googlypet-Contact";
        break;
      case "testimonials":
        pageTitle = "Googlypet-Testimonials";
        break;
      case "privacy":
        pageTitle = "Googlypet-Privacy";
        break;
      case "terms":
        pageTitle = "Googlypet-Terms";
        break;
      default:
        pageTitle = "Googlypet";
    }
    document.title = pageTitle;
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handlePageChange} />;
      case "services":
        return <ServicesPage onNavigate={handlePageChange} />;
      case "gallery":
        return <GalleryPage onNavigate={handlePageChange} />;
      case "about":
        return <AboutPage onNavigate={handlePageChange} />;
      case "contact":
        return <ContactPage onNavigate={handlePageChange} />;
      case "testimonials":
        return <TestimonialsPage onNavigate={handlePageChange} />;
      case "privacy":
        return <PrivacyPage onNavigate={handlePageChange} />;
      case "terms":
        return <TermsPage onNavigate={handlePageChange} />;
      case "notfound":
        return <NotFoundPage onNavigate={handlePageChange} />;
      default:
        return <HomePage onNavigate={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {currentPage !== "notfound" && <Header currentPage={currentPage} onNavigate={handlePageChange as (page: PageType) => void} />}
      <main className={currentPage !== "notfound" ? "pt-26" : ""}>
        {renderPage()}
      </main>
      {currentPage !== "notfound" && <Footer onNavigate={handlePageChange as (page: PageType) => void} />}
    </div>
  );
}