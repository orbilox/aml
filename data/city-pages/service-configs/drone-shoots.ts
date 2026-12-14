import type { CityServiceTemplateConfig } from "../types";

export const config: CityServiceTemplateConfig = {
  serviceSlug: "drone-shoots",
  serviceLabel: "Drone Shoots & Location AV",
  serviceHref: "/services/drone-shoots",
  serviceIcon: "ri-flight-takeoff-line",
  legacyCityPages: [],
  services: (cityName) => [
    { icon: "ri-building-line", title: "Property Overview Videos", description: `Cinematic aerial reveals of ${cityName} projects, showing the towers, amenities, and neighbourhood context in one flowing story` },
    { icon: "ri-road-map-line", title: "Location Advantage Videos", description: `Location AV that maps highways, metro stations, schools, and business hubs around your ${cityName} project` },
    { icon: "ri-landscape-line", title: "Lifestyle & Environment", description: `Aerial footage of the greenery, waterfronts, and surroundings that define the ${cityName} lifestyle for buyers` },
    { icon: "ri-time-line", title: "Time-Lapse Documentation", description: "Long-term aerial time-lapse that records area development and project progress from the same vantage point" },
  ],
  whyUsItems: (cityName) => [
    { title: "DGCA-Licensed Pilots, Insured Shoots", description: "Every pilot holds a valid DGCA Remote Pilot Licence, and every shoot is covered by liability insurance, so your project and our crew are protected." },
    { title: "Permissions and Airspace Handled for You", description: `We check the airspace map and apply for the required permissions through DGCA's Digital Sky platform before the shoot, and tell you honestly if a ${cityName} location is not feasible.` },
    { title: "4K Aerial Footage With Cinematic Movement", description: "We shoot in 4K with gimbal-stabilised drones and plan reveals, orbits, and tracking shots to a shot list agreed with you in advance." },
    { title: "Location AV, Not Just Raw Drone Clips", description: "We turn aerial footage into a finished location film, with route and connectivity mapping, voice-over, music, and branding, ready for your sales team and ads." },
    { title: "Golden Hour and Twilight Shoots", description: `Our pilots plan around the light, shooting at dawn, golden hour, or twilight so ${cityName} projects look their best on camera.` },
    { title: "Edit, Grade, and Delivery Under One Roof", description: "Colour grading, editing, and motion graphics are done by our own team, with delivery in broadcast-quality MP4 plus versions for YouTube, social, and digital ads." },
  ],
  processSteps: [
    { n: 1, t: "Permissions & Planning", d: "We check the airspace for your site, handle the DGCA and local approvals, and agree a shot list and schedule with you." },
    { n: 2, t: "Shoot Day", d: "Our licensed pilots capture the shot list at the planned light, whether dawn, golden hour, or daytime." },
    { n: 3, t: "Edit & Grade", d: "Raw 4K footage is colour-graded, stabilised, and edited with music, mapping, and motion graphics." },
    { n: 4, t: "Delivery", d: "The final film is delivered in broadcast-quality MP4 and in versions optimised for social and digital ads." },
  ],
  baseFaqs: (cityName) => [
    { q: "What is a Location AV for real estate?", a: "A Location AV is a film that shows where a project sits: the surrounding roads, metro or rail links, schools, hospitals, and business hubs, usually combining aerial drone footage with route mapping, voice-over, and music. Developers use it to explain a project's connectivity to buyers." },
    { q: "Are your drone pilots DGCA certified?", a: "Yes. Every Alliance Media Labs drone pilot holds a valid DGCA Remote Pilot Licence. We also handle the permissions and airspace clearances for each shoot." },
    { q: `Can you shoot in restricted or sensitive areas in ${cityName}?`, a: `Some parts of ${cityName} fall in airspace zones that need special permission, such as areas near airports and defence sites. We check the airspace map for your exact location and apply through DGCA's Digital Sky platform where required. Approvals depend on the zone, so we confirm feasibility before we confirm a booking.` },
    { q: "How much does a drone shoot cost?", a: "Drone shoots start from ₹15,000 for a half-day shoot with standard coverage. Full-day shoots with multiple angles, golden hour footage, and post-production start from ₹30,000. A full Location AV film is quoted on the scope of the project, so share your site and requirements for a detailed quote." },
    { q: "What resolution is the footage shot in?", a: "We shoot in 4K with gimbal-stabilised drones, and can deliver higher resolutions on request for broadcast-quality use." },
    { q: "Do you also edit the footage?", a: "Yes. Every package includes colour grading, editing, music, and branding, and we deliver broadcast-quality MP4 files ready for YouTube, social media, sales galleries, and ads." },
  ],
  formServiceOptions: [
    { value: "property-overview-video", label: "Property Overview Video" },
    { value: "location-av", label: "Location AV / Connectivity Video" },
    { value: "lifestyle-environment-video", label: "Lifestyle & Environment Footage" },
    { value: "aerial-time-lapse", label: "Aerial Time-Lapse" },
  ],
};
