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
      <div className="min-h-screen pt-8">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-violet-900/20 to-cyan-900/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-primary/20">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">
                  Your Privacy Matters
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  Privacy Policy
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
              {/* Introduction */}
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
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
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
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
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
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
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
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
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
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
              <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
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
