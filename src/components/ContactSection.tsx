'use client';

import { Mail, MapPin, Clock, Phone, Calendar, ArrowRight } from 'lucide-react';
import FadeIn from '@/components/FadeIn';
import HubSpotForm from '@/components/HubSpotForm';
import { useBooking } from '@/components/BookingProvider';
import { contact, contactForm } from '@/data/company';

const nextSteps = [
  `We review your enquiry and reply within ${contact.responseTime}`,
  'A free 30-minute call to understand your requirements',
  'A practical recommendation: scope, approach and next steps',
];

export default function ContactSection({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const { openBooking } = useBooking();
  const Heading = headingLevel;

  const details = [
    { icon: Phone, label: 'Phone', value: contact.phoneDisplay, href: contact.phoneHref },
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPin, label: 'Location', value: contact.location },
    { icon: Clock, label: 'Business Hours', value: contact.hours },
  ];

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <FadeIn>
              <Heading className="text-3xl font-bold text-foreground mb-6">
                Get in <span className="gradient-text">Touch</span>
              </Heading>
              <p className="text-muted mb-8 leading-relaxed">
                Tell us about your software, mobile or infrastructure needs. We&apos;ll review your requirements and
                discuss a practical next step.
              </p>
              <ul className="space-y-6 mb-10">
                {details.map(({ icon: Icon, label, value, href }) => {
                  const body = (
                    <>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <Icon size={20} className="text-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm text-muted mb-0.5">{label}</p>
                        <p className="font-semibold text-foreground">{value}</p>
                      </div>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a href={href} className="flex items-start gap-4 no-underline group">
                          {body}
                        </a>
                      ) : (
                        <div className="flex items-start gap-4">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </FadeIn>

            <FadeIn delay={0.05}>
              <div className="p-6 rounded-2xl border border-primary/20 bg-primary/5 mb-6">
                <h3 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                  <Calendar size={18} className="text-primary" aria-hidden="true" />
                  Prefer to talk first?
                </h3>
                <p className="text-sm text-muted mb-4">Pick a time for a free 30-minute consultation.</p>
                <button type="button" onClick={openBooking} className="btn-primary no-underline !text-sm">
                  <span>Book a Free Consultation</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="p-6 rounded-2xl bg-surface border border-gray-100">
                <h3 className="text-lg font-bold text-foreground mb-4">What happens next?</h3>
                <ol className="space-y-3">
                  {nextSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-xs font-bold text-primary mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-sm text-muted">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </FadeIn>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <FadeIn delay={0.15}>
              <div className="rounded-2xl bg-surface border border-gray-100 p-2 md:p-4 min-h-[600px] flex flex-col justify-center overflow-hidden">
                <div className="px-6 md:px-8 pt-8">
                  <h2 className="text-2xl font-bold text-foreground mb-2">Send Us an Enquiry</h2>
                  <p className="text-sm text-muted mb-6">
                    Share a short summary of what you need. We reply within {contact.responseTime}.
                  </p>
                </div>

                <HubSpotForm region={contactForm.region} formId={contactForm.formId} portalId={contactForm.portalId} />

                <p className="text-xs text-muted text-center mt-4 mb-8">
                  Prefer email? Write to{' '}
                  <a href={`mailto:${contact.email}`} className="text-primary font-medium">
                    {contact.email}
                  </a>
                  .
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
