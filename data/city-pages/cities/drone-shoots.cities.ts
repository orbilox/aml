import type { CityPageProject, CityServicePageData } from "../types";

const IMG = "/images/portfolio/location-av";

// Real Location AV / aerial projects from our portfolio.
const AV_PROJECTS: Record<string, CityPageProject> = {
  olympia: {
    title: "Province D Olympia, Noida",
    location: "Noida, Delhi NCR",
    type: "Location AV",
    image: `${IMG}/province-d-olympia-noida.png`,
    description: "Aerial showcase highlighting the project's connectivity and surroundings.",
  },
  altura: {
    title: "Altura DXP 92, Gurugram",
    location: "Gurugram, Delhi NCR",
    type: "Location AV",
    image: `${IMG}/altura-dxp-92-gurugram.png`,
    description: "Aerial footage showing the project's strategic location in Gurugram.",
  },
  aura: {
    title: "Aura, Sector 79, Gurugram",
    location: "Gurugram, Delhi NCR",
    type: "Location AV",
    image: `${IMG}/aura-sector-79-gurugram.png`,
    description: "Dynamic aerial footage highlighting a premium location in Sector 79.",
  },
  greaterNoida: {
    title: "Hero Homes, Greater Noida",
    location: "Greater Noida, Delhi NCR",
    type: "Location AV",
    image: `${IMG}/hero-homes-sector-mu-greater-noida.png`,
    description: "Location AV with connectivity, cinematic storytelling, and route visualisation.",
  },
  mohali: {
    title: "Hero Homes, Sector 99, Mohali",
    location: "Mohali",
    type: "Location AV",
    image: `${IMG}/hero-homes-sector-99-mohali.png`,
    description: "A nature-led Location AV with voice-over, location visuals, and connectivity mapping.",
  },
  neemrana: {
    title: "Briston World Group, Neemrana",
    location: "Neemrana, Rajasthan",
    type: "Location AV",
    image: `${IMG}/Neemrana Real Estate Location Video.png`,
    description: "A visual journey through Neemrana's landmarks, key routes, and evolving surroundings.",
  },
  meerut: {
    title: "Paras Group, Meerut",
    location: "Meerut",
    type: "Location AV",
    image: `${IMG}/Meerut Real Estate Connectivity Panorama.png`,
    description: "Cinematic Location AV showing the project's location, infrastructure, and connectivity through aerial visuals.",
  },
};

// Used where we don't have a verified project in that specific city. Framed honestly as
// general portfolio work, not claimed as local.
const SAMPLE_PORTFOLIO_INTRO = "A sample of our aerial and Location AV work for real estate developers across India.";

export const cities: CityServicePageData[] = [
  {
    serviceSlug: "drone-shoots",
    citySlug: "mumbai",
    fullSlug: "drone-shoots-mumbai",
    cityName: "Mumbai",
    stateName: "Maharashtra",
    reraAuthority: "MahaRERA",
    heroTitle: "Drone Shoots & Location AV in Mumbai",
    heroSubtitle: "Aerial Videography and Location AV for Mumbai's Towers, Redevelopments and Suburban Projects",
    heroImage: `${IMG}/province-d-olympia-noida.png`,
    ogImage: `${IMG}/altura-dxp-92-gurugram.png`,
    introParagraph:
      "In Mumbai, location is the product. Buyers choose a project for how quickly it connects to the Western Line, the Metro, the Coastal Road, or the Eastern Freeway, and a Location AV makes that visible in a way a map cannot. Aerial footage also shows what a street-level photo misses: the sea, the skyline, the open land around a launch. Flying in Mumbai takes care, because large parts of the city sit near the airport, naval areas, and other sensitive airspace. We check the airspace map for your exact site, apply for the required permissions, and tell you honestly before booking if a location is not workable. Monsoon also shapes the schedule, so we plan most shoots for the clearer months.",
    areasServed: ["Bandra", "Worli", "Andheri", "Powai", "Thane", "Borivali", "Mulund"],
    metaTitle: "Drone Shoots Mumbai | Location AV for Real Estate | Alliance Media Labs",
    metaDescription:
      "DGCA-licensed drone shoots and Location AV for real estate in Mumbai. 4K aerial videography with permissions handled. Get a free quote today.",
    keywords:
      "drone shoots Mumbai, drone videography Mumbai, real estate drone Mumbai, location AV Mumbai, aerial photography Mumbai, drone video real estate Mumbai, DGCA licensed drone Mumbai, real estate videography Mumbai, drone shoot for builders Mumbai",
    portfolioIntro: SAMPLE_PORTFOLIO_INTRO,
    portfolio: [AV_PROJECTS.olympia, AV_PROJECTS.altura, AV_PROJECTS.aura],
    extraFaqs: [
      {
        q: "Can you fly drones in Mumbai given the airspace restrictions?",
        a: "In many parts of Mumbai, yes, but it depends on the exact site. Areas near the airport and defence installations need special permission or are not workable. We check the airspace for your location first, apply through the Digital Sky platform where needed, and confirm feasibility before we confirm a booking.",
      },
      {
        q: "When is the best time to shoot a Mumbai project from the air?",
        a: "The clearer months, roughly October to May, give the best visibility and light. Heavy monsoon rain makes aerial shoots unreliable, so we monitor the weather and reschedule if conditions are unsuitable.",
      },
    ],
  },
  {
    serviceSlug: "drone-shoots",
    citySlug: "delhi-ncr",
    fullSlug: "drone-shoots-delhi-ncr",
    cityName: "Delhi NCR",
    stateName: "Delhi / Haryana / UP",
    reraAuthority: "RERA (Delhi / Haryana / UP as applicable)",
    heroTitle: "Drone Shoots & Location AV in Delhi NCR",
    heroSubtitle: "Aerial Videography and Location AV for Gurugram, Noida, Greater Noida and Delhi Projects",
    heroImage: `${IMG}/province-d-olympia-noida.png`,
    ogImage: `${IMG}/altura-dxp-92-gurugram.png`,
    introParagraph:
      "Delhi NCR is where Location AV is used most, because so many projects here are sold on connectivity: the Dwarka Expressway, the Golf Course Extension, the Noida-Greater Noida Expressway, and the metro lines that tie the region together. A drone shows how a plot sits against those roads and landmarks, and a Location AV turns that into a film your sales team can play in every meeting. Our NCR work includes Location AVs for Province D Olympia in Noida, Altura DXP 92 and Aura in Gurugram, and Hero Homes in Greater Noida. Parts of Delhi itself have tight airspace limits, so we check each site and apply for permissions before the shoot.",
    areasServed: ["Gurugram", "Noida", "Greater Noida", "Ghaziabad", "Sonipat", "Dwarka Expressway", "Golf Course Road"],
    metaTitle: "Drone Shoots Delhi NCR | Location AV for Real Estate | Alliance Media Labs",
    metaDescription:
      "DGCA-licensed drone shoots and Location AV for real estate in Delhi NCR. Gurugram, Noida and Greater Noida. Get a free quote today.",
    keywords:
      "drone shoots Delhi NCR, drone videography Delhi, drone shoot Gurugram, drone video Noida, location AV Delhi NCR, real estate drone Gurugram, aerial photography Noida, real estate videography Delhi NCR, DGCA licensed drone Delhi, location AV Gurugram",
    portfolioIntro: "Showcasing our aerial and Location AV work for real estate projects across Delhi NCR.",
    portfolio: [AV_PROJECTS.olympia, AV_PROJECTS.altura, AV_PROJECTS.aura, AV_PROJECTS.greaterNoida],
    extraFaqs: [
      {
        q: "Have you made Location AVs for Delhi NCR developers?",
        a: "Yes. Our NCR work includes Location AVs for Province D Olympia in Noida, Altura DXP 92 and Aura in Gurugram, and Hero Homes in Greater Noida.",
      },
      {
        q: "Can you fly drones inside Delhi?",
        a: "It depends on the site. Much of central Delhi has tight airspace limits near the airport and government areas, while sites in Gurugram, Noida, and Greater Noida are usually easier. We check the airspace map for your exact location and apply for permissions where required before confirming the shoot.",
      },
    ],
  },
  {
    serviceSlug: "drone-shoots",
    citySlug: "bengaluru",
    fullSlug: "drone-shoots-bengaluru",
    cityName: "Bengaluru",
    stateName: "Karnataka",
    reraAuthority: "K-RERA",
    heroTitle: "Drone Shoots & Location AV in Bengaluru",
    heroSubtitle: "Aerial Photography, Videography and Location AV for Bengaluru's IT Corridors and Real Estate Projects",
    heroImage: `${IMG}/province-d-olympia-noida.png`,
    ogImage: `${IMG}/altura-dxp-92-gurugram.png`,
    introParagraph:
      "Bengaluru's housing market is organised around its corridors: Whitefield and the ITPL belt, Sarjapur Road, Hebbal and the airport road towards Devanahalli, and the southern routes to Electronic City and Kanakapura Road. Buyers, many of them working in tech, choose a project by how it connects to those corridors, so aerial footage that shows the site against the roads, lakes, and tech parks around it is some of the most useful content a developer can produce. A Location AV turns that footage into a film with route mapping and voice-over. The area around Kempegowda International Airport and several other parts of the city have airspace limits, so we check the map for your exact site and apply for permissions before the shoot.",
    areasServed: ["Whitefield", "Sarjapur Road", "Hebbal", "Devanahalli", "Yelahanka", "Electronic City", "Kanakapura Road", "Bannerghatta"],
    metaTitle: "Drone Shoots Bengaluru | Aerial Photography & Videography Real Estate | Alliance Media Labs",
    metaDescription:
      "Professional drone shoots and aerial photography in Bengaluru for real estate developers. 4K aerial cinematography for Whitefield, Sarjapur, Hebbal, North Bengaluru, and Devanahalli projects. DGCA-licensed operators.",
    keywords:
      "drone shoots Bengaluru, aerial photography Bengaluru, drone videography Bengaluru, 4K drone video Bengaluru, aerial cinematography Bengaluru, real estate drone Bengaluru, location AV Bengaluru, aerial photography Whitefield, drone video Sarjapur, drone Hebbal, DGCA licensed drone Bengaluru, construction aerial Bengaluru",
    portfolioIntro: SAMPLE_PORTFOLIO_INTRO,
    portfolio: [AV_PROJECTS.altura, AV_PROJECTS.olympia, AV_PROJECTS.aura],
    extraFaqs: [
      {
        q: "Which Bengaluru areas do you cover for drone shoots?",
        a: "We cover Bengaluru real estate areas including Whitefield, Sarjapur Road, Hebbal, Devanahalli, Yelahanka, Electronic City, Kanakapura Road, Bannerghatta, and North Bengaluru. We handle the permissions for each shoot location.",
      },
      {
        q: "Can you use drones for construction progress in Bengaluru?",
        a: "Yes. Regular aerial footage from the same positions shows construction progress clearly and works well alongside our construction update videos.",
      },
      {
        q: "Are there drone restrictions near the Bengaluru airport?",
        a: "Yes. The area around the airport and some other parts of the city have airspace limits. We check the airspace for your exact location and apply through the Digital Sky platform where required before confirming the shoot.",
      },
    ],
  },
  {
    serviceSlug: "drone-shoots",
    citySlug: "navi-mumbai",
    fullSlug: "drone-shoots-navi-mumbai",
    cityName: "Navi Mumbai",
    stateName: "Maharashtra",
    reraAuthority: "MahaRERA",
    heroTitle: "Drone Shoots & Location AV in Navi Mumbai",
    heroSubtitle: "Aerial Videography and Location AV for Navi Mumbai's Townships, Towers and Commercial Projects",
    heroImage: `${IMG}/province-d-olympia-noida.png`,
    ogImage: `${IMG}/hero-homes-sector-mu-greater-noida.png`,
    introParagraph:
      "Navi Mumbai buyers watch infrastructure closely: the airport, the Atal Setu, the Metro, and the road and rail links to Mumbai and Pune. A Location AV lets a developer show exactly how a project in Kharghar, Ulwe, Panvel, or Taloja connects to each of them, using aerial footage to put the plot in its surroundings. Drone footage also suits the township scale common here, where a single aerial view can show the whole site against creek, hills, and highway. Because this region has airport and port-related airspace, we check the map for your exact site and handle the permissions before the shoot. We plan most shoots outside the heavy monsoon months.",
    areasServed: ["Vashi", "Nerul", "Kharghar", "Panvel", "Airoli", "Ulwe", "Taloja"],
    metaTitle: "Drone Shoots Navi Mumbai | Location AV for Real Estate | Alliance Media Labs",
    metaDescription:
      "DGCA-licensed drone shoots and Location AV for real estate in Navi Mumbai. Serving Kharghar, Ulwe and Panvel. Get a free quote today.",
    keywords:
      "drone shoots Navi Mumbai, drone videography Navi Mumbai, real estate drone Navi Mumbai, location AV Navi Mumbai, aerial photography Kharghar, drone video Panvel, real estate videography Navi Mumbai, DGCA licensed drone Navi Mumbai",
    portfolioIntro: SAMPLE_PORTFOLIO_INTRO,
    portfolio: [AV_PROJECTS.olympia, AV_PROJECTS.greaterNoida, AV_PROJECTS.aura],
    extraFaqs: [
      {
        q: "Can a Location AV help sell a township project in Navi Mumbai?",
        a: "Yes. Buyers in Navi Mumbai compare projects on connectivity, so a Location AV that shows the routes to the airport, the sea link, the Metro, and the highways answers their main question in a few minutes of film.",
      },
    ],
  },
  {
    serviceSlug: "drone-shoots",
    citySlug: "pune",
    fullSlug: "drone-shoots-pune",
    cityName: "Pune",
    stateName: "Maharashtra",
    reraAuthority: "MahaRERA",
    heroTitle: "Drone Shoots & Location AV in Pune",
    heroSubtitle: "Aerial Videography and Location AV for Pune's IT-Corridor Projects, Townships and Hillside Developments",
    heroImage: `${IMG}/province-d-olympia-noida.png`,
    ogImage: `${IMG}/aura-sector-79-gurugram.png`,
    introParagraph:
      "Pune projects often have something worth showing from above: hills on the skyline, riverfronts, and open green land beside fast-growing corridors such as Hinjewadi, Kharadi, Wakad, and the Mumbai-Pune Expressway. A Location AV combines that scenery with the practical story buyers care about, which is how quickly the site reaches the IT parks, schools, and the expressway. Flying in Pune needs care in places, because the airport shares its site with an air force station and there are several defence establishments around the city. We check the airspace for your exact location, apply for permissions where needed, and confirm feasibility before booking.",
    areasServed: ["Hinjewadi", "Kharadi", "Baner", "Wakad", "Koregaon Park", "Viman Nagar", "Hadapsar"],
    metaTitle: "Drone Shoots Pune | Location AV for Real Estate | Alliance Media Labs",
    metaDescription:
      "DGCA-licensed drone shoots and Location AV for real estate in Pune. Serving Hinjewadi, Kharadi and Baner. Get a free quote today.",
    keywords:
      "drone shoots Pune, drone videography Pune, real estate drone Pune, location AV Pune, aerial photography Pune, drone video Hinjewadi, real estate videography Pune, DGCA licensed drone Pune, drone shoot for builders Pune",
    portfolioIntro: SAMPLE_PORTFOLIO_INTRO,
    portfolio: [AV_PROJECTS.aura, AV_PROJECTS.olympia, AV_PROJECTS.mohali],
    extraFaqs: [
      {
        q: "Are there drone restrictions around Pune?",
        a: "Yes, in some areas. Pune's airport shares its site with an air force station, and there are defence establishments across the city. We check the airspace for your project's exact location and apply through the Digital Sky platform where required.",
      },
      {
        q: "Can you show hills and riverside surroundings for a Pune project?",
        a: "Yes. Aerial footage is well suited to projects near hills, rivers, and open green land. We plan the shots around the light, usually at golden hour, so the surroundings look their best.",
      },
    ],
  },
  {
    serviceSlug: "drone-shoots",
    citySlug: "jaipur",
    fullSlug: "drone-shoots-jaipur",
    cityName: "Jaipur",
    stateName: "Rajasthan",
    reraAuthority: "RAJ-RERA",
    heroTitle: "Drone Shoots & Location AV in Jaipur",
    heroSubtitle: "Aerial Videography and Location AV for Jaipur's Expanding Residential and Township Projects",
    heroImage: `${IMG}/province-d-olympia-noida.png`,
    ogImage: `${IMG}/hero-homes-sector-99-mohali.png`,
    introParagraph:
      "Jaipur's growth now runs well beyond the old city, along the Ajmer Road, Tonk Road, Sirsi Road, and the Delhi Road corridor, and many buyers are Rajasthani families living elsewhere or NRIs who rely on video before they visit. A Location AV answers the questions they cannot answer from a distance: how far the site is from the airport, the metro, and the main roads, and what stands around it. Aerial footage also gives a clear view of a project's plot and its neighbourhood. We have made Location AVs in Rajasthan, including a film for Briston World Group in Neemrana, and we check the airspace and apply for permissions before every shoot. Shooting near heritage monuments needs separate approvals, which we flag before booking.",
    areasServed: ["Ajmer Road", "Tonk Road", "Jagatpura", "Mansarovar", "Vaishali Nagar", "Sirsi Road", "Delhi Road"],
    metaTitle: "Drone Shoots Jaipur | Location AV for Real Estate | Alliance Media Labs",
    metaDescription:
      "DGCA-licensed drone shoots and Location AV for real estate in Jaipur. Serving Ajmer Road, Tonk Road and Jagatpura. Get a free quote today.",
    keywords:
      "drone shoots Jaipur, drone videography Jaipur, real estate drone Jaipur, location AV Jaipur, aerial photography Jaipur, drone video Rajasthan real estate, real estate videography Jaipur, DGCA licensed drone Jaipur, drone shoot for builders Jaipur",
    portfolioIntro: "Our Location AV work in Rajasthan, alongside samples of our aerial work from across India.",
    portfolio: [AV_PROJECTS.neemrana, AV_PROJECTS.olympia, AV_PROJECTS.altura],
    extraFaqs: [
      {
        q: "Have you made Location AVs in Rajasthan?",
        a: "Yes. Our Rajasthan work includes a Location AV for Briston World Group in Neemrana, showing the area's landmarks, key routes, and evolving surroundings.",
      },
      {
        q: "Can you shoot near Jaipur's forts and heritage sites?",
        a: "Shooting at or near protected monuments needs separate permission, and drone use may be restricted. If your project is near one, we tell you what approvals are required and whether the shot is feasible before we confirm the booking.",
      },
    ],
  },
];
