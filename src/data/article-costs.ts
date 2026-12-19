import type { Article } from './article-types'
import { priceRange } from './pricing'

const website = priceRange('website')
const shopify = priceRange('shopify')
const app = priceRange('app')

/** Cost guides. Every price quoted is the owner's own, from pricing.ts. */
export const costArticles: Article[] = [
  {
    slug: 'website-cost-nigeria',
    category: 'Pricing',
    title: 'How much does a website cost in Nigeria? (with real prices)',
    seoTitle: 'How Much Does a Website Cost in Nigeria? Real Prices',
    date: 'Dec 2026',
    readTime: '5 min',
    excerpt: `I charge ${website} to design and build a business website, and Shopify stores start ${shopify}. See what is included and what moves the price.`,
    keywords: ['website cost Nigeria', 'how much does a website cost in Nigeria', 'website design price Lagos', 'cost of building a website', 'Shopify store cost Nigeria'],
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          `I charge ${website} to design and build a business website, depending on how complex it is. Shopify stores start ${shopify}. Both cover custom design, development, search setup and 30 days of fixes after launch.`,
          'Other designers in Nigeria charge both less and more. Template sites cost less because little is designed for you. Agencies usually cost more because you are paying for a larger team. Compare what is included before you compare the totals.',
        ],
      },
      {
        heading: 'What moves the price',
        paragraphs: ['Two websites with the same number of pages can need very different amounts of work. These are the things I look at when I quote.'],
        listItems: [
          'Unique page designs: ten pages sharing two layouts take less work than five pages that each look different',
          'Content: a site with copy and photos ready moves faster than one still waiting for both',
          'CMS: a blog, project list or product catalogue has to be planned so your team can update it',
          'Payments: a store needs products, delivery options, policies and test orders',
          'Integrations: bookings, email tools and other software each add setup and testing',
        ],
      },
      {
        heading: 'What sits at each end of the range',
        paragraphs: [
          'Towards the lower figure: a focused company site with a few page layouts, an enquiry form, WhatsApp and content you already have.',
          'Towards the higher figure: a larger site with several CMS collections, custom sections and animation.',
          `Shopify stores start ${shopify} because Shopify already provides the checkout, product management and hosting. The price rises with custom sections, page designs, a large catalogue and integrations. Web platforms with user accounts and memberships are software projects, so I quote those separately.`,
        ],
      },
      {
        heading: 'Costs that are not in the build price',
        paragraphs: ['Every website has running costs, whoever builds it. Ask for these in writing before you agree to anything.'],
        listItems: [
          'Domain name, renewed every year and registered in your name',
          'Hosting or the monthly Webflow or Shopify plan',
          'Payment provider fees on each sale',
          'Paid themes, apps, fonts or stock photos, if you choose them',
          'Business email',
        ],
      },
      {
        heading: 'How to compare two quotes',
        paragraphs: ['Send both designers the same page list and ask the same questions. The answers tell you more than the price.'],
        listItems: [
          'Is the design made for my business, or is it a template?',
          'Who owns the domain, the accounts and the finished site?',
          'Can I update the content myself?',
          'What happens if something breaks in the first month?',
          'Can I visit three live sites you worked on?',
        ],
      },
    ],
    cta: {
      heading: 'Want a price for your website?',
      paragraphs: ['Send me your page list, two or three sites you like and your launch date. I will reply with a recommended scope and a price.'],
      links: [
        { text: 'Get a quote', href: '/contact?service=website-designer' },
        { text: 'See pricing and add-ons', href: '/services#pricing' },
      ],
    },
    relatedProjectSlug: 'svengali-designs',
  },
  {
    slug: 'mobile-app-cost-nigeria',
    category: 'Pricing',
    title: 'How much does it cost to build a mobile app in Nigeria?',
    seoTitle: 'Cost to Build a Mobile App in Nigeria: Real Prices',
    date: 'Dec 2026',
    readTime: '5 min',
    excerpt: `I charge about ${app} to design and build a mobile app for iOS and Android. Here is what decides the price, and how to keep a first version affordable.`,
    keywords: ['mobile app cost Nigeria', 'cost to build an app in Nigeria', 'app development cost Lagos', 'how much to build an app', 'Flutter app cost'],
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          `I charge about ${app} to design a mobile app in Figma and build it in Flutter for iOS and Android. A simple app with one type of user sits near the lower figure. Payments, live features and a larger backend move it up.`,
          'Products made of several connected apps, such as separate customer, vendor and rider apps, go beyond that range and are quoted separately.',
        ],
      },
      {
        heading: 'What decides the price',
        paragraphs: ['Screens matter less than people expect. What happens behind them matters more.'],
        listItems: [
          'User types: a customer app is one product, and adding vendors or riders means more products that have to work together',
          'Accounts and data: sign-up, profiles, history and anything that must be stored safely',
          'Payments: checkout, failed payments, refunds and receipts',
          'Live features: order tracking, chat and notifications',
          'Offline use: what the app does when the network drops',
          'Admin tools: how your team manages content, users or orders',
        ],
      },
      {
        heading: 'Why one codebase costs less',
        paragraphs: ['Building separately for iPhone and Android means two builds to write, test and maintain. Flutter runs on both from one codebase, which is why I use it for most first versions.'],
      },
      {
        heading: 'What ValGo taught me about budgets',
        paragraphs: [
          'I am the co-founder and CTO of ValGo, a delivery app that launched at Olabisi Onabanjo University in Ago Iwoye and passed 100 orders in its first two months. The hardest part was not the technology. It was helping busy food vendors start using it.',
          'So keep part of your budget for after launch. You will learn the most important things when real people use the app, and you want money left to act on them.',
        ],
      },
      {
        heading: 'Costs that are not in the build price',
        paragraphs: ['Plan for these from the start.'],
        listItems: [
          'An Apple Developer account, which is billed every year',
          'A Google Play developer account, which is a one-time fee',
          'Backend hosting, which grows with your users',
          'Payment, SMS and map services, usually charged per use',
          'Updates after launch, as phones and operating systems change',
        ],
      },
      {
        heading: 'How to keep the first version affordable',
        paragraphs: ['Choose the one thing a user must be able to finish, and build that well. Test a clickable prototype with a few people before development. Leave out anything you could do by hand for your first fifty customers.'],
      },
    ],
    cta: {
      heading: 'Have an app in mind?',
      paragraphs: ['Describe the one thing users should be able to do in the first version. I will reply with a recommended scope and a price.'],
      links: [
        { text: 'Get a quote', href: '/contact?service=mobile-app-developer' },
        { text: 'See pricing and add-ons', href: '/services#pricing' },
      ],
    },
    relatedProjectSlug: 'valgo',
  },
]
