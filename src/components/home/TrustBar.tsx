import FadeIn from '../FadeIn';

/**
 * Proof points: only publish numbers the team can substantiate, and say what each one counts.
 * CONFIRM the values below before going live. Add verified review scores (e.g. Clutch, GoodFirms)
 * or certifications (e.g. AWS Partner) here once they exist; do not add placeholders.
 */
const proofPoints = [
  {
    value: '10+',
    label: 'Years in business',
    definition: 'Of continuous client delivery, counted from our first engagement',
  },
  {
    value: '100+',
    label: 'Projects delivered',
    definition: 'Web, mobile, backend and cloud projects shipped to production',
  },
  {
    value: '98%',
    label: 'Client satisfaction',
    definition: 'Based on direct feedback from clients',
  },
  {
    value: '10x',
    label: 'Faster with AI',
    definition: 'Using AI to automate tasks and improve efficiency',
  },
];

/**
 * Real client products from /portfolio, not placeholder logos.
 * `image` is the portfolio picture. Add `logo` (e.g. '/logos/anzer.svg') once a client's
 * real logo is available; it is shown instead of the picture.
 */
const shipped: { name: string; image: string; logo?: string }[] = [
  { name: 'Back2Basics', image: '/ai-back2basic.png' },
  { name: 'FHA Assist', image: '/ai-fha.png' },
  { name: 'QuicReach', image: '/ai-quicksearch.png' },
  { name: 'Betterfits', image: '/ai-betterfits.png' },
  { name: 'ShortN', image: '/ai-shortn.png' },
  { name: 'Anzer', image: '/portfolio-anzer.png' },
  { name: 'RV Park', image: '/ai-rvpark.png' },
  { name: 'TerraPoint', image: '/ai-terrapoint.png' },
];

export default function TrustBar() {
  return (
    <section className="py-14 bg-white border-y border-gray-100" aria-label="Proof points">
      <div className="container-custom mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:divide-x divide-gray-100">
          {proofPoints.map((p, i) => (
            <FadeIn key={p.label} delay={i * 0.1}>
              <div className="text-center md:px-6">
                <div className="text-4xl font-extrabold gradient-text leading-none">{p.value}</div>
                <p className="mt-2 font-semibold text-foreground">{p.label}</p>
                <p className="mt-1 text-sm text-muted">{p.definition}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-12 pt-10 border-t border-gray-100">
            <p className="text-center text-xs text-muted font-semibold mb-6 uppercase tracking-[0.18em]">
              Products we&apos;ve engineered and shipped
            </p>
            <div className="marquee">
              <div className="marquee-track">
                {[false, true].map((isCopy) => (
                  <ul
                    key={String(isCopy)}
                    aria-hidden={isCopy || undefined}
                    className="flex shrink-0 items-center gap-x-6 pr-6"
                  >
                    {shipped.map((p) => (
                      <li
                        key={p.name}
                        className="group flex items-center gap-3 rounded-full border border-gray-100 bg-gray-50/60 py-2 pl-2 pr-5 whitespace-nowrap select-none transition-colors hover:border-gray-200 hover:bg-white"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.logo ?? p.image}
                          alt=""
                          width={40}
                          height={40}
                          loading="lazy"
                          className={`h-10 w-10 shrink-0 rounded-full bg-white ring-1 ring-gray-200 grayscale opacity-80 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100 ${
                            p.logo ? 'object-contain p-1.5' : 'object-cover'
                          }`}
                        />
                        <span className="text-gray-500 group-hover:text-gray-800 transition-colors font-bold text-base md:text-lg tracking-tight">
                          {p.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
