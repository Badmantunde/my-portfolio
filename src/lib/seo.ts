import { articles, getArticle, getArticleOgImage } from '../data/articles'
import { experiments } from '../data/blueprint'
import { contact } from '../data/contact'
import { faqs, type FAQ } from '../data/faqs'
import { getPackage } from '../data/pricing'
import { valgoArticle } from '../data/proof'
import { getServicePage, servicePages, servicePagesUpdated } from '../data/service-pages'
import { getWorkProject, workProjects } from '../data/work'
import { defaultDescription, postalAddress, site, siteUrl } from '../data/site'

export interface PageSeo {
  title: string
  description: string
  path: string
  keywords?: string[]
  type?: 'website' | 'article'
  noIndex?: boolean
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
}

/** Shared by the prerendered tag and the client update, so navigation replaces the data instead of adding a copy. */
export const JSON_LD_ID = 'portfolio-json-ld'

const baseKeywords = [...site.keywords]

/** Every route to prerender: indexable pages plus noindex ones (e.g. 404, empty experiments). */
export function prerenderPaths(): string[] {
  return [
    ...Object.keys(staticPages),
    ...servicePages.map((page) => `/services/${page.slug}`),
    ...workProjects.map((project) => `/work/${project.slug}`),
    ...articles.map((article) => `/writing/${article.slug}`),
  ]
}

function pageSeo(
  title: string,
  description: string,
  path: string,
  keywords: string[] = baseKeywords,
  type: 'website' | 'article' = 'website',
  image?: Pick<PageSeo, 'image' | 'imageAlt' | 'imageWidth' | 'imageHeight'>
): PageSeo {
  return {
    title,
    description,
    path,
    keywords,
    type,
    image: image?.image ?? site.ogImage,
    imageAlt: image?.imageAlt ?? site.ogImageAlt,
    // A custom image without known dimensions must not inherit the default OG image's size.
    imageWidth: image?.image ? image.imageWidth : site.ogImageWidth,
    imageHeight: image?.image ? image.imageHeight : site.ogImageHeight,
  }
}

const staticPages: Record<string, PageSeo> = {
  '/': pageSeo(site.title, defaultDescription, '/', [
    'Abiola Babatunde',
    'product designer',
    'freelance product designer',
    'product designer who codes',
    'Figma to Webflow',
    'freelance Shopify developer',
    'product designer Lagos',
  ]),
  '/work': pageSeo(
    'Product Design Case Studies | Abiola Babatunde',
    'Product design case studies with live builds: the ValGo food delivery app in Flutter, a Next.js membership platform, a Shopify store, and a Yoruba word game in Flutter.',
    '/work',
    [
      'product design case studies',
      'Figma to Webflow case study',
      'Shopify store case study',
      'Flutter app case study',
      'food delivery app design',
    ]
  ),
  '/services': pageSeo(
    'Design and Development Services | Abiola Babatunde',
    'Hire a product designer, UI/UX designer, software developer, Shopify developer, Webflow developer or Flutter app developer. One person in Lagos, working worldwide.',
    '/services',
    servicePages.map((page) => page.name.toLowerCase())
  ),
  '/about': pageSeo(
    'About Abiola Babatunde | Designer, Developer, ValGo CTO',
    'Abiola Babatunde is a product designer and developer in Lagos and co-founder and CTO of ValGo. How he went from CorelDRAW flyers to building live products.',
    '/about',
    ['Abiola Babatunde', 'Abiola Babatunde ValGo', 'product designer Lagos']
  ),
  '/process': pageSeo(
    'How I Design and Build Products | Abiola Babatunde',
    'My product design process from discovery and Figma to shipped code in Webflow, Shopify, Next.js and Flutter.',
    '/process',
    ['product design process', 'design to development workflow']
  ),
  '/writing': pageSeo(
    'Writing on Product Design and Building | Abiola Babatunde',
    'Notes on product design decisions, design-to-code trade-offs, and hiring Webflow and Shopify developers, drawn from client work.',
    '/writing',
    ['product design blog', 'hire Webflow developer', 'hire Shopify developer']
  ),
  '/contact': pageSeo(
    'Start a Project | Contact Abiola Babatunde, Product Designer',
    'Need a product designer who can also build it? Tell me about your product, website or Shopify store. Email, WhatsApp, or the project form.',
    '/contact',
    ['hire product designer', 'freelance product designer', 'hire Webflow developer', 'hire Shopify developer']
  ),
  '/experiments': {
    ...pageSeo(
      'Experiments | Abiola Babatunde',
      'Creative coding, interaction experiments, prototypes and visual explorations by Abiola Babatunde.',
      '/experiments'
    ),
    // Kept out of the index until the first experiments are published.
    noIndex: experiments.length === 0,
  },
  '/404': {
    ...pageSeo('Page not found | Abiola Babatunde', defaultDescription, '/404', baseKeywords),
    noIndex: true,
  },
}

export function getSeoForPath(pathname: string): PageSeo {
  if (staticPages[pathname]) return staticPages[pathname]

  const servicePage = getServicePage(pathname.match(/^\/services\/([^/]+)$/)?.[1] ?? '')
  if (servicePage) {
    return pageSeo(servicePage.seoTitle, servicePage.seoDescription, pathname, servicePage.keywords)
  }

  const workMatch = pathname.match(/^\/work\/([^/]+)$/)
  if (workMatch) {
    const project = getWorkProject(workMatch[1])
    if (project) {
      return pageSeo(
        project.seoTitle ?? `${project.title}: ${project.category} | Abiola Babatunde`,
        project.seoDescription ?? project.summary,
        pathname,
        [...project.tags.map((t) => t.toLowerCase()), 'product design case study'],
        'website',
        {
          image: project.ogImage?.src ?? project.image,
          imageAlt: `${project.title}: ${project.category}, a case study by Abiola Babatunde`,
          imageWidth: project.ogImage?.width,
          imageHeight: project.ogImage?.height,
        }
      )
    }

    return {
      ...pageSeo('Case study not found | Abiola Babatunde', defaultDescription, pathname, baseKeywords),
      noIndex: true,
    }
  }

  const articleMatch = pathname.match(/^\/writing\/([^/]+)$/)
  if (articleMatch) {
    const article = getArticle(articleMatch[1])
    if (article) {
      const cover = getArticleOgImage(article)
      return {
        title: article.seoTitle ?? `${article.title} | Abiola Babatunde`,
        description: article.excerpt,
        path: pathname,
        keywords: article.keywords ?? [
          article.category.toLowerCase(),
          'product design',
          'software development',
        ],
        type: 'article',
        image: cover?.src ?? site.ogImage,
        imageAlt: cover?.alt ?? site.ogImageAlt,
        imageWidth: cover ? cover.width : site.ogImageWidth,
        imageHeight: cover ? cover.height : site.ogImageHeight,
      }
    }

    return {
      ...pageSeo(
        'Article not found | Abiola Babatunde',
        defaultDescription,
        pathname,
        baseKeywords
      ),
      noIndex: true,
    }
  }

  return { ...staticPages['/404'], path: pathname }
}

export function absoluteUrl(path: string) {
  if (path === '/') return `${siteUrl}/`
  return `${siteUrl}${path}`
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function buildSeoHeadHtml(seo: PageSeo) {
  const url = absoluteUrl(seo.path)
  const image = absoluteAsset(seo.image ?? site.ogImage)
  const imageAlt = seo.imageAlt ?? site.ogImageAlt
  const keywords = (seo.keywords ?? site.keywords).join(', ')
  const robots = seo.noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'
  const ogType = seo.type === 'article' ? 'article' : 'website'
  const jsonLd = JSON.stringify(buildJsonLd(seo)).replace(/</g, '\\u003c')

  return `    <title>${escapeHtml(seo.title)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <meta name="keywords" content="${escapeHtml(keywords)}" />
    <meta name="author" content="${escapeHtml(site.name)}" />
    <meta name="robots" content="${robots}" />
    <meta name="googlebot" content="${robots}" />
    <meta name="geo.region" content="NG-LA" />
    <meta name="geo.placename" content="Lagos" />

    <link rel="canonical" href="${url}" />
    <link rel="alternate" type="text/markdown" href="${absoluteUrl('/llms.txt')}" title="LLM site summary" />

    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="${escapeHtml(site.name)}" />
    <meta property="og:locale" content="${site.locale}" />
    <meta property="og:title" content="${escapeHtml(seo.title)}" />
    <meta property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:url" content="${url}" />
    ${
      seo.type === 'article'
        ? `<meta property="og:article:author" content="${escapeHtml(site.name)}" />\n    `
        : ''
    }<meta property="og:image" content="${image}" />
    <meta property="og:image:secure_url" content="${image}" />
    ${seo.imageWidth ? `<meta property="og:image:width" content="${seo.imageWidth}" />\n    ` : ''}${
      seo.imageHeight ? `<meta property="og:image:height" content="${seo.imageHeight}" />\n    ` : ''
    }    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:creator" content="${site.twitterHandle}" />
    <meta name="twitter:title" content="${escapeHtml(seo.title)}" />
    <meta name="twitter:description" content="${escapeHtml(seo.description)}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />

    <script type="application/ld+json" id="${JSON_LD_ID}">${jsonLd}</script>`
}

export function absoluteAsset(path: string) {
  if (/^https?:\/\//.test(path)) return path
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

/** "Jun 2026" -> "2026-06" (ISO 8601 month precision, valid for schema.org dates) */
export function isoMonth(value: string): string | undefined {
  return parseContentDate(value)?.slice(0, 7)
}

function faqJsonLd(items: FAQ[], path: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    isPartOf: { '@id': `${absoluteUrl(path)}#webpage` },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

const sectionNames: Record<string, string> = { services: 'Services', work: 'Work', writing: 'Writing' }

/** Home > section > page, for pages nested under a section. */
function breadcrumbJsonLd(path: string) {
  const [, section, slug] = path.split('/')
  const name = getServicePage(slug)?.name ?? getWorkProject(slug)?.title ?? getArticle(slug)?.title
  if (!slug || !name || !sectionNames[section]) return undefined
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'Home', path: '/' },
      { name: sectionNames[section], path: `/${section}` },
      { name, path },
    ].map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, name: crumb.name, item: absoluteUrl(crumb.path) })),
  }
}

export function buildJsonLd(seo: PageSeo) {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${absoluteUrl('/')}#website`,
      url: absoluteUrl('/'),
      name: site.name,
      description: defaultDescription,
      inLanguage: site.language,
      publisher: { '@id': `${absoluteUrl('/')}#person` },
    },
    {
      '@type': 'Person',
      '@id': `${absoluteUrl('/')}#person`,
      name: site.name,
      url: absoluteUrl('/'),
      image: absoluteAsset(site.headshot),
      email: site.email,
      jobTitle: ['Product Designer', 'Chief Technology Officer', 'UI/UX Designer', 'Software Developer', 'Shopify Developer', 'Webflow Developer', 'Mobile App Developer'],
      description: defaultDescription,
      knowsAbout: [
        'Product Design',
        'UI/UX Design',
        'Figma',
        'Webflow',
        'Shopify',
        'Next.js',
        'Flutter',
        'Design Systems',
      ],
      address: { ...postalAddress },
      worksFor: {
        '@type': 'Organization',
        // The id ValGo's own site uses, so both sites describe the same company and person.
        '@id': 'https://www.usevalgo.com/#organization',
        name: 'ValGo',
        url: 'https://www.usevalgo.com',
      },
      sameAs: site.sameAs,
      subjectOf: {
        '@type': 'BlogPosting',
        '@id': `${valgoArticle.href}#article`,
        headline: valgoArticle.title,
        url: valgoArticle.href,
        datePublished: valgoArticle.datePublished,
        author: { '@id': `${absoluteUrl('/')}#person` },
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${absoluteUrl('/')}#service`,
      name: `${site.name}, Product Design and Build`,
      url: absoluteUrl('/'),
      image: absoluteAsset(site.ogImage),
      description: defaultDescription,
      address: { ...postalAddress },
      areaServed: ['Lagos', 'Nigeria', 'Worldwide'],
      email: site.email,
      telephone: contact.whatsapp.phone,
      sameAs: site.sameAs,
      founder: { '@id': `${absoluteUrl('/')}#person` },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: servicePages.map((page) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: page.serviceType, url: absoluteUrl(`/services/${page.slug}`) },
        })),
      },
    },
    {
      '@type': seo.path === '/about' ? 'ProfilePage' : 'WebPage',
      '@id': `${absoluteUrl(seo.path)}#webpage`,
      url: absoluteUrl(seo.path),
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': `${absoluteUrl('/')}#website` },
      about: { '@id': `${absoluteUrl('/')}#person` },
      ...(seo.path === '/about' && { mainEntity: { '@id': `${absoluteUrl('/')}#person` } }),
      inLanguage: site.language,
      ...(seo.image && {
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: absoluteAsset(seo.image),
          ...(seo.imageWidth && { width: seo.imageWidth }),
          ...(seo.imageHeight && { height: seo.imageHeight }),
        },
      }),
    },
  ]

  const breadcrumb = breadcrumbJsonLd(seo.path)
  if (breadcrumb) graph.push(breadcrumb)
  if (seo.path === '/') graph.push(faqJsonLd(faqs, '/'))

  const servicePage = getServicePage(seo.path.match(/^\/services\/([^/]+)$/)?.[1] ?? '')
  if (servicePage) {
    graph.push(
      {
        '@type': 'Service',
        '@id': `${absoluteUrl(seo.path)}#service`,
        name: servicePage.heading.replace(/\.$/, ''),
        serviceType: servicePage.serviceType,
        description: servicePage.answer,
        url: absoluteUrl(seo.path),
        provider: { '@id': `${absoluteUrl('/')}#person` },
        areaServed: ['Lagos', 'Nigeria', 'Worldwide'],
        ...(servicePage.pricing && {
          offers: {
            '@type': 'Offer',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'USD',
              minPrice: getPackage(servicePage.pricing).min,
              ...(getPackage(servicePage.pricing).max && { maxPrice: getPackage(servicePage.pricing).max }),
            },
          },
        }),
      },
      faqJsonLd(servicePage.faqs, seo.path)
    )
  }

  if (seo.type === 'article') {
    const slug = seo.path.replace('/writing/', '')
    const article = getArticle(slug)
    if (article) {
      const cover = getArticleOgImage(article)
      graph.push({
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        datePublished: isoMonth(article.date),
        author: { '@id': `${absoluteUrl('/')}#person` },
        publisher: { '@id': `${absoluteUrl('/')}#person` },
        mainEntityOfPage: { '@id': `${absoluteUrl(seo.path)}#webpage` },
        articleSection: article.category,
        inLanguage: site.language,
        ...(cover && {
          image: {
            '@type': 'ImageObject',
            url: absoluteAsset(cover.src),
            ...(cover.width && { width: cover.width }),
            ...(cover.height && { height: cover.height }),
          },
        }),
      })
    }
  }

  const workSlug = seo.path.match(/^\/work\/([^/]+)$/)?.[1]
  if (workSlug) {
    const project = getWorkProject(workSlug)
    const image = project?.ogImage?.src ?? project?.image
    if (project) {
      graph.push({
        '@type': 'CreativeWork',
        name: project.title,
        description: project.summary,
        creator: { '@id': `${absoluteUrl('/')}#person` },
        ...(project.year && { dateCreated: project.year }),
        genre: project.tags,
        ...(image && { image: absoluteAsset(image) }),
      })
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function allSitemapPaths(): string[] {
  const paths = Object.keys(staticPages).filter((path) => !staticPages[path].noIndex)
  for (const page of servicePages) paths.push(`/services/${page.slug}`)
  for (const project of workProjects) paths.push(`/work/${project.slug}`)
  for (const article of articles) paths.push(`/writing/${article.slug}`)
  return paths
}

function parseContentDate(value: string): string | undefined {
  const isoMatch = value.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (isoMatch) return isoMatch[0]

  const monthYearMatch = value.match(/^([A-Za-z]{3})\s+(\d{4})$/)
  if (monthYearMatch) {
    const months: Record<string, string> = {
      Jan: '01',
      Feb: '02',
      Mar: '03',
      Apr: '04',
      May: '05',
      Jun: '06',
      Jul: '07',
      Aug: '08',
      Sep: '09',
      Oct: '10',
      Nov: '11',
      Dec: '12',
    }
    const month = months[monthYearMatch[1]]
    if (month) return `${monthYearMatch[2]}-${month}-01`
  }

  const yearMatch = value.match(/^(\d{4})$/)
  if (yearMatch) return `${yearMatch[1]}-01-01`

  return undefined
}

export function lastmodForPath(path: string): string | undefined {
  const articleMatch = path.match(/^\/writing\/([^/]+)$/)
  if (articleMatch) {
    const article = getArticle(articleMatch[1])
    if (article) return parseContentDate(article.date)
  }

  if (path.startsWith('/services')) return servicePagesUpdated

  // Other pages have no recorded modification date; omit lastmod rather than invent one.
  return undefined
}

function sitemapMeta(path: string): { changefreq: string; priority: string } {
  if (path === '/') return { changefreq: 'weekly', priority: '1.0' }
  if (path === '/work' || path === '/contact' || path.startsWith('/services')) return { changefreq: 'weekly', priority: '0.9' }
  if (
    path === '/about' ||
    path === '/process' ||
    path === '/writing' ||
    path === '/work/asa-oro' ||
    path === '/work/valgo' ||
    path === '/writing/asa-oro-yoruba-word-game-flutter-case-study' ||
    path === '/writing/hire-webflow-developer' ||
    path === '/writing/top-mobile-app-developers-lagos'
  ) {
    return { changefreq: 'monthly', priority: '0.8' }
  }
  if (path.startsWith('/work/')) return { changefreq: 'monthly', priority: '0.7' }
  if (
    path.includes('hire-') ||
    path.includes('product-designer') ||
    path.includes('ui-ux') ||
    path.includes('wordpress') ||
    path.includes('website-designer') ||
    path.includes('mvp-product')
  ) {
    return { changefreq: 'monthly', priority: '0.7' }
  }
  return { changefreq: 'monthly', priority: '0.6' }
}

export function generateSitemapXml(): string {
  const urls = allSitemapPaths()
    .map((path) => {
      const { changefreq, priority } = sitemapMeta(path)
      const loc = absoluteUrl(path)
      const lastmod = lastmodForPath(path)
      const lastmodTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''
      return `  <url>\n    <loc>${loc}</loc>${lastmodTag}\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}
