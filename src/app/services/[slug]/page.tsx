import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowRight, CheckCircle2, ChevronDown, ExternalLink, FileCheck2, HelpCircle,
} from 'lucide-react';
import FadeIn from '@/components/FadeIn';
import SectionHeading from '@/components/SectionHeading';
import ServiceCta from '@/components/ServiceCta';
import {
  SITE_URL, services, getService, getDivision, divisionHref, serviceHref, legacyServiceRedirects,
} from '@/data/services';

export function generateStaticParams() {
  return [
    ...services.map((s) => ({ slug: s.slug })),
    ...Object.keys(legacyServiceRedirects).map((slug) => ({ slug })),
  ];
}

export const dynamicParams = false;

/** Lowercases a title for use mid-sentence, keeping acronyms and names such as AI/ML, AWS, DevOps and Linux. */
const inSentence = (title: string) =>
  title.replace(/\b(?!Linux\b)[A-Z][a-z]+\b/g, (word) => word.toLowerCase());

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const legacyTarget = legacyServiceRedirects[slug];
  if (legacyTarget) {
    return {
      title: 'Page moved | YOHOSys',
      robots: { index: false, follow: true },
      alternates: { canonical: `${SITE_URL}${legacyTarget.split('#')[0]}` },
    };
  }
  const service = getService(slug);
  if (!service) return { title: 'Service | YOHOSys' };
  const url = `${SITE_URL}${serviceHref(slug)}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: service.metaTitle, description: service.metaDescription, url, type: 'website' },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Static export has no server redirects, so old URLs get an instant meta refresh
  // (treated as a permanent redirect by search engines) plus a visible fallback link.
  const legacyTarget = legacyServiceRedirects[slug];
  if (legacyTarget) {
    return (
      <section className="pt-36 pb-20 text-center">
        <meta httpEquiv="refresh" content={`0;url=${legacyTarget}`} />
        <h1 className="text-3xl font-bold text-foreground mb-4">This page has moved</h1>
        <Link href={legacyTarget} className="btn-primary inline-flex no-underline">
          <span>Continue to the new page</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
    );
  }

  const service = getService(slug);
  if (!service) notFound();

  const division = getDivision(service.division);
  const related = service.related.map(getService).filter((s) => s !== undefined);
  const url = `${SITE_URL}${serviceHref(slug)}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      description: service.metaDescription,
      serviceType: service.title,
      url,
      provider: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'YOHOSys', url: `${SITE_URL}/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services/` },
        { '@type': 'ListItem', position: 3, name: service.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  const Icon = service.icon;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="pt-36 pb-16 bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" aria-hidden="true" />
        <div className="container-custom mx-auto px-4 lg:px-8 relative">
          <FadeIn>
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
                <li>
                  <Link href="/services/" className="hover:text-primary no-underline transition-colors">Services</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={divisionHref(division)} className="hover:text-primary no-underline transition-colors">
                    {division.title}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-foreground font-medium" aria-current="page">{service.title}</li>
              </ol>
            </nav>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${division.accent} flex items-center justify-center`}>
                <Icon size={28} className="text-white" aria-hidden="true" />
              </div>
              <span className="text-sm font-semibold text-primary">{service.title}</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground mb-6 max-w-4xl">
              {service.headline}
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted max-w-3xl leading-relaxed mb-8">{service.intro}</p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4">
              <ServiceCta cta={division.cta} />
              <a href="#scope" className="btn-secondary no-underline">
                <span>See What&apos;s Included</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Buyer problems */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Is This You?"
            title={`When Teams Bring Us In for <span class="gradient-text">${service.title}</span>`}
          />
          <div className={`grid gap-6 md:grid-cols-2 ${service.problems.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
            {service.problems.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.08} className="h-full">
                <div className={`h-full rounded-2xl p-6 ${division.tint} border border-gray-100`}>
                  <HelpCircle size={22} className="text-primary mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-foreground mb-2">{p.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{p.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Scope */}
      <section id="scope" className="section-padding bg-surface scroll-mt-24">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Scope"
            title='What&rsquo;s <span class="gradient-text">Included</span>'
            subtitle="Take the full service, or only the parts you need. Every engagement starts with an agreed, written scope."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.scope.map((item, i) => (
              <FadeIn key={item.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="h-full rounded-2xl bg-white border border-gray-100 p-6">
                  <CheckCircle2 size={22} className="text-emerald-500 mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section-padding mesh-gradient">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading badge="Our Approach" title="How We Deliver" light />
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {service.approach.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.08} className="h-full">
                <div className="h-full p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="text-3xl font-black text-primary-light mb-3">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="text-white font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{step.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3}>
            <div className="mt-12">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white/70 mb-4 text-center">Technologies we use</h3>
              <ul className="flex flex-wrap justify-center gap-2">
                {service.tech.map((t) => (
                  <li key={t} className="px-4 py-1.5 rounded-full text-sm text-white bg-white/10 border border-white/10">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Proof */}
      <section id="proof" className="section-padding bg-white scroll-mt-24">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Proof"
            title={service.caseStudies.length ? 'Related <span class="gradient-text">Work</span>' : 'What You <span class="gradient-text">Receive</span>'}
            subtitle={
              service.caseStudies.length
                ? 'Projects from our portfolio that involved this kind of work, and what you receive at the end of an engagement.'
                : 'Concrete outputs you can review at every stage, so you can judge the work, not just the promises.'
            }
          />

          <div className={`grid gap-8 ${service.caseStudies.length ? 'lg:grid-cols-[1.6fr_1fr]' : 'max-w-3xl mx-auto'}`}>
            {service.caseStudies.length > 0 && (
              <div className="grid gap-6">
                {service.caseStudies.map((cs, i) => (
                  <FadeIn key={cs.name} delay={i * 0.08}>
                    <article className="rounded-2xl border border-gray-100 p-6 bg-white">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                        <h3 className="text-xl font-bold text-foreground">{cs.name}</h3>
                        {cs.outcome && (
                          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-full px-3 py-1">
                            {cs.outcome}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-medium text-foreground mb-2">{cs.context}</p>
                      <p className="text-sm text-muted leading-relaxed mb-4">{cs.work}</p>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <ul className="flex flex-wrap gap-2" aria-label={`${cs.name} technology`}>
                          {cs.stack.map((t) => (
                            <li key={t} className="text-xs text-muted bg-surface rounded-full px-3 py-1">{t}</li>
                          ))}
                        </ul>
                        {cs.href && (
                          <a
                            href={cs.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary no-underline hover:underline"
                          >
                            View live <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </article>
                  </FadeIn>
                ))}
                <Link href="/portfolio/" className="inline-flex items-center gap-2 text-primary font-semibold text-sm no-underline">
                  See the full portfolio <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            )}

            <FadeIn delay={0.1}>
              <div className={`rounded-2xl p-8 ${division.tint} border border-gray-100 h-full`}>
                <h3 className="text-lg font-bold text-foreground mb-5">What you receive</h3>
                <ul className="space-y-3">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-foreground">
                      <FileCheck2 size={18} className="text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-surface">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
            <div className="lg:sticky lg:top-28 self-start">
              <SectionHeading
                badge="FAQs"
                title={`${service.title} <span class="gradient-text">Questions</span>`}
                subtitle="Something else on your mind? Ask us directly. We reply within one business day."
                centered={false}
              />
            </div>
            <div className="space-y-3">
              {service.faqs.map((f, i) => (
                <details
                  key={f.q}
                  className="group rounded-2xl bg-white border border-gray-100 open:border-primary/20 open:shadow-sm transition-all"
                  open={i === 0}
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-6 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown
                      size={20}
                      className="text-muted shrink-0 transition-transform group-open:rotate-180 group-open:text-primary"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="px-6 pb-6 -mt-2 text-muted leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related + CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-primary/5 via-white to-blue-50 border border-primary/10 p-8 md:p-12 text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Talk to us about {inSentence(service.title)}</h2>
            <p className="text-muted max-w-2xl mx-auto mb-8">
              Tell us where you are today and what you need. You get a practical recommendation and a written estimate,
              with no obligation.
            </p>
            <div className="flex justify-center">
              <ServiceCta cta={division.cta} />
            </div>
          </div>

          {related.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-foreground mb-6">Related services</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={serviceHref(r.slug)}
                    className="group rounded-2xl border border-gray-100 p-6 hover:border-primary/30 hover:shadow-sm transition-all no-underline"
                  >
                    <r.icon size={22} className="text-primary mb-4" aria-hidden="true" />
                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors mb-2">{r.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{r.summary}</p>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
