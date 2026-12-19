import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { heroMedia } from '../../data/blueprint'
import { BlueprintButton } from '../components/BlueprintButton'
import { BlueprintGrid } from '../components/BlueprintGrid'
import { CoordinateMarker } from '../components/CoordinateMarker'
import { cn } from '../lib/motion'
import { BlueprintFilm, hasPlayedIntro } from './BlueprintFilm'

/**
 * One-screen opening: the name draws itself once while the two actions fade in after a short delay.
 * Nothing depends on scrolling. The actions are in the prerendered HTML and their reveal is CSS only, so they appear
 * even if scripts are slow or blocked.
 */
export function BlueprintHero() {
  const [still] = useState(hasPlayedIntro)
  const reveal = still ? '' : 'bp-delay-reveal'

  return (
    <section
      id="top"
      aria-labelledby="bp-hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
      style={{ backgroundColor: heroMedia.canvasColor }}
    >
      {/* Sighted visitors read the name in the film, so the heading is for screen readers and search engines. */}
      <h1 id="bp-hero-title" className="sr-only">
        Abiola Babatunde, product designer and developer in Lagos. I design and build websites, apps and online stores.
      </h1>
      <BlueprintGrid className="opacity-40" />

      {/* The film is taller than this space on purpose: its empty margins run under the buttons, its drawing does not. */}
      <div className="relative mt-14 flex min-h-[200px] flex-1 items-center justify-center md:mt-16 [@media(max-height:520px)]:min-h-[130px]">
        <div
          className={cn(
            'bp-video-feather absolute left-1/2 top-1/2 aspect-video w-full max-w-[calc(100svh*16/9)] -translate-x-1/2 -translate-y-[46%]',
            'portrait:aspect-[9/16] portrait:w-[88%] portrait:max-w-[calc(88svh*9/16)] portrait:-translate-y-[51%]',
            '[@media(max-height:520px)]:landscape:max-w-[calc(62svh*16/9)]'
          )}
        >
          <BlueprintFilm />
        </div>
      </div>

      <div className="pointer-events-none absolute left-10 right-10 top-24 hidden items-center justify-between landscape:lg:flex">
        <CoordinateMarker label="Sheet 01 · Identity" />
        <span className="bp-label">
          Portfolio <span className="text-bp-cyan/60">/</span> 2026
        </span>
      </div>

      <div className="relative mx-auto w-full max-w-[1320px] px-5 pb-8 text-center md:px-10 md:pb-12 [@media(max-height:520px)]:pb-4">
        <div className={cn('flex flex-col items-center justify-center gap-1 min-[360px]:flex-row min-[360px]:gap-4 sm:gap-8', reveal)} style={{ '--bp-delay': '700ms' } as CSSProperties}>
          <BlueprintButton to="/contact">Start a project</BlueprintButton>
          <Link to="/work" className="bp-label inline-flex min-h-12 items-center whitespace-nowrap text-[11px] !text-bp-text transition-colors hover:!text-bp-cyan">
            See my work
          </Link>
        </div>
      </div>
    </section>
  )
}
