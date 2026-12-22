import type { Metadata } from 'next';
import { SITE_URL } from '@/data/services';

export const metadata: Metadata = {
  title: 'About YOHOSys | Software Engineering, Cloud & DevOps Partner',
  description:'YOHOSys helps businesses build, scale and maintain reliable digital products through web and mobile development, backend engineering, AI/ML, AWS cloud infrastructure and DevOps. US-based leadership in Tysons Corner, VA, with global delivery.',
  keywords: [
    'about YOHOSys',
    'software engineering company',
    'software development company Virginia',
    'cloud engineering services',
    'AI/ML development company',
    'AWS and DevOps services',
    'dedicated software developers',
    'application maintenance and support',
    'Tysons Corner software company',
  ],
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
