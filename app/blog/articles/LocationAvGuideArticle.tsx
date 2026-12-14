"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { BlogPost } from "../posts";

export default function LocationAvGuideArticle({ post }: { post: BlogPost }) {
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
            Ask a buyer why they shortlisted a project and the answer is often about travel time: how long to the metro, the highway, the office, the school. A Location AV is the film that answers that question. It combines aerial footage with route mapping and a clear voice-over to show exactly where a project sits and what surrounds it. This guide explains what a Location AV contains, what affects the cost, what permissions drone shoots need in India, and how to brief a studio so the film is accurate and usable.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">What a Location AV Is</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-4">A Location AV (audio-visual) is a short film about where a project is, rather than what it looks like. It usually opens with aerial footage of the site and its surroundings, then follows the main routes to key landmarks such as expressways, metro stations, airports, schools, hospitals and business districts, with on-screen labels and a voice-over. It is different from a <Link href="/services/3d-walkthrough-video-company-india" className="text-yellow-600 font-semibold hover:underline">3D walkthrough video</Link>, which shows the building itself, and it is often shown right next to one in a sales gallery.</p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">When a Location AV Matters Most</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-4">The format earns its place when location is the main selling point:</p>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li>Projects in emerging corridors, where buyers need to see what is coming up around the site</li>
            <li>Townships and plotted developments, where the plot's position is hard to judge from a map</li>
            <li>Projects marketed to NRIs and out-of-town buyers who cannot visit easily</li>
            <li>Launches that rely on new infrastructure such as an expressway, metro line or airport</li>
          </ul>

          <p className="text-gray-700 leading-relaxed mb-8">In markets like Delhi NCR, where projects are sold heavily on connectivity, it is close to standard. Our <Link href="/city-services/drone-shoots-delhi-ncr" className="text-yellow-600 font-semibold hover:underline">Delhi NCR drone and Location AV page</Link> shows the kind of work involved.</p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">What Goes Into the Film</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li><strong>Aerial footage</strong> of the site and its immediate surroundings, shot at a planned time of day</li>
            <li><strong>Route mapping</strong> from the site to the main landmarks, shown as animated lines or labels</li>
            <li><strong>Ground and drone shots</strong> of key roads, junctions and landmarks along the way</li>
            <li><strong>Voice-over and music</strong> written for the project's buyer</li>
            <li><strong>Branding and a call to action</strong> for the sales team</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Permissions and Rules for Drone Shoots in India</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-4">Commercial drone work in India needs a licensed pilot and an eye on the airspace. In practice:</p>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li>Pilots should hold a valid DGCA Remote Pilot Licence</li>
            <li>The airspace around a site is classified on DGCA's Digital Sky platform, and some zones need permission before any flight</li>
            <li>Sites near airports, defence installations and some government areas are restricted or need specific approval</li>
            <li>Protected monuments and some public places have their own rules</li>
          </ul>

          <p className="text-gray-700 leading-relaxed mb-8">This is why permissions should be requested early, not on the morning of the shoot. A good studio checks the airspace for your exact location before it confirms the booking, and tells you honestly if a shot is not workable. Cities differ: heavy airspace constraints around parts of Mumbai and Delhi, an airport that shares its site with an air force station in Pune, and heritage restrictions in cities like Jaipur all affect planning. Our city pages for <Link href="/city-services/drone-shoots-mumbai" className="text-yellow-600 font-semibold hover:underline">Mumbai</Link>, <Link href="/city-services/drone-shoots-pune" className="text-yellow-600 font-semibold hover:underline">Pune</Link> and <Link href="/city-services/drone-shoots-jaipur" className="text-yellow-600 font-semibold hover:underline">Jaipur</Link> cover the local points.</p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">What Affects the Cost</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-4">Drone shoots at Alliance Media Labs start from ₹15,000 for a half-day shoot with standard coverage, and full-day shoots with multiple angles, golden hour footage and post-production start from ₹30,000. A complete Location AV film costs more, because it includes route planning, ground shots, mapping graphics, voice-over and editing. The main factors are:</p>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li>Number of shoot days and distance between the landmarks that must be covered</li>
            <li>How many routes and landmarks appear in the film</li>
            <li>Whether you need golden hour or twilight footage</li>
            <li>Length of the final film and the number of versions (full film, short social cut, vertical cut)</li>
            <li>Whether permissions are straightforward or need extra approvals</li>
          </ul>

          <p className="text-gray-700 leading-relaxed mb-8">Share the site location and the landmarks you want shown, and a studio can quote against a defined scope.</p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">How to Brief a Studio</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li>The exact site location, ideally with a map pin and plot boundaries</li>
            <li>The five to eight landmarks you want in the film and the routes to them</li>
            <li>Verified travel times, so on-screen claims are accurate</li>
            <li>Any new infrastructure that is not yet open, with its official status</li>
            <li>Brand guidelines, the buyer profile and where the film will be shown</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Common Mistakes</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li><strong>Overstating travel times.</strong> Show times you can defend at normal traffic, and say so</li>
            <li><strong>Showing infrastructure as finished when it is not.</strong> Label planned projects as upcoming</li>
            <li><strong>Shooting in poor visibility.</strong> Haze, dust and heavy monsoon cloud flatten aerial footage, so plan the season</li>
            <li><strong>Leaving permissions to the last week.</strong> Approvals can take time, so request them early</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">The Bottom Line</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-8">A Location AV works when it is accurate, clear and built around the buyer's real question: how do I get there, and what is nearby. Plan the permissions early, give the studio verified information, and use the film in the sales gallery, on social media and in digital ads.</p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">What to Do Next</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed">
            Tell us about your site and we'll advise on feasibility and send a clear quote.{" "}
            <Link href="/services/drone-shoots" className="text-yellow-600 font-semibold hover:underline">
              Explore our drone shoots and Location AV service
            </Link>{" "}
            or read our guide to{" "}
            <Link href="/blog/route-videos-real-estate-connectivity-guide-india" className="text-yellow-600 font-semibold hover:underline">
              route videos for real estate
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
            Need a Location AV for Your Project?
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
              href="/services/drone-shoots"
              className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 hover:text-black transition-colors"
            >
              Explore Drone Shoots & Location AV
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
