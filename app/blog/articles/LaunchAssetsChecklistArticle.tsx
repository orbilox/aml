"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { BlogPost } from "../posts";

export default function LaunchAssetsChecklistArticle({ post }: { post: BlogPost }) {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Image */}
      <div className="relative h-[480px] overflow-hidden mt-20">
        <img
          src={post.thumbnail}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55"></div>
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-6 pb-12">
            <span className="inline-block bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white max-w-4xl leading-tight">
              {post.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <div className="container mx-auto px-6 py-16 max-w-4xl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-yellow-500 transition-colors">Home</Link>
          <i className="ri-arrow-right-s-line"></i>
          <Link href="/blog" className="hover:text-yellow-500 transition-colors">Blog</Link>
          <i className="ri-arrow-right-s-line"></i>
          <span className="text-gray-400 truncate max-w-xs">{post.title}</span>
        </nav>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-10 pb-8 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <i className="ri-user-line text-yellow-500"></i>
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="ri-calendar-line text-yellow-500"></i>
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="ri-time-line text-yellow-500"></i>
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Most launch delays do not come from construction. They come from marketing assets that were commissioned late. A developer sets a launch date, then discovers the walkthrough needs finalised drawings, the scale model needs several weeks, and the Location AV depends on the season. This checklist lays out which visual assets a real estate launch usually needs, the order in which to commission them, and how to avoid the most common delays.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Start With the Dependency Chain</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-8">Visual assets depend on each other. Final drawings feed the renders, the renders set the look for the walkthrough and VR tour, and a physical model is built from the same drawings. If the drawings change after production starts, every asset has to change with them. The single most useful step is to freeze the design before commissioning.</p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">The Launch Asset Checklist</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 mb-8">
            <table className="w-full text-sm">
              <thead className="bg-black text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Asset</th>
                  <th className="px-4 py-3 text-left font-semibold">When to start</th>
                  <th className="px-4 py-3 text-left font-semibold">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="even:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-black"><Link href="/services/3d-renders-isometrics" className="text-yellow-600 font-semibold hover:underline">3D renders and isometrics</Link></td>
                  <td className="px-4 py-3 text-gray-700">As soon as drawings are final</td>
                  <td className="px-4 py-3 text-gray-700">Every other asset and the brochure reuse them</td>
                </tr>
                <tr className="even:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-black"><Link href="/services/3d-walkthrough-video-company-india" className="text-yellow-600 font-semibold hover:underline">3D walkthrough video</Link></td>
                  <td className="px-4 py-3 text-gray-700">After renders are approved</td>
                  <td className="px-4 py-3 text-gray-700">Main video for sales galleries, social and ads</td>
                </tr>
                <tr className="even:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-black"><Link href="/services/virtual-reality-tours" className="text-yellow-600 font-semibold hover:underline">VR tour</Link></td>
                  <td className="px-4 py-3 text-gray-700">In parallel with the walkthrough</td>
                  <td className="px-4 py-3 text-gray-700">Interactive experience for serious buyers and out-of-town clients</td>
                </tr>
                <tr className="even:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-black"><Link href="/services/scale-model-maker-india" className="text-yellow-600 font-semibold hover:underline">Architectural scale model</Link></td>
                  <td className="px-4 py-3 text-gray-700">Early, because of build time</td>
                  <td className="px-4 py-3 text-gray-700">Standard models take 15–25 working days and township models 30–50 working days from drawing sign-off</td>
                </tr>
                <tr className="even:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-black"><Link href="/services/drone-shoots" className="text-yellow-600 font-semibold hover:underline">Location AV and drone footage</Link></td>
                  <td className="px-4 py-3 text-gray-700">Once the site is accessible and the season is right</td>
                  <td className="px-4 py-3 text-gray-700">Shows connectivity and surroundings; needs permissions and good light</td>
                </tr>
                <tr className="even:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-black"><Link href="/graphics-branding" className="text-yellow-600 font-semibold hover:underline">Brochure and branding</Link></td>
                  <td className="px-4 py-3 text-gray-700">After renders</td>
                  <td className="px-4 py-3 text-gray-700">Needs final images and brand direction</td>
                </tr>
                <tr className="even:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-black"><Link href="/construction-update-videos" className="text-yellow-600 font-semibold hover:underline">Construction update videos</Link></td>
                  <td className="px-4 py-3 text-gray-700">From groundbreaking onward</td>
                  <td className="px-4 py-3 text-gray-700">Builds trust after launch and supports buyer communication</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">A Sample Timeline</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-4">Exact timelines depend on project size and the studio, but a launch plan often runs in phases:</p>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li><strong>Design freeze:</strong> drawings, finishes and branding agreed</li>
            <li><strong>Phase 1:</strong> renders and isometric views, plus the scale model order, since the model has the longest fabrication time</li>
            <li><strong>Phase 2:</strong> walkthrough video and VR tour, built from the approved renders and drawings</li>
            <li><strong>Phase 3:</strong> Location AV and drone footage, scheduled for good light and cleared airspace</li>
            <li><strong>Phase 4:</strong> brochure, digital ads and the sales gallery setup using the finished assets</li>
            <li><strong>After launch:</strong> regular construction update videos and refreshed content as the project progresses</li>
          </ul>

          <p className="text-gray-700 leading-relaxed mb-8">Work backwards from the launch date and add a buffer for approvals and revisions. Rush production is sometimes possible, but it costs more and leaves little room to correct mistakes.</p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Where Budgets Usually Go Wrong</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li><strong>Commissioning in the wrong order.</strong> Producing a walkthrough before the renders are approved leads to rework</li>
            <li><strong>Changing drawings mid-production.</strong> Every change cascades across the video, VR tour and model</li>
            <li><strong>Skipping the model for a township.</strong> A master plan model is often the asset buyers gather around</li>
            <li><strong>Ignoring season.</strong> Aerial shoots and some site visits are much harder in heavy monsoon</li>
            <li><strong>Buying assets separately from different vendors.</strong> Consistency suffers when each vendor reads the drawings differently</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">What It Costs</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-8">As a rough guide from our own pricing: 3D walkthrough videos start from ₹75,000, VR tours from ₹80,000, scale models from ₹75,000, and exterior renders typically run ₹8,000–15,000 per view for standard work. Drone shoots start from ₹15,000 for a half day. Final prices depend on project size and detail, so treat these as starting points and request an itemised quote.</p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">A Short Pre-Launch Checklist</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li>Design and finishes frozen in writing</li>
            <li>Drawings shared in CAD, Revit or SketchUp formats</li>
            <li>Launch date and sales gallery date confirmed</li>
            <li>Scale model ordered early</li>
            <li>Drone permissions requested for the site</li>
            <li>One person on your side owns approvals, so feedback is consolidated</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">What to Do Next</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed">
            Share your launch date and drawings and we'll map the assets and timeline for you.{" "}
            <Link href="/contact" className="text-yellow-600 font-semibold hover:underline">
              Talk to our team
            </Link>{" "}
            or read our guide to{" "}
            <Link href="/blog/real-estate-marketing-video-types-india" className="text-yellow-600 font-semibold hover:underline">
              real estate marketing video types
            </Link>.
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-8 border-t border-gray-200 mb-12">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full"
            >
              #{tag.replace(/ /g, "")}
            </span>
          ))}
        </div>

        {/* Back to Blog */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:text-yellow-500 transition-colors mb-16"
        >
          <i className="ri-arrow-left-line"></i> Back to Blog
        </Link>
      </div>

      {/* CTA */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Planning a Launch? Let's Plan the Visuals Backwards From the Date.
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Talk to our team today and get a free consultation and quote for your real estate project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-colors"
            >
              Get Free Quote
            </Link>
            <Link
              href="/contact"
              className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 hover:text-black transition-colors"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
