import type { Metadata } from 'next';
import Image from 'next/image';
import {
  ArrowRight, BrainCircuit, CheckCircle2, ChevronDown, CircleSlash, Clock, Code2, FileText, Info, Server, ShieldCheck,
  Smartphone, Terminal, UserCheck, Users, Layers, Braces, Building2, Database, Globe, Plug, Webhook, Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import FadeIn from '@/components/FadeIn';
import SectionHeading from '@/components/SectionHeading';
import ServiceCta from '@/components/ServiceCta';
import HubSpotForm from '@/components/HubSpotForm';
import { SITE_URL } from '@/data/services';
import {
  engagementModels, roleProfiles, priceIncludes, priceExcludes, priceNotes, hiringProcess,
  ownership, terms, termText, hiringFaqs,
} from '@/data/hiring';

const url = `${SITE_URL}/hire-developers/`;
const metaTitle = 'Hire Flutter, Full-Stack, AI/ML & DevOps Developers | YOHOSys';
const metaDescription =
  'Hire dedicated Flutter, full-stack, backend, AI/ML, DevOps and Linux engineers, full-time, part-time or hourly. See roles, what the price covers and terms.';

export const metadata: Metadata = {
  title: metaTitle,
  description: metaDescription,
  alternates: { canonical: url },
  openGraph: { title: metaTitle, description: metaDescription, url, type: 'website' },
};

interface RoleStyle {
  icon: LucideIcon;
  /** gradient used for the header band and button */
  gradient: string;
  /** soft background for the skill chips */
  tint: string;
  /** text colour on the tint */
  text: string;
}

const roleStyles: Record<string, RoleStyle> = {
  flutter: { icon: Smartphone, gradient: 'from-blue-600 to-indigo-600', tint: 'bg-blue-50', text: 'text-blue-700' },
  'full-stack': { icon: Layers, gradient: 'from-purple-600 to-violet-600', tint: 'bg-purple-50', text: 'text-purple-700' },
  backend: { icon: Code2, gradient: 'from-fuchsia-600 to-pink-600', tint: 'bg-fuchsia-50', text: 'text-fuchsia-700' },
  'ai-ml': { icon: BrainCircuit, gradient: 'from-orange-600 to-red-600', tint: 'bg-orange-50', text: 'text-orange-700' },
  devops: { icon: Server, gradient: 'from-teal-600 to-emerald-600', tint: 'bg-teal-50', text: 'text-teal-700' },
  linux: { icon: Terminal, gradient: 'from-slate-700 to-gray-900', tint: 'bg-slate-100', text: 'text-slate-700' },
};

const bookCall = { label: 'Book a Hiring Call', kind: 'booking' } as const;
const requestProfiles = { label: 'Request Developer Profiles', kind: 'link', href: '#request-profiles' } as const;

const highlights = [
  { icon: Clock, text: 'Usually starts within 1–2 weeks' },
  { icon: UserCheck, text: 'You interview before you choose' },
  { icon: FileText, text: 'Terms agreed in writing' },
  { icon: ShieldCheck, text: 'You own the code' },
];

interface ExpertiseGroup {
  title: string;
  icon: LucideIcon;
  gradient: string;
  /** `src` is a logo in /public; technologies without one use a generic icon */
  technologies: { name: string; src?: string; icon?: LucideIcon }[];
}

/**
 * Colours match the role cards above where a group maps to a role.
 * Only list services the team has worked with. Twilio and Agora logos exist in /public but are not confirmed yet.
 */
const expertise: ExpertiseGroup[] = [
  {
    title: 'Web & Mobile',
    icon: Globe,
    gradient: roleStyles['full-stack'].gradient,
    technologies: [
      { name: 'React', src: '/ic_react.svg' },
      { name: 'Next.js', src: '/ic_nextjs.svg' },
      { name: 'TypeScript', icon: Braces },
      { name: 'Flutter / Dart', src: '/ic_flutter.svg' },
      { name: 'FlutterFlow', src: '/ic_flutter-flow.svg' },
      { name: 'iOS', src: '/ic_apple.svg' },
      { name: 'Android', src: '/ic_android.svg' },
    ],
  },
  {
    title: 'Backend & APIs',
    icon: Code2,
    gradient: roleStyles.backend.gradient,
    technologies: [
      { name: 'Node.js', src: '/ic_nodejs.svg' },
      { name: 'Nest.js', src: '/ic_nestjs.svg' },
      { name: 'Python', src: '/ic_python.svg' },
      { name: 'Java', src: '/ic_java.svg' },
      { name: 'REST APIs', src: '/ic_rest-api.svg' },
      { name: 'GraphQL', src: '/ic_graphql.svg' },
      { name: 'WebSocket', src: '/ic_websocket.svg' },
    ],
  },
  {
    title: 'AI/ML',
    icon: BrainCircuit,
    gradient: roleStyles['ai-ml'].gradient,
    technologies: [
      { name: 'OpenAI', src: '/ic_chatgpt.svg' },
      { name: 'Claude', src: '/ic_claude.svg' },
      { name: 'Gemini', src: '/ic_gemini.svg' },
      { name: 'TensorFlow', src: '/ic_tensorflow.svg' },
      { name: 'Vector Databases', icon: Database },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: Server,
    gradient: roleStyles.devops.gradient,
    technologies: [
      { name: 'AWS', src: '/ic_aws.svg' },
      { name: 'Google Cloud', src: '/ic_gcp.svg' },
      { name: 'Azure', src: '/ic_azure.svg' },
      { name: 'Docker', src: '/ic_docker.svg' },
      { name: 'Kubernetes', src: '/ic_kubernates.svg' },
      { name: 'Terraform', src: '/ic_terraform.svg' },
      { name: 'CI/CD', icon: Workflow },
      { name: 'Linux', icon: Terminal },
    ],
  },
  {
    title: 'Databases & Storage',
    icon: Database,
    gradient: roleStyles.linux.gradient,
    technologies: [
      { name: 'PostgreSQL', src: '/ic_postgresql.svg' },
      { name: 'MongoDB', src: '/ic_mongodb.svg' },
      { name: 'Redis', icon: Database },
      { name: 'Firebase', src: '/ic_firebase.svg' },
      { name: 'Supabase', src: '/ic_supabase.svg' },
    ],
  },
  {
    title: 'Third-Party Integrations',
    icon: Plug,
    gradient: 'from-sky-500 to-cyan-600',
    technologies: [
      { name: 'Stripe', src: '/ic_stripe.svg' },
      { name: 'Razorpay', src: '/ic_razorpay.svg' },
      { name: 'Google Maps', src: '/ic_google-map.svg' },
      { name: 'CRMs & ERPs', icon: Building2 },
      { name: 'Webhooks', icon: Webhook },
    ],
  },
];

export default function HireDevelopersPage() {
  const termList = Object.values(terms);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Dedicated developers',
      url,
      provider: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'YOHOSys', url: `${SITE_URL}/` },
      areaServed: 'Worldwide',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: hiringFaqs.map((f) => ({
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
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-primary/10 text-primary border border-primary/20">
              Hire Developers
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground mb-6 max-w-4xl">
              Dedicated Engineers Who <span className="gradient-text">Join Your Team</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted max-w-3xl leading-relaxed mb-8">
              Flutter, full-stack, backend, AI/ML, AWS/DevOps and Linux engineers, full-time, part-time or hourly. You review
              profiles, interview candidates and agree terms in writing before anyone starts. We handle recruitment,
              payroll and HR.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <ServiceCta cta={requestProfiles} />
              <ServiceCta cta={bookCall} className="btn-secondary no-underline" />
            </div>
          </FadeIn>
          <FadeIn delay={0.35}>
            <ul className="flex flex-wrap gap-x-8 gap-y-3" aria-label="How hiring with YOHOSys works">
              {highlights.map((h) => (
                <li key={h.text} className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <h.icon size={18} className="text-primary" aria-hidden="true" />
                  {h.text}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* Role profiles */}
      <section id="roles" className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Example Role Profiles"
            title='Roles You Can <span class="gradient-text">Hire For</span>'
            subtitle="What each engineer typically does on a client team. We match seniority and exact skills to your role, and every profile we send lists them."
          />
          <div className="flex flex-wrap justify-center gap-6">
            {roleProfiles.map((role, i) => {
              const style = roleStyles[role.id] ?? roleStyles['full-stack'];
              const Icon = style.icon;
              return (
                <FadeIn
                  key={role.id}
                  delay={(i % 3) * 0.1}
                  className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <article className="group h-full flex flex-col rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    {/* Header band */}
                    <header className={`relative bg-gradient-to-br ${style.gradient} px-7 pt-7 pb-6 text-white overflow-hidden`}>
                      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10" aria-hidden="true" />
                      <div className="absolute right-6 bottom-[-2.5rem] w-20 h-20 rounded-full bg-white/10" aria-hidden="true" />
                      <div className="relative flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm ring-1 ring-white/30 flex items-center justify-center shrink-0" aria-hidden="true">
                          <Icon size={28} className="text-white" />
                        </div>
                        <h3 className="text-xl font-bold leading-tight">{role.title}</h3>
                      </div>
                    </header>

                    <div className="p-7 flex flex-col flex-1">
                      {/* Responsibilities */}
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Typical responsibilities</h4>
                      <ul className="space-y-2.5 mb-6">
                        {role.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2.5 text-sm text-foreground/80 leading-snug">
                            <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills */}
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Core skills</h4>
                      <ul className="flex flex-wrap gap-2 mb-7" aria-label={`${role.title} skills`}>
                        {role.skills.map((sk) => (
                          <li key={sk} className={`px-3 py-1 ${style.tint} ${style.text} rounded-full text-xs font-medium`}>
                            {sk}
                          </li>
                        ))}
                      </ul>

                      <a
                        href="#request-profiles"
                        className={`mt-auto flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-gradient-to-r ${style.gradient} text-white text-sm font-bold no-underline shadow-md transition-all hover:opacity-90 hover:shadow-lg`}
                      >
                        Request Profiles
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* What the price covers */}
      <section id="pricing" className="section-padding bg-surface">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Pricing"
            title="What the Price Covers"
            subtitle="Starting rates are a guide. You get a written quote for the specific engineer before anything is billed."
          />
          <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <FadeIn>
              <div className="rounded-2xl bg-white border border-gray-100 p-7 h-full">
                <h3 className="flex items-center gap-2 text-lg font-bold text-foreground mb-4">
                  <Info size={20} className="text-primary" aria-hidden="true" /> How to read the rates
                </h3>
                <ul className="space-y-3">
                  {priceNotes.map((n) => (
                    <li key={n} className="text-sm text-muted leading-relaxed">{n}</li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="rounded-2xl bg-white border border-gray-100 p-7 h-full">
                <h3 className="flex items-center gap-2 text-lg font-bold text-foreground mb-4">
                  <CheckCircle2 size={20} className="text-emerald-500" aria-hidden="true" /> Included
                </h3>
                <ul className="space-y-3">
                  {priceIncludes.map((n) => (
                    <li key={n} className="text-sm text-muted leading-relaxed">{n}</li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="rounded-2xl bg-white border border-gray-100 p-7 h-full">
                <h3 className="flex items-center gap-2 text-lg font-bold text-foreground mb-4">
                  <CircleSlash size={20} className="text-gray-400" aria-hidden="true" /> Not included
                </h3>
                <ul className="space-y-3">
                  {priceExcludes.map((n) => (
                    <li key={n} className="text-sm text-muted leading-relaxed">{n}</li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section id="engagement-models" className="section-padding mesh-gradient">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Engagement Models"
            title="Full-Time, Part-Time or Hourly"
            subtitle="How hours are counted and billed in each model."
            light
          />
          <div className="grid md:grid-cols-3 gap-6">
            {engagementModels.map((m, i) => (
              <FadeIn key={m.id} delay={i * 0.1}>
                <article className="rounded-2xl p-8 h-full bg-white/5 text-white border border-white/10 flex flex-col">
                  <h3 className="text-2xl font-bold mb-1">{m.title}</h3>
                  <p className="text-primary-light font-medium text-sm mb-4">{m.commitment}</p>
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">{m.bestFor}</p>
                  <dl className="space-y-3 text-sm mb-8">
                    {[
                      ['Hours', m.monthlyHours],
                      ['Commitment', m.minimum],
                      ['Billing', m.billing],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-xs uppercase tracking-wider text-gray-400">{k}</dt>
                        <dd className="text-white">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <ServiceCta
                    cta={bookCall}
                    className="btn-secondary !border-white/30 !text-white hover:!bg-white/10 no-underline w-full justify-center text-sm mt-auto"
                    iconSize={16}
                  />
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How hiring works */}
      <section id="process" className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="How It Works"
            title='From Hiring Call to <span class="gradient-text">Working Engineer</span>'
            subtitle="Selection, interviews, onboarding, communication and reporting."
          />
          <div className="grid lg:grid-cols-3 gap-10">
            <ol className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
              {hiringProcess.map((step, i) => (
                <FadeIn key={step.title} delay={(i % 2) * 0.1}>
                  <li className="p-6 rounded-2xl bg-surface border border-gray-100 h-full">
                    <div className="w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center mb-3">
                      {i + 1}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{step.detail}</p>
                  </li>
                </FadeIn>
              ))}
            </ol>
            <FadeIn delay={0.2}>
              <aside className="rounded-2xl border border-primary/20 bg-primary/5 p-7 h-full">
                <h3 className="flex items-center gap-2 text-lg font-bold text-foreground mb-4">
                  <ShieldCheck size={20} className="text-primary" aria-hidden="true" /> Code ownership
                </h3>
                <ul className="space-y-3">
                  {ownership.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm text-muted">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Terms */}
      <section id="terms" className="section-padding bg-surface">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Engagement Terms"
            title="Trial, Replacement and Cancellation"
            subtitle="Every engagement has a written agreement. These are the terms it covers."
          />
          <dl className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {termList.map((t, i) => (
              <FadeIn key={t.title} delay={(i % 3) * 0.1}>
                <div className="rounded-2xl bg-white border border-gray-100 p-6 h-full">
                  <dt className="text-lg font-bold text-foreground mb-2">{t.title}</dt>
                  <dd className="text-sm text-muted leading-relaxed">{termText(t)}</dd>
                </div>
              </FadeIn>
            ))}
          </dl>
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading
            badge="Tech Expertise"
            title='Technologies Our <span class="gradient-text">Engineers Work With</span>'
            subtitle="Grouped by area, so you can quickly check your stack. If something you use is missing, ask us on the hiring call."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertise.map((group, i) => (
              <FadeIn key={group.title} delay={(i % 3) * 0.1} className="h-full">
                <article className="h-full rounded-3xl bg-white border border-gray-100 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${group.gradient} flex items-center justify-center shrink-0`}
                      aria-hidden="true"
                    >
                      <group.icon size={24} className="text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">{group.title}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2.5" aria-label={`${group.title} technologies`}>
                    {group.technologies.map((tech) => {
                      const TechIcon = tech.icon ?? Code2;
                      return (
                        <li
                          key={tech.name}
                          className="flex items-center gap-2 px-3 py-2 bg-surface rounded-xl text-sm font-medium text-foreground border border-gray-100"
                        >
                          {tech.src ? (
                            <Image src={tech.src} alt="" width={20} height={20} className="w-5 h-5 object-contain shrink-0" />
                          ) : (
                            <TechIcon size={18} className="text-muted shrink-0" aria-hidden="true" />
                          )}
                          {tech.name}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-padding bg-surface">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <SectionHeading badge="FAQ" title="Questions About Hiring" />
          <div className="max-w-3xl mx-auto space-y-4">
            {hiringFaqs.map((f, i) => (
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
      </section>

      {/* Request profiles */}
      <section id="request-profiles" className="section-padding bg-white scroll-mt-24">
        <div className="container-custom mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Request <span className="gradient-text">Developer Profiles</span>
                </h2>
                <p className="text-muted leading-relaxed mb-6">
                  Tell us about the role and we will send matching profiles with skills, seniority and relevant projects.
                  It helps to include:
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'The role and main tech stack',
                    'Seniority you need',
                    'Full-time, part-time or hourly',
                    'Your time zone and the overlap you need',
                    'When you would like the engineer to start',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="p-6 rounded-2xl bg-surface border border-gray-100">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-foreground mb-2">
                    <Users size={20} className="text-primary" aria-hidden="true" /> Prefer to talk it through?
                  </h3>
                  <p className="text-sm text-muted mb-4">Book a 30-minute hiring call to go through the role and terms.</p>
                  <ServiceCta cta={bookCall} className="btn-primary no-underline !text-sm" iconSize={16} />
                </div>
              </FadeIn>
            </div>
            <div className="lg:col-span-3">
              <FadeIn delay={0.1}>
                <div className="rounded-2xl bg-surface border border-gray-100 p-2 md:p-4 min-h-[600px] overflow-hidden">
                  <HubSpotForm region="na2" formId="2a64e92f-43a1-4346-9480-ed84d69aa96e" portalId="245765756" />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
