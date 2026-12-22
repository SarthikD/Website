import { ChevronDown } from 'lucide-react';
import SectionHeading from '../SectionHeading';

const faqs = [
  {
    q: 'What kinds of projects do you take on?',
    a: 'Full-stack web applications, iOS and Android apps, backend and API integrations, AI/ML features, and cloud work: AWS architecture, migrations, CI/CD and Linux server administration. We also maintain products that other teams built.',
  },
  {
    q: 'Can you manage our AWS or Linux servers without building anything new?',
    a: 'Yes. We take on infrastructure-only engagements: audits, cost optimization, hardening, backups, monitoring and day-to-day administration, either on a part-time retainer or with a dedicated DevOps engineer.',
  },
  {
    q: 'How do you price projects?',
    a: 'Fixed-scope projects are priced per milestone after a short discovery. Dedicated engineers and part-time support are billed monthly. You get a written estimate before any work starts.',
  },
  {
    q: 'How quickly can you start?',
    a: 'Discovery calls can usually happen within a few days. Once scope is agreed, a team or dedicated engineer can typically start within one to two weeks, depending on the skills required.',
  },
  {
    q: 'Who owns the code and the cloud accounts?',
    a: 'You do. Code lives in your repository and infrastructure runs in your cloud accounts from the start. On handover we provide documentation and credentials, so there is no lock-in.',
  },
  {
    q: 'How do we communicate during the project?',
    a: 'You get a named point of contact, weekly demos and written progress updates. Engineers join your Slack or Teams, with working hours that overlap US time zones.',
  },
  {
    q: 'Do you support the product after launch?',
    a: 'Yes. Most clients move to a maintenance or part-time support plan covering monitoring, security updates, bug fixes and continued feature development.',
  },
];

export default function FAQ() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <section id="faq" className="section-padding bg-surface scroll-mt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-custom mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
          <div className="lg:sticky lg:top-28 self-start">
            <SectionHeading
              badge="FAQs"
              title='Questions Buyers <span class="gradient-text">Ask Us</span>'
              subtitle="Can't find what you need? Ask us directly. We reply within one business day."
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
  );
}
