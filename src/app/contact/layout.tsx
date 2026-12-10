import type { Metadata } from 'next';
import { SITE_URL } from '@/data/services';

export const metadata: Metadata = {
  title: 'Contact YOHOsys | Book a Free Consultation',
  description:
    'Tell us about your software, mobile app, cloud or infrastructure needs. Send an enquiry or book a free 30-minute consultation with YOHOsys in Tysons Corner, VA.',
  keywords:
    'contact YOHOsys, software development consultation, mobile app development quote, cloud and DevOps consultation, hire developers',
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
