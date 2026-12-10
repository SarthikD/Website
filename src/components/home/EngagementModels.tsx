'use client';

import { Target, UserPlus, Clock, Wrench, ArrowRight } from 'lucide-react';
import FadeIn from '../FadeIn';
import SectionHeading from '../SectionHeading';
import { useBooking } from '../BookingProvider';

const models = [
  {
    icon: Target,
    title: 'Fixed-scope project',
    bestFor: 'MVPs, new products, defined migrations',
    points: ['Agreed scope, timeline and price', 'Milestone-based payments', 'Warranty period after launch'],
  },
  {
    icon: UserPlus,
    title: 'Dedicated developer or team',
    bestFor: 'Ongoing roadmaps, team extension',
    points: ['Full-time engineers on your team', 'Your tools, standups and sprints', 'Scale up or down monthly'],
    popular: true,
  },
  {
    icon: Clock,
    title: 'Part-time support',
    bestFor: 'Fractional DevOps or engineering help',
    points: ['Reserved hours each month', 'Senior engineer on call', 'Good fit for AWS & Linux admin'],
  },
  {
    icon: Wrench,
    title: 'Ongoing maintenance',
    bestFor: 'Live products that need care',
    points: ['Updates, patches and monitoring', 'Bug fixes and small enhancements', 'Agreed response times'],
  },
];

export default function EngagementModels() {
  const { openBooking } = useBooking();
  return (
    <section className="section-padding bg-white">
      <div className="container-custom mx-auto px-4 lg:px-8">
        <SectionHeading
          badge="Engagement Models"
          title='Work With Us the Way That <span class="gradient-text">Suits Your Stage</span>'
          subtitle="Choose the model that fits your project today and switch as it evolves."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {models.map((m, i) => (
            <FadeIn key={m.title} delay={i * 0.1} className="h-full">
              <div
                className={`relative h-full flex flex-col p-7 rounded-2xl bg-white card-hover ${
                  m.popular ? 'border-2 border-primary/30' : 'border border-gray-100'
                }`}
              >
                {m.popular && (
                  <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold">
                    Most requested
                  </span>
                )}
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
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-10 text-center">
            <button onClick={openBooking} className="inline-flex items-center gap-2 text-primary font-semibold">
              Not sure which fits? Talk it through with us
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
