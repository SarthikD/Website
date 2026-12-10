import Link from 'next/link';
import {
  ArrowRight, Target, Eye, MessageSquare, UserCheck, TestTube, ShieldCheck, LifeBuoy,
  Gem, Search, Scale, Wrench, Handshake, MapPin, Globe, BadgeCheck, CheckCircle,
} from 'lucide-react';
import FadeIn from '@/components/FadeIn';
import SectionHeading from '@/components/SectionHeading';
import ContactSection from '@/components/ContactSection';
import ServiceCta from '@/components/ServiceCta';
import { divisions } from '@/data/services';
import { company, verifiedFacts, certifications } from '@/data/company';

const whoWeHelp = [
  {
    title: 'Startups and product teams',
    detail: 'You need an MVP built properly, or an existing product taken to the next stage without a rewrite.',
  },
  {
    title: 'Growing businesses',
    detail: 'Your software and infrastructure have outgrown the people and processes that built them.',
  },
  {
    title: 'Teams with live applications',
    detail: 'You need someone accountable for maintenance, upgrades, uptime and the backlog after launch.',
  },
];

const deliveryModel = [
  {
    icon: MessageSquare,
    title: 'Communication',
    detail: 'A named lead, weekly demos and written status updates, with working hours that overlap US time zones.',
  },
  {
    icon: UserCheck,
    title: 'Project ownership',
    detail: 'One accountable owner for scope, timeline and quality, from the first call through support.',
  },
  {
    icon: TestTube,
    title: 'Quality assurance',
    detail: 'Code review, automated tests and CI/CD on every project, plus manual QA before each release.',
  },
  {
    icon: ShieldCheck,
    title: 'Security',
    detail: 'NDAs as standard, least-privilege access, and code, credentials and cloud accounts kept in your name.',
  },
  {
    icon: LifeBuoy,
    title: 'Support',
    detail: 'Maintenance, monitoring, patching and feature work after launch, from the team that built it.',
  },
];

const values = [
  { icon: Gem, title: 'Quality', detail: 'Software that is tested, documented and maintainable by whoever works on it next.' },
  { icon: Search, title: 'Transparency', detail: 'Clear estimates, visible progress and honest answers, including when something is off track.' },
  { icon: Scale, title: 'Accountability', detail: 'We own our commitments and fix our own mistakes.' },
  { icon: Wrench, title: 'Practical engineering', detail: 'We pick the right tool for the job and keep things as simple as the problem allows.' },
  { icon: Handshake, title: 'Long-term partnerships', detail: 'We aim to be the team you keep calling, not a one-off vendor.' },
];

/** Trust points. Certifications and completion rates stay out until verified (see src/data/company.ts). */
const whyTrustUs = [
  '10+ years of proven industry experience',
  'US-based leadership with global delivery',
  'Transparent pricing with no hidden costs',
  'Agile delivery with weekly sprint demos',
  'A named lead accountable for every project',
  'Code review, automated tests and QA before each release',
  'NDA and IP protection for every project',
  'Source code, cloud accounts and credentials kept in your name',
  'Post-launch maintenance and support available',
];

const showCertifications = certifications.length > 0;

export default function AboutPage() {
  return (
    <>
      {/* 1. Company introduction */}
      <section className="pt-36 pb-16 bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="container-custom mx-auto px-4 lg:px-8 relative">
          <FadeIn>
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-primary/10 text-primary border border-primary/20">
              About {company.name}
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground mb-6 max-w-4xl">
              We build, run and support <span className="gradient-text">the software your business depends on</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted max-w-3xl leading-relaxed">
              {company.name} is a software engineering and cloud company with leadership based in {company.headquarters}.
              We design and build web, mobile and backend software, run the cloud infrastructure it lives on, and stay
              on to maintain and extend it after launch.
            </p>
          </FadeIn>
          {verifiedFacts.length > 0 && (
            <FadeIn delay={0.3}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                {verifiedFacts.map((f) => (
                  <div key={f.label} className="text-center p-6 rounded-2xl bg-white/50 backdrop-blur border border-gray-100">
                    <div className="stat-number gradient-text">{f.value}</div>
                    <p className="text-sm text-muted mt-1 font-medium">{f.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {whoWeHelp.map((item, i) => (
              <FadeIn key={item.title} delay={0.3 + i * 0.08} className="h-full">
                <div className="p-6 rounded-2xl bg-white/70 backdrop-blur border border-gray-100 h-full">
                  <h2 className="text-base font-bold text-foreground mb-2">{item.title}</h2>
                  <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Company story, mission and vision */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            <FadeIn className="lg:col-span-3">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Our story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
                From app builds to end-to-end engineering
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  {company.foundedYear
                    ? `${company.name} was founded in ${company.foundedYear}. `
                    : ''}
                  We started out building cross-platform mobile and web apps for startups. As those clients grew, they
                  asked us for more: backend systems and APIs, cloud hosting, CI/CD pipelines, and someone to keep
                  production running after launch.
                </p>
                <p>
                  Today we cover the full lifecycle under one roof, from product engineering to cloud, DevOps and
                  infrastructure to dedicated engineering support. Flutter and FlutterFlow remain part of our toolkit,
                  alongside React, Node.js, AWS, Docker, Kubernetes and Linux.
                </p>
              </div>
            </FadeIn>
            <div className="lg:col-span-2 space-y-6">
              <FadeIn delay={0.1}>
                <div className="p-8 rounded-2xl bg-primary/5 border border-primary/10">
                  <div className="flex items-center gap-3 mb-4">
                    <Target size={22} className="text-primary" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-foreground">Our mission</h2>
                  </div>
                  <p className="text-muted leading-relaxed">
                    To help businesses build, scale and maintain reliable digital products through high-quality software
                    engineering, cloud infrastructure and long-term technology partnerships.
                  </p>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="p-8 rounded-2xl bg-secondary/5 border border-secondary/10">
                  <div className="flex items-center gap-3 mb-4">
                    <Eye size={22} className="text-secondary" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-foreground">Our vision</h2>
                  </div>
                  <p className="text-muted leading-relaxed">
                    To be the engineering partner clients keep for the long run, known for dependable delivery, clear
                    communication and software that keeps working long after launch.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Capabilities */}
      <section className="section-padding bg-surface">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="What we do"
            title='Three ways we <span class="gradient-text">work with you</span>'
            subtitle="Build new software, run the infrastructure behind it, or extend your team with engineers who support what's already live."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {divisions.map((d, i) => (
              <FadeIn key={d.id} delay={i * 0.1} className="h-full">
                <div className="p-8 rounded-2xl bg-white border border-gray-100 h-full flex flex-col">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${d.accent} flex items-center justify-center mb-5`}>
                    <d.icon size={22} className="text-white" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{d.eyebrow}</span>
                  <h3 className="text-xl font-bold text-foreground mt-1 mb-3">{d.title}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-4">{d.description}</p>
                  <ul className="text-sm text-foreground space-y-1.5 mt-auto">
                    {d.includes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-primary" aria-hidden="true">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.3}>
            <div className="text-center mt-10">
              <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-primary">
                Explore all services <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 4. Delivery model */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="How we deliver"
            title='US-based leadership, <span class="gradient-text">global delivery</span>'
          />
          <FadeIn>
            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
              <div className="p-6 rounded-2xl border border-gray-100 bg-surface">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin size={20} className="text-primary" aria-hidden="true" />
                  <h3 className="font-bold text-foreground">Led from the US</h3>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  Leadership in {company.headquarters} owns the client relationship: scoping, contracts, estimates,
                  priorities and accountability for what gets delivered.
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-gray-100 bg-surface">
                <div className="flex items-center gap-3 mb-3">
                  <Globe size={20} className="text-primary" aria-hidden="true" />
                  <h3 className="font-bold text-foreground">Delivered across time zones</h3>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  Engineering is carried out by a distributed delivery team working to the same standards and
                  processes, with daily overlap with US business hours for calls, reviews and handoffs.
                </p>
              </div>
            </div>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {deliveryModel.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.08} className="h-full">
                <div className="p-6 rounded-2xl bg-white border border-gray-100 h-full">
                  <item.icon size={22} className="text-primary mb-4" aria-hidden="true" />
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Values */}
      <section className="section-padding mesh-gradient">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading badge="Our values" title="What we stand for" light />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.08} className="h-full">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                    <value.icon size={22} className="text-primary-light" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & reliability */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Trust & Reliability"
            title='Why Clients <span class="gradient-text">Trust Us</span>'
          />
          <FadeIn>
            <ul className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {whyTrustUs.map((item) => (
                <li key={item} className="flex items-center gap-3 p-4 rounded-xl bg-surface border border-gray-100">
                  <CheckCircle size={20} className="text-emerald-500 flex-shrink-0" aria-hidden="true" />
                  <span className="text-sm text-foreground font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* Certifications: renders once entries are added in src/data/company.ts */}
      {showCertifications && (
        <section className="section-padding bg-surface">
          <div className="container-custom mx-auto px-4 lg:px-8">
            <SectionHeading badge="Certifications" title="Current certifications" />
            <ul className="flex flex-wrap justify-center gap-4">
              {certifications.map((c) => (
                <li key={`${c.name}-${c.holder}`} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-100 text-sm">
                  <BadgeCheck size={16} className="text-emerald-500" aria-hidden="true" />
                  <span className="font-medium text-foreground">{c.name}</span>
                  <span className="text-muted">· {c.holder}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-4">Have a project or a system that needs an owner?</h2>
            <p className="text-muted max-w-2xl mx-auto mb-8">
              Tell us what you&apos;re building or running. We&apos;ll tell you honestly whether we&apos;re the right fit.
            </p>
            <ServiceCta cta={{ label: 'Book a Free Consultation', kind: 'booking' }} className="btn-primary no-underline inline-flex" />
          </FadeIn>
        </div>
      </section>

      <div id="contact">
        <ContactSection />
      </div>
    </>
  );
}
