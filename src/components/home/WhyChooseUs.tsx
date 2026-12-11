import { MessageSquare, Layers, ListChecks, SlidersHorizontal, LifeBuoy, ShieldCheck } from 'lucide-react';
import FadeIn from '../FadeIn';
import SectionHeading from '../SectionHeading';

const reasons = [
  {
    icon: MessageSquare,
    title: 'Clear, regular communication',
    description:
      'A named lead, weekly demos and written status updates. You get overlapping hours with US time zones and direct access to the engineers on Slack or Teams.',
  },
  {
    icon: Layers,
    title: 'Breadth across the stack',
    description:
      'Frontend, mobile, backend, AWS and Linux under one roof, so nothing gets lost between an app agency and a hosting vendor.',
  },
  {
    icon: ListChecks,
    title: 'A delivery process you can see',
    description:
      'Scoped milestones, code in your repository from day one, automated tests and CI/CD. You always know what shipped and what’s next.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Flexible engagement',
    description:
      'Start with a fixed-scope project, add a dedicated engineer, or keep a part-time retainer. Change the model as your needs change.',
  },
  {
    icon: LifeBuoy,
    title: 'Support after launch',
    description:
      'Maintenance, monitoring, security patching and feature work continue after go-live, from the same team that built it.',
  },
  {
    icon: ShieldCheck,
    title: 'You own everything',
    description:
      'Source code, cloud accounts, credentials and documentation stay in your name. No lock-in and a clean handover whenever you want one.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding mesh-gradient relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container-custom mx-auto px-4 lg:px-8 relative z-10">
        <SectionHeading
          badge="Why YOHOSys"
          title='One Partner From <span class="text-primary-light">First Commit to Production</span>'
          subtitle="How we work matters as much as what we build. Here's what clients can expect."
          light
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <FadeIn key={r.title} delay={i * 0.08} className="h-full">
              <div className="p-8 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-sm card-hover card-hover-dark h-full">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6">
                  <r.icon size={22} className="text-primary-light" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{r.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{r.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
