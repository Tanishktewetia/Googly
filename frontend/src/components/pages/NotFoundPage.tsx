import { PageType } from "../Router";
import { Helmet } from "react-helmet";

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
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          {/* 404 Number */}
          <div className="text-8xl sm:text-9xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
            404
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-white">
            Page Not Found
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-300 mb-8">
            Oops! The page you're looking for doesn't exist. Please navigate
            using the links below.
          </p>

          {/* Allowed Pages Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {allowedPages.map((page) => (
              <button
                key={page.path}
                onClick={() => onNavigate(page.path)}
                className="px-6 py-3 rounded-lg font-semibold bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                {page.label}
              </button>
            ))}
          </div>

          {/* Back to Home Button */}
          <button
            onClick={() => onNavigate("home")}
            className="px-8 py-4 rounded-lg font-bold bg-white hover:bg-gray-100 text-gray-900 transition-all duration-300 text-lg"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </>
  );
}
