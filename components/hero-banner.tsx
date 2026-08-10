export default function HeroBanner() {
  return (
    <div className="relative h-44 w-full overflow-hidden bg-gradient-vibrant md:h-60">
      {/* Circuit traces echo the network motif used on the project cards. */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="hero-circuit" width="72" height="72" patternUnits="userSpaceOnUse">
            <path
              d="M0 36h28M44 36h28M36 0v28M36 44v28"
              fill="none"
              stroke="white"
              strokeOpacity="0.18"
              strokeWidth="1.25"
            />
            <circle cx="36" cy="36" r="4.5" fill="none" stroke="white" strokeOpacity="0.32" strokeWidth="1.25" />
            <circle cx="0" cy="0" r="1.75" fill="white" fillOpacity="0.28" />
            <circle cx="72" cy="72" r="1.75" fill="white" fillOpacity="0.28" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-circuit)" />
      </svg>

      <div className="absolute inset-0 bg-gradient-radial from-white/25 via-transparent to-transparent" />

      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="animate-float rounded-2xl bg-white/95 px-6 py-4 shadow-card ring-1 ring-white/40 backdrop-blur">
          <span className="font-heading text-4xl font-bold tracking-tight text-gradient-vibrant md:text-5xl">JA</span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-background" />
    </div>
  )
}
