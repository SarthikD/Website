import Link from 'next/link';
import {
  Heart, Landmark, Shield, ShoppingBag, Factory, Rocket, CheckCircle,
} from 'lucide-react';
import FadeIn from '@/components/FadeIn';
import ServiceCta from '@/components/ServiceCta';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Industries We Serve | Software, Cloud & DevOps | YOHOsys',
  description: 'Software development, mobile apps and cloud/DevOps for Healthcare, FinTech, Government, FMCG, Manufacturing and startups: web platforms, backends and infrastructure built for each sector.',
  keywords: 'Healthcare software development, FinTech software, Government digital transformation, FMCG apps, Manufacturing software, startup MVP development',
};

const consultationCta = { label: 'Book a Free Consultation', kind: 'booking' as const };

const industries = [
  {
    icon: Heart,
    name: 'Healthcare',
    solutions: [
      'Unified patient portal with scheduling, messaging and records',
      'Streamlined clinician dashboards for faster workflows',
      'Intuitive telehealth with video, chat and prescription tools',
      'Built-in HIPAA-compliant architecture from day one',
    ],
    useCases: ['Patient management apps', 'Telehealth platforms', 'Medical device companions', 'Health records portals'],
    color: 'from-rose-500 to-red-600',
    bgColor: 'bg-rose-50',
    iconColor: 'text-rose-600',
  },
  {
    icon: Landmark,
    name: 'Finance & FinTech',
    solutions: [
      'Sleek, modern banking interfaces with biometric auth',
      'Real-time dashboards with advanced charting',
      'Compliance-first architecture with audit trails',
      'Unified Flutter codebase for iOS, Android and web',
    ],
    useCases: ['Digital banking apps', 'Investment trackers', 'Payment gateways', 'Insurance platforms'],
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Shield,
    name: 'Government',
    solutions: [
      'Modern citizen portals with step-by-step workflows',
      'WCAG 2.1 AA compliance baked into every screen',
      'Offline-first PWA architecture for all connectivity levels',
      'Built-in multi-language and RTL support',
    ],
    useCases: ['Citizen service portals', 'Permit & licensing systems', 'Public information apps', 'Emergency notification systems'],
    color: 'from-purple-500 to-violet-600',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
  },
  {
    icon: ShoppingBag,
    name: 'FMCG & Retail',
    solutions: [
      'Integrated D2C app with real-time inventory sync',
      'Field sales app with offline ordering capability',
      'AI-driven loyalty and recommendation engine',
      'Live order tracking with maps and push notifications',
    ],
    useCases: ['D2C marketplace apps', 'Field force automation', 'Loyalty & rewards platforms', 'Supply chain tracking'],
    color: 'from-orange-500 to-amber-600',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    icon: Factory,
    name: 'Manufacturing',
    solutions: [
      'IoT companion apps connecting to factory sensors',
      'Predictive maintenance dashboards with alerts',
      'Mobile quality inspection with photo documentation',
      'End-to-end supply chain tracking application',
    ],
    useCases: ['IoT monitoring apps', 'Quality management systems', 'Warehouse management', 'Predictive maintenance'],
    color: 'from-gray-600 to-slate-700',
    bgColor: 'bg-gray-50',
    iconColor: 'text-gray-600',
  },
  {
    icon: Rocket,
    name: 'Startups',
    solutions: [
      'Scoped MVPs on web and mobile, with a written estimate before work starts',
      'Dedicated full-stack and DevOps engineers, full-time or part-time',
      'Single codebase covers iOS, Android and web',
      'Flexible architecture built for rapid iteration',
    ],
    useCases: ['MVP development', 'Seed-to-Series A products', 'Rapid prototyping', 'Product market fit testing'],
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
];

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-16 bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="container-custom mx-auto px-4 lg:px-8">
          <FadeIn>
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium mb-4 bg-primary/10 text-primary border border-primary/20">
              Industries We Serve
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground mb-6">
              Domain Expertise That<br />
              <span className="gradient-text">Drives Real Results</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-muted max-w-2xl leading-relaxed mb-8">
              We don&apos;t just build apps we solve industry-specific problems. Our deep domain knowledge means faster requirements gathering, smarter architecture and apps that work in the real world.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4">
              <ServiceCta cta={consultationCta} className="btn-primary no-underline justify-center" />
              <Link href="/services/" className="btn-secondary no-underline justify-center">
                <span>Explore Services</span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto px-4 lg:px-8 space-y-24">
          {industries.map((ind, i) => (
            <FadeIn key={ind.name} delay={0.1}>
              <article className={`grid lg:grid-cols-2 gap-12 items-start ${i % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <div className={i % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${ind.color} flex items-center justify-center mb-6`} aria-hidden="true">
                    <ind.icon size={28} className="text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">{ind.name}</h2>

                  <div className="mb-8">
                    <h3 className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-3">Our Solutions</h3>
                    <ul className="space-y-2" aria-label={`${ind.name} Industry Solutions`}>
                      {ind.solutions.map((s) => (
                        <li key={s} className="flex items-start gap-2 text-sm text-muted">
                          <CheckCircle size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ServiceCta cta={consultationCta} className="btn-primary no-underline text-sm" iconSize={16} />
                </div>

                {/* Use Cases Card */}
                <div className={i % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className={`rounded-3xl ${ind.bgColor} p-8 md:p-10`} aria-label={`${ind.name} Example Use Cases`}>
                    <h3 className="text-lg font-bold text-foreground mb-6">Example Use Cases</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {ind.useCases.map((uc) => (
                        <div key={uc} className="bg-white rounded-xl p-4 shadow-sm">
                          <p className="text-sm font-medium text-foreground">{uc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
