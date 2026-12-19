import type { FAQ } from './faqs'
import { priceRange, type PricePackage } from './pricing'

/**
 * One landing page per service at /services/:slug, written for the person searching for that role.
 * Every claim here must be backed by a case study in work.ts or a fact supplied by the owner.
 */

export interface ServicePage {
  slug: string
  /** Short name for navigation, breadcrumbs and lists. */
  name: string
  /** schema.org serviceType. */
  serviceType: string
  /** Page H1: the role people search for. */
  heading: string
  seoTitle: string
  seoDescription: string
  keywords: string[]
  /** One line for the services index and related lists. */
  summary: string
  /** Two or three sentences that answer "who is this and what do they do" on their own, for snippets and AI answers. */
  answer: string
  deliverables: { title: string; body: string }[]
  goodFit: string[]
  /** When to hire someone else, or a different service. */
  notFit: string[]
  steps: { title: string; body: string }[]
  /** Case study slugs, with what each one demonstrates for this service. */
  proof: { slug: string; note: string }[]
  faqs: FAQ[]
  /** Guides that support this page; each article also links back here. */
  articleSlugs: string[]
  /** Matching option in the contact form (a title in services.ts). */
  contactOption: string
  /** Published price package that applies, if any. */
  pricing?: PricePackage['id']
}

/** Last time the service copy changed, for the sitemap. Update it when the text below changes. */
export const servicePagesUpdated = '2026-12-19'

export const servicePages: ServicePage[] = [
  {
    slug: 'product-designer',
    name: 'Product Designer',
    serviceType: 'Product design',
    heading: 'Freelance product designer for startups.',
    seoTitle: 'Freelance Product Designer in Lagos | Abiola Babatunde',
    seoDescription:
      'Hire a freelance product designer who also builds. Discovery, user flows, prototypes and UI in Figma, then live code. Based in Lagos, working remotely worldwide.',
    keywords: ['freelance product designer', 'hire product designer', 'product designer Lagos', 'product designer Nigeria', 'MVP product designer', 'product designer for startups'],
    summary: 'Work out what to build, design it in Figma, and carry it through to a live product.',
    answer:
      'Abiola Babatunde is a freelance product designer based in Lagos, Nigeria, working remotely with startups and businesses worldwide. He takes a product from discovery and user flows to high-fidelity UI in Figma, and can build the result himself in Flutter, Next.js, Webflow or Shopify.',
    deliverables: [
      { title: 'Discovery and scope', body: 'Who the product is for, the problem it solves, and the smallest first version worth shipping.' },
      { title: 'User flows and information architecture', body: 'Every path through the product mapped before any screen is polished, including empty, error and edge states.' },
      { title: 'Clickable prototype', body: 'A Figma prototype you can put in front of users, investors or your team before paying for development.' },
      { title: 'High-fidelity UI', body: 'Finished screens for each device size, designed around the platform they will be built on.' },
      { title: 'Design system', body: 'Tokens and reusable components, so new features stay consistent with the first release.' },
      { title: 'Build or handoff', body: 'I build it myself, or hand your engineers organised files and stay available for questions.' },
    ],
    goodFit: [
      'You have an idea or an early MVP and need to decide what the first version should contain',
      'You want one person responsible for both the design and the build',
      'Your product works, but users get lost or drop out of a key flow',
    ],
    notFit: [
      'You need a large in-house design team embedded full time across several products',
      'You only need a logo or print design',
    ],
    steps: [
      { title: 'Frame the problem', body: 'We agree on the user, the goal and how you will know it worked.' },
      { title: 'Map the flows', body: 'Wireframes and flows come first, because they are cheap to change.' },
      { title: 'Design the product', body: 'High-fidelity UI and components in Figma, reviewed with you as they develop.' },
      { title: 'Ship it', body: 'I build the product or support your developers until it is live.' },
    ],
    proof: [
      { slug: 'valgo', note: 'Co-founded the company, designed ordering around how local kitchens sell food, and built the app. Live on both app stores.' },
      { slug: 'muzora', note: 'Shaped a campus music product from onboarding and discovery through to playback.' },
      { slug: 'rabi-coin', note: 'Made staking and lending approachable for first-time users. The full UI system was delivered in three weeks.' },
    ],
    faqs: [
      { question: 'What does a freelance product designer do?', answer: 'A product designer decides how a digital product should work as well as how it looks. That covers understanding users, scoping features, mapping flows, prototyping, designing the interface, and working with development until it ships.' },
      { question: 'What is the difference between a product designer and a UI/UX designer?', answer: 'The skills overlap. A UI/UX designer usually focuses on flows and screens for a defined brief. A product designer also helps decide what to build, what to leave out, and how the result is measured. If your brief is still open, start with product design.' },
      { question: 'Do you work with startups outside Nigeria?', answer: 'Yes. I am based in Lagos and work remotely with clients worldwide. Lagos is on GMT+1, which overlaps with the UK and European working day and with US East Coast mornings.' },
      { question: 'How much does it cost to hire a product designer?', answer: 'It depends on the number of flows, whether research is needed, and whether I also build the product. Send me your goals and any existing material and I will reply with a recommended scope, approach and next steps.' },
    ],
    articleSlugs: ['product-designer-startup-guide', 'mvp-product-design-lagos', 'product-engineers-vs-teams-of-ten'],
    contactOption: 'Product & UX Design',
  },
  {
    slug: 'ui-ux-designer',
    name: 'UI/UX Designer',
    serviceType: 'UI/UX design',
    heading: 'UI/UX designer for apps and websites.',
    seoTitle: 'Hire a UI/UX Designer in Lagos, Nigeria | Abiola Babatunde',
    seoDescription:
      'Freelance UI/UX designer in Lagos, Nigeria. User flows, wireframes, mobile app and website UI, and design systems in Figma, by a designer who also codes.',
    keywords: ['UI/UX designer', 'hire UI/UX designer', 'UI/UX designer in Lagos', 'UI/UX designer Nigeria', 'freelance UI designer', 'mobile app UI designer', 'Figma designer'],
    summary: 'Flows, wireframes, interface design and design systems in Figma for apps and websites.',
    answer:
      'Abiola Babatunde is a freelance UI/UX designer in Lagos, Nigeria, who designs mobile apps, web platforms and websites in Figma. He also writes production code, so the interfaces he hands over account for real data, real screen sizes and real build constraints.',
    deliverables: [
      { title: 'UX flows and wireframes', body: 'The structure of each journey, tested as simple screens before visual design starts.' },
      { title: 'Mobile app UI', body: 'iOS and Android screens with touch targets, states and navigation worked out in full.' },
      { title: 'Website and web app UI', body: 'Responsive layouts for marketing sites, dashboards and platforms.' },
      { title: 'Redesigns', body: 'A review of an existing product, followed by focused changes to the flows that cause trouble.' },
      { title: 'Design systems', body: 'Colour, type and spacing tokens with documented components that map cleanly to code.' },
      { title: 'Developer-ready files', body: 'Named layers, real content, every state drawn, and notes where behaviour is not obvious.' },
    ],
    goodFit: [
      'You know what the product does and need flows and screens people understand on first use',
      'Your developers are ready and waiting for designs they can build from',
      'Your app or website looks dated, inconsistent or hard to use on a phone',
    ],
    notFit: [
      'You are still deciding what to build: product design is the better starting point',
      'You want finished code without a design stage: see software development',
    ],
    steps: [
      { title: 'Review', body: 'I go through your brief, existing screens and the users you serve.' },
      { title: 'Wireframe', body: 'Flows and layouts in low fidelity, so we can change direction quickly.' },
      { title: 'Design', body: 'Visual direction first, then the complete set of screens and states.' },
      { title: 'Hand over', body: 'Organised Figma files and a walkthrough, or I build the interface too.' },
    ],
    proof: [
      { slug: 'muzora', note: 'A bold dark mobile UI covering onboarding, discovery, charts, profiles and now playing.' },
      { slug: 'eclat-studio-paris', note: 'An editorial website design for a luxury beauty studio, with clear routes to each service.' },
      { slug: 'dart-agro-systems', note: 'Website UI/UX that explains farming technology to both farmers and enterprise buyers.' },
    ],
    faqs: [
      { question: 'How do I hire a good UI/UX designer in Nigeria?', answer: 'Look for case studies that explain the problem and the decisions, not only finished screens. Ask to see a live product, ask how the designer handles edge cases and developer handoff, and agree on deliverables in writing before work begins.' },
      { question: 'Which tools do you use?', answer: 'Figma for flows, wireframes, interface design, prototypes and design systems. If I am building the product too, the design moves into Webflow, Shopify, Next.js or Flutter.' },
      { question: 'Can you redesign an existing app or website?', answer: 'Yes. I start by reviewing the current product and the flows that matter most, then redesign those first. You do not have to replace everything at once.' },
      { question: 'What will I receive at the end?', answer: 'Editable Figma files that include the screens, their states, the components and a clickable prototype, along with notes for your developers. If I build it as well, you also receive the working product.' },
    ],
    articleSlugs: ['hire-ui-ux-designer-nigeria', 'ui-ux-designer-vs-software-developer', 'token-first-design-systems'],
    contactOption: 'Product & UX Design',
  },
  {
    slug: 'software-developer',
    name: 'Software Developer',
    serviceType: 'Software development',
    heading: 'Freelance software developer for web products.',
    seoTitle: 'Freelance Software Developer in Lagos | Abiola Babatunde',
    seoDescription:
      'Freelance software developer in Lagos building web platforms with React, Next.js, TypeScript and Supabase. Design and development handled by one person.',
    keywords: ['freelance software developer', 'software developer Lagos', 'software developer Nigeria', 'hire Next.js developer', 'hire React developer', 'Supabase developer', 'frontend developer Lagos'],
    summary: 'Web platforms and frontends in React, Next.js and TypeScript, with Supabase behind them.',
    answer:
      'Abiola Babatunde is a freelance software developer in Lagos, Nigeria, who builds web platforms with React, Next.js, TypeScript and Supabase. He also designs the products he builds, so a founder can go from an idea to a live web app with one person.',
    deliverables: [
      { title: 'MVP development', body: 'A first version with the core journey working end to end, ready for real users.' },
      { title: 'Next.js and React frontends', body: 'Typed, responsive and accessible interfaces built from reusable components.' },
      { title: 'Accounts and memberships', body: 'Sign-up, login, roles and membership tiers using Supabase auth.' },
      { title: 'Data and APIs', body: 'Database structure in Supabase and integration with the services your product relies on.' },
      { title: 'Performance and SEO', body: 'Fast first paint, clean metadata and pages that search engines can read without running scripts.' },
      { title: 'Deployment and handover', body: 'A live deployment, the code in a repository you own, and documentation to run it.' },
    ],
    goodFit: [
      'You need a membership, community, booking or SaaS platform built for the web',
      'You have Figma designs and need a frontend that matches them',
      'You want design and engineering decisions made by the same person',
    ],
    notFit: [
      'You need native infrastructure work, embedded software or round-the-clock operations support',
      'You need a simple marketing site your team can edit: Webflow will cost less to run',
    ],
    steps: [
      { title: 'Scope', body: 'We define the core journey, the data it needs and what can wait.' },
      { title: 'Design', body: 'I design the interface, or review the designs you already have.' },
      { title: 'Build', body: 'Working software early, shared on a preview link you can try.' },
      { title: 'Launch', body: 'Testing on real devices, deployment and a documented handover.' },
    ],
    proof: [
      { slug: 'shight-running-club', note: 'A live membership platform in Next.js and Supabase, serving 200+ active runners.' },
      { slug: 'partypadi', note: 'My own events and ticketing product: a Next.js web app and a Flutter app on one Supabase backend.' },
      { slug: 'valgo', note: 'A delivery app on a Supabase backend, with Firebase sending push notifications.' },
      { slug: 'valgo-website', note: 'A live Next.js marketing site with an order calculator, an email-connected contact form and a blog.' },
    ],
    faqs: [
      { question: 'What technologies do you work with?', answer: 'React, Next.js and TypeScript on the web, Flutter for mobile apps, and Supabase or Firebase for auth, data and notifications. For content sites and stores I use Webflow and Shopify.' },
      { question: 'Can one freelance developer build an MVP?', answer: 'Often, yes. Most MVPs need one clear journey, accounts and a small amount of data. One person who designs and builds can ship that without handoffs. Products with heavy compliance, complex infrastructure or several parallel workstreams need a team.' },
      { question: 'Can you build from my existing Figma design?', answer: 'Yes. I review the file first for missing states and screen sizes, agree the gaps with you, then build from it.' },
      { question: 'Who owns the code?', answer: 'Agree this in writing with any developer before you start. I work in a repository you can access and hand over documentation, so another developer can pick the project up later.' },
    ],
    articleSlugs: ['frontend-development-startup-guide', 'nextjs-conversion-focused-saas', 'ai-product-development-startups'],
    contactOption: 'Next.js Frontend Development',
  },
  {
    slug: 'shopify-developer',
    name: 'Shopify Developer',
    serviceType: 'Shopify store design and development',
    heading: 'Freelance Shopify developer and store designer.',
    seoTitle: 'Freelance Shopify Developer in Lagos | Abiola Babatunde',
    seoDescription:
      'Hire a freelance Shopify developer who designs and builds your store: theme customisation, navigation, product pages and mobile checkout. See the live JWYN store.',
    keywords: ['freelance Shopify developer', 'hire Shopify developer', 'Shopify developer Lagos', 'Shopify developer Nigeria', 'Shopify store designer', 'Shopify expert Nigeria', 'Shopify theme customisation'],
    summary: 'Stores designed around how customers shop, built on a theme your team can edit.',
    answer:
      'Abiola Babatunde is a freelance Shopify developer and designer in Lagos, Nigeria, who designs, builds and redesigns Shopify stores for brands worldwide. His live work includes Just What You Need (JWYN), a Lagos retailer selling in naira with nationwide delivery, built on a customised Dawn theme.',
    deliverables: [
      { title: 'New store setup', body: 'Theme, collections, products, navigation, policies and domain, ready to take orders.' },
      { title: 'Custom store design', body: 'A store that looks like your brand, designed for the phone screens most shoppers use.' },
      { title: 'Theme customisation', body: 'Custom sections your team can edit in the Shopify theme editor without touching code.' },
      { title: 'Product and collection pages', body: 'Clear answers on price, delivery, payment and returns at the point where shoppers hesitate.' },
      { title: 'Store redesign', body: 'A review of the current store, then changes to the pages that lose the most shoppers.' },
      { title: 'Search foundations', body: 'Page titles, collection structure, image sizes and a blog, so products can be found on Google.' },
    ],
    goodFit: [
      'You are launching an online store and want it designed as well as set up',
      'Your store gets visits but looks generic or is hard to shop on a phone',
      'You sell to Nigerian customers and need naira pricing with clear payment and delivery information',
    ],
    notFit: [
      'You need a multi-vendor marketplace: that is usually a custom build',
      'You want dropshipping product research or ad management',
    ],
    steps: [
      { title: 'Learn the catalogue', body: 'What you sell, who buys it, and what stops them from ordering.' },
      { title: 'Design the store', body: 'Navigation, homepage, collection and product pages.' },
      { title: 'Build the theme', body: 'A customised Shopify theme with sections your team can reuse.' },
      { title: 'Test and launch', body: 'Orders, payments and delivery options checked on real phones before you open.' },
    ],
    proof: [
      { slug: 'just-what-you-need', note: 'A live naira store with need-based navigation across 9+ categories, and payment, delivery and returns answered on the homepage.' },
    ],
    faqs: [
      { question: 'What does a Shopify developer do?', answer: 'A Shopify developer sets up the store, customises or builds the theme, structures products and collections, connects apps and payment methods, and tests checkout. I also design the store, so you do not need a separate designer.' },
      { question: 'Can a Shopify store sell in naira?', answer: 'Yes. JWYN, a store I designed and built for a Lagos retailer, sells in naira and offers card, transfer and USSD payment with nationwide delivery.' },
      { question: 'Do I need a custom theme?', answer: 'Usually not. A well-customised free theme such as Dawn is quick, easier to maintain and flexible enough for most brands. I used a customised Dawn theme for JWYN.' },
      { question: 'How much does a Shopify store cost?', answer: `I design and build Shopify stores ${priceRange('shopify')}, depending on complexity. The price depends on the number of unique page designs, custom sections, products to load and integrations. Shopify also charges its own monthly fee.` },
      { question: 'Can you redesign my existing Shopify store?', answer: 'Yes. I can work on a copy of your theme so the live store keeps selling while the changes are made, then publish once you approve them.' },
    ],
    articleSlugs: ['hire-shopify-developer'],
    contactOption: 'Shopify Store Design & Development',
    pricing: 'shopify',
  },
  {
    slug: 'webflow-developer',
    name: 'Webflow Developer',
    serviceType: 'Webflow design and development',
    heading: 'Freelance Webflow developer, Figma to live site.',
    seoTitle: 'Freelance Webflow Developer in Nigeria | Abiola Babatunde',
    seoDescription:
      'Hire a freelance Webflow developer for Figma to Webflow builds, CMS setup, interactions and SEO-ready structure. Based in Lagos, working remotely worldwide.',
    keywords: ['freelance Webflow developer', 'hire Webflow developer', 'Webflow developer Nigeria', 'Webflow developer Lagos', 'Figma to Webflow', 'Webflow designer', 'Webflow CMS developer'],
    summary: 'Figma to Webflow builds with a CMS your marketing team can run without a developer.',
    answer:
      'Abiola Babatunde is a freelance Webflow developer and designer based in Lagos, Nigeria. He turns Figma designs into responsive Webflow sites with a structured CMS, interactions and SEO-ready pages, so a marketing team can publish without calling a developer. His live Webflow work includes Svengali Designs, a Lagos furniture maker.',
    deliverables: [
      { title: 'Figma to Webflow', body: 'Your design built accurately across breakpoints, with consistent class names and reusable components.' },
      { title: 'Design and build', body: 'No design yet? I design the site in Figma and then build it in Webflow.' },
      { title: 'CMS structure', body: 'Collections for blogs, case studies, team or jobs, planned around how your team publishes.' },
      { title: 'Interactions', body: 'Motion that helps people read the page and respects reduced-motion settings.' },
      { title: 'SEO setup', body: 'Titles, descriptions, headings, redirects, alt text, sitemap and structured data.' },
      { title: 'Team handover', body: 'A walkthrough and written notes for editing pages and publishing content.' },
    ],
    goodFit: [
      'You have a finished Figma file and need it built properly',
      'Your marketing team waits on developers for every content change',
      'You are moving a company site from WordPress or an older builder',
    ],
    notFit: [
      'You need user accounts, dashboards or complex logic: see software development',
      'You are selling a large product catalogue: Shopify is a better fit',
    ],
    steps: [
      { title: 'Audit the design', body: 'I check the Figma file for missing breakpoints, states and content.' },
      { title: 'Plan the CMS', body: 'Collections and fields agreed before any page is built.' },
      { title: 'Build', body: 'Components first, then pages, shared on a staging link.' },
      { title: 'Launch', body: 'Forms, redirects, speed and metadata checked, then your team is trained.' },
    ],
    proof: [
      { slug: 'svengali-designs', note: 'A live Webflow site for a Lagos furniture maker, with a CMS catalogue of 14 categories. Built with Sceptre Graphics.' },
      { slug: 'eclat-studio-paris', note: 'Website design in Figma: photography-led layouts with clear service discovery.' },
    ],
    faqs: [
      { question: 'How do I hire a Webflow developer?', answer: 'Open their live sites on your phone, ask how they name classes and structure CMS collections, and ask what your team will be able to edit after launch. Agree on pages, breakpoints, CMS collections and handover before the build starts.' },
      { question: 'Can you convert my Figma design to Webflow?', answer: 'Yes. Share the Figma link and I will check it for missing breakpoints, states and content, then tell you what the build involves.' },
      { question: 'How much does a Webflow website cost?', answer: `I charge ${priceRange('website')} to design and build a Webflow site, depending on the number of page designs, CMS collections and integrations. Webflow charges separately for hosting.` },
      { question: 'Is Webflow better than WordPress?', answer: 'Webflow suits marketing sites that need custom design and little maintenance, because hosting and security are included. WordPress suits sites that depend on particular plugins or need to be self-hosted.' },
      { question: 'Is Webflow good for SEO?', answer: 'Yes, if it is built carefully. Webflow gives control over titles, descriptions, headings, redirects, alt text and the sitemap. Ranking still depends on useful content and links from other sites.' },
    ],
    articleSlugs: ['hire-webflow-developer', 'figma-to-webflow-handoff', 'wordpress-vs-webflow-small-business'],
    contactOption: 'Webflow Design & Development',
    pricing: 'website',
  },
  {
    slug: 'mobile-app-developer',
    name: 'Mobile App Developer',
    serviceType: 'Mobile app design and development',
    heading: 'Flutter mobile app developer who also designs.',
    seoTitle: 'Mobile App Developer in Lagos (Flutter) | Abiola Babatunde',
    seoDescription:
      'Freelance Flutter developer in Lagos who designs and builds iOS and Android apps from one codebase. See ValGo, a delivery app, and Aṣá Ọ̀rọ̀, a Yoruba word game.',
    keywords: ['mobile app developer Lagos', 'Flutter developer Nigeria', 'hire Flutter developer', 'freelance mobile app developer', 'app developer in Lagos', 'iOS and Android app developer'],
    summary: 'iOS and Android apps designed in Figma and built in Flutter from one codebase.',
    answer:
      'Abiola Babatunde is a freelance mobile app developer in Lagos, Nigeria, who designs apps in Figma and builds them in Flutter for iOS and Android from one codebase. He is co-founder and CTO of ValGo, a delivery app live on the App Store and Google Play, and also built PartyPadi, a campus events app on the App Store.',
    deliverables: [
      { title: 'App UX and UI', body: 'Every screen and state designed in Figma before development begins.' },
      { title: 'Flutter development', body: 'One codebase for iOS and Android, with consistent behaviour on both.' },
      { title: 'Backend and data', body: 'Accounts, data and storage on Supabase or Firebase.' },
      { title: 'Notifications', body: 'Push notifications for the moments users care about, such as an order update.' },
      { title: 'Unreliable networks', body: 'Loading, retry and offline states designed for how people really use their phones.' },
      { title: 'Testing on real devices', body: 'Checks on real iOS and Android phones across screen sizes.' },
    ],
    goodFit: [
      'You need an iOS and Android app without paying for two separate builds',
      'You are validating an app idea and want design and code from one person',
      'Your app is built around ordering, learning, community or content',
    ],
    notFit: [
      'Your app relies on deep platform features such as advanced AR: native development may suit it better',
      'A responsive website would solve the problem: that is quicker to launch and easier to update',
    ],
    steps: [
      { title: 'Define the core loop', body: 'The one thing users must be able to do in the first version.' },
      { title: 'Prototype', body: 'A clickable Figma prototype you can try on your own phone.' },
      { title: 'Build in Flutter', body: 'Working builds shared as features are completed.' },
      { title: 'Test and release', body: 'Device testing, fixes and preparation for the app stores.' },
    ],
    proof: [
      { slug: 'valgo', note: 'Live on the App Store and Google Play: a delivery app with a meal builder, order tracking and a verified delivery code.' },
      { slug: 'partypadi', note: 'Live on the App Store: a campus events app with group planning, ticketing and door check-in.' },
      { slug: 'asa-oro', note: 'A Yoruba word game with progressive levels, daily puzzles and offline-ready play.' },
    ],
    faqs: [
      { question: 'Why use Flutter for a mobile app?', answer: 'Flutter lets one codebase run on iOS and Android, so there is one app to build, test and maintain. It suits most customer-facing apps. Apps that depend on the newest platform-specific features can be better off native.' },
      { question: 'How much does it cost to build an app in Nigeria?', answer: `I charge about ${priceRange('app')} to design and build an app for iOS and Android. The price depends on user types, payments, live features such as tracking, and the backend. Products made of several connected apps, such as customer, vendor and rider apps, are quoted separately.` },
      { question: 'Do you design the app as well as build it?', answer: 'Yes. I designed ValGo and Aṣá Ọ̀rọ̀ in Figma and built both in Flutter. I can also build from designs you already have.' },
      { question: 'Do I need an app or a website?', answer: 'Choose an app if people will use it often or need notifications, offline access or device features. Choose a website if people will find you through search or visit occasionally.' },
    ],
    articleSlugs: ['mobile-app-cost-nigeria', 'top-mobile-app-developers-lagos', 'flutter-mobile-app-mvp', 'asa-oro-yoruba-word-game-flutter-case-study'],
    contactOption: 'Flutter Mobile Apps',
    pricing: 'app',
  },
  {
    slug: 'website-designer',
    name: 'Website Designer',
    serviceType: 'Website design',
    heading: 'Website designer for growing businesses.',
    seoTitle: 'Website Designer in Lagos, Nigeria | Abiola Babatunde',
    seoDescription:
      'Website designer in Lagos, Nigeria, for businesses that need enquiries, bookings or sales. Custom design in Figma, then built in Webflow, Shopify or Next.js.',
    keywords: ['website designer in Lagos', 'website designer Nigeria', 'web designer Lagos', 'hire website designer', 'business website design', 'freelance web designer'],
    summary: 'Business websites designed to explain what you do and bring in enquiries.',
    answer:
      'Abiola Babatunde is a freelance website designer in Lagos, Nigeria, who designs business websites in Figma and builds them in Webflow, Shopify or Next.js. He helps you choose the platform based on who will update the site and what it needs to do.',
    deliverables: [
      { title: 'Site structure', body: 'The pages you need, what each one must achieve, and how visitors move between them.' },
      { title: 'Custom design', body: 'A design made for your brand and content, not a template with the logo swapped.' },
      { title: 'Mobile layouts', body: 'Every page designed for phones as carefully as for desktop.' },
      { title: 'Platform choice', body: 'A plain recommendation between Webflow, Shopify and custom code, with the running costs explained.' },
      { title: 'Enquiry paths', body: 'Forms, WhatsApp, calls and bookings placed where visitors are ready to use them.' },
      { title: 'Launch and SEO basics', body: 'Titles, descriptions, speed, redirects and search console set up before launch.' },
    ],
    goodFit: [
      'Your business depends on referrals and needs a site that holds up when people look you up',
      'Your current website is slow, dated or difficult to update',
      'You want design and development from one person',
    ],
    notFit: [
      'You need a one-page site as cheaply as possible: a template builder will do the job',
      'You need a web application with user accounts: see software development',
    ],
    steps: [
      { title: 'Understand the business', body: 'What you sell, who buys, and what a visitor should do next.' },
      { title: 'Plan the pages', body: 'Structure and key messages before any visual design.' },
      { title: 'Design', body: 'Homepage direction first, then the rest of the site.' },
      { title: 'Build and launch', body: 'Development, testing on phones, and a handover for your team.' },
    ],
    proof: [
      { slug: 'valgo-website', note: 'A live landing page and marketing site in Next.js, with separate pages for customers, vendors and riders.' },
      { slug: 'eclat-studio-paris', note: 'A luxury beauty studio site built around services, studio story and booking.' },
      { slug: 'dart-agro-systems', note: 'A premium AgriTech site with product showcases and lead-generation paths.' },
      { slug: 'svengali-designs', note: 'A live Webflow site for a Lagos furniture maker, built with Sceptre Graphics.' },
      { slug: 'just-what-you-need', note: 'A live retail website on Shopify for a Lagos business.' },
    ],
    faqs: [
      { question: 'How do I choose a website designer in Lagos?', answer: 'Visit their live work on your phone, check that it loads quickly, and ask who will write the content, who owns the domain and how you will update the site. Get the page list, timeline and support period in writing.' },
      { question: 'Which platform should my business website use?', answer: 'Webflow suits most marketing sites. Shopify suits stores. Next.js suits sites with custom features or user accounts. I recommend one after hearing who will maintain the site.' },
      { question: 'How much does a business website cost?', answer: `I charge ${priceRange('website')} to design and build a business website. The price depends on the number of unique page designs, whether content is ready, the CMS, online payments and integrations.` },
      { question: 'Will my website show up on Google?', answer: 'I set up the technical foundations so Google can read and index the site. Where you rank depends on competition, useful content, reviews and links from other sites, and nobody can honestly guarantee a position.' },
    ],
    articleSlugs: ['website-cost-nigeria', 'website-designer-vs-product-engineer', 'wordpress-developer-nigeria-guide', 'wordpress-vs-webflow-small-business'],
    contactOption: 'Webflow Design & Development',
    pricing: 'website',
  },
]

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug)
}

/** The service an article supports, so every guide leads to the page that offers the work. */
export function servicePageForArticle(articleSlug: string): ServicePage | undefined {
  return servicePages.find((page) => page.articleSlugs.includes(articleSlug))
}

/** Services a case study is evidence for. */
export function servicePagesForProject(projectSlug: string): ServicePage[] {
  return servicePages.filter((page) => page.proof.some((item) => item.slug === projectSlug))
}
