'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Home } from 'lucide-react';
import FadeIn from '@/components/FadeIn';

export default function NotFound() {
  return (
    <main className="fixed inset-0 z-[100] bg-white flex items-center justify-center overflow-hidden px-4">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container-custom mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="relative w-full max-w-md mx-auto mb-10">
              <Image 
                src="/ic_page-not-found.svg" 
                alt="Page Not Found" 
                width={500} 
                height={370}
                className="w-full h-auto drop-shadow-xl"
                priority
              />
            </div>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <div className="flex items-center justify-center">
              <Link 
                href="/" 
                className="group flex items-center gap-3 px-8 py-4 rounded-2xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all duration-300 shadow-lg shadow-primary/10 hover:shadow-primary/30 no-underline"
              >
                <Home size={22} className="group-hover:scale-110 transition-transform" />
                <span className="text-lg">Return Home</span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </main>
  );
}
