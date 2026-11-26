/** Full-bleed editorial band of large serif words, alternating solid and outlined. */
const words = ['Architecture', 'Security', 'Performance', 'Payments', 'Web3', 'Leadership', 'Craft']

export default function Band() {
  const loop = [...words, ...words]
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-line bg-surface/40 py-6 sm:py-8">
      <div className="animate-band flex w-max items-center gap-10 sm:gap-14">
        {loop.map((w, i) => (
          <span key={i} className="flex items-center gap-10 sm:gap-14">
            <span className={`font-serif text-5xl leading-none sm:text-7xl ${i % 2 ? 'text-outline italic' : 'text-fg'}`}>{w}</span>
            <span className="text-2xl text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
