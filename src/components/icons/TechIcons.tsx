import React from 'react';
import Image from 'next/image';

interface IconProps {
  size?: number;
  className?: string;
}

const IconWrapper = ({ src, alt, size, className }: { src: string, alt: string, size: number, className: string }) => (
  <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
    <Image src={src} alt={alt} width={size} height={size} className="w-full h-full object-contain" />
  </div>
);

export const FlutterFlowIcon = (props: IconProps) => <IconWrapper src="/ic_flutter-flow.svg" alt="FlutterFlow" {...props} size={props.size || 24} className={props.className || ""} />;
export const FlutterIcon = (props: IconProps) => <IconWrapper src="/ic_flutter.svg" alt="Flutter" {...props} size={props.size || 24} className={props.className || ""} />;
export const FirebaseIcon = (props: IconProps) => <IconWrapper src="/ic_firebase.svg" alt="Firebase" {...props} size={props.size || 24} className={props.className || ""} />;
export const SupabaseIcon = (props: IconProps) => <IconWrapper src="/ic_supabase.svg" alt="Supabase" {...props} size={props.size || 24} className={props.className || ""} />;
export const StripeIcon = (props: IconProps) => <IconWrapper src="/ic_stripe.svg" alt="Stripe" {...props} size={props.size || 24} className={props.className || ""} />;
export const AzureIcon = (props: IconProps) => <IconWrapper src="/ic_azure.svg" alt="Azure" {...props} size={props.size || 24} className={props.className || ""} />;
export const NextJsIcon = (props: IconProps) => <IconWrapper src="/ic_nextjs.svg" alt="Next.js" {...props} size={props.size || 24} className={props.className || ""} />;
export const ReactIcon = (props: IconProps) => <IconWrapper src="/ic_react.svg" alt="React" {...props} size={props.size || 24} className={props.className || ""} />;
export const NodeJsIcon = (props: IconProps) => <IconWrapper src="/ic_nodejs.svg" alt="Node.js" {...props} size={props.size || 24} className={props.className || ""} />;
export const PostgreSQLIcon = (props: IconProps) => <IconWrapper src="/ic_postgresql.svg" alt="PostgreSQL" {...props} size={props.size || 24} className={props.className || ""} />;
export const GraphQLIcon = (props: IconProps) => <IconWrapper src="/ic_graphql.svg" alt="GraphQL" {...props} size={props.size || 24} className={props.className || ""} />;
export const AWSIcon = (props: IconProps) => <IconWrapper src="/ic_aws.svg" alt="AWS" {...props} size={props.size || 24} className={props.className || ""} />;

// New Icons
export const AgoraIcon = (props: IconProps) => <IconWrapper src="/ic_agora.svg" alt="Agora" {...props} size={props.size || 24} className={props.className || ""} />;
export const GoogleMapsIcon = (props: IconProps) => <IconWrapper src="/ic_google-map.svg" alt="Google Maps" {...props} size={props.size || 24} className={props.className || ""} />;
export const RazorpayIcon = (props: IconProps) => <IconWrapper src="/ic_razorpay.svg" alt="Razorpay" {...props} size={props.size || 24} className={props.className || ""} />;
export const RestApiIcon = (props: IconProps) => <IconWrapper src="/ic_rest-api.svg" alt="REST API" {...props} size={props.size || 24} className={props.className || ""} />;
export const TensorFlowIcon = (props: IconProps) => <IconWrapper src="/ic_tensorflow.svg" alt="TensorFlow" {...props} size={props.size || 24} className={props.className || ""} />;
export const TwilioIcon = (props: IconProps) => <IconWrapper src="/ic_twillio.svg" alt="Twilio" {...props} size={props.size || 24} className={props.className || ""} />;
export const WebSocketIcon = (props: IconProps) => <IconWrapper src="/ic_websocket.svg" alt="WebSocket" {...props} size={props.size || 24} className={props.className || ""} />;

export const FigmaIcon = (props: IconProps) => (
  <svg viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} className={props.className || ""}>
    <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE"/>
    <path d="M0 47.5a9.5 9.5 0 0 1 9.5-9.5H19v19H9.5A9.5 9.5 0 0 1 0 47.5z" fill="#0ACF83"/>
    <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262"/>
    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/>
    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/>
  </svg>
);

export const UiUxIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className || "text-primary/70"}>
    <path d="m12 19 7-7 3 3-7 7-3-3z"/>
    <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
    <path d="m2 2 7.586 7.586"/>
    <circle cx="11" cy="11" r="2"/>
  </svg>
);

export const BotIcon = (props: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 24} height={props.size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className || "text-primary/70"}>
    <path d="M12 8V4H8"/>
    <rect width="16" height="12" x="4" y="8" rx="2"/>
    <path d="M2 14h2"/>
    <path d="M20 14h2"/>
    <path d="M15 13v2"/>
    <path d="M9 13v2"/>
  </svg>
);

export const AppleIcon = (props: IconProps) => (
  <div className={`relative inline-flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 ${props.className || ""}`} style={{ width: props.size || 24, height: props.size || 24 }}>
    <Image src="/ic_apple.svg" alt="App Store" width={props.size || 24} height={props.size || 24} className="w-full h-full object-contain" />
  </div>
);

export const PlayStoreIcon = (props: IconProps) => (
  <div className={`relative inline-flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 ${props.className || ""}`} style={{ width: props.size || 24, height: props.size || 24 }}>
    <Image src="/ic_play-store.svg" alt="Play Store" width={props.size || 24} height={props.size || 24} className="w-full h-full object-contain" />
  </div>
);

