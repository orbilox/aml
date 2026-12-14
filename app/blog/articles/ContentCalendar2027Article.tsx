"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { BlogPost } from "../posts";

export default function ContentCalendar2027Article({ post }: { post: BlogPost }) {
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
            A new year is a good moment to stop reacting and plan. Real estate buying in India follows a rhythm of festivals, financial year ends and monsoon slowdowns, and developers who plan their content around that rhythm spend less on last-minute rush work. This guide offers a quarter-by-quarter content calendar for 2027 that Indian developers can adapt to their own projects, with the visual assets that fit each period.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Plan Around the Buying Calendar</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-8">Indian property demand tends to peak around auspicious periods and festivals, slow down during heavy monsoon, and pick up again before the festive season. The exact dates move every year, so check the calendar for your market, but the broad pattern is useful for planning when to produce content and when to publish it.</p>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Q1 (January to March): Build the Foundation</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-4">The start of the year is the best time to produce the assets you will reuse all year, before launch campaigns begin.</p>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li>Refresh or commission <Link href="/services/3d-renders-isometrics" className="text-yellow-600 font-semibold hover:underline">renders</Link> and <Link href="/services/3d-walkthrough-video-company-india" className="text-yellow-600 font-semibold hover:underline">walkthrough videos</Link> for the year's launches</li>
            <li>Order any <Link href="/services/scale-model-maker-india" className="text-yellow-600 font-semibold hover:underline">scale models</Link> early, because fabrication takes weeks</li>
            <li>Audit your website, brochure and sales deck against the new assets</li>
            <li>Publish a first construction update for projects already under way</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Q2 (April to June): Capture the Auspicious Period</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-4">Spring and early summer include periods many families consider auspicious for buying a home. This is a good time for focused campaigns.</p>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li>Run campaigns with a clear <Link href="/services/virtual-reality-tours" className="text-yellow-600 font-semibold hover:underline">VR tour</Link> or walkthrough for buyers who cannot visit</li>
            <li>Shoot <Link href="/services/drone-shoots" className="text-yellow-600 font-semibold hover:underline">aerial and Location AV footage</Link> before the monsoon reduces visibility</li>
            <li>Share a mid-year construction update video with existing buyers</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Q3 (July to September): Use the Slower Months Well</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-4">Heavy rain slows site visits and outdoor shoots in many cities, which makes this a good time for indoor production and planning.</p>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li>Produce interior walkthroughs and <Link href="/blog/3d-isometric-views-real-estate-master-plan-guide-india" className="text-yellow-600 font-semibold hover:underline">isometric views</Link> that do not depend on the weather</li>
            <li>Prepare the festive campaign: scripts, creatives and landing pages</li>
            <li>Write blog posts and guides that capture search traffic ahead of the busy season</li>
            <li>Update the brochure and sales kit with the latest renders</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Q4 (October to December): The Festive Push and Year-End</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed mb-4">The festive season is when many buyers are ready to commit, and every developer is advertising at once. Your assets need to be ready before it starts.</p>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li>Launch the festive campaign with finished walkthroughs and a clear offer; see our <Link href="/blog/diwali-festive-season-real-estate-marketing-india" className="text-yellow-600 font-semibold hover:underline">festive season marketing guide</Link></li>
            <li>Publish construction progress to show buyers the project is moving</li>
            <li>Capture winter aerial footage, when visibility is often clearest</li>
            <li>Review which assets drove enquiries and plan next year's budget around them</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">A Monthly Rhythm That Works</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li><strong>Every month:</strong> one construction update or progress post per active project</li>
            <li><strong>Every quarter:</strong> one new hero asset such as a walkthrough, VR tour or Location AV</li>
            <li><strong>Twice a year:</strong> a refresh of the brochure, website visuals and sales deck</li>
            <li><strong>Always:</strong> track which asset each enquiry came from, so you can cut what does not work</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">Budget Tips</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-8">
            <li>Commission related assets together; they share the same drawings and are easier to keep consistent</li>
            <li>Spend on assets that last all year, such as renders and walkthroughs, before spending on short-lived ads</li>
            <li>Use <Link href="/construction-update-videos" className="text-yellow-600 font-semibold hover:underline">construction update videos</Link> as steady, low-cost content between launches</li>
            <li>Book production early; peak weeks before festivals are crowded for every studio</li>
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-black mt-12 mb-4">What to Do Next</h2>
          <div className="w-12 h-1 bg-yellow-400 mb-6"></div>

          <p className="text-gray-700 leading-relaxed">
            Tell us your 2027 launches and we'll map the assets to a calendar.{" "}
            <Link href="/contact" className="text-yellow-600 font-semibold hover:underline">
              Talk to our team
            </Link>{" "}
            or explore our{" "}
            <Link href="/services/3d-walkthrough-video-company-india" className="text-yellow-600 font-semibold hover:underline">
              3D walkthrough video service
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
            Want a Content Plan for Your Projects in 2027?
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
