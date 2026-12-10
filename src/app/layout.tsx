import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { BookingProvider } from "@/components/BookingProvider";
import Script from "next/script";
import { company, contact } from "@/data/company";

/** Site-wide positioning. Pages that set their own metadata override these. */
const SITE_TITLE = "YOHOsys | Software Development, Cloud & DevOps Partner";
const SITE_DESCRIPTION =
  "YOHOsys helps startups and growing businesses build, scale and maintain digital products through full-stack engineering, mobile applications, backend integrations and reliable cloud infrastructure.";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords:
    "software development company, full-stack development, mobile app development, backend and API development, AWS cloud services, DevOps services, Linux server administration, dedicated developers",
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_US",
    siteName: company.name,
  },
  alternates: {
    canonical: 'https://yohosys.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

import { Toaster } from "react-hot-toast";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <Toaster position="top-center" reverseOrder={false} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": company.name,
              "url": "https://yohosys.com",
              "logo": "https://yohosys.com/logo.svg",
              "description": SITE_DESCRIPTION,
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Tysons Corner",
                "addressRegion": "VA",
                "addressCountry": "US"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": contact.phoneE164,
                "email": contact.email,
                "contactType": "customer service",
                "areaServed": "US",
                "availableLanguage": "en"
              }
            }),
          }}
        />
        <Script
          id="tawk-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/66fcb295e5982d6c7bb77119/1i95hj6g6';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
        <BookingProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingCTA />
        </BookingProvider>
      </body>
    </html>
  );
}
