import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { servicePages } from '../data/service-pages'
import { BlueprintPageHeader } from '../blueprint/components/BlueprintPageHeader'
import { ContactCta } from '../blueprint/components/ContactCta'
import { Pricing } from '../blueprint/sections/Pricing'
import { SHEET, useBlueprintMotion } from '../blueprint/lib/motion'

export function ServicesPage() {
  const ref = useRef<HTMLElement>(null)
  useBlueprintMotion(ref)

  return (
    <>
      <BlueprintPageHeader
        index="03"
        label="Services"
        meta={`${servicePages.length} specifications`}
        title="Design and development services."
        intro={
          <p>
            Hire one person to design your product, website, store or app and build it too. Based in Lagos, Nigeria,
            working remotely worldwide.
          </p>
        }
      />
      <section ref={ref} aria-label="Services" className={`${SHEET} pb-28 md:pb-40`}>
        <ol className="border-t border-bp-cyan/30">
          {servicePages.map((page, i) => (
            <li key={page.slug} data-reveal className="border-b border-bp-line">
              <Link to={`/services/${page.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:gap-10 md:py-10">
                <span className="bp-label bp-num pt-1.5 text-bp-cyan md:col-span-1">S.{String(i + 1).padStart(2, '0')}</span>
                <h2 className="text-2xl font-normal tracking-tight text-bp-text transition-colors group-hover:text-bp-cyan md:col-span-4 md:text-[28px]">
                  {page.name}
                </h2>
                <p className="max-w-xl text-[15px] leading-relaxed text-bp-muted md:col-span-5">{page.summary}</p>
                <span aria-hidden="true" className="bp-label text-bp-cyan transition-transform group-hover:translate-x-1 md:col-span-2 md:text-right">
                  Details →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <Pricing index="03.8" />
      <ContactCta title="Not sure which one you need?" />
    </>
  )
}
