import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight, Boxes, ChevronDown, CloudCog, DatabaseBackup, ExternalLink, Eye, FileCheck2, GitBranch,
  Layers, LifeBuoy, Gauge, PiggyBank, RefreshCw, Repeat, ShieldCheck, Siren, Terminal, Truck, UserPlus, Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import FadeIn from '@/components/FadeIn';
import SectionHeading from '@/components/SectionHeading';
import ServiceCta from '@/components/ServiceCta';
import { SITE_URL, getDivision, getService, serviceHref, servicesInDivision } from '@/data/services';

const division = getDivision('cloud');
const url = `${SITE_URL}${serviceHref('cloud-devops')}`;

const metaTitle = 'Cloud & DevOps Services | AWS, CI/CD, Linux & Infrastructure | YOHOSys';
const metaDescription =
  'Cloud and DevOps engineering: AWS architecture and migration, Linux administration, CI/CD, infrastructure as code, containers, monitoring, backups and security hardening.';

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: url },
  openGraph: { title: metaTitle, description: metaDescription, url, type: 'website' },
};

const headline = 'Build, Deploy & Scale with Reliable Cloud and DevOps Engineering';
const subheadline =
  'We help businesses design, manage and improve cloud infrastructure, automate deployments and maintain secure, observable production environments.';

/** Individual capabilities, each pointing at the specialist page that covers it in depth. */
const capabilities: { title: string; detail: string; icon: LucideIcon; slug: string }[] = [
  { title: 'AWS setup & architecture', detail: 'Account structure, VPC networking, IAM and environments designed for your workload.', icon: CloudCog, slug: 'aws-cloud-services' },
  { title: 'Cloud migration', detail: 'Moves from shared hosting, on-premise servers or another cloud, planned with rollback steps.', icon: Truck, slug: 'aws-cloud-services' },
  { title: 'Linux administration', detail: 'Setup, patching and troubleshooting for Ubuntu, Debian, RHEL, Rocky and Amazon Linux servers.', icon: Terminal, slug: 'linux-administration' },
  { title: 'CI/CD pipelines', detail: 'GitHub Actions or GitLab CI pipelines that build, test and deploy on every merge.', icon: GitBranch, slug: 'devops-services' },
  { title: 'Infrastructure as code', detail: 'Terraform or CloudFormation, reviewed through pull requests and kept in your repository.', icon: Layers, slug: 'devops-services' },
  { title: 'Containers', detail: 'Docker images, ECS or Kubernetes where the workload justifies it, with consistent environments.', icon: Boxes, slug: 'devops-services' },
  { title: 'Monitoring & alerting', detail: 'Metrics, logs, uptime checks and alerts routed to the right people, with dashboards.', icon: Eye, slug: 'devops-services' },
  { title: 'Backups & recovery', detail: 'Automated off-server backups, regular restore tests and documented recovery steps.', icon: DatabaseBackup, slug: 'linux-administration' },
  { title: 'Security hardening', detail: 'Least-privilege access, encryption, firewall rules, audit logging and remediation of findings.', icon: ShieldCheck, slug: 'aws-cloud-services' },
];

const outcomes: { title: string; detail: string; icon: LucideIcon }[] = [
  { title: 'More consistent deployments', detail: 'Releases follow the same automated, tested path every time, instead of depending on one person’s commands.', icon: Repeat },
  { title: 'Clearer system visibility', detail: 'Dashboards and alerts show how production is behaving, so problems are found before customers report them.', icon: Eye },
  { title: 'Controlled infrastructure costs', detail: 'Rightsized resources, tagged spend and a regular cost review, so you know what is driving the bill.', icon: PiggyBank },
  { title: 'Reduced operational risk', detail: 'Patched, hardened and documented systems, with access you can audit and revoke.', icon: ShieldCheck },
  { title: 'Better recovery readiness', detail: 'Backups that are restore-tested and runbooks that tell your team what to do when something fails.', icon: LifeBuoy },
];

const process: { title: string; detail: string }[] = [
  { title: 'Assess', detail: 'Inventory of your current infrastructure, deployments, access, costs and risks.' },
  { title: 'Plan architecture', detail: 'A documented target design and a prioritized plan, with cost estimates.' },
  { title: 'Implement', detail: 'Infrastructure built or migrated as code, with testing before production cutover.' },
  { title: 'Automate', detail: 'CI/CD, configuration management and backups that run without manual steps.' },
  { title: 'Monitor', detail: 'Metrics, logs and alerts for the services that matter most, plus runbooks.' },
  { title: 'Optimize', detail: 'Regular reviews of cost, performance and security, with improvements scheduled.' },
];

const engagementModels: { title: string; bestFor: string; points: string[]; icon: LucideIcon; href?: string }[] = [
  {
    title: 'One-time setup or migration',
    bestFor: 'New AWS environments, migrations, CI/CD rollouts',
    points: ['Fixed, written scope', 'Documentation and handover', 'Your team trained to run it'],
    icon: Wrench,
  },
  {
    title: 'Monthly infrastructure support',
    bestFor: 'Production systems that need an owner',
    points: ['Monitoring, patching and backups', 'Monthly cost and health report', 'Response times agreed in your plan'],
    icon: RefreshCw,
  },
  {
    title: 'DevOps engineer allocation',
    bestFor: 'Ongoing roadmaps and team extension',
    points: ['Full-time or part-time engineer', 'Works in your tools and channels', 'Scale up or down monthly'],
    icon: UserPlus,
    href: '/hire-developers',
  },
  {
    title: 'Incident-based support',
    bestFor: 'Outages, failed deployments, urgent fixes',
    points: ['Diagnosis and fix of a specific issue', 'Root-cause write-up afterwards', 'Recommendations to prevent repeats'],
    icon: Siren,
  },
];

const deliverables = [
  'Architecture diagrams of your environment',
  'Infrastructure as code in your repository',
  'CI/CD pipeline definitions and deployment workflow documentation',
  'Monitoring dashboards and alert rules',
  'Tested backup and restore runbook',
  'Security findings report with the changes made',
];

const faqs = [
  {
    q: 'Do you guarantee uptime?',
    a: 'We do not offer a blanket uptime figure, because availability depends on your architecture, your cloud provider’s own commitments and your budget for redundancy. Instead we design for the availability you need, and agree monitoring coverage and response times in writing as part of a support plan.',
  },
  {
    q: 'Can you help us meet SOC 2 or HIPAA requirements?',
    a: 'We implement the technical controls these frameworks expect, such as encryption, least-privilege access, audit logging and tested backups, and document them for your auditor. Certification itself is granted by an independent auditor, not by an infrastructure provider.',
  },
  {
    q: 'Do you work only with AWS?',
    a: 'AWS is our primary cloud. We also work with Google Cloud, Azure and VPS or on-premise Linux servers, especially when your application already runs there.',
  },
  {
    q: 'Do we keep ownership of our accounts and code?',
    a: 'Yes. Infrastructure runs in your accounts and all code lives in your repositories. We work through access you grant and can revoke at any time.',
  },
  {
    q: 'Which service page should I read?',
    a: 'Read AWS Cloud Services for architecture, migration and cost. Read DevOps Services for CI/CD, containers and infrastructure as code. Read Linux Server Administration for server patching, hardening and backups.',
  },
];

export default function CloudDevopsPage() {
  const specialists = servicesInDivision('cloud').filter((s) => s.tier === 'primary');
  const caseStudies = getService('aws-cloud-services')?.caseStudies ?? [];
  const Icon = division.icon;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Cloud & DevOps Services',
      description: metaDescription,
      serviceType: 'Cloud and DevOps engineering',
      url,
      provider: { '@type': 'Organization', name: 'YOHOSys', url: SITE_URL },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Cloud & DevOps Services',
        itemListElement: specialists.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}${serviceHref(s.slug)}` },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services/` },
        { '@type': 'ListItem', position: 3, name: division.title, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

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
                <li className="text-foreground font-medium" aria-current="page">{division.title}</li>
              </ol>
            </nav>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${division.accent} flex items-center justify-center`}>
                <Icon size={28} className="text-white" aria-hidden="true" />
              </div>
              <span className="text-sm font-semibold text-primary">{division.title}</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground mb-6 max-w-4xl">
              {headline}
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted max-w-3xl leading-relaxed mb-8">{subheadline}</p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4">
              <ServiceCta cta={division.cta} />
              <a href="#services" className="btn-secondary no-underline">
                <span>See Our Services</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Specialist services */}
      <section id="services" className="section-padding bg-white scroll-mt-24">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Services"
            title='Three Ways We <span class="gradient-text">Run Your Infrastructure</span>'
            subtitle="Start with the service that matches your problem. Each page covers scope, approach, deliverables and FAQs in detail."
          />
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {specialists.map((s, i) => (
              <FadeIn key={s.slug} delay={i * 0.08} className="h-full">
                <Link
                  href={serviceHref(s.slug)}
                  className={`group h-full flex flex-col rounded-2xl p-7 ${division.tint} border border-gray-100 hover:border-primary/30 hover:shadow-sm transition-all no-underline`}
                >
                  <s.icon size={26} className="text-primary mb-4" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">{s.title}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-5 flex-1">{s.summary}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Explore {s.title} <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>

          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted mb-6 text-center">What we cover</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((c, i) => {
              const target = getService(c.slug);
              return (
                <FadeIn key={c.title} delay={(i % 3) * 0.08} className="h-full">
                  <div className="h-full flex flex-col rounded-2xl bg-white border border-gray-100 p-6">
                    <c.icon size={22} className="text-primary mb-4" aria-hidden="true" />
                    <h4 className="text-lg font-bold text-foreground mb-2">{c.title}</h4>
                    <p className="text-sm text-muted leading-relaxed mb-4 flex-1">{c.detail}</p>
                    {target && (
                      <Link href={serviceHref(c.slug)} className="text-sm font-medium text-primary no-underline hover:underline">
                        More in {target.title} →
                      </Link>
                    )}
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business outcomes */}
      <section className="section-padding bg-surface">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Business Outcomes"
            title='What <span class="gradient-text">Changes for You</span>'
            subtitle="The goal is not more tooling. It is infrastructure your team can rely on, understand and afford."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {outcomes.map((o, i) => (
              <FadeIn key={o.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl bg-white border border-gray-100 p-6">
                  <o.icon size={22} className="text-emerald-500 mb-4" aria-hidden="true" />
                  <h3 className="text-base font-bold text-foreground mb-2">{o.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{o.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding mesh-gradient">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading badge="Our Process" title="How We Work" light />
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {process.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.08} className="h-full">
                <div className="h-full p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="text-3xl font-black text-primary-light mb-3">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="text-white font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{step.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Engagement Models"
            title='Choose How We <span class="gradient-text">Work Together</span>'
            subtitle="Start with a one-off project and move to ongoing support later, or the other way round."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagementModels.map((m, i) => (
              <FadeIn key={m.title} delay={i * 0.08} className="h-full">
                <div className="h-full flex flex-col p-7 rounded-2xl bg-white border border-gray-100 card-hover">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <m.icon size={22} className="text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-1">{m.title}</h3>
                  <p className="text-xs text-muted mb-5">
                    <span className="font-semibold">Best for:</span> {m.bestFor}
                  </p>
                  <ul className="space-y-2.5 text-sm text-foreground flex-1">
                    {m.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  {m.href && (
                    <Link href={m.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary no-underline hover:underline">
                      Hire a DevOps engineer <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section id="proof" className="section-padding bg-surface scroll-mt-24">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Proof"
            title='Related Work and <span class="gradient-text">What You Receive</span>'
            subtitle="Concrete outputs you can review at every stage, so you can judge the work, not just the promises."
          />
          <div className={`grid gap-8 ${caseStudies.length ? 'lg:grid-cols-[1.6fr_1fr]' : 'max-w-3xl mx-auto'}`}>
            {caseStudies.length > 0 && (
              <div className="grid gap-6 content-start">
                {caseStudies.map((cs) => (
                  <FadeIn key={cs.name}>
                    <article className="rounded-2xl border border-gray-100 p-6 bg-white">
                      <h3 className="text-xl font-bold text-foreground mb-2">{cs.name}</h3>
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
              <div className="rounded-2xl p-8 bg-white border border-gray-100 h-full">
                <h3 className="text-lg font-bold text-foreground mb-5">What you receive</h3>
                <ul className="space-y-3">
                  {deliverables.map((d) => (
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
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
            <div className="lg:sticky lg:top-28 self-start">
              <SectionHeading
                badge="FAQs"
                title='Cloud & DevOps <span class="gradient-text">Questions</span>'
                subtitle="Something else on your mind? Ask us directly. We reply within one business day."
                centered={false}
              />
            </div>
            <div className="space-y-3">
              {faqs.map((f, i) => (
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

      {/* CTA */}
      <section className="pb-20 bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-primary/5 via-white to-blue-50 border border-primary/10 p-8 md:p-12 text-center">
            <Gauge size={28} className="text-primary mx-auto mb-4" aria-hidden="true" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Talk to us about your infrastructure</h2>
            <p className="text-muted max-w-2xl mx-auto mb-8">
              Tell us what you run today and what is getting in the way. You get a practical recommendation and a
              written estimate, with no obligation.
            </p>
            <div className="flex justify-center">
              <ServiceCta cta={division.cta} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
