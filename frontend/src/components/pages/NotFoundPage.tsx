import { PageType } from "../Router";
import { Helmet } from "react-helmet";
import { PawPrint, ArrowLeft } from "lucide-react";
// @ts-ignore
import logoImg from "../../assets/logo.png";

interface NotFoundPageProps {
  onNavigate: (page: PageType) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const allowedPages: { label: string; path: PageType }[] = [
    { label: "Services", path: "services" },
    { label: "Gallery", path: "gallery" },
    { label: "About Us", path: "about" },
    { label: "Reviews", path: "testimonials" },
    { label: "Contact", path: "contact" },
    { label: "Privacy Policy", path: "privacy" },
    { label: "Terms of Service", path: "terms" },
  ];

  return (
    <>
      <Helmet>
        <title>Page Not Found | Googly Pet</title>
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href="https://www.googlypet.in/404" />
        <meta
          name="description"
          content="The page you requested was not found on Googly Pet."
        />
        <meta
          name="keywords"
          content="Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Greater Noida, Googlypet Noida"
        />
      </Helmet>
      <div className="gp-404">
        <div className="gp-stack" style={{ alignItems: "center", maxWidth: 640, gap: 18 }}>
          <img src={logoImg} alt="GooglyPet" className="gp-logo gp-logo--dark" style={{ height: 40, marginBottom: 12 }} />

          {/* 404 Number */}
          <div className="gp-404__num" aria-hidden="true">
            4<PawPrint style={{ width: "0.8em", height: "0.8em", verticalAlign: "-0.05em", color: "var(--gp-sun)" }} />4
          </div>

          {/* Title */}
          <h1 className="gp-h1">Page Not Found</h1>

          {/* Description */}
          <p className="gp-lead">
            Oops! The page you're looking for doesn't exist. Please navigate
            using the links below.
          </p>

          {/* Allowed Pages */}
          <div className="gp-404__links">
            {allowedPages.map((page) => (
              <button
                type="button"
                key={page.path}
                onClick={() => onNavigate(page.path)}
                className="gp-btn gp-btn--outline gp-btn--sm"
              >
                {page.label}
              </button>
            ))}
          </div>

          {/* Back to Home Button */}
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="gp-btn gp-btn--primary gp-btn--lg"
          >
            <ArrowLeft />
            Back to Home
          </button>
        </div>
      </div>
    </>
  );
}
