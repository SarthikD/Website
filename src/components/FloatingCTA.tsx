'use client';

import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { useBooking } from './BookingProvider';

export default function FloatingCTA() {
  const [isHovered, setIsHovered] = useState(false);
  const { openBooking } = useBooking();

  return (
    <div 
      className="fixed bottom-4 left-4 sm:bottom-8 sm:left-8 z-[100] flex flex-col items-start gap-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Tooltip/Label */}
      <div className={`px-4 py-2 bg-gray-900/90 text-white rounded-xl shadow-2xl mb-2 transition-all duration-300 backdrop-blur-sm ${isHovered ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-4 invisible'}`}>
        <p className="text-xs font-bold whitespace-nowrap tracking-wide uppercase">Book a Free Consultation</p>
        {/* Triangle arrow */}
        <div className="absolute -bottom-1 left-6 w-2.5 h-2.5 bg-gray-900/90 rotate-45 transform" />
      </div>
      
      {/* Main button */}
      <button 
        onClick={openBooking}
        className="w-12 h-12 sm:w-14 sm:h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/30 hover:shadow-primary/50 hover:scale-110 active:scale-95 transition-all duration-300 group relative"
        aria-label="Book a Free Consultation"
      >
        <Calendar size={24} className="group-hover:rotate-12 transition-transform" />
      </button>
    </div>
  );
}
