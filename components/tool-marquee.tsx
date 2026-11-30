import { portfolioData } from "@/lib/portfolio-data"

/**
 * Bandeau qui fait défiler les outils en continu (pause au survol).
 * La seconde copie, masquée aux lecteurs d'écran, assure une boucle sans couture.
 */
export function ToolMarquee() {
  const tools = Array.from(new Set(portfolioData.stack.flatMap((s) => s.tools)))

  const track = (hidden?: boolean) => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {tools.map((tool) => (
        <li key={tool} className="flex items-center gap-2.5 whitespace-nowrap">
          <span aria-hidden className="block size-1.5 rotate-45 bg-brand" />
          <span className="font-display text-lg font-semibold uppercase tracking-tight text-ink-soft sm:text-xl">
            {tool}
          </span>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="border-b border-line bg-surface-low py-5" aria-label="Outils utilisés" role="region">
      <div className="marquee">
        {track()}
        {track(true)}
      </div>
    </div>
  )
}
