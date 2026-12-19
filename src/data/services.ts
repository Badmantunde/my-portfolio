export interface Service {
  title: string
  description: string
  /** Slug of the matching page in service-pages.ts. */
  page: string
}

export const services: Service[] = [
  {
    title: 'Product & UX Design',
    page: 'product-designer',
    description:
      'Discovery, user flows, wireframes, prototypes, and high-fidelity UI in Figma. I help founders shape an MVP and design products people understand on first use.',
  },
  {
    title: 'Design Systems',
    page: 'ui-ux-designer',
    description:
      'Token-based components and style guides that hold up in code, so your product stays consistent as new screens and features ship.',
  },
  {
    title: 'Webflow Design & Development',
    page: 'webflow-developer',
    description:
      'Figma to Webflow builds with CMS setup, interactions, and SEO-ready structure, so your team can update content without a developer.',
  },
  {
    title: 'Shopify Store Design & Development',
    page: 'shopify-developer',
    description:
      'Shopify stores designed around how your customers shop: need-based navigation, trust signals, and quick mobile checkout, like the JWYN store in Lagos.',
  },
  {
    title: 'Next.js Frontend Development',
    page: 'software-developer',
    description:
      'Production frontends in React, Next.js, and TypeScript, with Supabase for auth and data when needed, like the Shight Running Club membership platform.',
  },
  {
    title: 'Flutter Mobile Apps',
    page: 'mobile-app-developer',
    description:
      'Mobile apps designed in Figma and built in Flutter for iOS and Android from one codebase, like the Aṣá Ọ̀rọ̀ Yoruba word game.',
  },
]
