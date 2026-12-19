import { valgoArticle } from '../../data/proof'
import { cn } from '../lib/motion'

/** The founder article on the ValGo blog, linked to its original. */
export function ValgoArticleLink({ className }: { className?: string }) {
  return (
    <a
      href={valgoArticle.href}
      target="_blank"
      rel="noopener"
      className={cn('group flex items-center justify-between gap-6 border border-bp-cyan/40 bg-bp-deep/40 px-6 py-7 transition-colors hover:border-bp-cyan md:px-8', className)}
    >
      <span>
        <span className="bp-label block text-[9.5px] text-bp-cyan">
          {valgoArticle.publisher} · {valgoArticle.date}
        </span>
        <span className="mt-3 block text-xl tracking-tight text-bp-text transition-colors group-hover:text-bp-cyan md:text-2xl">{valgoArticle.title}</span>
        <span className="mt-3 block max-w-2xl text-[15px] leading-relaxed text-bp-muted">{valgoArticle.excerpt}</span>
      </span>
      <span aria-hidden="true" className="text-bp-cyan">↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
