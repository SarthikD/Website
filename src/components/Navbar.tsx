'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Phone, ArrowRight } from 'lucide-react';
import { useBooking } from './BookingProvider';
import { contact } from '@/data/company';
import { divisions, divisionHref, servicesInDivision, serviceHref } from '@/data/services';

const serviceGroups = divisions.map((d) => ({
  title: d.title,
  href: divisionHref(d),
  items: servicesInDivision(d.id).map((s) => ({ name: s.title, href: serviceHref(s.slug) })),
}));

const navLinks: { name: string; href: string; groups?: typeof serviceGroups }[] = [
  { name: 'Services', href: '/services/', groups: serviceGroups },
  { name: 'Industries', href: '/industries' },
  { name: 'Hire Developers', href: '/hire-developers' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'About', href: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { openBooking } = useBooking();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-200/60'
          : 'bg-white/80 backdrop-blur-lg border-b border-gray-100/50'
      }`}
    >
      <div className="container-custom mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 no-underline shrink-0">
            <img src="/logo.svg" alt="YOHOsys logo" className="w-10 h-10 object-contain" />
            <span className="text-lg font-bold text-foreground">
              YOHO<span className="gradient-text">Sys</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.groups && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-primary hover:bg-primary/5 transition-all duration-200 no-underline flex items-center gap-1"
                >
                  {link.name}
                  {link.groups && <ChevronDown size={14} className="text-gray-400" />}
                </Link>
                {link.groups && activeDropdown === link.name && (
                  <div className="absolute top-full left-0 pt-1">
                    <div className="w-[760px] bg-white rounded-xl shadow-2xl border border-gray-100 p-5 grid grid-cols-3 gap-5">
                      {link.groups.map((group) => (
                        <div key={group.title}>
                          <Link
                            href={group.href}
                            className="block text-xs font-semibold uppercase tracking-wider text-primary mb-2 px-2 no-underline hover:underline"
                          >
                            {group.title}
                          </Link>
                          {group.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="block px-2 py-2 rounded-lg text-sm text-gray-600 hover:text-primary hover:bg-primary/5 transition-colors no-underline"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                      <Link
                        href="/services/"
                        className="col-span-3 border-t border-gray-100 pt-3 px-2 text-sm font-semibold text-primary no-underline flex items-center gap-1.5"
                      >
                        View all services <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Phone */}
          <div className="hidden lg:flex items-center gap-4">
            <a href={contact.phoneHref} className="btn-secondary !py-2 !px-5 !text-sm no-underline flex items-center gap-2">
              <Phone size={15} aria-hidden="true" />
              <span>Call Us</span>
            </a>
            <button 
              onClick={openBooking}
              className="btn-primary !py-2 !px-5 !text-sm no-underline"
            >
              <span className="whitespace-nowrap">Book a Free Consultation</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 py-4 space-y-0.5">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-primary hover:bg-primary/5 rounded-lg no-underline transition-colors"
                >
                  {link.name}
                </Link>
                {link.groups && (
                  <div className="ml-4 space-y-2 pb-2">
                    {link.groups.map((group) => (
                      <div key={group.title}>
                        <p className="px-4 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">{group.title}</p>
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-4 py-2 text-sm text-gray-500 hover:text-primary no-underline transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 mt-2 border-t border-gray-100">
              <a href={contact.phoneHref} className="btn-secondary w-full justify-center !py-2.5 no-underline flex items-center gap-2">
                <Phone size={15} aria-hidden="true" />
                <span>Call {contact.phoneDisplay}</span>
              </a>
              <button 
                onClick={() => {
                  setMobileOpen(false);
                  openBooking();
                }}
                className="btn-primary w-full justify-center mt-2 no-underline"
              >
                <span className="whitespace-nowrap">Book a Free Consultation</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>

  );
}
