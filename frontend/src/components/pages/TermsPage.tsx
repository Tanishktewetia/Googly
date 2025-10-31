import {
  FileCheck,
  AlertCircle,
  Scale,
  UserCheck,
  Calendar,
  Shield,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { PageType } from "../Router";
import { Helmet } from "react-helmet";

interface TermsPageProps {
  onNavigate: (page: PageType) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <>
      <Helmet>
        <title>Terms of Service | Googly Pet</title>
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href="https://www.googlypet.in/terms" />
        <meta
          name="description"
          content="Read the terms of service for Googly Pet's premium pet care, booking, and facility usage."
        />
        <meta
          name="keywords"
          content="Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number"
        />
      </Helmet>
      <div className="min-h-screen pt-8">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-violet-900/20 to-cyan-900/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-primary/20">
                <FileCheck className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">Legal Agreement</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  Terms of Service
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Last Updated: October 18, 2025
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {/* Agreement to Terms */}
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Scale className="w-6 h-6 text-primary" />
                    Agreement to Terms
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <p>
                    By accessing and using googlypet's pet care services, you
                    accept and agree to be bound by these Terms of Service. If
                    you do not agree to these terms, please do not use our
                    services.
                  </p>
                  <p>
                    We reserve the right to modify these terms at any time.
                    Continued use of our services after changes constitutes
                    acceptance of the modified terms.
                  </p>
                </CardContent>
              </Card>

              {/* Service Description */}
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <UserCheck className="w-6 h-6 text-primary" />
                    Services Provided
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <p>
                    googlypet provides professional pet care services including
                    but not limited to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Pet boarding and daycare services</li>
                    <li>Professional grooming services</li>
                    <li>Dog walking and exercise programs</li>
                    <li>Pet sitting and supervision</li>
                    <li>Additional services as described on our website</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Booking and Payment */}
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-primary" />
                    Booking and Payment Terms
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Reservations
                    </h4>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>
                        All bookings must be made in advance and are subject to
                        availability
                      </li>
                      <li>
                        A deposit may be required to confirm your reservation
                      </li>
                      <li>
                        Cancellations must be made at least 24 hours in advance
                        for a full refund
                      </li>
                      <li>Late cancellations or no-shows may incur charges</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Payment
                    </h4>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>
                        Payment is due at the time of service or as agreed upon
                      </li>
                      <li>
                        We accept cash, UPI, and other digital payment methods
                      </li>
                      <li>
                        Additional fees may apply for special requests or
                        services
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Pet Owner Responsibilities */}
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Shield className="w-6 h-6 text-primary" />
                    Pet Owner Responsibilities
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <p>As a pet owner using our services, you agree to:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                      Provide accurate and complete information about your pet
                    </li>
                    <li>
                      Ensure your pet is up-to-date on all required vaccinations
                    </li>
                    <li>
                      Disclose any behavioral issues or medical conditions
                    </li>
                    <li>
                      Provide necessary medications and special dietary
                      requirements
                    </li>
                    <li>Authorize emergency veterinary care if needed</li>
                    <li>
                      Be financially responsible for any damage caused by your
                      pet
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Liability and Safety */}
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <AlertCircle className="w-6 h-6 text-primary" />
                    Liability and Safety
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <p>
                    While we take every precaution to ensure the safety and
                    well-being of your pet, you acknowledge that:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                      Pet care involves inherent risks, including injury or
                      illness
                    </li>
                    <li>
                      We are not liable for pre-existing conditions or injuries
                    </li>
                    <li>
                      We maintain appropriate insurance coverage for our
                      facility
                    </li>
                    <li>
                      Emergency veterinary care will be provided if necessary,
                      at your expense
                    </li>
                    <li>
                      We reserve the right to refuse service to any pet we deem
                      unsafe
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                <CardHeader>
                  <CardTitle>Questions About These Terms?</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <p>
                    If you have any questions about these Terms of Service,
                    please contact us:
                  </p>
                  <div className="space-y-2">
                    <p>
                      <strong>Email:</strong> goooglypetboarding@gmail.com
                    </p>
                    <p>
                      <strong>Phone:</strong> +91 8265838679
                    </p>
                    <p>
                      <strong>Address:</strong> UPSIDC Site C, Surajpur, Greater
                      Noida, Tilpata Karanwas, Uttar Pradesh 201311
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
