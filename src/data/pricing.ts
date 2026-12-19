/** Published prices, supplied by the owner. Change them here only: pages, FAQs, guides and structured data read from this file. */

export interface PricePackage {
  id: 'website' | 'shopify' | 'app'
  name: string
  min: number
  /** Omitted when only a starting price is published. */
  max?: number
  /** What moves a project from the lower to the higher figure. */
  factors: string
  included: { title: string; body: string }[]
}

const FIXES = { title: '30 days of fixes after launch', body: 'If something I built breaks in the first 30 days, I fix it at no extra cost.' }

export const packages: PricePackage[] = [
  {
    id: 'website',
    name: 'Website',
    min: 1000,
    max: 1500,
    factors: 'Number of unique page designs, CMS content, online payments and integrations.',
    included: [
      { title: 'Ready for Google and AI search', body: 'Page titles, structured data, a sitemap and an llms.txt file, so search engines and AI assistants can read what you offer.' },
      { title: 'WhatsApp and enquiry form', body: 'Connected and tested, so visitors can reach you the way they prefer.' },
      { title: 'Analytics in your name', body: 'Google Analytics and Search Console set up on accounts you own.' },
      { title: 'Editing walkthrough', body: 'A recorded walkthrough and written notes for updating the site yourself.' },
      FIXES,
    ],
  },
  {
    id: 'shopify',
    name: 'Shopify store',
    min: 800,
    factors: 'Number of unique page designs, custom sections, products to load and integrations.',
    included: [
      { title: 'Ready for Google and AI search', body: 'Page titles, collection structure and product details that search engines and AI assistants can read.' },
      { title: 'Payment and delivery setup', body: 'Payment methods, delivery options and policies set up, with test orders before you open.' },
      { title: 'Sections you can edit', body: 'Change the homepage, banners and products in Shopify without touching code.' },
      { title: 'Editing walkthrough', body: 'A recorded walkthrough and written notes for running the store yourself.' },
      FIXES,
    ],
  },
  {
    id: 'app',
    name: 'Mobile app',
    min: 1500,
    max: 3000,
    factors: 'Number of screens and user types, payments, live features such as tracking, and the backend.',
    included: [
      { title: 'Clickable prototype first', body: 'Try the app on your own phone in Figma before development starts.' },
      { title: 'iOS and Android together', body: 'One Flutter codebase for both, so you do not pay for two builds.' },
      { title: 'App store preparation', body: 'Store listing text, screenshots and the submission builds.' },
      { title: 'Code you can access', body: 'The project in a repository you can open, with notes for the next developer.' },
      FIXES,
    ],
  },
]

/** Optional extras, quoted with the project. */
export const addOns: { title: string; body: string }[] = [
  { title: 'Launch graphics', body: 'Social posts and flyers that match the product. Graphic design is where I started.' },
  { title: 'Signature animation', body: 'A scroll or hero animation people remember, like the one on this homepage.' },
  { title: 'AI features', body: 'An assistant, smart search or automated content built into your product.' },
  { title: 'Admin dashboard', body: 'One place for your team to manage orders, users and content.' },
  { title: 'Copywriting', body: 'Page copy written for your customers and the searches they make.' },
  { title: 'Monthly care', body: 'Updates, checks and small improvements after the first 30 days.' },
]

export function formatUsd(amount: number) {
  return `$${amount.toLocaleString('en-US')}`
}

/** "$1,000 to $1,500", or "from $800" when there is no upper figure. */
export function priceRange(id: PricePackage['id']) {
  const { min, max } = getPackage(id)
  return max ? `${formatUsd(min)} to ${formatUsd(max)}` : `from ${formatUsd(min)}`
}

export function getPackage(id: PricePackage['id']): PricePackage {
  return packages.find((item) => item.id === id)!
}
