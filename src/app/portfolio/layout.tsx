import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Case Studies | Mobile, Full-Stack, Backend & Cloud Engineering | YOHOSys',
  description:
    'Case studies from YOHOSys: iOS and Android apps, full-stack web platforms, API and payment integrations, and AWS-hosted systems. Each covers the business challenge, our role, the architecture and what was delivered.',
  keywords:
    'software development case studies, mobile app case studies, full-stack platform, API integration, AWS, Stripe integration, YOHOSys portfolio',
  openGraph: {
    title: 'Case Studies | YOHOSys',
    description:
      'Mobile, full-stack, backend and cloud engineering work: the challenge, our role, the architecture and the outcome.',
    type: 'website',
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
