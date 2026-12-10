import React from 'react';
import Image from 'next/image';

const FlutterFlowIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
    <Image
      src="/ic_flutter-flow.svg"
      alt="FlutterFlow"
      width={size}
      height={size}
      className="object-contain"
    />
  </div>
);

export default FlutterFlowIcon;
