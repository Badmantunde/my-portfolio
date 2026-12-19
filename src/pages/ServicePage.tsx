import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getArticle, type Article } from '../data/articles'
import { getServicePage, servicePages, type ServicePage as ServicePageData } from '../data/service-pages'
import { getWorkProject } from '../data/work'
import { BlueprintPageHeader } from '../blueprint/components/BlueprintPageHeader'
import { BlueprintSectionLabel } from '../blueprint/components/BlueprintSectionLabel'
import { ContactCta } from '../blueprint/components/ContactCta'
import { StageLine } from '../blueprint/components/StageLine'
import { SHEET, useBlueprintMotion } from '../blueprint/lib/motion'
import { Faq } from '../blueprint/sections/Faq'
import { Pricing } from '../blueprint/sections/Pricing'
import { ArticleList } from '../blueprint/writing/ArticleList'
import { NotFoundPage } from './NotFoundPage'

const sectionTitle = 'bp-heading mt-10 max-w-3xl text-4xl text-bp-text sm:text-5xl lg:text-[64px]'

function FitList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-xl font-normal tracking-tight text-bp-text">{title}</h3>
      <ul className="mt-5 border-t border-bp-line">
        {items.map((item) => (
          <li key={item} className="flex gap-4 border-b border-bp-line py-4 text-[15px] leading-relaxed text-bp-text/85">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-bp-cyan" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ServicePage() {
  const { slug = '' } = useParams()
  const page = getServicePage(slug)
  if (!page) return <NotFoundPage />
  // Keyed so moving between services remounts the page and its scroll animations.
  return <ServiceSheet key={page.slug} page={page} />
}

function ServiceSheet({ page }: { page: ServicePageData }) {
  const bodyRef = useRef<HTMLDivElement>(null)
  useBlueprintMotion(bodyRef)

  const proof = page.proof.flatMap(({ slug: projectSlug, note }) => {
    const project = getWorkProject(projectSlug)
    return project ? [{ project, note }] : []
  })
  const guides = page.articleSlugs.map(getArticle).filter((article): article is Article => Boolean(article))
  const others = servicePages.filter((other) => other !== page)

  return (
    <>
      <BlueprintPageHeader
        index={`03.${servicePages.indexOf(page) + 1}`}
        label={page.name}
        meta="Lagos · Remote worldwide"
        title={page.heading}
        intro={<p>{page.answer}</p>}
      >
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <Link to={`/contact?service=${page.slug}`} className="bp-label group inline-flex items-center gap-2 text-bp-cyan">
            Start a project <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link to="/services" className="bp-label inline-flex items-center gap-2 text-bp-text/80 transition-colors hover:text-bp-cyan">
            All services
          </Link>
        </div>
      </BlueprintPageHeader>

      <div ref={bodyRef}>
        <section aria-labelledby="bp-scope-title" className="border-t border-bp-line bg-bp-deep/25 py-24 md:py-32">
          <div className={SHEET}>
            <BlueprintSectionLabel index="A" title="Scope" meta={`${page.deliverables.length} items`} />
            <h2 id="bp-scope-title" className={sectionTitle}>What you get.</h2>
            <ul className="mt-14 grid border-l border-t border-bp-line sm:grid-cols-2 lg:grid-cols-3">
              {page.deliverables.map((item) => (
                <li key={item.title} data-reveal className="border-b border-r border-bp-line px-5 py-7 md:px-7">
                  <h3 className="text-lg tracking-tight text-bp-text">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-bp-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="bp-proof-title" className="border-t border-bp-line py-24 md:py-32">
          <div className={SHEET}>
            <BlueprintSectionLabel index="B" title="Evidence" meta="Case studies" />
            <h2 id="bp-proof-title" className={sectionTitle}>Related work.</h2>
            <ul className="mt-14 border-t border-bp-cyan/30">
              {proof.map(({ project, note }) => (
                <li key={project.slug} data-reveal className="border-b border-bp-line">
                  <Link to={`/work/${project.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:gap-10">
                    <span className="md:col-span-4">
                      <span className="block text-2xl tracking-tight text-bp-text transition-colors group-hover:text-bp-cyan">{project.title}</span>
                      <span className="bp-label mt-2 block text-[9.5px]">{project.category}</span>
                    </span>
                    <span className="max-w-xl text-[15px] leading-relaxed text-bp-muted md:col-span-6">{note}</span>
                    <span aria-hidden="true" className="bp-label text-bp-cyan transition-transform group-hover:translate-x-1 md:col-span-2 md:text-right">
                      Case study →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="bp-fit-title" className="border-t border-bp-line bg-bp-deep/25 py-24 md:py-32">
          <div className={SHEET}>
            <BlueprintSectionLabel index="C" title="Fit" />
            <h2 id="bp-fit-title" className={sectionTitle}>Is this what you need?</h2>
            <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
              <FitList title="A good fit if" items={page.goodFit} />
              <FitList title="Look elsewhere if" items={page.notFit} />
            </div>
          </div>
        </section>

        <section aria-labelledby="bp-steps-title" className="border-t border-bp-line py-24 md:py-32">
          <div className={SHEET}>
            <BlueprintSectionLabel index="D" title="Sequence" meta={`${page.steps.length} stages`} />
            <h2 id="bp-steps-title" className={sectionTitle}>How it works.</h2>
            <StageLine stages={page.steps} className="mt-16 md:mt-24" />
          </div>
        </section>
      </div>

      {page.pricing && <Pricing index="E" only={page.pricing} />}

      <Faq index={page.pricing ? 'F' : 'E'} items={page.faqs} title="Common questions." />

      {guides.length > 0 && (
        <section aria-labelledby="bp-guides-title" className="border-t border-bp-line bg-bp-deep/25 py-24 md:py-32">
          <div className={SHEET}>
            <BlueprintSectionLabel index={page.pricing ? 'G' : 'F'} title="Guides" />
            <h2 id="bp-guides-title" className={sectionTitle}>Read before you hire.</h2>
            <ArticleList articles={guides} headingLevel="h3" className="mt-12" />
          </div>
        </section>
      )}

      <nav aria-labelledby="bp-others-title" className={`${SHEET} border-t border-bp-line py-16`}>
        <h2 id="bp-others-title" className="bp-label text-bp-cyan">Other services</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {others.map((other) => (
            <li key={other.slug}>
              <Link to={`/services/${other.slug}`} className="block border border-bp-line px-4 py-2.5 text-[14px] text-bp-text/85 transition-colors hover:border-bp-cyan hover:text-bp-cyan">
                {other.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ContactCta service={page.slug} />
    </>
  )
}
