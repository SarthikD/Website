'use client';

import React, { createContext, useContext, useState } from 'react';
import { X } from 'lucide-react';
import { contact } from '@/data/company';

interface BookingContextType {
  openBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openBooking = () => setIsOpen(true);
  const closeBooking = () => setIsOpen(false);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={closeBooking}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-5xl h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 fade-in duration-300 flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-lg font-bold text-foreground">Book a Free Consultation</h3>
              <button 
                onClick={closeBooking}
                className="p-2 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>
            
            {/* Calendly Iframe */}
            <div className="flex-1 w-full bg-white lg:p-4">
              <iframe 
                src={contact.bookingUrl}
                title="Book a Free Consultation" 
                width="100%" 
                height="100%" 
                frameBorder="0"
                className="rounded-xl overflow-hidden"
              />
            </div>
          </div>
        </div>
      )}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}
