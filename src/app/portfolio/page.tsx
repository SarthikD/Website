'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowRight, X, CheckCircle2, Globe } from 'lucide-react';
import FadeIn from '@/components/FadeIn';
import {
  FlutterFlowIcon,
  FirebaseIcon,
  StripeIcon,
  FlutterIcon,
  ReactIcon,
  AWSIcon,
  NodeJsIcon,
  GoogleMapsIcon,
  RestApiIcon,
  TensorFlowIcon,
  AppleIcon,
  PlayStoreIcon,
  FigmaIcon,
  UiUxIcon,
} from '@/components/icons/TechIcons';
import { useBooking } from '@/components/BookingProvider';
import {
  caseStudies,
  coveredProofAreas,
  getProofArea,
  SIMILAR_CHALLENGE_CTA,
  type PortfolioCaseStudy,
  type ProofArea,
} from '@/data/portfolio';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const techIconMap: Record<string, any> = {
  FlutterFlow: FlutterFlowIcon,
  Firebase: FirebaseIcon,
  'Cloud Functions': FirebaseIcon,
  Stripe: StripeIcon,
  'REST APIs': RestApiIcon,
  'Google Maps': GoogleMapsIcon,
  Flutter: FlutterIcon,
  AI: TensorFlowIcon,
  OpenAI: TensorFlowIcon,
  React: ReactIcon,
  AWS: AWSIcon,
  'Node.js': NodeJsIcon,
  Figma: FigmaIcon,
  'UI/UX': UiUxIcon,
};

function TechChip({ name }: { name: string }) {
  const Icon = techIconMap[name];
  return (
    <li className="flex items-center gap-2 px-3 py-1.5 bg-surface rounded-xl border border-gray-100">
      {Icon && <Icon size={16} className="text-primary" aria-hidden="true" />}
      <span className="text-xs font-semibold text-gray-700">{name}</span>
    </li>
  );
}

function OutcomeBox({ study, tone = 'light' }: { study: PortfolioCaseStudy; tone?: 'light' | 'dark' }) {
  const { outcome } = study;
  const isMetric = outcome.kind === 'metric';
  const label = isMetric ? 'Measured result' : 'Capability delivered';
  const boxClass =
    tone === 'dark'
      ? 'p-4 bg-white/10 rounded-2xl border border-white/5 backdrop-blur-sm'
      : 'rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3';
  const labelClass = tone === 'dark' ? 'text-white/60' : 'text-emerald-700';
  return (
    <div className={boxClass}>
      <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${labelClass}`}>{label}</p>
      <p className={isMetric ? 'font-bold text-lg' : 'font-semibold text-sm leading-relaxed'}>
        {isMetric ? outcome.value : outcome.text}
      </p>
      {isMetric && outcome.detail && <p className="text-xs mt-1 opacity-80">{outcome.detail}</p>}
    </div>
  );
}

function StoreLinks({ study, size = 18, overlay = false }: { study: PortfolioCaseStudy; size?: number; overlay?: boolean }) {
  const cls = overlay
    ? 'w-10 h-10 flex items-center justify-center bg-white/20 backdrop-blur-md rounded-full border border-white/10 transition-all hover:scale-110 hover:bg-white/30'
    : 'transition-all hover:scale-110 text-muted hover:text-primary';
  const stop = (e: React.MouseEvent) => e.stopPropagation();
  const { links } = study;
  if (!links) return null;
  return (
    <>
      {links.appStore && (
        <a href={links.appStore} target="_blank" rel="noopener noreferrer" className={cls} onClick={stop} aria-label={`${study.title} on the App Store`}>
          <AppleIcon size={size} className="!grayscale-0 !opacity-100" />
        </a>
      )}
      {links.playStore && (
        <a href={links.playStore} target="_blank" rel="noopener noreferrer" className={cls} onClick={stop} aria-label={`${study.title} on Google Play`}>
          <PlayStoreIcon size={size} className="!grayscale-0 !opacity-100" />
        </a>
      )}
      {links.webApp && (
        <a href={links.webApp} target="_blank" rel="noopener noreferrer" className={cls} onClick={stop} aria-label={`Visit ${study.title}`}>
          <Globe size={size} className={overlay ? 'text-white' : ''} />
        </a>
      )}
    </>
  );
}

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<ProofArea | 'all'>('all');
  const [selected, setSelected] = useState<PortfolioCaseStudy | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { openBooking } = useBooking();

  const filtered = activeFilter === 'all' ? caseStudies : caseStudies.filter((p) => p.areas.includes(activeFilter));
  const activeArea = activeFilter === 'all' ? null : getProofArea(activeFilter);

  useEffect(() => {
    if (!selected) return;
    closeRef.current?.focus();
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selected]);

  const talkToTeam = () => {
    setSelected(null);
    openBooking();
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-16 bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="container-custom mx-auto px-4 lg:px-8">
          <FadeIn>
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-primary/10 text-primary border border-primary/20">
              Case Studies
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground mb-6">
              Mobile, Full-Stack, Backend
              <br />
              <span className="gradient-text">and Cloud Work</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted max-w-2xl leading-relaxed">
              Each case study covers the business challenge, the constraints, what YOHOSys was responsible for, how it was
              built, and what was delivered. Clients are described by industry unless they have agreed to be named.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <FadeIn>
            <nav className="flex flex-wrap gap-3 mb-6 justify-center" aria-label="Filter case studies by capability">
              {[{ id: 'all' as const, label: 'All Work' }, ...coveredProofAreas].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  aria-pressed={activeFilter === f.id}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeFilter === f.id
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-surface text-muted hover:bg-primary/5 hover:text-primary border border-gray-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </nav>
            <p className="text-center text-sm text-muted mb-12 min-h-[1.25rem]" aria-live="polite">
              {activeArea ? `What this work proves: ${activeArea.proves}.` : `${caseStudies.length} case studies`}
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {filtered.map((study, i) => (
              <FadeIn key={study.id} delay={Math.min(i, 4) * 0.08}>
                <article className="rounded-2xl border border-zinc-100 overflow-hidden card-hover h-full flex flex-col group bg-white/50 backdrop-blur-sm">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={study.image}
                      alt={study.imageAlt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <ul className="absolute top-4 right-4 flex flex-wrap justify-end gap-2" aria-label="Capabilities">
                      {study.areas.map((a) => (
                        <li key={a} className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white font-medium border border-white/10">
                          {getProofArea(a).label}
                        </li>
                      ))}
                    </ul>
                    <div className="absolute bottom-4 right-4 flex gap-2 z-20">
                      <StoreLinks study={study} overlay />
                    </div>
                    <div className="absolute bottom-6 left-6 right-32">
                      <p className="text-xs text-white/75 font-medium mb-1">{study.industry}</p>
                      <h2 className="text-2xl font-bold text-white">{study.title}</h2>
                    </div>
                  </div>

                  <div className="p-8 flex-1 flex flex-col gap-5">
                    <p className="text-muted text-sm leading-relaxed">{study.summary}</p>
                    <div>
                      <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">Our role</p>
                      <p className="text-sm text-foreground leading-relaxed">{study.role}</p>
                    </div>
                    <OutcomeBox study={study} />
                    <div className="mt-auto pt-5 border-t border-gray-50 flex items-center justify-between gap-4">
                      <ul className="flex flex-wrap gap-2" aria-label={`${study.title} technology`}>
                        {study.stack.slice(0, 3).map((t) => (
                          <li key={t} className="px-2.5 py-1 bg-surface border border-gray-100 rounded-md text-xs font-medium text-muted">
                            {t}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => setSelected(study)}
                        className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                      >
                        Read case study <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.2}>
            <div className="text-center mt-16">
              <p className="text-xl font-bold text-foreground mb-5">{SIMILAR_CHALLENGE_CTA}</p>
              <button type="button" onClick={openBooking} className="btn-primary no-underline inline-flex">
                <span>Talk to Our Team</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Case study detail */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 sm:p-0 overflow-y-auto">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelected(null)} aria-hidden="true" />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="relative bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in-95 duration-200"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close case study"
              className="absolute top-6 right-6 z-10 p-2 bg-black/20 hover:bg-black/30 md:bg-white/10 md:hover:bg-white/20 text-white rounded-full transition-colors backdrop-blur-md"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col md:flex-row">
              {/* Left: client, visual, outcome */}
              <div className={`md:w-2/5 p-8 relative overflow-hidden bg-gradient-to-br ${selected.color} text-white`}>
                <div className="relative h-48 mb-8 rounded-2xl overflow-hidden shadow-xl">
                  <Image src={selected.image} alt={selected.imageAlt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                </div>
                <p className="text-xs uppercase tracking-widest text-white/70 mb-2">{selected.industry}</p>
                <h2 id="case-study-title" className="text-3xl font-bold mb-2">
                  {selected.title}
                </h2>
                <p className="text-white/80 text-sm mb-8">Client: {selected.client.name ?? selected.client.descriptor}</p>
                <OutcomeBox study={selected} tone="dark" />
                <ul className="flex flex-wrap gap-2 mt-6" aria-label="Capabilities">
                  {selected.areas.map((a) => (
                    <li key={a} className="px-3 py-1 bg-white/15 rounded-full text-xs font-medium border border-white/10">
                      {getProofArea(a).label}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: the case study */}
              <div className="md:w-3/5 p-8 md:p-12 space-y-8">
                <section>
                  <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-3">Business Challenge</h3>
                  <p className="text-muted leading-relaxed">{selected.challenge}</p>
                  {selected.constraints.length > 0 && (
                    <>
                      <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mt-5 mb-2">Constraints</h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-muted">
                        {selected.constraints.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </section>

                <section>
                  <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-3">Our Role &amp; Work Delivered</h3>
                  <p className="text-foreground leading-relaxed mb-4">{selected.role}</p>
                  <ul className="space-y-2.5">
                    {selected.delivered.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-muted">
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-3">Architecture &amp; Technology</h3>
                  <p className="text-muted leading-relaxed mb-4">{selected.architecture}</p>
                  <ul className="flex flex-wrap gap-3" aria-label={`${selected.title} technology`}>
                    {selected.stack.map((t) => (
                      <TechChip key={t} name={t} />
                    ))}
                  </ul>
                </section>

                <div className="pt-8 border-t border-gray-100">
                  <p className="font-bold text-foreground mb-4">{SIMILAR_CHALLENGE_CTA}</p>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={talkToTeam}
                      className="px-5 py-2.5 bg-primary text-white rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-all text-sm"
                    >
                      <span>Talk to Our Team</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                    <div className="flex items-center gap-4">
                      <StoreLinks study={selected} size={28} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
