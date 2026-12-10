import Link from 'next/link';
import { ArrowRight, Globe } from 'lucide-react';
import { AppleIcon, PlayStoreIcon } from '../icons/TechIcons';
import FadeIn from '../FadeIn';
import SectionHeading from '../SectionHeading';
import ServiceCta from '../ServiceCta';
import { featuredCaseStudies, getProofArea, SIMILAR_CHALLENGE_CTA } from '@/data/portfolio';

/**
 * Featured work comes from src/data/portfolio.ts (`featured` field). Each card shows which capability
 * it proves, so the mix covers mobile, full-stack, backend/integrations and cloud work.
 */

function StoreLink({ href, title, children }: { href: string; title: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      aria-label={title}
      className="w-9 h-9 flex items-center justify-center bg-white/20 backdrop-blur-md rounded-full border border-white/10 transition-all hover:scale-110 hover:bg-white/30"
    >
      {children}
    </a>
  );
}

export default function Portfolio() {
  return (
    <section id="work" className="section-padding bg-white">
      <div className="container-custom mx-auto px-4 lg:px-8">
        <SectionHeading
          badge="Featured Work"
          title='Engineering Work Across <span class="gradient-text">Web, Mobile and Cloud</span>'
          subtitle="The business challenge, what we were responsible for, how it was built, and what was delivered."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {featuredCaseStudies.map((p, i) => {
            const area = getProofArea(p.primaryArea);
            return (
              <FadeIn key={p.id} delay={i * 0.1} className="h-full">
                <article className="h-full flex flex-col rounded-2xl border border-gray-100 overflow-hidden card-hover bg-white shadow-sm group">
                  {/* Header */}
                  <div className="h-44 bg-gray-900 p-6 flex flex-col justify-end relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/20 pointer-events-none" />
                    <div className="relative z-10">
                      <p className="text-xs text-white/75 font-medium mb-1">{p.industry}</p>
                      <h3 className="text-2xl font-bold text-white">{p.title}</h3>
                    </div>
                    <div className="absolute bottom-5 right-5 flex gap-2 z-20">
                      {p.links?.appStore && (
                        <StoreLink href={p.links.appStore} title={`${p.title} on the App Store`}>
                          <AppleIcon size={18} className="!grayscale-0 !opacity-100" />
                        </StoreLink>
                      )}
                      {p.links?.playStore && (
                        <StoreLink href={p.links.playStore} title={`${p.title} on Google Play`}>
                          <PlayStoreIcon size={18} className="!grayscale-0 !opacity-100" />
                        </StoreLink>
                      )}
                      {p.links?.webApp && (
                        <StoreLink href={p.links.webApp} title={`Visit ${p.title}`}>
                          <Globe size={18} className="text-white" />
                        </StoreLink>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="mb-5">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                        {area.label}
                      </span>
                      <p className="text-xs text-muted mt-2">
                        <span className="font-semibold">Proves:</span> {area.proves}
                      </p>
                    </div>

                    <dl className="space-y-4 text-sm flex-1">
                      <div>
                        <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">Challenge</dt>
                        <dd className="text-muted leading-relaxed">{p.challenge}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">Our role</dt>
                        <dd className="text-foreground leading-relaxed">{p.role}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">How it&apos;s built</dt>
                        <dd className="text-foreground leading-relaxed">{p.architecture}</dd>
                      </div>
                    </dl>

                    <div className="mt-5 rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3">
                      <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                        {p.outcome.kind === 'metric' ? 'Result' : 'Delivered'}
                      </p>
                      <p className="text-foreground font-semibold mt-0.5">
                        {p.outcome.kind === 'metric' ? p.outcome.value : p.outcome.text}
                      </p>
                    </div>

                    <ul className="flex flex-wrap gap-2 mt-5" aria-label={`${p.title} technology`}>
                      {p.stack.map((t) => (
                        <li key={t} className="px-2.5 py-1 bg-surface border border-gray-100 rounded-md text-xs font-medium text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.3}>
          <div className="text-center mt-12">
            <p className="text-lg font-semibold text-foreground mb-5">{SIMILAR_CHALLENGE_CTA}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <ServiceCta cta={{ kind: 'booking', label: 'Talk to Our Team' }} className="btn-primary no-underline inline-flex" />
              <Link href="/portfolio" className="btn-secondary no-underline inline-flex">
                <span>View All Case Studies</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
