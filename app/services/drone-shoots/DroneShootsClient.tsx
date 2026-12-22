"use client";
import Link from "next/link";
import { submitLead } from "@/lib/leads";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { COUNTRY_CODES, DEFAULT_COUNTRY_CODE } from "@/lib/countryCodes";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  videoUrl: string;
  duration?: string;
}

type FormData = {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  project_type: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

function validateField(
  name: keyof FormData,
  value: string,
): string | undefined {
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

export default function DroneShootsClient() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    countryCode: DEFAULT_COUNTRY_CODE,
    phone: "",
    project_type: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormData, boolean>>
  >({});

  const portfolioProjects: Project[] = [
    {
      id: 1,
      title: "Province D Olympia, Noida",
      category: "Location AV",
      image: "/images/portfolio/location-av/province-d-olympia-noida.png",
      description:
        "Aerial showcase highlighting Province D Olympia's prime connectivity and surroundings.",
      videoUrl: "VPTirPc5a1I?si=y4M05nZkVgJPmB9U&autoplay=1",
      duration: "4:41",
    },
    {
      id: 2,
      title: "Altura DXP 92, Gurugram",
      category: "Location AV",
      image: "/images/portfolio/location-av/altura-dxp-92-gurugram.png",
      description:
        "Stunning aerial footage showcasing Altura DXP 92's strategic location in Gurugram.",
      videoUrl: "z6RclcDFWAA?si=y4M05nZkVgJPmB9U&autoplay=1",
      duration: "5:14",
    },
    {
      id: 3,
      title: "Shree Radha Gopal Residency, Kosi",
      category: "Location AV",
      image: "/images/portfolio/location-av/shree-radha-gopal-residency-kosi.png",
      description:
        "Comprehensive aerial tour showcasing the residency's peaceful location and surroundings.",
      videoUrl: "nl1xegGywlc?si=y4M05nZkVgJPmB9U&autoplay=1",
      duration: "4:54",
    },
    {
      id: 4,
      title: "Aura, Sector 79, Gurugram",
      category: "Location AV",
      image: "/images/portfolio/location-av/aura-sector-79-gurugram.png",
      description:
        "Dynamic aerial footage highlighting Aura's premium location in Sector 79, Gurugram.",
      videoUrl: "-6icu6ALbr4?si=0H-4fGbiNLi3y0fG&autoplay=1",
      duration: "3:18",
    },
    {
      id: 5,
      title: "Hero Homes, Sector 99, Mohali",
      category: "Location AV",
      image: "/images/portfolio/location-av/hero-homes-sector-99-mohali.png",
      description:
        "A nature led, Real Estate Location AV for Hero Homes, Sector 99 Mohali, featuring cinematic storytelling, professional voiceover, location visuals and connectivity mapping",
      videoUrl: "yWt6TLb0a2k?si=y4M05nZkVgJPmB9U&autoplay=1",
      duration: "4:03",
    },
    {
      id: 6,
      title: "Hero Homes, Sector MU, Greater Noida ",
      category: "Location AV",
      image: "/images/portfolio/location-av/hero-homes-sector-mu-greater-noida.png",
      description:
        "Location AV showcasing real estate connectivity, cinematic storytelling, route visualization and professional real estate video production. ",
      videoUrl: "d22cdmKn2WE?si=y4M05nZkVgJPmB9U&autoplay=1",
      duration: "5:04",
    },
    {
      id: 7,
      title: "Paras Group, Meerut",
      category: "Location AV",
      image: "/images/portfolio/location-av/Meerut Real Estate Connectivity Panorama.png",
      description:
        "Cinematic Location AV showcasing Paras Group, Meerut's strategic location, surrounding infrastructure, and seamless connectivity through stunning aerial visuals.",
      videoUrl: "__3etq0E8lk?autoplay=1",
    },
    {
      id: 8,
      title: "Briston World Group, Neemrana",
      category: "Location AV",
      image: "/images/portfolio/location-av/Neemrana Real Estate Location Video.png",
      description:
        "An immersive visual journey through Neemrana, capturing prominent landmarks, key routes, and the evolving surroundings of Briston World Group's development.",
      videoUrl: "l5aFJq-Z1sQ?autoplay=1",
    },
  ];
  const testimonials = [
    {
      name: "Aqil Khan",
      position: "Marketing Manager",
      company: "ATS Homekraft",
      content:
        "ATS Homekraft associated with Alliance Media Labs for Location AV across Province D’olympia, Bonheur Hub, and The Grove, and the experience has been consistently reliable. Handling multiple projects together, their team maintained strong quality, creative storytelling, and smooth delivery across all real estate visualisation and marketing content.",
    },
    {
      name: "Nishant Jha",
      position: "Marketing Manager",
      company: "Eka Life & Dhoot Group",
      content:
        "Alliance Media Labs worked on the infographical location AV for our project Altura, and the way they broke down the location details was really well done. It came out clean, informative, and worked perfectly as a real estate location video.",
    },
    {
      name: "Sherin Rajan",
      position: "Marketing Manager",
      company: "Hero Realty",
      content:
        "We recently collaborated with Alliance Media for a location video of The Palatial, and they delivered exceptional work. Their attention to detail, creative approach, and seamless execution truly elevated the showcase. Highly recommend them for premium real estate visual storytelling.",
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    const field = name as keyof FormData;
    const sanitized =
      field === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setFormData((prev) => ({ ...prev, [field]: sanitized }));
    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, sanitized),
      }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    const field = name as keyof FormData;
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent text-sm ${
      touched[field] && errors[field]
        ? "border-red-400 focus:ring-red-400"
        : "border-gray-300 focus:ring-yellow-400"
    }`;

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
      const response = await submitLead("Drone Shoots & Location AV – Service Page", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "a557c293-5de3-4d54-8636-50b7d3c406c7",
          subject: `Drone Shoots Inquiry - ${formData.name}`,
          from_name: formData.name,
          from_email: formData.email,
          message: `New Drone Shoots Inquiry\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone ? `${formData.countryCode} ${formData.phone}` : "Not provided"}\nProject Type: ${formData.project_type || "Not specified"}\n\nProject Details:\n${formData.message || "No additional details provided"}`,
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
          setErrors({});
          setTouched({});
          setSubmitStatus("idle");
        }, 3000);
      } else throw new Error();
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero */}
        <section className="py-24 min-h-[85vh] flex items-center bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('/images/portfolio/location-av/province-d-olympia-noida.png')`,
            }}
          ></div>
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-20 h-20 bg-yellow-400 rounded-2xl flex items-center justify-center mb-8">
                  <i className="ri-flight-takeoff-line text-3xl text-black"></i>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
                  Real Estate Location Video & Drone Shoots in India
                </h1>
                <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed drop-shadow-lg">
                  We create cinematic real estate location video content, real
                  estate drone video campaigns, and professional real estate
                  videography services for developers across India. From
                  property videography to real estate connectivity videos and
                  location AV production, we help showcase your project's
                  location advantage through immersive storytelling.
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
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl w-full">
                <h3 className="text-xl font-bold text-black mb-1">
                  Get Your Drone Shoot Quote
                </h3>
                <p className="text-gray-500 text-sm mb-5">
                  Ready to create cinematic real estate videos and professional
                  property videography for your next project?
                </p>
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        required
                        className={inputClass("name")}
                        placeholder="Your full name"
                      />
                      {touched.name && errors.name && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        required
                        className={inputClass("email")}
                        placeholder="your@email.com"
                      />
                      {touched.email && errors.email && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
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
                            <option key={c.code} value={c.code}>
                              {c.code}
                            </option>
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
                          className={inputClass("phone")}
                          placeholder="10-digit mobile number"
                        />
                      </div>
                      {touched.phone && errors.phone && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Shoot Type
                      </label>
                      <select
                        name="project_type"
                        value={formData.project_type}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm"
                      >
                        <option value="">Select shoot type</option>
                        <option value="aerial-photography">
                          Aerial Photography
                        </option>
                        <option value="aerial-videography">
                          Aerial Videography
                        </option>
                        <option value="construction-progress">
                          Construction Progress
                        </option>
                        <option value="property-showcase">
                          Property Showcase
                        </option>
                        <option value="site-survey">Site Survey</option>
                        <option value="marketing-content">
                          Marketing Content
                        </option>
                        <option value="comprehensive">
                          Comprehensive Package
                        </option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={3}
                      maxLength={500}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm resize-none"
                      placeholder="Tell us about your drone shoot requirements, location, timeline..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-black text-white py-3.5 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="ri-loader-4-line animate-spin"></i>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry via Email</span>
                        <i className="ri-mail-send-line"></i>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section className="py-14 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                Aerial Photography Portfolio
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Explore cinematic real estate location video projects, property
                videography, and real estate drone video productions created for
                leading developers across India.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolioProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                        <i className="ri-play-fill text-2xl text-black"></i>
                      </div>
                    </div>
                    {project.duration && (
                      <div className="absolute top-4 right-4 bg-black/80 text-white px-3 py-1 rounded-full text-sm">
                        {project.duration}
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-black mb-2">
                      {project.title}
                    </h3>
                    <p className="text-black/70">{project.description}</p>
                  </div>
                </div>
              ))}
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

        {/* Features */}
        <section className="py-14 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                Location AV
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Showcase your project’s location advantage with premium real
                estate videos, property videography, and professional real
                estate location AV in India.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: "ri-camera-3-line",
                  title: "4K Aerial Footage",
                  desc: "Ultra-high-definition real estate drone video production and property videography capturing stunning aerial views and project surroundings.",
                },
                {
                  icon: "ri-map-2-line",
                  title: "Location Showcase",
                  desc: "Professional real estate location video production highlighting connectivity, amenities, infrastructure, and strategic location advantage.",
                },
                {
                  icon: "ri-sun-line",
                  title: "Golden Hour Shoots",
                  desc: "Optimal timing for cinematic lighting that creates warm, inviting aerial perspectives.",
                },
                {
                  icon: "ri-movie-2-line",
                  title: "Cinematic Movements",
                  desc: "Professional camera movements including reveals, orbits, and dynamic tracking shots.",
                },
                {
                  icon: "ri-shield-check-line",
                  title: "Licensed Operations",
                  desc: "Fully licensed drone pilots with comprehensive insurance and regulatory compliance.",
                },
                {
                  icon: "ri-edit-2-line",
                  title: "Professional Editing",
                  desc: "Expert editing and post-production for real estate videos with cinematic colour grading, motion graphics, and branding integration.",
                },
              ].map((f, i) => (
                <div
                  key={i}
                  className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow"
                >
                  <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                    <i className={`${f.icon} text-2xl text-black`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-4">
                    {f.title}
                  </h3>
                  <p className="text-gray-600">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Aerial Video Services */}
        <section className="py-14 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                Real Estate Videography Services
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Our real estate video company creates cinematic location video
                campaigns, property videography, and real estate drone video
                content for developers, architects, and real estate brands.
              </p>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: "ri-building-line",
                  title: "Property Overview Videos",
                  desc: "Professional real estate videos and property videography showcasing projects, amenities, and neighbourhood surroundings through cinematic aerial storytelling.",
                  items: [
                    "360-degree property reveals",
                    "Neighbourhood context shots",
                    "Amenity proximity highlights",
                  ],
                },
                {
                  icon: "ri-road-map-line",
                  title: "Location Advantage Videos",
                  desc: "Strategic real estate connectivity videos highlighting highways, metro stations, schools, commercial hubs, and overall location advantage.",
                  items: [
                    "Transportation connectivity",
                    "Commercial district proximity",
                    "Recreational facility access",
                  ],
                },
                {
                  icon: "ri-landscape-line",
                  title: "Lifestyle & Environment",
                  desc: "Premium real estate videography services showcasing lifestyle, environment, greenery, and surrounding experiences for modern buyers.",
                  items: [
                    "Natural landscape features",
                    "Parks and green spaces",
                    "Waterfront or scenic views",
                  ],
                },
                {
                  icon: "ri-time-line",
                  title: "Time-Lapse Documentation",
                  desc: "Long-term aerial time-lapse projects capturing seasonal changes and area development over time.",
                  items: [
                    "Seasonal transformation",
                    "Development progress",
                    "Infrastructure improvements",
                  ],
                },
              ].map((s, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow"
                >
                  <div className="w-16 h-16 bg-yellow-400 rounded-xl flex items-center justify-center mb-6">
                    <i className={`${s.icon} text-2xl text-black`}></i>
                  </div>
                  <h3 className="text-2xl font-bold text-black mb-4">
                    {s.title}
                  </h3>
                  <p className="text-gray-600 mb-6">{s.desc}</p>
                  <ul className="space-y-2 text-gray-600">
                    {s.items.map((item, j) => (
                      <li key={j} className="flex items-center space-x-2">
                        <i className="ri-check-line text-yellow-400"></i>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* Testimonials Section */}
        <section className="py-14 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
                Client Testimonials
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {/* User Info */}
                  <div className="mb-6">
                    <h4 className="font-bold text-black text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {testimonial.position}
                    </p>
                    <p className="text-sm text-yellow-600 font-medium">
                      {testimonial.company}
                    </p>
                  </div>

                  {/* Stars */}
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="ri-star-fill text-sm"></i>
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-gray-700 leading-relaxed italic">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DGCA Credentials */}
        <section className="py-10 bg-black">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                Fully Compliant & Certified Operations
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-8"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {[
                {
                  icon: "ri-government-line",
                  title: "DGCA Certified",
                  desc: "All pilots hold valid DGCA Remote Pilot Licences (RPL) as mandated by Indian aviation law.",
                },
                {
                  icon: "ri-shield-check-line",
                  title: "Insured Operations",
                  desc: "Full liability insurance on every shoot — protecting your project and our crew.",
                },
                {
                  icon: "ri-moon-line",
                  title: "Night & Golden Hour",
                  desc: "Equipped for twilight and golden hour shoots with low-light optimised drones and lenses.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-gray-900 rounded-2xl p-8 border border-yellow-400 text-center"
                >
                  <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i className={`${item.icon} text-2xl text-black`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-14 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold text-black mb-4">
                Our Real Estate Videography Process
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  num: "01",
                  title: "Permissions",
                  desc: "We handle all DGCA permissions, local authority approvals, and airspace clearances before the shoot.",
                },
                {
                  num: "02",
                  title: "Shoot Day",
                  desc: "Our pilots execute the shot list at optimal lighting — dawn, golden hour, or day as planned.",
                },
                {
                  num: "03",
                  title: "Edit & Grade",
                  desc: "Raw 4K footage is colour-graded, stabilised, and edited with music and motion graphics.",
                },
                {
                  num: "04",
                  title: "Delivery",
                  desc: "Final edit delivered in broadcast-quality MP4 and optimised versions for digital ads and social.",
                },
              ].map((step) => (
                <div key={step.num} className="text-center">
                  <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-black">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-10 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                Frequently Asked Questions
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
            </div>
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-4 items-start">
              {[
                {
                  q: "Are your drone operators DGCA certified?",
                  a: "Yes. Every Alliance Media Labs drone pilot holds a valid DGCA Remote Pilot Licence (RPL). We handle all regulatory permissions and airspace clearances for every shoot.",
                },
                {
                  q: "What happens if it rains or the weather is bad on shoot day?",
                  a: "We monitor weather 48 hours in advance and reschedule if conditions are unsuitable. Our retainer clients get priority rescheduling at no extra cost.",
                },
                {
                  q: "Can you shoot near airports or in restricted areas?",
                  a: "We apply for special airspace permissions through DGCA's Digital Sky platform. Approvals depend on the specific zone — we advise on feasibility before confirming bookings in sensitive areas.",
                },
                {
                  q: "What resolution is the footage shot in?",
                  a: "We shoot in 4K (3840×2160) using DJI Mavic 3 and Inspire series drones with gimbal stabilisation. We also offer 6K and higher on request for broadcast-quality deliverables.",
                },
                {
                  q: "Do you also produce the edit and post-production?",
                  a: "Yes. Every shoot package includes professional colour grading, music, and editing. We deliver broadcast-quality MP4 files ready for TV, YouTube, and digital ads.",
                },
                {
                  q: "How much does a drone shoot cost in India?",
                  a: "Pricing depends on shoot duration, location, number of deliverables, and aerial complexity. Contact our experts for a custom quote.",
                },
                {
                  q: "What is included in your real estate video packages?",
                  a: "Our real estate video packages typically include aerial drone footage, property videography, cinematic editing, motion graphics, branding, music, and multiple export formats for social media, YouTube, and advertising campaigns.",
                },
              ].map((faq, i) => (
                <div
                  key={i}
                  className="bg-gray-50 rounded-xl p-5 hover:shadow-md transition-shadow"
                >
                  <h3 className="text-base font-bold text-black mb-2">{faq.q}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* City Coverage */}
        <section className="py-10 bg-black">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Pan-India Drone Shoot Coverage
            </h2>
            <div className="w-20 h-1 bg-yellow-400 mx-auto mb-8"></div>
            <p className="text-gray-400 mb-10">
              We provide real estate videography services, location video
              production, and real estate location AV in India across all major
              cities.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "Mumbai",
                "Delhi NCR",
                "Bengaluru",
                "Gurugram",
                "Pune",
                "Hyderabad",
                "Chennai",
                "Kolkata",
                "Ahmedabad",
              ].map((city) => (
                <span
                  key={city}
                  className="px-6 py-3 bg-gray-900 border border-gray-700 rounded-full text-white font-medium hover:border-yellow-400 hover:text-yellow-400 transition-colors cursor-pointer"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-10 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-2xl mx-auto text-center bg-white rounded-2xl p-12 shadow-lg">
              <h2 className="text-3xl font-bold text-black mb-4">
                Drone Shoot Pricing
              </h2>
              <div className="w-20 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-gray-600 mb-8">
                Pricing for real estate drone video shoots, property
                videography, and real estate videography services depends on
                location, duration, deliverables, and editing requirements.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-colors"
              >
                <i className="ri-phone-line mr-2"></i>Contact Our Experts
              </a>
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="py-14 bg-yellow-400">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                  Get Your Drone Shoot Quote
                </h2>
                <div className="w-20 h-1 bg-black mx-auto mb-8"></div>
                <p className="text-lg text-black/80">
                  Ready to create cinematic real estate videos, location video
                  campaigns, and professional property videography for your next
                  project?
                </p>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-2xl">
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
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
                        className={inputClass("name")}
                        placeholder="Your full name"
                      />
                      {touched.name && errors.name && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.name}
                        </p>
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
                        className={inputClass("email")}
                        placeholder="your@email.com"
                      />
                      {touched.email && errors.email && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.email}
                        </p>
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
                            <option key={c.code} value={c.code}>
                              {c.code}
                            </option>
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
                          className={inputClass("phone")}
                          placeholder="10-digit mobile number"
                        />
                      </div>
                      {touched.phone && errors.phone && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Shoot Type
                      </label>
                      <select
                        name="project_type"
                        value={formData.project_type}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm"
                      >
                        <option value="">Select shoot type</option>
                        <option value="aerial-photography">
                          Aerial Photography
                        </option>
                        <option value="aerial-videography">
                          Aerial Videography
                        </option>
                        <option value="construction-progress">
                          Construction Progress
                        </option>
                        <option value="property-showcase">
                          Property Showcase
                        </option>
                        <option value="site-survey">Site Survey</option>
                        <option value="marketing-content">
                          Marketing Content
                        </option>
                        <option value="comprehensive">
                          Comprehensive Package
                        </option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      maxLength={500}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-sm resize-none"
                      placeholder="Tell us about your drone shoot requirements, location, timeline, and any specific shots you need..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="ri-loader-4-line animate-spin"></i>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry via Email</span>
                        <i className="ri-mail-send-line"></i>
                      </>
                    )}
                  </button>
                  {submitStatus === "success" && (
                    <p className="text-green-600 text-center font-medium">
                      Thank you! We&apos;ll get back to you within 24 hours.
                    </p>
                  )}
                  {submitStatus === "error" && (
                    <p className="text-red-600 text-center font-medium">
                      Sorry, there was an error. Please email us at
                      info@alliancemedialabs.com
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 bg-black">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Elevate Your Real Estate Video Marketing
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Create impactful real estate location videos, real estate
              connectivity videos, and cinematic drone footage that highlights
              your project's true location advantage.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/#contact"
                className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-colors whitespace-nowrap cursor-pointer"
              >
                Book Your Shoot
              </Link>
              <Link
                href="/services"
                className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 hover:text-black transition-colors whitespace-nowrap cursor-pointer"
              >
                View All Services
              </Link>
            </div>
          </div>
        </section>
        {/* ── CITIES ── */}
        <section className="py-10 bg-white border-t border-gray-100">
          <div className="container mx-auto px-6">
            <h3 className="text-xl font-bold text-black mb-4">
              Drone Shoots &amp; Location AV — By City
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/city-services/drone-shoots-mumbai", title: "Mumbai" },
                { href: "/city-services/drone-shoots-delhi-ncr", title: "Delhi NCR" },
                { href: "/city-services/drone-shoots-bengaluru", title: "Bengaluru" },
                { href: "/city-services/drone-shoots-navi-mumbai", title: "Navi Mumbai" },
                { href: "/city-services/drone-shoots-pune", title: "Pune" },
                { href: "/city-services/drone-shoots-jaipur", title: "Jaipur" },
              ].map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="text-gray-600 hover:text-yellow-500 transition-colors"
                  >
                    Drone Shoots &amp; Location AV {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* Video Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors cursor-pointer z-20"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${selectedProject.videoUrl}`}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
                title={selectedProject.title}
              ></iframe>
            </div>
            <div className="p-6">
              <div className="text-yellow-500 text-sm font-medium mb-2">
                {selectedProject.category}
              </div>
              <h3 className="text-2xl font-bold text-black mb-2">
                {selectedProject.title}
              </h3>
              <p className="text-gray-600">{selectedProject.description}</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
