/**
 * The part of each city page that exists only on that page, plus its section order.
 * Keyed by fullSlug. A page with no entry renders in the default order without a local block.
 *
 * layout:
 *   "portfolio" — portfolio, local block, services, process, why us
 *   "local"     — local block, services, portfolio, process, why us
 *   "services"  — services, local block, process (timeline), portfolio, why us
 *   "proof"     — services, portfolio, local block, why us, process (timeline)
 */
export type CityLayout = "portfolio" | "local" | "services" | "proof";

export interface LocalSection {
  layout: CityLayout;
  title: string;
  intro: string;
  points: { title: string; text: string }[];
}

const s = (layout: CityLayout, title: string, intro: string, points: [string, string][]): LocalSection => ({
  layout,
  title,
  intro,
  points: points.map(([t, text]) => ({ title: t, text })),
});

export const LOCAL_SECTIONS: Record<string, LocalSection> = {
  // ───────── 3D walkthrough videos ─────────
  "3d-walkthrough-videos-mumbai": s("local", "What a Mumbai Walkthrough Has to Show",
    "Mumbai buyers pay for every square foot, so the video has to make compact space and height advantage easy to judge.", [
    ["Carpet area that reads honestly", "Furnish at true scale and keep camera lenses natural, so a compact 2 BHK does not look larger than the flat a buyer will visit."],
    ["Views by floor", "Show what higher floors actually look out on. Sea, creek, hill or skyline views often decide which unit sells first."],
    ["Podium amenities", "Where the amenities sit on a podium above parking, a single continuous move from lobby to deck explains the arrangement quickly."],
  ]),
  "3d-walkthrough-videos-delhi": s("services", "Planning a Walkthrough for a Delhi NCR Project",
    "Large plots and phased handovers are common across the region, and the video should help a buyer find their place in them.", [
    ["Start from the master plan", "Open with an aerial move over the whole site, mark the phase on sale, then descend into the tower."],
    ["Show the road approach", "Buyers judge a project by the drive in. Include the gate, the drop-off and the nearest main road."],
    ["Cut a broker version", "Channel partners need a short edit they can play on a phone. Plan it at the storyboard stage, not after delivery."],
  ]),
  "3d-walkthrough-videos-bengaluru": s("proof", "Walkthroughs for Bengaluru's Gated Communities",
    "Many buyers here compare several communities along the same road, so the shared spaces carry as much weight as the flat.", [
    ["Walk the amenities", "Clubhouse, co-working corner, play areas and jogging track deserve real screen time, not a two-second flyover."],
    ["Green cover and open space", "Show planting and open ground at realistic maturity, since buyers will compare the video with the finished site."],
    ["Built for remote viewing", "Chapters for unit, amenities and location let an NRI or out-of-town buyer jump to what they care about."],
  ]),
  "3d-walkthrough-videos-navi-mumbai": s("portfolio", "Selling the Setting in Navi Mumbai",
    "In a market still being built out, buyers are choosing the neighbourhood to come as much as the building.", [
    ["Place the project", "Show the node, the main roads and transit links around the plot before going indoors."],
    ["Label what is upcoming", "Infrastructure that is not yet open should be marked as such on screen, which protects buyer trust."],
    ["Hills, creek and open sky", "Where the site has them, plan camera moves that keep the natural backdrop in frame."],
  ]),
  "3d-walkthrough-videos-pune": s("services", "What Pune Home Buyers Look For on Screen",
    "Families and IT professionals often watch together, weighing daily life more than spectacle.", [
    ["A day in the flat", "Sequence the rooms the way a household uses them, with morning light in the kitchen and a study space that works."],
    ["Ventilation and balconies", "Pune's milder weather makes balconies and cross-ventilation selling points worth showing clearly."],
    ["Commute context", "A short mapped segment to the nearest IT park or school answers a common first question."],
  ]),
  "3d-walkthrough-videos-jaipur": s("local", "Walkthroughs That Suit Jaipur Projects",
    "Villas, plotted developments and apartments sit side by side here, and each needs a different kind of film.", [
    ["Plots and villas", "Show plot sizes, road widths and a few build options so a plotted scheme does not look like empty land."],
    ["Architecture and colour", "If the design borrows from Rajasthani detailing, give jharokhas, arches and stone finishes close camera time."],
    ["Summer comfort", "Shaded courtyards, deep balconies and landscaping are worth showing in a hot, dry climate."],
  ]),
  "3d-walkthrough-videos-patna": s("portfolio", "Making a Walkthrough Work for Patna Buyers",
    "Many enquiries involve a family decision, often with a relative working outside Bihar.", [
    ["Easy to share", "Keep a WhatsApp-sized edit alongside the full film so it can travel around the family."],
    ["Practical features first", "Show parking, lifts, power backup areas and water storage clearly where the project offers them."],
    ["Hindi voice-over", "A Hindi narration, with on-screen text where useful, helps the whole household follow."],
  ]),
  "3d-walkthrough-videos-kundli": s("proof", "Walkthroughs for the Kundli–Sonipat Belt",
    "Projects here are often weighed as much for connectivity to Delhi as for the homes themselves.", [
    ["Show the way to Delhi", "A mapped segment along the highway and expressway links answers the commute question early."],
    ["Townships in one view", "An aerial pass helps buyers understand plot position, internal roads and parks."],
    ["End use and investment", "Prepare one cut about living there and another about location growth, without promising returns."],
  ]),

  // ───────── VR tours ─────────
  "virtual-reality-tours-mumbai": s("services", "Using VR in a Mumbai Sales Lounge",
    "Space is costly, and building more than one sample flat is rarely practical.", [
    ["Several units, one corner", "A headset station can show every configuration without building each one."],
    ["Views from the actual floor", "Window views can be set by floor level, which helps price higher units."],
    ["For redevelopment members", "Existing residents can walk through their future home before construction."],
  ]),
  "virtual-reality-tours-delhi-ncr": s("local", "VR for Delhi NCR Channel Sales",
    "Much of the selling happens through brokers and site-visit drives, often on the same weekend.", [
    ["A queue-friendly tour", "Keep a guided two to three minute route for busy launch days and a free-roam mode for serious buyers."],
    ["Before the site is ready", "Peripheral sites can be far and dusty. VR lets a buyer see the finished product from your city office."],
    ["Shared screen", "Mirror the headset to a TV so family members can follow what one person is seeing."],
  ]),
  "virtual-reality-tours-bengaluru": s("portfolio", "VR for Bengaluru's Remote and Tech-Savvy Buyers",
    "Buyers here are comfortable with technology and expect to explore on their own.", [
    ["Works in a browser", "A web version lets buyers open the tour from a link without installing anything."],
    ["Guided video calls", "A sales person can walk an overseas buyer through rooms while both see the same view."],
    ["Finish options", "Let buyers switch flooring or kitchen finishes where your project offers a real choice."],
  ]),
  "virtual-reality-tours-navi-mumbai": s("proof", "VR When the Project Is Far From the Buyer",
    "Many buyers for Panvel or Ulwe live in Mumbai and will not visit more than once.", [
    ["First visit from the city", "Run the tour at a city office or property expo so the site visit becomes a confirmation."],
    ["Township scale", "Add viewpoints in the clubhouse, podium and streets, not only inside the flat."],
    ["Keep it current", "Update surroundings in the tour as nearby infrastructure changes."],
  ]),
  "virtual-reality-tours-pune": s("local", "VR for Pune's Weekend Site Visits",
    "Buyers often see several projects in one day across Hinjewadi, Wakad or Kharadi.", [
    ["Make yours memorable", "Standing inside the flat is easier to recall than a fourth brochure."],
    ["Compare layouts", "Let buyers switch between 2 and 3 BHK options in the same session."],
    ["Take it home", "Share a browser link so family who missed the visit can look around."],
  ]),

  // ───────── Architectural scale models ─────────
  "architectural-scale-models-mumbai": s("portfolio", "Scale Models for Mumbai's Vertical Projects",
    "Tall towers on small plots ask different things of a model than a low-rise township does.", [
    ["Choose scale by height", "A scale that suits a township can make a single tower too tall for the gallery ceiling. We check the display space first."],
    ["Cut-away floor", "A removable or clear section can show a typical floor plate and how flats share it."],
    ["Transport and access", "Plan the model in sections when the gallery has a small lift or narrow staircase."],
  ]),
  "architectural-scale-models-delhi-ncr": s("proof", "Township Models for Delhi NCR Launches",
    "Here the master plan is often what is being sold, so the model has to be readable from all sides.", [
    ["Phase lighting", "Light one phase or tower at a time while the sales person explains availability."],
    ["Table size", "Large models need walking room on all sides. Settle the footprint with your gallery design early."],
    ["Dust protection", "An acrylic cover is worth specifying for galleries near active construction."],
  ]),
  "architectural-scale-models-bengaluru": s("local", "Showing Bengaluru Communities in Miniature",
    "Landscape and amenities are central to most community launches in the city.", [
    ["Green areas at the front", "Planting, lawns, water bodies and courts deserve detail, not flat green paint."],
    ["Lake and road edges", "Where the site borders a lake or main road, include that context truthfully."],
    ["Delivery planning", "Fabricated outside the city, each model is crated in sections and assembled on site."],
  ]),
  "architectural-scale-models-navi-mumbai": s("services", "Context Models for Navi Mumbai",
    "Buyers want to know what will surround the project as well as what is inside it.", [
    ["Include the neighbourhood", "A simplified base of nearby roads and landmarks puts the plot in place."],
    ["Mark future links", "Show upcoming infrastructure in a distinct neutral colour and label it."],
    ["Coastal humidity", "Sealed finishes and a cover help a model stay presentable through the monsoon."],
  ]),
  "architectural-scale-models-pune": s("local", "Models for Pune's Family Buyers",
    "Families tend to gather around the table and point at where their home would be.", [
    ["Tower and amenity distance", "Keep paths, parking entries and play areas clear so parents can trace daily routes."],
    ["Slopes and levels", "Hillside sites should show real level differences, which affect views and access."],
    ["Unit model add-on", "A cut-away model of one flat layout helps where no sample flat exists yet."],
  ]),

  // ───────── Drone shoots & Location AV ─────────
  "drone-shoots-mumbai": s("local", "Planning a Mumbai Aerial Shoot",
    "The plan matters more here than the drone.", [
    ["Clearance first", "Share the exact plot coordinates early. Feasibility near airport and naval areas is checked before dates are fixed."],
    ["Plan B footage", "Where flying is not possible, high vantage points and ground camera moves can carry the Location AV."],
    ["Traffic-honest timings", "Show travel times at normal traffic, not at 6 am."],
  ]),
  "drone-shoots-delhi-ncr": s("portfolio", "Getting Clear Footage in Delhi NCR",
    "Season changes what the camera can see more than in most markets.", [
    ["Watch the haze", "Winter smog can hide landmarks. Post-monsoon days often give the longest visibility."],
    ["Highway-led storytelling", "Follow the expressway from a known junction to the gate so distance feels real."],
    ["Summer timing", "Shoot early or late in the day to avoid harsh light and heat shimmer."],
  ]),
  "drone-shoots-bengaluru": s("services", "What to Capture in a Bengaluru Location AV",
    "The question is nearly always how the site connects to where buyers work.", [
    ["Corridor to tech park", "Map the route from the site to the main employment hubs on your side of the city."],
    ["Metro status", "Show operating and under-construction lines differently."],
    ["Lakes and tree cover", "Aerial views show green surroundings that street photos miss."],
  ]),
  "drone-shoots-navi-mumbai": s("local", "Telling the Infrastructure Story From Above",
    "A Navi Mumbai Location AV is often about links that are new or still arriving.", [
    ["One clear route map", "Pick the few connections that matter to your buyer rather than labelling everything."],
    ["Date the footage", "Surroundings change quickly, so refresh the AV when a major link opens."],
    ["Tide and light", "For creek-side sites, choose shoot timing with the water and the sun in mind."],
  ]),
  "drone-shoots-pune": s("proof", "Shooting Pune's Hills and IT Corridors",
    "Terrain gives Pune sites a lot to show, if the timing is right.", [
    ["After the rains", "Hills are greenest in the weeks after the monsoon."],
    ["Show the slope", "A low orbit reveals level differences and views that a top-down shot flattens."],
    ["Office-hour context", "Pair the aerial route with realistic travel times to Hinjewadi or Kharadi."],
  ]),
  "drone-shoots-jaipur": s("services", "Filming Along Jaipur's Growth Corridors",
    "Open surroundings make aerial views persuasive, and also make empty land look remote.", [
    ["Anchor to landmarks", "Label the nearest established colonies, schools and main roads so distance is clear."],
    ["Plotted schemes", "Fly after roads, boundary walls and lighting are in place so the layout reads on camera."],
    ["Dust and heat", "The cooler months usually give cleaner air and softer light."],
  ]),

  // ───────── Construction update videos ─────────
  "construction-update-videos-mumbai": s("proof", "Filming Redevelopment and High-Rise Progress",
    "Vertical construction is easy to under-show if each visit looks like the last.", [
    ["Count the floors", "Label the slab level reached on each visit so progress is unmistakable."],
    ["Members and buyers", "Redevelopment projects can use one video for society members and a second cut for new buyers."],
    ["Interior stages", "Once the frame is up, film finishing work floor by floor, since the outside changes slowly."],
  ]),
  "construction-update-videos-delhi-ncr": s("services", "Handling Multi-Tower Sites in Delhi NCR",
    "A buyer in Tower F does not want a film about Tower A.", [
    ["Tower-wise chapters", "Mark each tower and give it its own segment."],
    ["Work stoppages", "When air-quality restrictions pause work, say so in the update rather than skipping a month."],
    ["Same flight path", "A saved route lets buyers compare months side by side."],
  ]),
  "construction-update-videos-bengaluru": s("local", "Keeping Bengaluru and NRI Buyers Updated",
    "Buyers who cannot visit want a predictable, short and factual update.", [
    ["Fixed release date", "Send the video on the same date each month so buyers stop chasing the sales team."],
    ["Milestone captions", "State what was completed and what comes next in plain words."],
    ["Phase clarity", "Separate the phase a buyer booked in from later phases."],
  ]),
  "construction-update-videos-navi-mumbai": s("portfolio", "Progress Updates on Larger Navi Mumbai Plots",
    "Wide sites need more than one viewpoint to show honest progress.", [
    ["Site and surroundings", "Pair the building shots with a brief look at nearby infrastructure work."],
    ["Monsoon planning", "Agree a lighter ground-only visit for heavy rain months."],
    ["Common areas", "Show clubhouse and landscape progress, which buyers often ask about last."],
  ]),
  "construction-update-videos-pune": s("services", "Phase-Wise Updates for Pune Townships",
    "Handover in stages means different buyers need different stories from the same site.", [
    ["Possession countdown", "For the phase nearing handover, focus on lifts, finishing and access roads."],
    ["Early-phase view", "For new phases, show excavation and foundation work with simple explanations."],
    ["One shoot, many cuts", "Capture the whole township in one visit and edit separately for each phase."],
  ]),
};
