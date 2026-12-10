'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useBooking } from './BookingProvider';
import type { Cta } from '@/data/services';

interface ServiceCtaProps {
  cta: Cta;
  className?: string;
  iconSize?: number;
}

/** Renders a division's primary call to action: opens the booking modal, or links to a page. */
export default function ServiceCta({ cta, className = 'btn-primary no-underline', iconSize = 18 }: ServiceCtaProps) {
  const { openBooking } = useBooking();
  const content = (
    <>
      <span>{cta.label}</span>
      <ArrowRight size={iconSize} aria-hidden="true" />
    </>
  );

  if (cta.kind === 'link') {
    return (
      <Link href={cta.href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" onClick={openBooking} className={className}>
      {content}
    </button>
  );
}
