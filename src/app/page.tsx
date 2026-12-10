import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import TrustBar from '@/components/home/TrustBar';
import ServicesOverview from '@/components/home/ServicesOverview';
import WhoWeHelp from '@/components/home/WhoWeHelp';
import Portfolio from '@/components/home/Portfolio';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import EngagementModels from '@/components/home/EngagementModels';
import TechStack from '@/components/home/TechStack';
import Process from '@/components/home/Process';
import FAQ from '@/components/home/FAQ';

export const metadata: Metadata = {
  title: 'YOHOsys | Software Development, Cloud & DevOps Partner',
  description:
    'YOHOsys helps startups and growing businesses build, scale and maintain digital products: full-stack web, mobile apps, backend integrations, AWS, DevOps and Linux administration.',
  openGraph: {
    title: 'YOHOsys | Software Development, Cloud & DevOps Partner',
    description:
      'Full-stack engineering, mobile apps, backend integrations and reliable cloud infrastructure for startups and growing businesses.',
    type: 'website',
    siteName: 'YOHOsys',
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <WhoWeHelp />
      <Portfolio />
      <WhyChooseUs />
      <EngagementModels />
      <TechStack />
      <Process />
      <FAQ />
    </>
  );
}
