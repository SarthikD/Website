'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { useBooking } from './BookingProvider';
import { servicesInDivision, serviceHref } from '@/data/services';
import { contact, legalLinks, socialLinks } from '@/data/company';

const companyLinks = [
  { name: 'About Us', href: '/about/' },
  { name: 'Case Studies', href: '/portfolio/' },
  { name: 'Industries', href: '/industries/' },
  { name: 'Hire Developers', href: '/hire-developers/' },
  { name: 'Contact Us', href: '/contact/' },
];

/** Footer lists the build and run services; the support division is reached via Hire Developers. */
const footerServices = [...servicesInDivision('software'), ...servicesInDivision('cloud')];

const publishedLegalLinks = legalLinks.filter((l): l is { name: string; href: string } => Boolean(l.href));
const publishedSocialLinks = socialLinks.filter((l): l is { name: string; href: string } => Boolean(l.href));

const linkClass = 'text-gray-400 hover:text-white transition-colors text-sm no-underline';

export default function Footer() {
  const { openBooking } = useBooking();
  return (
    <footer className="bg-surface-darker text-white">
      {/* CTA Strip */}
      <div className="gradient-bg">
        <div className="container-custom mx-auto px-4 lg:px-8 py-16 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Ready to Build, Improve or Scale<br className="hidden md:block" /> Your Technology?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Tell us about your software, mobile or infrastructure needs. We&apos;ll review your requirements and discuss a
            practical next step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={openBooking}
              className="px-8 py-4 bg-white text-primary rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-all no-underline shadow-lg"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-custom mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2">
            <Link href="/" className="flex items-center gap-2 no-underline mb-6">
              <img src="/logo.svg" alt="YOHOSys logo" className="w-10 h-10 object-contain" />
              <span className="text-xl font-bold text-white">
                YOHOS<span className="text-primary-light">ys</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm leading-relaxed">
              YOHOSys builds, runs and supports software for growing businesses: web and mobile products, cloud and
              DevOps infrastructure, and dedicated engineering teams.
            </p>
            <address className="space-y-3 not-italic">
              <a href={contact.phoneHref} className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors no-underline">
                <Phone size={16} className="text-primary-light" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors no-underline">
                <Mail size={16} className="text-primary-light" aria-hidden="true" />
                {contact.email}
              </a>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin size={16} className="text-primary-light flex-shrink-0" aria-hidden="true" />
                {contact.location}
              </div>
            </address>
            {publishedSocialLinks.length > 0 && (
              <ul className="flex flex-wrap gap-4 mt-6">
                {publishedSocialLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Services: software and cloud divisions together */}
          <nav aria-label="Services" className="sm:col-span-2">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              <Link href="/services/" className="text-white hover:text-primary-light no-underline">
                Services
              </Link>
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {footerServices.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={linkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} YOHOSys. All rights reserved.
          </p>
          {publishedLegalLinks.length > 0 && (
            <ul className="flex gap-6">
              {publishedLegalLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-500 hover:text-white transition-colors text-sm no-underline">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
