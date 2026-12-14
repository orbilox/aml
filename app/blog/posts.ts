export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  dateISO: string; // ISO 8601 for schema.org Article datePublished
  readTime: string;
  author: string;
  thumbnail: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "real-estate-marketing-content-calendar-2027-india",
    title:
      "Real Estate Marketing Content Calendar for 2027: A Quarter-by-Quarter Plan for Indian Developers",
    excerpt:
      "Property demand in India follows festivals, financial year ends and the monsoon. Here is a quarter-by-quarter plan for which visual assets to produce and publish through 2027, so you spend less on last-minute rush work.",
    category: "Real Estate Marketing",
    date: "December 26, 2026",
    dateISO: "2026-12-26",
    readTime: "7 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (27).png",
    tags: [
      "Real Estate Marketing Calendar",
      "Real Estate Marketing India",
      "Content Planning",
      "Real Estate Video Marketing",
      "2027 Marketing Plan",
    ],
  },
  {
    slug: "real-estate-launch-visual-assets-timeline-india",
    title:
      "Real Estate Launch Checklist: Which Visual Assets You Need and When (2026)",
    excerpt:
      "Most launch delays come from marketing assets commissioned late. Here is which visuals a real estate launch needs, the order to commission them in, and how to avoid the common delays.",
    category: "Launch Marketing",
    date: "December 14, 2026",
    dateISO: "2026-12-14",
    readTime: "7 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (26).png",
    tags: [
      "Real Estate Launch Checklist",
      "Real Estate Marketing India",
      "3D Walkthrough Video",
      "Scale Models",
      "Location AV",
    ],
  },
  {
    slug: "location-av-real-estate-india-guide",
    title:
      "Location AV for Real Estate in India: What It Is, What It Costs and How to Brief It (2026)",
    excerpt:
      "A Location AV answers the buyer question about travel time and surroundings. Here is what the film contains, what drone shoots need in permissions, what affects cost, and how to brief a studio.",
    category: "Drone Shoots & Location AV",
    date: "December 6, 2026",
    dateISO: "2026-12-06",
    readTime: "8 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (25).png",
    tags: [
      "Location AV",
      "Drone Shoots Real Estate",
      "Real Estate Videography",
      "Aerial Cinematography India",
      "Real Estate Marketing India",
    ],
  },
  {
    slug: "3d-walkthrough-video-cost-india-pricing-guide",
    title:
      "How Much Does a 3D Walkthrough Video Cost in India? A 2026 Pricing Guide for Developers",
    excerpt:
      "Quotes for what looks like the same 3D walkthrough brief can differ several times over. Here's what drives the price, what typical ranges look like in India, what a quote should include, and how to compare offers without overpaying or under-scoping.",
    category: "3D Walkthrough Videos",
    date: "November 27, 2026",
    dateISO: "2026-11-27",
    readTime: "8 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design.png",
    tags: [
      "3D Walkthrough Video Cost",
      "3D Walkthrough Pricing India",
      "Real Estate Video Marketing",
      "3D Architectural Walkthrough",
      "Real Estate Visualization",
    ],
  },
  {
    slug: "vr-tour-vs-3d-walkthrough-video-real-estate-india",
    title:
      "VR Tour vs 3D Walkthrough Video: Which Should a Real Estate Developer Choose? (2026)",
    excerpt:
      "Both let buyers see a project before it is built, but they work very differently in the sales process. Here's how a VR tour and a 3D walkthrough video compare, when each one wins, and why many developers end up using both.",
    category: "Virtual Reality Tours",
    date: "November 16, 2026",
    dateISO: "2026-11-16",
    readTime: "8 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (1).png",
    tags: [
      "VR Tour vs 3D Walkthrough",
      "Virtual Reality Tours",
      "3D Walkthrough Video",
      "Real Estate Virtual Tours",
      "Real Estate Marketing India",
    ],
  },
  {
    slug: "3d-rendering-services-india-real-estate-guide",
    title:
      "3D Rendering Services for Real Estate in India: Types, Pricing and How to Choose a Studio (2026)",
    excerpt:
      "Renders are the first visual asset a developer commissions and the one reused most. Here's what 3D rendering services cover, how they're priced in India, what to give the studio, and how to pick one that delivers images buyers believe.",
    category: "3D Renders & Isometrics",
    date: "November 8, 2026",
    dateISO: "2026-11-08",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (2).png",
    tags: [
      "3D Rendering Services India",
      "Architectural Rendering",
      "Real Estate 3D Renders",
      "3D Floor Plans",
      "Real Estate Visualization",
    ],
  },
  {
    slug: "diwali-festive-season-real-estate-marketing-india",
    title:
      "Festive Season Real Estate Marketing in India: A Diwali Campaign Guide for Developers (2026)",
    excerpt:
      'The weeks around Navratri, Dussehra, and Diwali are when Indian families are most ready to commit to a home — and when every developer is shouting "festive offer" at the same time. Here\'s how to build a festive campaign that sells the feeling of a new home, not just a discount.',
    category: "Festive Season Marketing",
    date: "October 20, 2026",
    dateISO: "2026-10-20",
    readTime: "8 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (3).png",
    tags: [
      "Diwali Real Estate Marketing",
      "Festive Season Campaign",
      "Real Estate Marketing India",
      "Real Estate Digital Marketing",
      "Property Sales Strategy",
    ],
  },
  {
    slug: "3d-isometric-views-real-estate-master-plan-guide-india",
    title:
      "3D Isometric Views for Real Estate: The Complete Guide to Master Plan Visuals (2026)",
    excerpt:
      "A flat master plan shows lines; a 3D isometric view shows a neighbourhood. Here's what isometric views are, how they differ from perspective renders, how they're produced, and where they work hardest — from township launches to highway hoardings.",
    category: "3D Isometric Views",
    date: "October 12, 2026",
    dateISO: "2026-10-12",
    readTime: "8 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (4).png",
    tags: [
      "3D Isometric Views",
      "Master Plan Isometric",
      "Real Estate Visualization",
      "Township Marketing",
      "3D Architectural Rendering",
    ],
  },
  {
    slug: "construction-update-videos-real-estate-guide-india",
    title:
      "Construction Update Videos for Real Estate: The Complete Guide for Developers (2026)",
    excerpt:
      "A buyer who has paid a booking amount has one recurring question: is my building actually getting built? Here's what construction update videos cover, how often to shoot, how they're produced, and how to turn a compliance chore into your strongest trust asset.",
    category: "Construction Update Videos",
    date: "October 5, 2026",
    dateISO: "2026-10-05",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (5).png",
    tags: [
      "Construction Update Videos",
      "Drone Construction Videos",
      "RERA Progress Updates",
      "Buyer Trust",
      "Real Estate Video Marketing",
    ],
  },
  {
    slug: "interior-cinematic-walkthrough-guide-india",
    title:
      "Interior Cinematic Walkthrough for Real Estate: The Complete Guide (2026)",
    excerpt:
      "A full project walkthrough has to cover the exterior, the amenities, and every unit type in a few minutes — which means no single interior ever gets more than a few seconds of screen time. Here's what an interior cinematic walkthrough actually is, how it's produced, and when it earns its budget back.",
    category: "Interior Cinematic Walkthrough",
    date: "September 26, 2026",
    dateISO: "2026-09-26",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (37).png",
    tags: [
      "Interior Cinematic Walkthrough",
      "Luxury Interior Video",
      "3D Interior Walkthrough",
      "Real Estate Video Marketing",
      "Cinematic Real Estate Video",
    ],
  },
  {
    slug: "route-videos-real-estate-connectivity-guide-india",
    title:
      "Route Videos for Real Estate: The Complete Guide to Location & Connectivity Videos (2026)",
    excerpt:
      "\"How far is it from the metro?\" is one of the first questions a real estate buyer asks — and one of the hardest to answer convincingly with a static map screenshot. Here's what route videos actually cover, how they're produced, and where they earn their budget back fastest.",
    category: "Route Videos",
    date: "September 14, 2026",
    dateISO: "2026-09-14",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (6).png",
    tags: [
      "Route Videos",
      "Location Video",
      "Real Estate Connectivity",
      "Real Estate Drone Video",
      "Property Videography",
    ],
  },
  {
    slug: "real-estate-graphics-branding-guide-india",
    title:
      "Real Estate Graphics & Branding in India: The Complete Guide (2026)",
    excerpt:
      "Most developers get the visualization right — the renders, the walkthrough, the scale model — then hand the brochure and hoarding to whoever is available that week. Here's what real estate graphics and branding actually needs to cover, and how top developers keep it consistent from the highway hoarding to the PDF a buyer forwards to their spouse.",
    category: "Real Estate Graphics & Branding",
    date: "September 7, 2026",
    dateISO: "2026-09-07",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (7).png",
    tags: [
      "Real Estate Branding",
      "Real Estate Brochure Design",
      "Hoarding Design",
      "Real Estate Graphics",
      "Construction Hoarding Design",
    ],
  },
  {
    slug: "real-estate-digital-marketing-guide-india",
    title:
      "Real Estate Digital Marketing in India: The Complete Guide for Developers (2026)",
    excerpt:
      "Real estate developers in India spend heavily on Google Ads, Meta campaigns, and portal listings — then wonder why cost-per-lead keeps climbing while site-visit conversion stays flat. Here's the complete 2026 playbook for real estate digital marketing that actually converts traffic into bookings.",
    category: "Real Estate Digital Marketing",
    date: "August 25, 2026",
    dateISO: "2026-08-25",
    readTime: "10 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (8).png",
    tags: [
      "Real Estate Digital Marketing",
      "SEO for Developers",
      "Real Estate Paid Ads",
      "Social Media Marketing India",
      "Lead Generation Real Estate",
    ],
  },
  {
    slug: "interactive-3d-tools-real-estate-sales-guide",
    title:
      "Interactive 3D Tools for Real Estate Sales: The Complete Guide (2026)",
    excerpt:
      "Static renders show a buyer one version of a unit. Interactive 3D tools let them build their own — swapping finishes, comparing unit types, and checking the view from their exact floor before they ever visit the site. Here's how Indian developers are using them to qualify buyers and cut sales cycles.",
    category: "Interactive 3D Tools",
    date: "August 20, 2026",
    dateISO: "2026-08-20",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (9).png",
    tags: [
      "Interactive 3D Tools",
      "Apartment Configurator",
      "Real Estate Sales Technology",
      "3D Configurator India",
      "Digital Sales Office",
    ],
  },
  {
    slug: "virtual-reality-tours-real-estate-india-guide",
    title:
      "Virtual Reality Tours for Real Estate in India: The Complete Guide (2026)",
    excerpt:
      "Everything Indian real estate developers need to know about virtual reality tours — how they work, what they cost, how VR compares to 360° tours and 3D walkthroughs, and how top developers use immersive VR experiences to close NRI and remote buyers without a single site visit.",
    category: "Virtual Reality Tours",
    date: "August 10, 2026",
    dateISO: "2026-08-10",
    readTime: "10 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (10).png",
    tags: [
      "Virtual Reality Tours",
      "VR Real Estate India",
      "360 Property Tour",
      "NRI Real Estate",
      "Real Estate Visualization",
    ],
  },
  {
    slug: "portfolio-inventory-faster-sales-india",
    title:
      "How Top Real Estate Developers Sell Portfolio Inventory 40% Faster — Without Discounting",
    excerpt:
      "Portfolio developers managing 5+ active projects face a silent killer: inventory stagnation on some projects while others sell out. Here's the exact framework top developers use to accelerate sales velocity across their entire portfolio—without margin-crushing discounts.",
    category: "Real Estate Portfolio Marketing",
    date: "July 25, 2026",
    dateISO: "2026-07-25",
    readTime: "12 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (38).png",
    tags: [
      "Portfolio Marketing",
      "Real Estate Developer",
      "Inventory Acceleration",
      "Sales Strategy",
      "Project Launch",
    ],
  },
  {
    slug: "real-estate-buyer-psychology-first-3-seconds",
    title:
      "Real Estate Buyer Psychology: Why Most Developers Lose Deals in the First 3 Seconds (And How to Win Them Back)",
    excerpt:
      "Discover why real estate buyers make decisions in the first 3 seconds — and the exact psychology framework top developers use to build trust immediately. Learn the real estate buyer psychology patterns that determine whether a buyer stays or leaves your sales gallery.",
    category: "Real Estate Sales Psychology",
    date: "July 20, 2026",
    dateISO: "2026-07-20",
    readTime: "12 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (12).png",
    tags: [
      "Real Estate Buyer Psychology",
      "Buyer Decision Making",
      "Sales Psychology",
      "Real Estate Marketing Strategy",
      "Developer Marketing",
      "Real Estate Conversion",
    ],
  },
  {
    slug: "scale-model-sales-gallery-real-estate-india",
    title:
      "What a Scale Model Actually Does Inside a Real Estate Sales Gallery (And Why Empty Ones Lose Bookings)",
    excerpt:
      "You built a sales gallery to close deals — but if the centrepiece is a screen instead of a physical scale model, buyers walk the space, nod politely, and leave without booking. Here's what a scale model actually does inside an experience centre, and why the room feels empty without one.",
    category: "Architectural Scale Models",
    date: "July 5, 2026",
    dateISO: "2026-07-05",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (31).png",
    tags: [
      "Scale Model Sales Gallery",
      "Experience Centre Design",
      "Property Sales Office",
      "Architectural Scale Model",
      "Real Estate Developer",
    ],
  },
  {
    slug: "premium-real-estate-marketing-differentiation-india",
    title: "Why Your Premium Project Looks Like Every Other Listing Online",
    excerpt:
      "You spent crores on premium finishes, larger floor plates, and better amenities — then put up the same generic renders and stock-style photos as every budget project in your market. Here's why your premium positioning dies in the first three seconds of a scroll, and the exact fix.",
    category: "Luxury Real Estate Marketing",
    date: "June 28, 2026",
    dateISO: "2026-06-28",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (29).png",
    tags: [
      "Premium Real Estate Marketing",
      "Interior Cinematic Walkthrough",
      "Real Estate Branding",
      "Luxury Property Marketing",
      "Real Estate Developer",
    ],
  },
  {
    slug: "sell-property-to-nri-buyers-india",
    title:
      "How to Sell Property to NRI Buyers Who Can't Visit India: The Remote Buyer Visualization Playbook",
    excerpt:
      "NRI buyers invest billions in Indian real estate every year — yet most can't fly in to inspect a property before booking. Here's the exact visualization stack top developers use to close high-ticket NRI sales remotely, without a single site visit.",
    category: "NRI Real Estate Marketing",
    date: "June 22, 2026",
    dateISO: "2026-06-22",
    readTime: "10 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (28).png",
    tags: [
      "NRI Real Estate",
      "Remote Property Buyers",
      "NRI Marketing India",
      "3D Walkthrough",
      "Virtual Property Tours",
    ],
  },
  {
    slug: "construction-delay-buyer-trust-india",
    title:
      "Construction Delays Are Killing Buyer Trust: How Indian Developers Rebuild Confidence With Video Updates",
    excerpt:
      "Construction delays are the single biggest fear driving real estate buyer anxiety in India — and it's the silence between booking and possession, not the delay itself, that turns a hesitant buyer into a cancellation. Here's the exact video-update framework developers use to protect their sales pipeline.",
    category: "Construction Update Videos",
    date: "June 13, 2026",
    dateISO: "2026-06-13",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (15).png",
    tags: [
      "Construction Delay",
      "Buyer Trust",
      "Construction Update Video",
      "RERA Compliance",
      "Real Estate Developer",
    ],
  },
  {
    slug: "architectural-scale-model-price-india-2026",
    title:
      "Architectural Scale Model Price in India 2026: Complete Cost Guide for Real Estate Developers",
    excerpt:
      "What does an architectural scale model actually cost in India? This complete pricing guide breaks down scale model charges by project type, size, and finish level — so real estate developers and project heads can budget accurately and compare vendor quotes with confidence.",
    category: "Architectural Scale Models",
    date: "June 2, 2026",
    dateISO: "2026-06-02",
    readTime: "7 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (17).png",
    tags: [
      "Architectural Scale Model Price",
      "Scale Model Cost India",
      "Architectural Model Making Charges",
      "Scale Model Price",
      "Real Estate Developer",
    ],
  },
  {
    slug: "best-architectural-scale-model-company-india",
    title:
      "Best Architectural Scale Model Company in India: How to Choose the Right Partner (2026)",
    excerpt:
      "A practical B2B guide for real estate developers and project heads evaluating architectural scale model companies in India. Learn the seven criteria that separate the best architectural model makers from average vendors — and why the right partner directly impacts your sales office conversion.",
    category: "Architectural Scale Models",
    date: "May 25, 2026",
    dateISO: "2026-05-25",
    readTime: "7 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (30).png",
    tags: [
      "Architectural Scale Model Company",
      "Best Scale Model Maker",
      "Architectural Model Maker India",
      "Scale Model Company",
      "B2B Real Estate",
    ],
  },
  {
    slug: "real-estate-marketing-video-types-india",
    title:
      "7 Types of Real Estate Marketing Videos Every Indian Developer Should Use in 2026",
    excerpt:
      "A complete guide to real estate video production in India — from 3D walkthroughs and drone shoots to VR tours and construction update videos. Learn which property video types drive the most leads, and how to build the right mix for your project launch.",
    category: "Real Estate Video Marketing",
    date: "May 18, 2026",
    dateISO: "2026-05-18",
    readTime: "11 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (19).png",
    tags: [
      "Real Estate Marketing Videos",
      "Property Video Production",
      "Real Estate Video",
      "3D Walkthrough",
      "Drone Shoots",
      "VR Tours",
    ],
  },
  {
    slug: "3d-walkthrough-video-service",
    title:
      "The Ultimate Guide to 3D Walkthrough Video Services for Real Estate",
    excerpt:
      "Discover how professional 3D walkthrough video services are transforming real estate marketing in India. Learn about the production process, costs, and why top developers choose 3D walkthroughs to sell faster.",
    category: "3D Walkthrough Videos",
    date: "March 15, 2026",
    dateISO: "2026-03-15",
    readTime: "8 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (33).png",
    tags: ["3D Walkthrough", "Real Estate", "Visualization", "Marketing"],
  },
  {
    slug: "3d-house-rendering-guide-india",
    title:
      "3D House Rendering in India: The Complete Guide for Real Estate Developers (2026)",
    excerpt:
      "Everything Indian real estate developers need to know about 3D house rendering — types of renders, how to choose between 3D rendering companies, costs, timelines, AI rendering, and when to use a 3D floor plan vs a walkthrough video.",
    category: "3D Renders & Isometrics",
    date: "April 20, 2026",
    dateISO: "2026-04-20",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (21).png",
    tags: [
      "3D House Rendering",
      "Architectural Rendering",
      "3D Floor Plan",
      "3D Renders",
      "Real Estate Visualization",
    ],
  },
  {
    slug: "real-estate-drone-photography-india",
    title:
      "Real Estate Drone Photography in India: The Complete Guide to Aerial Videography (2026)",
    excerpt:
      "Everything real estate developers need to know about hiring a drone photography company in India — aerial shot types, 4K drone video production, DGCA licensing, location AV shoots, construction aerial monitoring, and how to get cinematic footage that sells.",
    category: "Drone Shoots & Aerial Videography",
    date: "May 5, 2026",
    dateISO: "2026-05-05",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (36).png",
    tags: [
      "Drone Photography",
      "Aerial Videography",
      "Real Estate Video",
      "Location AV",
      "DGCA",
    ],
  },
  {
    slug: "scale-model-making-india-complete-guide",
    title:
      "Scale Model Making in India: The Complete Guide for Real Estate Developers (2026)",
    excerpt:
      "Everything real estate developers need to know about architectural scale models in India — types, scale ratios, materials, how to choose a scale model making company, costs, and why a physical miniature model still outsells every digital alternative.",
    category: "Architectural Scale Models",
    date: "May 8, 2026",
    dateISO: "2026-05-08",
    readTime: "12 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (35).png",
    tags: [
      "Scale Models",
      "Miniature Model Making",
      "3D Scale Model Maker",
      "Scale Model Making Company",
      "Architectural Scale Models",
    ],
  },
  {
    slug: "architectural-scale-models-india-real-estate",
    title:
      "The Silent Salesperson: How Architectural Scale Models Close Deals That Digital Can't",
    excerpt:
      "In an era of VR tours and CGI renders, why do India's top real estate developers still commission handcrafted architectural scale models? The answer lies in neuroscience, trust, and one undeniable truth about how buyers make decisions.",
    category: "Architectural Scale Models",
    date: "April 13, 2026",
    dateISO: "2026-04-13",
    readTime: "9 min read",
    author: "Alliance Media Labs Team",
    thumbnail: "/images/blogs-thumbnail/Untitled Design (34).png",
    tags: [
      "Scale Models",
      "Architectural Models",
      "Real Estate",
      "Sales Strategy",
      "Pre-Launch",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
