import type { Metadata } from 'next';
import { SITE_URL } from '@/data/services';

export const metadata: Metadata = {
  title: 'Contact YOHOSys | Book a Free Consultation',
  description:
    'Tell us about your software, mobile app, cloud or infrastructure needs. Send an enquiry or book a free 30-minute consultation with YOHOSys in Tysons Corner, VA.',
  keywords:
    'contact YOHOSys, software development consultation, mobile app development quote, cloud and DevOps consultation, hire developers',
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
