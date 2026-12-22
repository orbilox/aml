import type { CityServiceTemplateConfig } from "../types";

export const config: CityServiceTemplateConfig = {
  serviceSlug: "construction-update-videos",
  serviceLabel: "Construction Update Videos",
  serviceHref: "/construction-update-videos",
  serviceIcon: "ri-time-line",
  legacyCityPages: [],
  services: (cityName) => [
    { icon: "ri-calendar-line", title: "Monthly Progress Videos", description: `Scheduled site shoots that document every milestone of your ${cityName} project with editing and branding` },
    { icon: "ri-flight-takeoff-line", title: "Drone Progress Footage", description: `Aerial views that show how far your ${cityName} site has come, tower by tower` },
    { icon: "ri-time-line", title: "Construction Time-Lapse", description: "Months of work compressed into a short film, using camera setups or repeated shoots from fixed positions" },
    { icon: "ri-shield-check-line", title: "Buyer & RERA Communication", description: "Clear, date-stamped visual records you can share with buyers and use alongside your progress reporting" },
  ],
  whyUsItems: (cityName) => [
    { title: "Same Angles, Every Visit", description: "We repeat the same camera positions on each shoot, so buyers can compare one month with the next at a glance." },
    { title: "Ground and Aerial Together", description: "Drone shots show the whole site; ground footage shows structure and finishing work up close." },
    { title: "Fast Turnaround", description: "Edited videos are delivered within 5–7 working days of the shoot, with 3-day rush delivery for urgent needs." },
    { title: `Planned Shoot Schedule in ${cityName}`, description: "We agree monthly, bi-monthly, or milestone-based visits in advance, so updates reach buyers on a predictable rhythm." },
    { title: "Ready for WhatsApp, Email, and Web", description: "You get a full 4K video plus short versions sized for buyer broadcasts and social media." },
    { title: "Licensed and Site-Safe", description: "DGCA-licensed drone pilots handle permissions, and our crew follows your site's safety rules." },
  ],
  processSteps: [
    { n: 1, t: "Site Visit Plan", d: "We agree the shoot frequency, fixed camera positions, and the zones and floors to cover." },
    { n: 2, t: "Shoot", d: "Our crew captures ground and aerial footage of the current construction stage." },
    { n: 3, t: "Edit & Grade", d: "Footage is colour-graded, branded, labelled with dates and milestones, and edited." },
    { n: 4, t: "Delivery", d: "The video reaches you by cloud link within 5–7 working days, ready to share." },
  ],
  baseFaqs: (cityName) => [
    { q: "How often should construction update videos be shot?", a: "Monthly shoots suit active construction phases, and quarterly shoots are usually enough during foundation or finishing stages. Many developers align shoots with their RERA reporting cycle." },
    { q: "How quickly do we receive the edited video?", a: "Edited videos are delivered within 5–7 working days of the shoot date. Rush delivery in 3 days is available for urgent requirements." },
    { q: "Can we get a retainer plan?", a: `Yes. We offer monthly retainer packages for ongoing documentation in ${cityName}, which suit projects with 12–36 month construction timelines. Contact us for retainer pricing.` },
    { q: "What is a construction time-lapse video?", a: "It condenses months or years of construction into a short film, using interval photography or repeated shoots from the same position." },
    { q: "Do you handle drone permissions for construction sites?", a: "Yes. Our DGCA-licensed pilots check the airspace for your site and manage the permissions needed before flying. Where a zone does not allow it, we tell you in advance and plan ground-based coverage." },
  ],
  formServiceOptions: [
    { value: "monthly-progress-video", label: "Monthly Progress Video" },
    { value: "drone-progress-footage", label: "Drone Progress Footage" },
    { value: "construction-time-lapse", label: "Construction Time-Lapse" },
    { value: "retainer-plan", label: "Retainer Plan" },
  ],
};
