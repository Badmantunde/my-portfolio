import { getProject, type Project } from './projects'
import { valgoArticle } from './proof'

/**
 * Every project on the site (/work and /work/:slug), in display order. ValGo is defined here; the rest
 * adapt their case-study content from projects.ts.
 */

export interface ProjectFeature {
  title: string
  body: string
  /** Short annotations drawn beside the screen, like callouts on a drawing. */
  callouts: string[]
  image: string
  imageAlt: string
  /** Size of a desktop screenshot. Omitted for phone screens, which share one size. */
  wide?: { width: number; height: number }
}

export interface WorkProject {
  slug: string
  title: string
  category: string
  role: string
  /** Omitted when not confirmed; the fact is then left out rather than guessed. */
  year?: string
  stack: string[]
  /** Additional title-block facts, e.g. scope or platform. */
  extraFacts?: { label: string; value: string }[]
  summary: string
  /** Wide project image for the drawing frame. */
  image?: string
  /** Phone screens shown side by side instead of a wide image. */
  screens?: { src: string; alt: string }[]
  /** CSS object-position for `image` in the 16:10 frame. */
  focus?: string
  liveUrl?: string
  overview: string
  challenge: string
  approach: string[]
  /** What exists at the end of the project. Only facts supplied by the owner. */
  outcomes: string[]
  outcomesLabel?: string
  features?: ProjectFeature[]
  /** The core user journey, drawn as a connected line. */
  journey?: { title: string; body: string }[]
  /** Heading above the journey. */
  journeyTitle?: string
  gallery?: string[]
  /** Topics for structured data and keywords. */
  tags: string[]
  seoTitle?: string
  /** Meta description; falls back to `summary`. */
  seoDescription?: string
  /** Social preview image when `image` is missing or a format previews can't show. */
  ogImage?: { src: string; width?: number; height?: number }
  /** External references: Contra, Behance, Figma prototype. */
  links: { label: string; href: string }[]
  relatedArticleSlug?: string
}

const valgo: WorkProject = {
  slug: 'valgo',
  title: 'ValGo',
  category: 'Food & Essentials Delivery App',
  role: 'Co-founder & CTO · Product design & mobile development',
  stack: ['Figma', 'Flutter', 'Supabase', 'Firebase'],
  extraFacts: [{ label: 'Scope', value: 'Mobile customer app · 5 vendor categories' }],
  tags: ['Flutter', 'Supabase', 'Firebase', 'Mobile app', 'Food delivery', 'Product Design'],
  seoTitle: 'ValGo: Designing and Building a Food Delivery App in Flutter',
  liveUrl: 'https://www.usevalgo.com/',
  seoDescription:
    'Case study: ValGo, a food and essentials delivery app designed in Figma and built in Flutter with Supabase and Firebase: portion-based ordering, live tracking and verified delivery.',
  ogImage: { src: '/images/valgo/home.webp', width: 923, height: 2000 },
  links: [
    { label: 'App Store', href: 'https://apps.apple.com/app/valgo/id6813619549' },
    { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.valgo.customer' },
    { label: 'My founder notes', href: valgoArticle.href },
    { label: 'Website case study', href: '/work/valgo-website' },
  ],
  summary:
    'A delivery app for local restaurants, pharmacies, supermarkets, bakeries and open markets, built so ordering a plate from a neighbourhood kitchen feels as precise as ordering from a chain.',
  screens: [
    { src: '/images/valgo/home.webp', alt: 'ValGo home screen with delivery categories and nearby restaurants' },
    { src: '/images/valgo/meal-builder.webp', alt: "ValGo menu for Mama T's Kitchen with portion steppers and a live cart total" },
    { src: '/images/valgo/order-tracking.webp', alt: 'ValGo order details with rider, delivery code and status timeline' },
  ],
  overview:
    'ValGo is a company I co-founded, and I lead its product and technology as CTO. It launched at Olabisi Onabanjo University in Ago Iwoye, Ogun State. It is a delivery system I built end to end on the customer side: finding food and essentials nearby, building an order, paying, tracking the rider, and confirming the hand-off. It brings five kinds of vendors into one app: restaurants, pharmacies, supermarkets, bakeries and Ago Market for open-market shopping. Wallet, rewards and a rider sign-up path are built into the core navigation.',
  challenge:
    'Local food is not sold like fast food. At a neighbourhood kitchen a plate is put together portion by portion (a scoop of jollof, a portion of beans, one moimoi, some dodo), and each part has its own price. Most delivery apps flatten that into fixed combo meals, so customers either over-order or can’t get what they actually want. On top of that, people need confidence that an order will arrive, and that it reaches the right person, before they pay for it.',
  approach: [
    'Modelled menus the way local kitchens sell: per-portion and per-piece pricing, with quantity steppers on every item instead of fixed combos',
    'Kept the running cart total pinned to the bottom of the menu so the price is always visible while a plate is being built',
    'Grouped restaurants, pharmacies, supermarkets, bakeries and markets under one home screen, each with its own entry point',
    'Surfaced the decision-making facts on every vendor card: delivery window, area, rating and whether the kitchen is open right now',
    'Designed a four-digit delivery code the customer shares only after checking the order, so hand-offs are verified',
    'Turned order status into a timestamped timeline with direct call and chat to the assigned rider',
    'Designed every flow in Figma, then built the app in Flutter on a Supabase backend, with Firebase sending push notifications',
  ],
  outcomesLabel: 'What the app delivers',
  outcomes: [
    'Live on the App Store and Google Play, with more than 100 orders in the first two months after launch',
    'A complete customer journey: discovery, menu, cart, order tracking, delivery confirmation and rating',
    'Five vendor categories in one home screen, with curated lists for new, favourite and popular spots',
    'A portion-based meal builder with a live cart total',
    'Rider details, call and chat, an order ID and a verified delivery code on every order',
    'Wallet, Rewards, Orders and Profile in the main navigation, plus a sign-up path for new riders',
  ],
  features: [
    {
      title: 'One home for every errand',
      body: 'The home screen opens on the delivery address, a search bar and five categories, so a customer can go from “what do I need?” to a vendor in one tap. Below that, curated lists (New in town, Favourite, Hot Spots) and vendor cards carry everything needed to choose: delivery window, area, rating and an Open badge.',
      callouts: ['Address switcher', 'Five delivery categories', 'Curated vendor lists', 'Open status on every card', 'Rider sign-up banner'],
      image: '/images/valgo/home.webp',
      imageAlt: 'ValGo home screen',
    },
    {
      title: 'Restaurants worth choosing between',
      body: 'The restaurant directory pairs searchable listings with live state: open or closed, delivery time, location and rating. Time-boxed offers sit on the card itself, so a deal is visible at the moment of choosing rather than buried in a promotions tab.',
      callouts: ['Restaurant search', 'Open / Closed state', 'Time-boxed discounts on the card'],
      image: '/images/valgo/restaurants.webp',
      imageAlt: 'ValGo restaurant directory',
    },
    {
      title: 'Create your meal in minutes',
      body: 'Menus are built the way local kitchens actually sell. Each item shows its unit, per portion or per piece, and has its own stepper, so a plate of jollof, Ewa Agoyin, moimoi and dodo is assembled exactly as ordered. Items with options, like chicken or turkey, expand in place, and the cart total updates with every tap.',
      callouts: ['Per-portion and per-piece pricing', 'Steppers on every item', 'Expandable options', 'Live cart total with Proceed'],
      image: '/images/valgo/meal-builder.webp',
      imageAlt: 'ValGo meal builder',
    },
    {
      title: 'Tracking you can trust',
      body: 'After checkout the order page shows who is delivering, how to reach them, and the expected time. Every stage is timestamped: placed, confirmed, preparing, on the way and delivered. A four-digit delivery code is shared with the rider only once the customer has checked the order, closing the loop on wrong or missing deliveries.',
      callouts: ['Rider call and chat', 'Expected delivery time', 'Verified delivery code', 'Timestamped status timeline', 'Rate the delivery'],
      image: '/images/valgo/order-tracking.webp',
      imageAlt: 'ValGo order tracking',
    },
  ],
  journeyTitle: 'From craving to doorstep.',
  journey: [
    { title: 'Discover', body: 'Choose a category and a vendor that is open and close by.' },
    { title: 'Build', body: 'Assemble the plate portion by portion with a live total.' },
    { title: 'Checkout', body: 'Proceed from the pinned cart to payment.' },
    { title: 'Track', body: 'Follow each timestamped stage and reach the rider directly.' },
    { title: 'Confirm', body: 'Share the delivery code once the order checks out.' },
    { title: 'Rate', body: 'Rate the delivery to close the order.' },
  ],
}

/** The marketing site, separate from the app above. Figures printed on the site are ValGo's marketing copy, so they are not repeated here. */
const valgoWebsite: WorkProject = {
  slug: 'valgo-website',
  title: 'ValGo Website',
  category: 'Landing Page & Marketing Website',
  role: 'Co-founder & CTO · Website design & development',
  year: '2026',
  stack: ['Figma', 'Next.js', 'React', 'Tailwind CSS'],
  extraFacts: [{ label: 'Scope', value: 'Landing page · Vendor, rider & ambassador pages · Blog' }],
  tags: ['Next.js', 'React', 'Tailwind CSS', 'Landing page', 'Marketing website', 'SEO'],
  seoTitle: 'ValGo Website: Landing Page Design and Next.js Build',
  seoDescription:
    'Case study: the ValGo landing page and marketing website, built in Next.js, with separate pages for customers, vendors and riders, an order calculator and a blog.',
  image: '/images/valgo-website/home.jpg',
  ogImage: { src: '/images/valgo-website/home.jpg', width: 1600, height: 1000 },
  liveUrl: 'https://www.usevalgo.com/',
  links: [{ label: 'App case study', href: '/work/valgo' }],
  summary:
    'The landing page and marketing website for ValGo, the delivery app I co-founded. It sends customers to the app, and gives vendors, riders and ambassadors a page of their own.',
  overview:
    'This is the public face of ValGo: a landing page for students who want to order, with separate pages for the kitchens that sell, the riders who deliver and the ambassadors who spread the word. A blog, help pages and founder profiles sit around it. I built it in Next.js, and it is live at usevalgo.com.',
  challenge:
    'A delivery service has to win over several groups at once, and each one asks a different question. A student wants food quickly. A kitchen owner wants to know what joining costs and what it could bring in. A rider wants to know how the work fits around lectures. One long page answering everyone would be clear to no one.',
  approach: [
    'Kept the landing page for customers, with one main action: download the app',
    'Gave vendors and riders their own pages, each with its own colour, message and call to action',
    'Showed the real app inside the page, so visitors see the product before they install it',
    'Built an order calculator for kitchens that shows its working line by line and says it is an estimate',
    'Connected the contact form to email, with checks to filter out bots',
    'Added structured data, a sitemap and a blog that answers local questions, so search engines can understand the service',
    'Respected reduced-motion settings in the animated sections',
  ],
  outcomesLabel: 'What is live',
  outcomes: [
    'A landing page at usevalgo.com with links to both app stores',
    'Separate pages for vendors, riders and ambassadors',
    'An interactive order calculator for kitchens',
    'A blog, FAQ, careers and contact pages, plus founder profiles',
  ],
  features: [
    {
      title: 'One message, one button',
      body: 'The landing page opens with the promise, a short line on what can be delivered and a single download button. The app rises from the bottom of the screen, so the product is part of the first view.',
      callouts: ['Headline before anything else', 'One button for both app stores', 'The app in the first view', 'Clear routes for vendors and riders'],
      image: '/images/valgo-website/home.jpg',
      imageAlt: 'ValGo landing page with the headline Cravings don’t wait and a download button',
      wide: { width: 1600, height: 1000 },
    },
    {
      title: 'A page that speaks to kitchens',
      body: 'The vendor page switches to green and talks about orders, not cravings. It shows the vendor app beside the offer, then explains how a kitchen joins. The names and amounts on the phone are sample content.',
      callouts: ['Its own colour and message', 'Vendor app preview', 'Register and How it works side by side', 'Joining facts under the buttons'],
      image: '/images/valgo-website/vendors.jpg',
      imageAlt: 'ValGo vendor page with an illustrated kitchen and the vendor app',
      wide: { width: 1600, height: 1000 },
    },
    {
      title: 'Do the maths before you join',
      body: 'A kitchen owner picks what they sell, then sets orders a day, average order and opening days. The total updates straight away with the sum written out below it. The amounts are estimates from the visitor’s own inputs, not ValGo’s sales.',
      callouts: ['Presets by kitchen type', 'Sliders and day buttons', 'Working shown line by line', 'Labelled as an estimate'],
      image: '/images/valgo-website/vendor-calculator.jpg',
      imageAlt: 'ValGo order calculator for kitchens showing an example estimate',
      wide: { width: 1600, height: 1270 },
    },
    {
      title: 'Riders see the route',
      body: 'The rider page is built around a map of a delivery, from the kitchen to the hall. It puts flexible hours and daily pay at the top, before any of the detail.',
      callouts: ['Kitchen-to-hall route', 'Hours and pay up front', 'Start riding as the main action'],
      image: '/images/valgo-website/riders.jpg',
      imageAlt: 'ValGo rider page with a delivery route drawn on a map',
      wide: { width: 1600, height: 1000 },
    },
  ],
}

/** The owner's own product. Screens use the app's demo data, so their figures must never be quoted as results. */
const partypadi: WorkProject = {
  slug: 'partypadi',
  title: 'PartyPadi',
  category: 'Campus Events & Ticketing App',
  role: 'My own product · Design & full-stack development',
  year: '2026',
  stack: ['Flutter', 'Next.js', 'Supabase', 'Firebase'],
  extraFacts: [{ label: 'Scope', value: 'iPhone app · Web app · Organizer tools' }],
  tags: ['Flutter', 'Next.js', 'Supabase', 'Events', 'Ticketing', 'Mobile app'],
  seoTitle: 'PartyPadi: Building a Campus Events and Ticketing App',
  seoDescription:
    'Case study: PartyPadi, a campus events and ticketing app I designed and built in Flutter, Next.js and Supabase. Find events, plan with friends and sell tickets.',
  ogImage: { src: '/images/partypadi/discover.jpg', width: 508, height: 1100 },
  liveUrl: 'https://app.partypadi.com/',
  links: [{ label: 'App Store', href: 'https://apps.apple.com/ng/app/partypadi/id6823262137' }],
  summary:
    'An events app for Nigerian campuses: find out what is on, see which friends are going, plan the night together and buy a ticket. Organizers sell tickets and check guests in with the same product.',
  screens: [
    { src: '/images/partypadi/discover.jpg', alt: 'PartyPadi home screen showing events at a campus' },
    { src: '/images/partypadi/event.jpg', alt: 'PartyPadi event page showing which friends are going and the ticket price' },
    { src: '/images/partypadi/ticket.jpg', alt: 'PartyPadi ticket with a QR code for entry' },
  ],
  overview:
    'PartyPadi is my own product, and I am still building it. It is live on the App Store and on the web, with both apps running on one Supabase backend. Students use it to discover events, plan outings in private groups and buy tickets. Organizers use PartyPadi Studio to publish events, sell tickets, scan guests in and request payouts.',
  challenge:
    'Deciding to go to an event is rarely a solo choice. People want to know who else is going, agree on a plan and only then pay. Ticketing tools usually start at the last step. On the other side, a student organizer needs sales, door check-in and payouts to work without a finance team behind them.',
  approach: [
    'Put friends at the centre of every event page, with privacy settings for who can see your plans',
    'Designed Circles, private groups where friends propose an outing, vote in a poll, chat and lock in the plan',
    'Added guest checkout, so someone can buy a ticket without creating an account',
    'Made QR tickets that still open at the door without a connection, once loaded',
    'Built PartyPadi Studio for organizers: ticket tiers, sales, attendee lists, door scanning and payouts',
    'Handled prices, stock and payment confirmation on the server, so tickets cannot be oversold from the app',
    'Built the mobile app in Flutter and the web app in Next.js on the same Supabase backend',
  ],
  outcomesLabel: 'What is live',
  outcomes: [
    'An iPhone app on the App Store, released in October 2026',
    'A web app at app.partypadi.com for browsing events and buying tickets',
    'Organizer tools for ticketing, check-in and payouts',
    'Campus sports with live scores, plus group runs and walks',
  ],
  features: [
    {
      title: 'What is on, campus first',
      body: 'The home screen opens on the student’s own campus, then groups events by when they happen, who is going and what is free. Interests chosen at sign-up decide what comes first. The events shown here are sample content.',
      callouts: ['Campus switcher', 'Category shortcuts', 'This weekend', 'Verified organizers'],
      image: '/images/partypadi/discover.jpg',
      imageAlt: 'PartyPadi discover screen with sample events',
    },
    {
      title: 'Plan it with your people',
      body: 'A Circle is a private group for a set of friends. Someone proposes an outing, everyone votes, and the plan moves from proposed to booked. A vote never buys anything: booking only counts once real tickets exist.',
      callouts: ['Group polls', 'Chat', 'Invite by link or code', 'Lock in the winner'],
      image: '/images/partypadi/circle.jpg',
      imageAlt: 'PartyPadi Circle screen with a sample poll',
    },
    {
      title: 'A ticket that works at the door',
      body: 'Tickets arrive with a QR code and a short code as a backup. Scanning checks that the ticket is real, for this event and not already used, so the same ticket cannot get two people in.',
      callouts: ['QR and backup code', 'Opens offline once loaded', 'Entry instructions', 'One scan per ticket'],
      image: '/images/partypadi/ticket.jpg',
      imageAlt: 'PartyPadi sample ticket with a QR code',
    },
    {
      title: 'A studio for organizers',
      body: 'Organizers see sales, check-ins and money in one place, and can create an event in five steps. The figures on this screen are demo data, not PartyPadi’s results.',
      callouts: ['Tickets sold and checked in', 'Withdrawable balance', '14-day sales chart', 'New event in five steps'],
      image: '/images/partypadi/studio.jpg',
      imageAlt: 'PartyPadi Studio dashboard showing demo data',
    },
  ],
  journeyTitle: 'From group chat to the door.',
  journey: [
    { title: 'Find', body: 'See what is on at your campus this week.' },
    { title: 'Check', body: 'See which friends are already going.' },
    { title: 'Plan', body: 'Propose it to your Circle and vote.' },
    { title: 'Book', body: 'Pay and get a QR ticket.' },
    { title: 'Enter', body: 'Scan in at the door.' },
  ],
}

/** Built with an agency, so the role and the credit name both. Site facts were checked on the live site in December 2026. */
const svengali: WorkProject = {
  slug: 'svengali-designs',
  title: 'Svengali Designs',
  category: 'Webflow Website for a Furniture Maker',
  role: 'Webflow developer, with Sceptre Graphics',
  stack: ['Webflow', 'Webflow CMS'],
  extraFacts: [{ label: 'Location', value: 'Victoria Island, Lagos' }],
  tags: ['Webflow', 'CMS', 'Furniture', 'Interior design', 'Website'],
  seoTitle: 'Svengali Designs: Webflow Website for a Lagos Furniture Maker',
  seoDescription:
    'Case study: the Webflow website for Svengali, a Lagos furniture and interior design firm, with a CMS-driven catalogue, project pages, search and WhatsApp enquiries.',
  summary:
    'A Webflow website for a Lagos furniture and interior design firm with over 30 years of manufacturing behind it, built with the agency Sceptre Graphics.',
  image: '/images/svengali/home.jpg',
  ogImage: { src: '/images/svengali/home.jpg', width: 1280, height: 800 },
  liveUrl: 'https://www.svengalidesigns.com/',
  links: [],
  overview:
    'Svengali designs and manufactures furniture in Nigeria and takes on residential and commercial interiors. I built the company’s website in Webflow, working with the agency Sceptre Graphics. It presents the furniture range, completed projects and the company story, and gives visitors several ways to get in touch.',
  challenge:
    'Svengali makes many kinds of furniture and also sells interior projects, so one site has to serve someone looking for a sofa and someone furnishing an office. The range keeps changing, which means the content has to be easy to update after launch.',
  approach: [
    'Organised the furniture into categories, from sofas and loungers to beds, dining tables and office furniture',
    'Used the Webflow CMS for products and projects, so new pieces can be added without rebuilding pages',
    'Opened the homepage with the furniture itself, fanned out under the Svengali wordmark',
    'Kept completed interiors in their own section, separate from the product catalogue',
    'Added site search, an enquiry form, answers to common questions and a WhatsApp button',
  ],
  outcomesLabel: 'What is live',
  outcomes: [
    'A live Webflow site at svengalidesigns.com',
    'A CMS-driven catalogue with 14 furniture categories',
    'A projects section for completed interior work',
    'Enquiries by form, phone, email and WhatsApp',
  ],
}

function fromProject(slug: string, focus = '50% 50%'): WorkProject | undefined {
  const project: Project | undefined = getProject(slug)
  if (!project) return undefined
  const links = [
    project.contraUrl && { label: 'Contra', href: project.contraUrl },
    project.behanceUrl && { label: 'Behance', href: project.behanceUrl },
    project.figmaUrl && { label: 'Figma prototype', href: project.figmaUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link))

  return {
    slug: project.slug,
    title: project.title,
    category: project.subtitle,
    role: project.role,
    year: project.year,
    stack: project.tools,
    summary: project.description,
    image: project.image,
    focus,
    liveUrl: project.liveUrl,
    overview: project.overview,
    challenge: project.challenge,
    approach: project.approach,
    outcomes: project.results,
    gallery: project.galleryImages,
    tags: project.tags,
    seoTitle: project.seoTitle ?? `${project.title}: ${project.subtitle} | Abiola Babatunde`,
    seoDescription: project.seoIntro,
    ogImage: {
      src: project.ogImage ?? project.image,
      width: project.imageWidth,
      height: project.imageHeight,
    },
    links,
    relatedArticleSlug: project.relatedArticleSlug,
  }
}

export const workProjects: WorkProject[] = [
  valgo,
  partypadi,
  ...[
    fromProject('shight-running-club', '0% 0%'),
    valgoWebsite,
    fromProject('asa-oro'),
    fromProject('just-what-you-need'),
    svengali,
    fromProject('muzora', '50% 75%'),
    fromProject('rabi-coin', '50% 0%'),
    fromProject('eclat-studio-paris', '50% 60%'),
    fromProject('dart-agro-systems'),
  ].filter((project): project is WorkProject => Boolean(project)),
]

export function getWorkProject(slug: string) {
  return workProjects.find((project) => project.slug === slug)
}
