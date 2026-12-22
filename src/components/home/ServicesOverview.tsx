import Link from 'next/link';
import { Code2, Cloud, Users, ArrowRight, Check } from 'lucide-react';
import FadeIn from '../FadeIn';
import SectionHeading from '../SectionHeading';

const divisions = [
  {
    icon: Code2,
    eyebrow: 'Build',
    title: 'Software & Product Engineering',
    description:
      'Design and build the product itself: web platforms, mobile apps and the backend that powers them.',
    services: [
      { name: 'Full-stack web applications', href: '/services/full-stack-development/' },
      { name: 'iOS & Android apps (Flutter, FlutterFlow)', href: '/services/mobile-app-development/' },
      { name: 'Backend, APIs & integrations', href: '/services/backend-development/' },
      { name: 'AI/ML features & models', href: '/services/ai-ml-development/' },
      { name: 'UI/UX design', href: '/services/ui-ux-design/' },
      { name: 'QA & test automation', href: '/services/qa-testing/' },
    ],
    href: '/services/#software',
    cta: 'Explore product engineering',
    accent: 'from-purple-500 to-violet-600',
  },
  {
    icon: Cloud,
    eyebrow: 'Run',
    title: 'Cloud, DevOps & Infrastructure',
    description:
      'Deploy, secure and operate your systems so releases are routine and production stays healthy.',
    services: [
      { name: 'AWS architecture, migration & cost optimization', href: '/services/aws-cloud-services/' },
      { name: 'Linux server administration & hardening', href: '/services/linux-administration/' },
      { name: 'CI/CD pipelines (GitHub Actions, GitLab)', href: '/services/devops-services/' },
      { name: 'Docker, Kubernetes & Terraform', href: '/services/devops-services/' },
      { name: 'Monitoring, backups & incident response', href: '/services/linux-administration/' },
    ],
    href: '/services/cloud-devops/',
    cta: 'Explore cloud & DevOps',
    accent: 'from-blue-500 to-cyan-500',
    featured: true,
  },
  {
    icon: Users,
    eyebrow: 'Extend',
    title: 'Dedicated Engineering & Support',
    description:
      'Add capacity to your team, or hand us ongoing maintenance of a product that is already live.',
    services: [
      { name: 'Dedicated developers & DevOps engineers', href: '/services/dedicated-developers/' },
      { name: 'Part-time & fractional engineering', href: '/hire-developers' },
      { name: 'Maintenance & support retainers', href: '/services/application-maintenance/' },
      { name: 'Code audits & legacy modernization', href: '/services/application-maintenance/' },
    ],
    href: '/services/#support',
    cta: 'Explore engagement options',
    accent: 'from-emerald-500 to-teal-600',
  },
];

export default function ServicesOverview() {
  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden scroll-mt-24">
      <div className="container-custom mx-auto px-4 lg:px-8">
        <SectionHeading
          badge="What We Do"
          title='Three Ways We Help You <span class="gradient-text">Build and Run Software</span>'
          subtitle="One partner across the whole lifecycle: engineering the product, running it in the cloud, and supporting it after launch."
        />

        <div className="grid lg:grid-cols-3 gap-6">
          {divisions.map((d, i) => (
            <FadeIn key={d.title} delay={i * 0.1} className="h-full">
              <article
                className={`relative h-full flex flex-col rounded-3xl p-8 bg-white card-hover ${
                  d.featured ? 'border-2 border-primary/25 shadow-lg shadow-primary/5' : 'border border-gray-100'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${d.accent} flex items-center justify-center`}>
                    <d.icon size={26} className="text-white" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted">{d.eyebrow}</span>
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-3">{d.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-6">{d.description}</p>

                <ul className="space-y-3 mb-8 flex-1">
                  {d.services.map((s) => (
                    <li key={s.name}>
                      <Link
                        href={s.href}
                        className="flex items-start gap-2.5 text-sm text-foreground hover:text-primary transition-colors no-underline"
                      >
                        <Check size={16} className="text-primary mt-0.5 shrink-0" aria-hidden="true" />
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href={d.href}
                  className="group inline-flex items-center gap-2 text-primary font-semibold text-sm no-underline"
                >
                  {d.cta}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
