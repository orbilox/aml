"use client";

import { useState } from "react";
import { submitLead } from "@/lib/leads";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { COUNTRY_CODES, DEFAULT_COUNTRY_CODE } from "@/lib/countryCodes";

type FormFields = {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  project_type: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

function validateField(name: keyof FormFields, value: string): string | undefined {
  switch (name) {
    case "name":
      if (!value.trim()) return "Name is required.";
      if (value.trim().length < 2) return "Name must be at least 2 characters.";
      return undefined;
    case "email":
      if (!value.trim()) return "Email is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))
        return "Enter a valid email address.";
      return undefined;
    case "phone": {
      if (!value.trim()) return undefined;
      const digits = value.replace(/\D/g, "");
      if (digits.length !== 10) return "Enter a valid 10-digit mobile number.";
      return undefined;
    }
    default:
      return undefined;
  }
}

export default function DigitalMarketingClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: DEFAULT_COUNTRY_CODE,
    phone: "",
    project_type: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormFields, boolean>>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const field = name as keyof FormFields;
    const sanitized = field === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setFormData((prev) => ({ ...prev, [field]: sanitized }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, sanitized) }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const field = name as keyof FormFields;
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: FormErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      phone: validateField("phone", formData.phone),
    };
    setErrors(nextErrors);
    setTouched((prev) => ({ ...prev, name: true, email: true, phone: true }));
    if (Object.values(nextErrors).some(Boolean)) return;

    setIsSubmitting(true);

    try {
      const response = await submitLead("Digital Marketing – Service Page", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "a557c293-5de3-4d54-8636-50b7d3c406c7",
          subject: `Digital Marketing Inquiry - ${formData.name}`,
          from_name: formData.name,
          from_email: formData.email,
          message: `
New Digital Marketing Inquiry

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone ? `${formData.countryCode} ${formData.phone}` : "Not provided"}
Project Type: ${formData.project_type || "Not specified"}

Project Details:
${formData.message || "No additional details provided"}
          `.trim(),
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus("success");
        setTimeout(() => {
          setFormData({
            name: "",
            email: "",
            countryCode: DEFAULT_COUNTRY_CODE,
            phone: "",
            project_type: "",
            message: "",
          });
          setSubmitStatus("idle");
        }, 3000);
      } else {
        throw new Error("Form submission failed");
      }
    } catch (error) {
      console.error("Email sending failed:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-14 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('/images/services/digital-marketing/hero.jpg')`,
            }}
          ></div>
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl">
              <div className="w-20 h-20 bg-yellow-400 rounded-2xl flex items-center justify-center mb-8">
                <i className="ri-megaphone-line text-3xl text-black"></i>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
                Real Estate Digital Marketing Agency India
</h1>
              <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed drop-shadow-lg">
                Comprehensive digital marketing strategies and campaigns
                tailored for real estate developers and agencies.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Get Quote
                </Link>
                <Link
                  href="/portfolio"
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition-colors whitespace-nowrap cursor-pointer"
                >
                  View Portfolio
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="py-14 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                Digital Marketing Portfolio
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Successful digital marketing campaigns that drove results for
                real estate clients
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src="/images/services/digital-marketing/portfolio-1.jpg"
                  alt="Social Media Campaign"
                  className="w-full aspect-[4/3] object-cover object-center"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black mb-2">
                    Luxury Towers Campaign
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Social media campaign generating 2,500 qualified leads and
                    85% unit sales.
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <i className="ri-arrow-up-line mr-2 text-green-500"></i>
                    <span>300% ROI increase</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src="/images/services/digital-marketing/portfolio-2.jpg"
                  alt="PPC Campaign"
                  className="w-full aspect-[4/3] object-cover object-center"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black mb-2">
                    Search Marketing Success
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Google Ads campaign achieving 40% lower cost-per-lead and
                    180% conversion boost.
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <i className="ri-arrow-up-line mr-2 text-green-500"></i>
                    <span>180% conversion boost</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src="/images/services/digital-marketing/portfolio-3.jpg"
                  alt="Email Marketing"
                  className="w-full aspect-[4/3] object-cover object-center"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black mb-2">
                    Email Automation
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Automated nurture sequences converting 25% of leads into
                    qualified prospects.
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <i className="ri-arrow-up-line mr-2 text-green-500"></i>
                    <span>25% lead conversion</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src="/images/services/digital-marketing/portfolio-4.jpg"
                  alt="Content Marketing"
                  className="w-full aspect-[4/3] object-cover object-center"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black mb-2">
                    Content Strategy
                  </h3>
                  <p className="text-gray-600 mb-4">
                    SEO-optimized content driving 400% organic traffic growth
                    and brand authority.
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <i className="ri-arrow-up-line mr-2 text-green-500"></i>
                    <span>400% traffic growth</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src="/images/services/digital-marketing/portfolio-5.jpg"
                  alt="Video Marketing"
                  className="w-full aspect-[4/3] object-cover object-center"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black mb-2">
                    Video Campaign
                  </h3>
                  <p className="text-gray-600 mb-4">
                    YouTube and social video campaign reaching 2M+ views and 15%
                    engagement rate.
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <i className="ri-arrow-up-line mr-2 text-green-500"></i>
                    <span>2M+ video views</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src="/images/services/digital-marketing/portfolio-6.jpg"
                  alt="Analytics Dashboard"
                  className="w-full aspect-[4/3] object-cover object-center"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black mb-2">
                    Performance Analytics
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Comprehensive tracking system delivering actionable insights
                    and 250% ROI.
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <i className="ri-arrow-up-line mr-2 text-green-500"></i>
                    <span>250% ROI achieved</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link
                href="/portfolio"
                className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer"
              >
                View Our Portfolio
              </Link>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-14 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                Complete Digital Marketing Solutions
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Drive qualified leads and accelerate sales with data-driven
                digital marketing strategies designed for real estate
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-search-line text-2xl text-black"></i>
                </div>
                <h3 className="text-xl font-bold text-black mb-4">
                  Search Engine Marketing
                </h3>
                <p className="text-gray-600">
                  Strategic SEO and PPC campaigns targeting high-intent property
                  buyers and investors.
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-facebook-line text-2xl text-black"></i>
                </div>
                <h3 className="text-xl font-bold text-black mb-4">
                  Social Media Marketing
                </h3>
                <p className="text-gray-600">
                  Engaging social media campaigns across Facebook, Instagram,
                  LinkedIn, and YouTube.
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-mail-line text-2xl text-black"></i>
                </div>
                <h3 className="text-xl font-bold text-black mb-4">
                  Email Marketing
                </h3>
                <p className="text-gray-600">
                  Automated email sequences and newsletters that nurture leads
                  through the buying journey.
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-article-line text-2xl text-black"></i>
                </div>
                <h3 className="text-xl font-bold text-black mb-4">
                  Content Marketing
                </h3>
                <p className="text-gray-600">
                  High-quality blog content, market reports, and educational
                  resources that establish authority.
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-video-line text-2xl text-black"></i>
                </div>
                <h3 className="text-xl font-bold text-black mb-4">
                  Video Marketing
                </h3>
                <p className="text-gray-600">
                  Strategic video content distribution across multiple platforms
                  to maximize reach and engagement.
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-bar-chart-line text-2xl text-black"></i>
                </div>
                <h3 className="text-xl font-bold text-black mb-4">
                  Analytics & Reporting
                </h3>
                <p className="text-gray-600">
                  Comprehensive performance tracking and detailed reporting with
                  actionable insights.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* Strategy Section */}
        <section className="py-14 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                Our Marketing Approach
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-black mb-6">
                  Data-Driven Strategy
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-black text-sm"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">
                        Market Research & Analysis
                      </h4>
                      <p className="text-gray-600">
                        Deep dive into target demographics, competitor analysis,
                        and market trends.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-black text-sm"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">
                        Buyer Persona Development
                      </h4>
                      <p className="text-gray-600">
                        Detailed buyer personas based on real data and market
                        insights.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-black text-sm"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">
                        Multi-Channel Integration
                      </h4>
                      <p className="text-gray-600">
                        Coordinated campaigns across all digital touchpoints for
                        maximum impact.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-check-line text-black text-sm"></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-black mb-2">
                        Continuous Optimization
                      </h4>
                      <p className="text-gray-600">
                        Regular testing and optimization based on performance
                        data and market changes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/images/services/digital-marketing/strategy.jpg"
                  alt="Marketing Strategy"
                  className="rounded-2xl shadow-2xl w-full h-96 object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Campaign Types Section */}
        <section className="py-14 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                Campaign Types
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-rocket-line text-2xl text-black"></i>
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">
                  Pre-Launch Campaigns
                </h3>
                <p className="text-gray-600 mb-6">
                  Build anticipation and generate qualified leads before your
                  project launches.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Teaser campaigns and countdowns</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Early bird registration drives</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Exclusive preview events</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-fire-line text-2xl text-black"></i>
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">
                  Launch Campaigns
                </h3>
                <p className="text-gray-600 mb-6">
                  Maximum impact campaigns to drive immediate sales and market
                  penetration.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Multi-channel launch blitz</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Influencer partnerships</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>PR and media outreach</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-repeat-line text-2xl text-black"></i>
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">
                  Ongoing Sales Support
                </h3>
                <p className="text-gray-600 mb-6">
                  Sustained marketing efforts to maintain momentum and drive
                  continuous sales.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Lead nurturing sequences</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Retargeting campaigns</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Seasonal promotions</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                  <i className="ri-heart-line text-2xl text-black"></i>
                </div>
                <h3 className="text-2xl font-bold text-black mb-4">
                  Brand Building
                </h3>
                <p className="text-gray-600 mb-6">
                  Long-term brand development campaigns that establish market
                  leadership.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Thought leadership content</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Community engagement</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <i className="ri-check-line text-yellow-400"></i>
                    <span>Awards and recognition campaigns</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Results & Metrics */}
        <section className="py-14 bg-black">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold text-white mb-4">Performance Benchmarks We Target</h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-gray-400 max-w-2xl mx-auto">Real estate digital marketing is performance-driven. Here are the benchmarks we consistently achieve for our developer clients.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { metric: "₹600–₹1,200", label: "Cost Per Lead (CPL)", sub: "Metro real estate campaigns" },
                { metric: "3–5x", label: "Return on Ad Spend", sub: "Across Meta & Google campaigns" },
                { metric: "48 hrs", label: "Campaign Go-Live", sub: "From brief to live ads" },
                { metric: "Weekly", label: "Performance Reports", sub: "Full transparency, always" },
              ].map((item) => (
                <div key={item.label} className="bg-gray-900 rounded-2xl p-8 border border-gray-800 text-center hover:border-yellow-400 transition-colors">
                  <div className="text-4xl font-bold text-yellow-400 mb-3">{item.metric}</div>
                  <div className="text-white font-semibold mb-2">{item.label}</div>
                  <div className="text-gray-500 text-sm">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Platforms */}
        <section className="py-10 bg-gray-50">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-2xl font-bold text-black mb-4">Platforms We Run Campaigns On</h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto mb-10"></div>
            <div className="flex flex-wrap justify-center items-center gap-6">
              {[
                { name: "Meta (Facebook & Instagram)", icon: "ri-meta-line" },
                { name: "Google Ads", icon: "ri-google-line" },
                { name: "YouTube", icon: "ri-youtube-line" },
                { name: "MagicBricks", icon: "ri-home-4-line" },
                { name: "99acres", icon: "ri-building-line" },
                { name: "Housing.com", icon: "ri-community-line" },
              ].map((p) => (
                <div key={p.name} className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <i className={`${p.icon} text-2xl text-gray-700`}></i>
                  <span className="font-semibold text-gray-800">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guide Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">How Real Estate Digital Marketing Works for Builders in India</h2>
            <div className="w-20 h-1 bg-yellow-400 mb-8"></div>
            <p className="text-gray-700 leading-relaxed mb-4">Real estate digital marketing is not just running ads. For developers, the goal is a steady flow of qualified enquiries that turn into site visits and bookings, at a cost per booking that makes sense. That needs the right channels, the right creatives and tight follow-up.</p>
            <h3 className="text-xl font-bold text-black mt-8 mb-3">From first click to site visit</h3>
            <p className="text-gray-700 leading-relaxed mb-4">Buyers usually see a project several times before enquiring: a search result, a social ad, a video, a portal listing. We build campaigns around that journey, using Google Ads for buyers already searching, Meta Ads for reach and retargeting, and SEO and content to build visibility that does not stop when the budget does.</p>
            <h3 className="text-xl font-bold text-black mt-8 mb-3">Why creatives decide results</h3>
            <p className="text-gray-700 leading-relaxed mb-4">Ads built on strong visuals consistently outperform generic ones. Our teams produce the assets in house: <Link href="/services/3d-walkthrough-video-company-india" className="text-yellow-600 font-semibold hover:underline">3D walkthrough videos</Link>, <Link href="/services/virtual-reality-tours" className="text-yellow-600 font-semibold hover:underline">VR tours</Link>, <Link href="/services/drone-shoots" className="text-yellow-600 font-semibold hover:underline">drone footage</Link> and <Link href="/graphics-branding" className="text-yellow-600 font-semibold hover:underline">brochure and hoarding graphics</Link>, so the campaign looks like one project instead of a patchwork.</p>
            <h3 className="text-xl font-bold text-black mt-8 mb-3">Tracking and reporting</h3>
            <p className="text-gray-700 leading-relaxed mb-4">We track cost per lead, lead quality and site-visit conversion, not just clicks, and report on what is actually moving bookings so budget shifts to the channels that work.</p>
            <p className="text-gray-700 leading-relaxed mb-4">Read our complete playbook: <Link href="/blog/real-estate-digital-marketing-guide-india" className="text-yellow-600 font-semibold hover:underline">real estate digital marketing in India</Link>, and plan your next campaign with our <Link href="/blog/diwali-festive-season-real-estate-marketing-india" className="text-yellow-600 font-semibold hover:underline">festive season marketing guide</Link>.</p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-10 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Frequently Asked Questions</h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            </div>
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-4 items-start">
              {[
                { q: "Is Meta or Google better for real estate leads?", a: "Both serve different purposes. Meta (Facebook/Instagram) is best for awareness and remarketing — reaching buyers at an early research stage. Google Search captures high-intent buyers actively searching for projects. We recommend running both for best results." },
                { q: "What CPL (cost per lead) should I expect for real estate?", a: "For metro luxury projects, CPL typically ranges from ₹800–₹2,000. Affordable housing can achieve ₹400–₹800 CPL. Actual CPL depends on location, project pricing, and campaign maturity. We share realistic benchmarks before starting." },
                { q: "How often do you share campaign performance reports?", a: "We share weekly performance dashboards with all key metrics — impressions, CPL, leads, and spend. Monthly strategy reviews are included in all retainer packages." },
                { q: "How long is the contract period?", a: "We recommend a minimum 3-month engagement to see meaningful results and campaign optimisation. Month-to-month options are available for specific launch campaigns." },
                { q: "Do you manage the creative production as well?", a: "Yes. Our team handles everything — ad copy, creatives, video ads, landing pages, and campaign management. You don't need a separate creative agency." },
                { q: "How much does real estate digital marketing cost?", a: "Our management fees are separate from your ad spend budget. Pricing depends on the number of platforms, campaigns, and creatives required. Contact our experts for a custom proposal." },
              ].map((faq, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-5 hover:shadow-md transition-shadow">
                  <h3 className="text-base font-bold text-black mb-2">{faq.q}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-10 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-2xl mx-auto text-center bg-white rounded-2xl p-12 shadow-lg">
              <h2 className="text-3xl font-bold text-black mb-4">Digital Marketing Pricing</h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-gray-600 mb-8">Management fees are based on number of platforms, campaigns, and creative deliverables. Ad spend budget is separate and controlled by you. Contact our experts for a custom proposal.</p>
              <a href="/contact" className="inline-flex items-center bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-colors">
                <i className="ri-phone-line mr-2"></i>Contact Our Experts
              </a>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-14 bg-yellow-400">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                  Get Your Digital Marketing Quote
                </h2>
                <div className="w-20 h-1 bg-black mx-auto mb-8"></div>
                <p className="text-lg text-black/80">
                  Ready to boost your digital presence? Contact us for a custom
                  marketing strategy.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-2xl">
                <form
                  id="digital-marketing-inquiry-form"
                  className="space-y-6"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        required
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent text-sm ${
                          touched.name && errors.name
                            ? "border-red-400 focus:ring-red-400"
                            : "border-gray-300 focus:ring-yellow-400"
                        }`}
                        placeholder="Your full name"
                      />
                      {touched.name && errors.name && (
                        <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        required
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent text-sm ${
                          touched.email && errors.email
                            ? "border-red-400 focus:ring-red-400"
                            : "border-gray-300 focus:ring-yellow-400"
                        }`}
                        placeholder="your@email.com"
                      />
                      {touched.email && errors.email && (
                        <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone
                      </label>
                      <div className="flex gap-2">
                        <select
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleInputChange}
                          className="px-2 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm bg-white w-[92px] flex-shrink-0"
                        >
                          {COUNTRY_CODES.map((c) => (
                            <option key={c.code} value={c.code}>{c.code}</option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          maxLength={10}
                          inputMode="numeric"
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent text-sm ${
                            touched.phone && errors.phone
                              ? "border-red-400 focus:ring-red-400"
                              : "border-gray-300 focus:ring-yellow-400"
                          }`}
                          placeholder="10-digit mobile number"
                        />
                      </div>
                      {touched.phone && errors.phone && (
                        <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Service Interest
                      </label>
                      <select
                        name="project_type"
                        value={formData.project_type}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm"
                      >
                        <option value="">Select service</option>
                        <option value="social-media">Social Media Management</option>
                        <option value="paid-advertising">Paid Advertising (Google/Facebook)</option>
                        <option value="content-marketing">Content Marketing</option>
                        <option value="seo">Search Engine Optimization</option>
                        <option value="email-marketing">Email Marketing</option>
                        <option value="website-optimization">Website Optimization</option>
                        <option value="comprehensive">Comprehensive Package</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Marketing Goals
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      maxLength={500}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm resize-none"
                      placeholder="Tell us about your marketing goals, target audience, current challenges, and budget range..."
                    ></textarea>
                    <div className="text-right text-xs text-gray-500 mt-1">
                      {formData.message.length}/500 characters
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-yellow-400 text-black py-4 rounded-full font-semibold hover:bg-yellow-300 transition-colors disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center space-x-2">
                        <i className="ri-loader-4-line animate-spin"></i>
                        <span>Sending.....</span>
                      </span>
                    ) : (
                      <span className="flex items-center justify-center space-x-2">
                        <span>Send Inquiry via Email</span>
                        <i className="ri-mail-send-line"></i>
                      </span>
                    )}
                  </button>

                  {submitStatus === "success" && (
                    <div className="text-green-600 text-center font-medium">
                      Thank you! We&apos;ll get back to you with a custom quote
                      within 24 hours.
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="text-red-600 text-center font-medium">
                      Sorry, there was an error. Please email us directly at
                      info@alliancemedialabs.com
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-14 bg-black">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Dominate Digital?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Transform your real estate marketing with data-driven digital
              strategies that deliver results.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact"
                className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer"
              >
                Start Your Campaign
              </Link>
              <Link
                href="/#services"
                className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
              >
                View All Services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
