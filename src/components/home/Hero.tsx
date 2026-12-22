'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Code2,
  Smartphone,
  Server,
  Cloud,
  CheckCircle2,
  GitBranch,
  Terminal,
  BrainCircuit,
  Palette,
} from 'lucide-react';
import FadeIn from '../FadeIn';
import { useBooking } from '../BookingProvider';

const capabilities = [
  { icon: Code2, label: 'Full-stack web' },
  { icon: Smartphone, label: 'Mobile apps' },
  { icon: Server, label: 'Backend & APIs' },
  { icon: BrainCircuit, label: 'AI/ML features' },
  { icon: Cloud, label: 'AWS, DevOps & Linux' },
  { icon: Palette, label: 'UI/UX design' },
];

const pipeline = [
  { step: 'Build', detail: 'next build · 42s' },
  { step: 'Test', detail: '318 passed' },
  { step: 'Deploy', detail: 'AWS · us-east-1' },
];

export default function Hero() {
  const { openBooking } = useBooking();
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-purple-50/40 to-blue-50/40" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-full blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#7c3aed 1px, transparent 1px), linear-gradient(90deg, #7c3aed 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container-custom mx-auto px-4 lg:px-8 pt-36 pb-20 lg:pb-28 relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
          {/* Left - content */}
          <div>
            <FadeIn>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 mb-6">
                Software · AI/ML · Cloud · DevOps
              </span>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight text-foreground mb-6">
                Your Technology Partner for{' '}
                <span className="gradient-text">Software Development, Cloud &amp; DevOps</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-lg text-muted leading-relaxed mb-8 max-w-xl">
                We help startups and growing businesses build, scale and maintain digital
                products through full-stack engineering, mobile applications, backend
                integrations, AI/ML features and reliable cloud infrastructure.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button onClick={openBooking} className="btn-primary no-underline text-base justify-center">
                  <span>Book a Free Consultation</span>
                  <ArrowRight size={18} />
                </button>
                <Link href="#services" className="btn-secondary no-underline text-base justify-center">
                  <span>Explore Our Services</span>
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3 max-w-md">
                {capabilities.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-primary" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          {/* Right - software + cloud visual */}
          <FadeIn direction="left" delay={0.3} className="hidden lg:block">
            <div className="relative" aria-hidden="true">
              <div className="rounded-3xl gradient-border p-[2px] shadow-xl shadow-primary/10">
                <div className="bg-white rounded-3xl p-6 space-y-4">
                  {/* Code card */}
                  <div className="rounded-2xl bg-surface-dark text-[13px] font-mono leading-6 overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-xs text-gray-400">api/orders/route.ts</span>
                    </div>
                    <pre className="px-4 py-3 text-gray-300 whitespace-pre">
<span className="text-primary-light">export async function</span> <span className="text-sky-300">POST</span>(req) {'{'}{'\n'}
{'  '}<span className="text-primary-light">const</span> order = <span className="text-primary-light">await</span> db.orders.create(…){'\n'}
{'  '}<span className="text-primary-light">await</span> queue.publish(<span className="text-emerald-300">&apos;order.created&apos;</span>, order){'\n'}
{'  '}<span className="text-primary-light">return</span> Response.json(order){'\n'}
{'}'}
                    </pre>
                  </div>

                  {/* Pipeline card */}
                  <div className="rounded-2xl border border-gray-100 bg-surface p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-muted mb-3">
                      <GitBranch size={14} className="text-primary" />
                      main · CI/CD pipeline
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {pipeline.map((p) => (
                        <div key={p.step} className="rounded-xl bg-white border border-gray-100 p-3">
                          <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                            <CheckCircle2 size={15} className="text-emerald-500" />
                            {p.step}
                          </div>
                          <p className="text-[11px] text-muted mt-1">{p.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Infra card */}
                  <div className="rounded-2xl border border-gray-100 p-4 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0">
                      <Terminal size={20} className="text-white" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['EC2', 'RDS', 'CloudFront', 'Docker', 'Ubuntu Linux', 'Terraform'].map((t) => (
                        <span key={t} className="px-2.5 py-1 rounded-full bg-primary/5 border border-primary/15 text-xs font-medium text-primary">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
