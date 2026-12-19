import { addOns, packages, priceRange, type PricePackage } from '../../data/pricing'
import { BlueprintSectionLabel } from '../components/BlueprintSectionLabel'
import { cn, SHEET } from '../lib/motion'

interface PricingProps {
  index: string
  title?: string
  /** Show a single package, on the pages for that service. */
  only?: PricePackage['id']
}

/** Price ranges, what every build includes, and optional extras. */
export function Pricing({ index, title = 'What it costs.', only }: PricingProps) {
  const shown = only ? packages.filter((item) => item.id === only) : packages

  return (
    <section id="pricing" aria-labelledby="bp-pricing-title" className="scroll-mt-16 border-t border-bp-line bg-bp-deep/25 py-24 md:py-32">
      <div className={SHEET}>
        <BlueprintSectionLabel index={index} title="Pricing" meta="US dollars" />
        <h2 id="bp-pricing-title" className="bp-heading mt-10 max-w-3xl text-4xl text-bp-text sm:text-5xl lg:text-[64px]">
          {title}
        </h2>
        <div className={cn('mt-14 grid gap-14 md:gap-16', shown.length > 1 && 'md:gap-x-10 lg:grid-cols-3')}>
          {shown.map((item) => (
            <div key={item.id} className="border-t border-bp-cyan/30 pt-8">
              <h3 className="bp-label text-bp-cyan">{item.name}</h3>
              <p className="bp-num mt-4 text-4xl font-light tracking-tight text-bp-text first-letter:uppercase">{priceRange(item.id)}</p>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-bp-muted">
                <span className="text-bp-text/90">Depends on:</span> {item.factors}
              </p>
              <h4 className="bp-label mt-10 text-[9.5px]">Included in every build</h4>
              <ul className={cn('mt-4', !(shown.length > 1) && 'grid md:grid-cols-2 md:gap-x-12')}>
                {item.included.map((entry) => (
                  <li key={entry.title} className="border-t border-bp-line py-4">
                    <span className="block text-[16px] text-bp-text">{entry.title}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-bp-muted">{entry.body}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <h3 className="bp-label mt-16 text-bp-cyan">Optional add-ons, quoted with your project</h3>
        <ul className="mt-6 grid border-l border-t border-bp-line sm:grid-cols-2 lg:grid-cols-3">
          {addOns.map((item) => (
            <li key={item.title} className="border-b border-r border-bp-line px-5 py-6">
              <span className="block text-[16px] text-bp-text">{item.title}</span>
              <span className="mt-1.5 block text-[14px] leading-relaxed text-bp-muted">{item.body}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
