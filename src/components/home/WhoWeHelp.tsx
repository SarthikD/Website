import { Rocket, Building2, Code2, PenTool } from 'lucide-react';
import FadeIn from '../FadeIn';
import SectionHeading from '../SectionHeading';

const audiences = [
  {
    icon: Rocket,
    title: 'Startups & SaaS',
    need: 'Launch an MVP, then scale it without a rewrite.',
    how: 'Product engineering from first release through growth, with cloud infrastructure that grows alongside usage.',
  },
  {
    icon: Building2,
    title: 'Small & mid-sized businesses',
    need: 'Modernize systems and automate operations.',
    how: 'Custom portals, internal tools, integrations, and managed AWS or Linux hosting your team doesn’t have to babysit.',
  },
  {
    icon: Code2,
    title: 'Software companies',
    need: 'More engineering or DevOps capacity, fast.',
    how: 'Dedicated developers and DevOps engineers who work inside your repos, rituals and tools.',
  },
  {
    icon: PenTool,
    title: 'Design & product agencies',
    need: 'A reliable engineering partner behind your designs.',
    how: 'White-label build, deployment and post-launch support so you can sell the full project.',
  },
];

export default function WhoWeHelp() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-custom mx-auto px-4 lg:px-8">
        <SectionHeading
          badge="Who We Help"
          title='Built for Teams That Need to <span class="gradient-text">Ship and Keep Running</span>'
          subtitle="We work best with organizations that need senior engineering without building a large in-house team."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((a, i) => (
            <FadeIn key={a.title} delay={i * 0.1} className="h-full">
              <div className="h-full p-7 rounded-2xl bg-white border border-gray-100 card-hover">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <a.icon size={22} className="text-primary" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{a.title}</h3>
                <p className="text-sm font-semibold text-foreground/80 mb-2">{a.need}</p>
                <p className="text-sm text-muted leading-relaxed">{a.how}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
