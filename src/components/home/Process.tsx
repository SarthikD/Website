import { Search, ClipboardList, Code2, TestTube, Rocket, LifeBuoy } from 'lucide-react';
import FadeIn from '../FadeIn';
import SectionHeading from '../SectionHeading';

const steps = [
  {
    icon: Search,
    title: 'Discover',
    description: 'Understand goals, users, existing systems and constraints.',
    output: 'Discovery notes & recommendation',
  },
  {
    icon: ClipboardList,
    title: 'Plan',
    description: 'Define scope, architecture, milestones and the right engagement model.',
    output: 'Scope, estimate & roadmap',
  },
  {
    icon: Code2,
    title: 'Build',
    description: 'Short sprints with weekly demos and code in your repository from day one.',
    output: 'Working software every sprint',
  },
  {
    icon: TestTube,
    title: 'Test',
    description: 'Automated and manual testing for functionality, performance and security.',
    output: 'Test reports & sign-off',
  },
  {
    icon: Rocket,
    title: 'Deploy',
    description: 'CI/CD releases to AWS, app stores or your infrastructure, with rollback ready.',
    output: 'Production release',
  },
  {
    icon: LifeBuoy,
    title: 'Support',
    description: 'Monitoring, maintenance, patching and continued improvements after launch.',
    output: 'Maintenance plan',
  },
];

export default function Process() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom mx-auto px-4 lg:px-8">
        <SectionHeading
          badge="Delivery Process"
          title='Discover → Plan → Build → <span class="gradient-text">Test → Deploy → Support</span>'
          subtitle="The same six steps whether we're building a new product or taking over infrastructure you already run."
        />

        <div className="relative">
          {/* connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-7 left-[8%] right-[8%] h-px bg-gradient-to-r from-primary/30 via-secondary/30 to-accent/30"
            aria-hidden="true"
          />
          <ol className="relative grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
          {steps.map((s, i) => (
            <li key={s.title}>
              <FadeIn delay={i * 0.08} className="relative flex flex-col items-start lg:items-center lg:text-center">
                <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 mb-4">
                  <s.icon size={24} className="text-white" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed mb-3">{s.description}</p>
                <p className="text-xs font-medium text-foreground bg-surface border border-gray-100 rounded-full px-3 py-1">
                  {s.output}
                </p>
              </FadeIn>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
