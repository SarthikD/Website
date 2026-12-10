'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

interface HubSpotFormProps {
  region: string;
  formId: string;
  portalId: string;
}

export default function HubSpotForm({ region, formId, portalId }: HubSpotFormProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="hubspot-form-container w-full">
      <Script
        src={`https://js-${region}.hsforms.net/forms/embed/${portalId}.js`}
        strategy="afterInteractive"
        onLoad={() => setIsLoaded(true)}
      />
      <div 
        className="hs-form-frame" 
        data-region={region} 
        data-form-id={formId} 
        data-portal-id={portalId}
      ></div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .hs-form-frame {
          width: 100% !important;
          min-height: 500px;
        }
        
        .hubspot-form-container iframe {
          border: none !important;
          width: 100% !important;
          border-radius: 1rem;
        }
      `}} />
    </div>
  );
}
