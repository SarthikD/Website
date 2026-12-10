import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Check, Compass } from 'lucide-react';
import FadeIn from '@/components/FadeIn';
import SectionHeading from '@/components/SectionHeading';
import ServiceCta from '@/components/ServiceCta';
import {
  SITE_URL, divisions, divisionHref, servicesInDivision, serviceFinder, getService, serviceHref,
} from '@/data/services';

export const metadata: Metadata = {
  title: 'Software Development, Cloud & DevOps Services | YOHOsys',
  description:
    'End-to-end software development and IT services: full-stack web, mobile and backend development, AWS cloud, DevOps, Linux administration, application maintenance and dedicated developers.',
  alternates: { canonical: `${SITE_URL}/services/` },
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-16 bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" aria-hidden="true" />
        <div className="container-custom mx-auto px-4 lg:px-8 relative">
          <FadeIn>
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-primary/10 text-primary border border-primary/20">
              Our Services
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground mb-6 max-w-4xl">
              End-to-End Software Development <span className="gradient-text">&amp; IT Services</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted max-w-2xl leading-relaxed mb-8">
              From product engineering to cloud infrastructure, YOHOsys helps businesses launch, improve and operate
              reliable digital solutions.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4">
              <ServiceCta cta={{ label: 'Book a Free Consultation', kind: 'booking' }} />
              <a href="#find" className="btn-secondary no-underline">
                <span>Find the Right Service</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Divisions */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Three Service Areas"
            title='Build, Run and <span class="gradient-text">Extend</span> Your Software'
            subtitle="Choose the area that matches what you need, then open the service page for scope, process, proof and FAQs."
          />

          <div className="grid lg:grid-cols-3 gap-6">
            {divisions.map((d, i) => {
              const all = servicesInDivision(d.id);
              const primary = all.filter((s) => s.tier === 'primary');
              const supporting = all.filter((s) => s.tier === 'supporting');
              return (
                <FadeIn key={d.id} delay={i * 0.1} className="h-full">
                  <article
                    id={d.id}
                    className="scroll-mt-28 h-full flex flex-col rounded-3xl border border-gray-100 bg-white p-8 card-hover"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${d.accent} flex items-center justify-center`}>
                        <d.icon size={26} className="text-white" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted">{d.eyebrow}</span>
                    </div>

                    <h2 className="text-2xl font-bold text-foreground mb-3">{d.title}</h2>
                    <p className="text-muted text-sm leading-relaxed mb-5">{d.description}</p>

                    <ul className="flex flex-wrap gap-2 mb-6" aria-label={`${d.title} includes`}>
                      {d.includes.map((item) => (
                        <li key={item} className={`text-xs font-medium text-foreground rounded-full px-3 py-1 ${d.tint}`}>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Service pages</h3>
                    <ul className="space-y-2 mb-4 flex-1">
                      {primary.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={serviceHref(s.slug)}
                            className="group flex items-start gap-3 rounded-xl p-3 -mx-3 hover:bg-surface transition-colors no-underline"
                          >
                            <s.icon size={18} className="text-primary mt-0.5 shrink-0" aria-hidden="true" />
                            <span className="flex-1">
                              <span className="block text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                                {s.title}
                              </span>
                              <span className="block text-xs text-muted leading-relaxed mt-0.5">{s.summary}</span>
                            </span>
                            <ArrowRight
                              size={16}
                              className="text-gray-300 group-hover:text-primary group-hover:translate-x-0.5 transition-all mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>

                    {d.hubSlug && (
                      <Link
                        href={divisionHref(d)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary no-underline hover:underline mb-6"
                      >
                        {d.title} overview <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    )}

                    {supporting.length > 0 && (
                      <p className="text-xs text-muted mb-6">
                        Also available:{' '}
                        {supporting.map((s, idx) => (
                          <span key={s.slug}>
                            <Link href={serviceHref(s.slug)} className="text-primary font-medium hover:underline">
                              {s.title}
                            </Link>
                            {idx < supporting.length - 1 ? ', ' : ''}
                          </span>
                        ))}
                      </p>
                    )}

                    <ServiceCta cta={d.cta} className="btn-primary no-underline justify-center !text-sm mt-auto" iconSize={16} />
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service finder */}
      <section id="find" className="section-padding bg-surface scroll-mt-24">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Which Service Do I Need?"
            title='Start From the <span class="gradient-text">Problem You Have</span>'
            subtitle="Pick the statement closest to your situation. If none fit, book a free consultation and we will point you to the right team."
          />
          <div className="grid sm:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {serviceFinder.map((item, i) => {
              const s = getService(item.slug);
              if (!s) return null;
              return (
                <FadeIn key={item.slug} delay={(i % 2) * 0.05}>
                  <Link
                    href={serviceHref(s.slug)}
                    className="group h-full flex items-center gap-4 rounded-2xl bg-white border border-gray-100 p-5 hover:border-primary/30 hover:shadow-sm transition-all no-underline"
                  >
                    <Compass size={20} className="text-primary shrink-0" aria-hidden="true" />
                    <span className="flex-1">
                      <span className="block text-foreground font-medium">&ldquo;{item.need}&rdquo;</span>
                      <span className="flex items-center gap-1.5 text-sm text-primary font-semibold mt-1">
                        <Check size={14} aria-hidden="true" />
                        {s.title}
                      </span>
                    </span>
                    <ArrowRight
                      size={18}
                      className="text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
