import { Shield, Lock, Eye, Database, Users, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Helmet } from "react-helmet";
import { PageType } from "../Router";

interface PrivacyPageProps {
  onNavigate: (page: PageType) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Googly Pet</title>
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href="https://www.googlypet.in/privacy" />
        <meta
          name="description"
          content="Googly Pet Privacy Policy. Learn how we protect your data and ensure safe, premium pet care services."
        />
        <meta
          name="keywords"
          content="Googlypet, Googly pet, Googlypet grooming, Googlypet pet grooming, Googlypet Surajpur, Googlypet Greater Noida, Googlypet Noida, Googlypet dog grooming, Googlypet cat grooming, Googlypet pet salon, Googlypet pet spa, Best pet grooming in Greater Noida, Best pet grooming in Noida, Pet grooming Surajpur, Pet grooming Greater Noida, Pet grooming Noida, Dog spa Greater Noida, Cat grooming Greater Noida, Mobile pet grooming Greater Noida, Home pet grooming Surajpur, Googlypet reviews, Googlypet price list, Googlypet contact number"
        />
      </Helmet>
      <div>
        {/* Hero Section */}
        <section className="gp-page-hero">
          <div className="gp-container">
            <div className="gp-page-hero__head">
              <span className="gp-eyebrow gp-reveal">
                <Shield />
                Your Privacy Matters
              </span>
              <h1 className="gp-h1 gp-reveal gp-reveal--2">Privacy Policy</h1>
              <p className="gp-lead gp-reveal gp-reveal--3">Last Updated: October 18, 2025</p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="gp-section" style={{ paddingTop: 8 }}>
          <div className="gp-container gp-container--narrow">
            <div className="gp-legal">
              {/* Introduction */}
              <Card className="gp-legal-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <FileText className="w-6 h-6 text-primary" />
                    Introduction
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <p>
                    At googlypet, we are committed to protecting your privacy
                    and the security of your personal information. This Privacy
                    Policy explains how we collect, use, disclose, and safeguard
                    your information when you use our pet care services.
                  </p>
                  <p>
                    Please read this privacy policy carefully. If you do not
                    agree with the terms of this privacy policy, please do not
                    access our services.
                  </p>
                </CardContent>
              </Card>

              {/* Information We Collect */}
              <Card className="gp-legal-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Database className="w-6 h-6 text-primary" />
                    Information We Collect
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Personal Information
                    </h4>
                    <p>
                      We may collect personal information that you provide to
                      us, including:
                    </p>
                    <ul className="list-disc list-inside space-y-2 mt-2 ml-4">
                      <li>Name, email address, and phone number</li>
                      <li>
                        Pet information (name, breed, age, medical history)
                      </li>
                      <li>Emergency contact information</li>
                      <li>Payment and billing information</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Automatically Collected Information
                    </h4>
                    <p>
                      When you use our services, we may automatically collect:
                    </p>
                    <ul className="list-disc list-inside space-y-2 mt-2 ml-4">
                      <li>Usage data and service preferences</li>
                      <li>
                        Photos and videos of your pet during care (with your
                        consent)
                      </li>
                      <li>Location data for pet walking services</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* How We Use Your Information */}
              <Card className="gp-legal-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Users className="w-6 h-6 text-primary" />
                    How We Use Your Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <p>We use the information we collect to:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                      Provide, maintain, and improve our pet care services
                    </li>
                    <li>Process reservations and payments</li>
                    <li>Send you updates about your pet's care</li>
                    <li>
                      Respond to your inquiries and provide customer support
                    </li>
                    <li>Ensure the safety and well-being of your pet</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Data Security */}
              <Card className="gp-legal-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Lock className="w-6 h-6 text-primary" />
                    Data Security
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <p>
                    We implement appropriate technical and organizational
                    security measures to protect your personal information
                    against unauthorized access, alteration, disclosure, or
                    destruction. However, no method of transmission over the
                    internet or electronic storage is 100% secure.
                  </p>
                </CardContent>
              </Card>

              {/* Your Rights */}
              <Card className="gp-legal-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Eye className="w-6 h-6 text-primary" />
                    Your Rights
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <p>You have the right to:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>
                      Access and receive a copy of your personal information
                    </li>
                    <li>Correct inaccurate or incomplete information</li>
                    <li>Request deletion of your personal information</li>
                    <li>Opt-out of marketing communications</li>
                    <li>Withdraw consent for data processing</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Contact Us */}
              <Card className="gp-legal-card">
                <CardHeader>
                  <CardTitle>Contact Us</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4">
                  <p>
                    If you have any questions about this Privacy Policy or our
                    data practices, please contact us:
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
