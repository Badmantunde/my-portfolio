import { useRef } from 'react'
import { SHEET, useBlueprintMotion } from '../lib/motion'
import { BlueprintButton } from './BlueprintButton'
import { BlueprintGrid } from './BlueprintGrid'
import { ConstructionLine } from './ConstructionLine'

interface ContactCtaProps {
  title?: string
  /** Service page slug, preselected in the contact form. */
  service?: string
}

/** Closing invitation on every page except Contact: a final construction line down to the next project. */
export function ContactCta({ title = 'Let’s build something meaningful.', service }: ContactCtaProps) {
  const ref = useRef<HTMLElement>(null)
  useBlueprintMotion(ref, { start: 'top 75%', end: 'center 55%' })

  return (
    <section ref={ref} aria-labelledby="bp-cta-title" className="relative overflow-hidden border-t border-bp-line py-28 md:py-36">
      <BlueprintGrid className="opacity-60" />
      <div className={`${SHEET} flex flex-col items-center text-center`}>
        <span className="bp-label text-bp-cyan">Next sheet / Your project</span>
        <h2 id="bp-cta-title" data-reveal className="bp-heading mt-8 max-w-4xl text-4xl text-bp-text sm:text-6xl lg:text-[80px]">
          {title}
        </h2>
        <div className="mt-10 h-16 w-px">
          <ConstructionLine orientation="vertical" tone="accent" />
        </div>
        <BlueprintButton to={service ? `/contact?service=${service}` : '/contact'}>Start a project</BlueprintButton>
      </div>
    </section>
  )
}
