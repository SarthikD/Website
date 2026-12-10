/**
 * Portfolio case studies: the single source for the homepage "Featured Work" section and /portfolio.
 *
 * Every case study follows the same format:
 *   client & industry → business challenge & constraints → YOHOsys role & work delivered
 *   → architecture & technology → visual → outcome → CTA ("Have a similar challenge? Talk to our team.")
 *
 * Content rules:
 * - Clients: set `client.name` ONLY when the client has given written permission to be named.
 *   Otherwise leave it unset and the anonymized `client.descriptor` is shown.
 * - Outcomes: use `{ kind: 'metric' }` ONLY for a figure the client has confirmed, and record where it
 *   came from in `source`. Everything else is `{ kind: 'capability' }`: a plain description of what was
 *   delivered. Never use unmeasured claims such as "high retention" or "thousands of users".
 * - Images: screenshots must be sanitized (no real customer data).
 */

export type ProofArea = 'mobile' | 'full-stack' | 'backend' | 'cloud' | 'maintenance' | 'ui-ux' | 'ai';

export interface ProofAreaInfo {
  id: ProofArea;
  label: string;
  /** What a case study in this area demonstrates to a buyer */
  proves: string;
}

export const proofAreas: ProofAreaInfo[] = [
  { id: 'mobile', label: 'Mobile Apps', proves: 'iOS and Android delivery, integrations, store releases and product quality' },
  { id: 'full-stack', label: 'Full-Stack Platforms', proves: 'Frontend, backend, data model, API design and business workflow' },
  { id: 'backend', label: 'Backend & Integrations', proves: 'Third-party APIs, authentication, payments and data workflows' },
  { id: 'cloud', label: 'AWS & DevOps', proves: 'Cloud architecture, deployment, monitoring, reliability and cost' },
  { id: 'maintenance', label: 'Maintenance & Support', proves: 'Long-term ownership, bug fixing, upgrades and operational continuity' },
  { id: 'ui-ux', label: 'UI/UX Design', proves: 'Research-led product design, design systems and developer handoff' },
  { id: 'ai', label: 'AI Features', proves: 'AI capabilities built into real products' },
];

export const getProofArea = (id: ProofArea) => proofAreas.find((a) => a.id === id)!;

export type Outcome =
  | { kind: 'metric'; value: string; detail?: string; source: string }
  | { kind: 'capability'; text: string };

export interface PortfolioCaseStudy {
  id: string;
  /** Product name (public app or site) */
  title: string;
  client: {
    /** Real client name: only with the client's permission */
    name?: string;
    /** Anonymized description, always shown */
    descriptor: string;
  };
  industry: string;
  /** The area this project is the strongest proof for */
  primaryArea: ProofArea;
  areas: ProofArea[];
  /** One-line summary for cards */
  summary: string;
  challenge: string;
  constraints: string[];
  /** YOHOsys's role on the engagement */
  role: string;
  delivered: string[];
  architecture: string;
  stack: string[];
  image: string;
  imageAlt: string;
  outcome: Outcome;
  links?: { appStore?: string; playStore?: string; webApp?: string };
  /** Shown on the homepage, in this order */
  featured?: number;
  color: string;
}

export const caseStudies: PortfolioCaseStudy[] = [
  {
    id: 'anzer',
    title: 'Anzer',
    client: { descriptor: 'US electronics component sourcing company' },
    industry: 'Electronics manufacturing · B2B',
    primaryArea: 'backend',
    areas: ['backend', 'full-stack', 'cloud'],
    summary: 'BOM sourcing platform that compares live stock and pricing across four major distributors.',
    challenge:
      'Procurement teams were sourcing Bill of Materials (BOM) components by hand, checking stock and pricing on several distributor websites one part at a time.',
    constraints: [
      'Stock and pricing had to come from live distributor data, not a static catalogue',
      'Customers upload BOMs as files, so parsing had to be reliable',
      'Results from four distributors had to be comparable side by side',
    ],
    role: 'End-to-end engineering: frontend, backend, distributor integrations and AWS deployment.',
    delivered: [
      'React web app for uploading, reviewing and comparing BOMs',
      'Node.js backend that parses uploaded BOM files',
      'Integrations with the Digi-Key, Mouser, Arrow and Avnet APIs',
      'Deployment and hosting on AWS',
    ],
    architecture:
      'A React single-page app calls a Node.js REST API on AWS. The API parses each BOM, queries the distributor APIs and returns availability and pricing in one comparison view.',
    stack: ['React', 'Node.js', 'AWS', 'REST APIs'],
    image: '/portfolio-anzer.png',
    imageAlt: 'Anzer BOM sourcing dashboard',
    // TODO: confirm the measurement basis with the client and record it in `source` and `detail`.
    outcome: {
      kind: 'metric',
      value: '70% reduction in procurement time',
      source: 'Client-reported after launch',
    },
    links: { webApp: 'https://anzer-usa.com/' },
    featured: 1,
    color: 'from-blue-600 to-cyan-700',
  },
  {
    id: 'rvpark',
    title: 'RV Park',
    client: { descriptor: 'RV park operator' },
    industry: 'Hospitality operations · SMB',
    primaryArea: 'full-stack',
    areas: ['full-stack', 'backend'],
    summary: 'Multi-role operations platform for RV parks: occupancy, maintenance, reporting and billing.',
    challenge:
      'RV park owners were running lot occupancy, maintenance requests and billing across spreadsheets and messages, with no single view of the business.',
    constraints: [
      'Owners, managers and staff each need different views and permissions',
      'Recurring subscription billing had to be built in',
    ],
    role: 'Full product build: data model, role-based web app, workflows and payment integration.',
    delivered: [
      'Role-based dashboards for owners, managers and staff',
      'Lot occupancy tracking',
      'Kanban board for maintenance tickets',
      'Financial reporting and staff communication',
      'Stripe subscription billing',
    ],
    architecture:
      'A FlutterFlow web app on Firebase (authentication, role-based data access and storage), with Stripe handling subscriptions and payments.',
    stack: ['FlutterFlow', 'Firebase', 'Stripe'],
    image: '/ai-rvpark.png',
    imageAlt: 'RV Park operations dashboard',
    outcome: {
      kind: 'capability',
      text: 'Occupancy, maintenance, staff communication and billing now run in one role-based system instead of spreadsheets.',
    },
    links: { webApp: 'https://rvlot.flutterflow.app/' },
    featured: 2,
    color: 'from-green-500 to-emerald-600',
  },
  {
    id: 'quicksearch',
    title: 'QuicReach',
    client: { descriptor: 'Intercity ride-pooling operator in Karnataka, India' },
    industry: 'Shared mobility · Consumer',
    primaryArea: 'mobile',
    areas: ['mobile', 'backend'],
    summary: 'Rider and driver apps for intercity ride pooling, with live tracking and seat-level booking.',
    challenge:
      'An intercity ride-pooling service offering airport transfers and long-distance rides needed rider and driver apps to run the service.',
    constraints: [
      'Riders need to see vehicle location in real time',
      'Bookings are per seat so that one car can carry several riders',
      'Launch on both iOS and Android',
    ],
    role: 'Mobile product delivery: rider and driver apps, real-time backend, maps integration and store releases.',
    delivered: [
      'Rider and driver apps for iOS and Android',
      'Live GPS ride tracking',
      'Seat-based pooling and multiple ride types',
      'Google Maps integration for routes and pickup points',
      'App Store and Google Play releases',
    ],
    architecture:
      'Cross-platform apps built in FlutterFlow on a real-time Firebase backend, so location and booking changes reach riders and drivers immediately, with Google Maps for mapping and routing.',
    stack: ['FlutterFlow', 'Firebase', 'Google Maps'],
    image: '/ai-quicksearch.png',
    imageAlt: 'QuicReach rider app screens',
    outcome: {
      kind: 'capability',
      text: 'Rider and driver apps live on the App Store and Google Play, with live tracking and seat-based pooling.',
    },
    links: {
      appStore: 'https://apps.apple.com/in/app/quicreach/id6466713498',
      playStore: 'https://play.google.com/store/apps/details?id=com.app.quickreach',
    },
    featured: 3,
    color: 'from-yellow-500 to-orange-600',
  },
  {
    id: 'fha',
    title: 'FHA Assist',
    client: { descriptor: 'US real estate valuation firm' },
    industry: 'Real estate valuation · Enterprise',
    primaryArea: 'full-stack',
    areas: ['full-stack', 'backend'],
    summary: 'Auditable FHA property eligibility workflow with admin oversight and generated PDF reports.',
    challenge:
      'Property evaluators needed a consistent, auditable way to run FHA (Federal Housing Administration) property eligibility assessments and produce reports for approval.',
    constraints: [
      'Every report had to follow the same structured format',
      'Admins needed oversight of all evaluators and their assessments',
      'Evaluators work on desktop and mobile',
    ],
    role: 'Product build: web app, server-side workflows and report generation.',
    delivered: [
      'Property management and structured assessment capture',
      'Server-side PDF report generation',
      'Role-based admin oversight dashboard',
      'Cross-platform deployment for desktop and mobile',
    ],
    architecture:
      'A FlutterFlow front end on Firebase for authentication and data, with Firebase Cloud Functions running the workflow logic and generating PDF reports on the server.',
    stack: ['FlutterFlow', 'Firebase', 'Cloud Functions', 'PDF generation'],
    image: '/ai-fha.png',
    imageAlt: 'FHA Assist assessment and report screens',
    outcome: {
      kind: 'capability',
      text: 'Evaluators work in one structured workflow, reports are generated in a standard PDF format, and admins can review every assessment.',
    },
    links: { webApp: 'https://app.fhaassist.com/' },
    featured: 4,
    color: 'from-purple-500 to-violet-600',
  },
  {
    id: 'back2basic',
    title: 'Back2Basic',
    client: { descriptor: 'Health coaching business' },
    industry: 'Health & wellness · Consumer',
    primaryArea: 'mobile',
    areas: ['mobile', 'ui-ux'],
    summary: 'Wellness app for sustainable habits across activity, nutrition, hydration, sleep and energy.',
    challenge:
      'A health coaching business wanted an app that helps people build sustainable habits, tracking activity, nutrition, hydration, sleep and energy in one place.',
    constraints: ['Daily tracking had to be quick enough to become a habit', 'Launch on both iOS and Android'],
    role: 'Product design and mobile delivery, from Figma designs to store release.',
    delivered: [
      'UX and UI design in Figma',
      'Activity, nutrition, hydration and sleep tracking',
      'Lifestyle Score and progress insights',
      'Guided strength workouts and community challenges',
      'App Store and Google Play releases',
    ],
    architecture: 'Designed in Figma and built in FlutterFlow on Firebase for authentication, data and notifications.',
    stack: ['Figma', 'FlutterFlow', 'Firebase'],
    image: '/ai-back2basic.png',
    imageAlt: 'Back2Basic wellness app screens',
    outcome: {
      kind: 'capability',
      text: 'Live on the App Store and Google Play, with tracking, a Lifestyle Score, workouts and community challenges in one app.',
    },
    links: {
      appStore: 'https://apps.apple.com/us/app/back2basics-your-health-coach/id6569245884',
      playStore: 'https://play.google.com/store/apps/details?id=com.mycompany.back2basics',
    },
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'trainology-pro',
    title: 'Trainology Pro',
    client: { descriptor: 'Sports training provider' },
    industry: 'Sports & club management',
    primaryArea: 'mobile',
    areas: ['mobile', 'backend'],
    summary: 'Club management app for players, coaches, sessions, invoicing and multi-channel notifications.',
    challenge:
      'A sports training provider needed one app to manage players, coaches, club membership, sessions and invoicing.',
    constraints: [
      'Members must be reached by push, email or SMS depending on the message',
      'Clubs control who can join',
    ],
    role: 'Mobile delivery: app, backend workflows, notification integrations and store releases.',
    delivered: [
      'Player and coach management',
      'Club join requests and approvals',
      'Session scheduling and polls',
      'Invoicing',
      'Tiered push, email (SendGrid) and SMS notifications',
    ],
    architecture: 'FlutterFlow apps on Firebase, with SendGrid for email and push and SMS channels for tiered notifications.',
    stack: ['FlutterFlow', 'Firebase', 'SendGrid'],
    image: '/ai-trainology.png',
    imageAlt: 'Trainology Pro club management screens',
    outcome: {
      kind: 'capability',
      text: 'Released on the App Store and Google Play with club, session and invoicing workflows and multi-channel notifications.',
    },
    links: {
      appStore: 'https://apps.apple.com/us/app/trainology-pro/id6745908389',
      playStore: 'https://play.google.com/store/apps/details?id=pro.trainology',
    },
    color: 'from-indigo-500 to-blue-600',
  },
  {
    id: 'wun',
    title: 'WUN',
    client: { descriptor: 'Creator platform start-up' },
    industry: 'Music & creator economy',
    primaryArea: 'backend',
    areas: ['mobile', 'backend'],
    summary: 'Creator-first platform for musicians to sell music, host ticketed events and reach fans directly.',
    challenge:
      'Independent musicians and artists needed a platform to sell music and beats, run ticketed events and connect with fans without giving up ownership of their work.',
    constraints: ['Payments to creators had to be handled securely', 'Creators control privacy and ownership of their content'],
    role: 'Mobile delivery with payments integration: marketplace, ticketing and creator tools.',
    delivered: [
      'Music and beat marketplace',
      'Ticketed events',
      'Direct fan connections',
      'Stripe payments',
      'Privacy and ownership controls',
    ],
    architecture: 'FlutterFlow app on Firebase, with Stripe handling marketplace and ticket payments.',
    stack: ['FlutterFlow', 'Firebase', 'Stripe'],
    image: '/ai-wun.png',
    imageAlt: 'WUN creator marketplace screens',
    outcome: {
      kind: 'capability',
      text: 'Live on the App Store with music sales, ticketed events and Stripe payments for creators.',
    },
    links: { appStore: 'https://apps.apple.com/us/app/wun-app/id6738779331' },
    color: 'from-pink-500 to-rose-600',
  },
  {
    id: 'shortn',
    title: 'ShortN',
    client: { descriptor: 'Marketing software company' },
    industry: 'Marketing technology',
    primaryArea: 'mobile',
    areas: ['mobile', 'backend'],
    summary: 'Link management app for short URLs, branded links, QR codes and campaign analytics.',
    challenge:
      'Creators and marketers needed to create short and branded links and QR codes, and track campaign performance from their phones.',
    constraints: ['Analytics had to be readable on a small screen', 'Launch on both iOS and Android'],
    role: 'Mobile delivery: app, REST API integration and analytics views.',
    delivered: [
      'Short URLs and branded links',
      'QR code generation',
      'Campaign performance tracking',
      'Link analytics dashboards',
    ],
    architecture: 'FlutterFlow apps integrated with the link service through REST APIs.',
    stack: ['FlutterFlow', 'REST APIs'],
    image: '/ai-shortn.png',
    imageAlt: 'ShortN link analytics screens',
    outcome: {
      kind: 'capability',
      text: 'Live on the App Store and Google Play: users create short links and QR codes and track campaigns on mobile.',
    },
    links: {
      appStore: 'https://apps.apple.com/be/app/shortn/id6739429147',
      playStore: 'https://play.google.com/store/apps/details?id=com.qualtitude.shortn',
    },
    color: 'from-teal-500 to-emerald-600',
  },
  {
    id: 'betterfits',
    title: 'Betterfits',
    client: { descriptor: 'Fashion technology start-up' },
    industry: 'Fashion · Consumer AI',
    primaryArea: 'ai',
    areas: ['mobile', 'ai'],
    summary: 'AI fashion assistant that rates outfit photos, organizes a wardrobe and suggests styles.',
    challenge:
      'A fashion start-up wanted an app that gives people useful feedback on their outfits and helps them get more from the clothes they own.',
    constraints: ['AI feedback had to come back fast enough to feel interactive', 'A minimal interface that keeps the focus on the outfit'],
    role: 'Mobile delivery with AI integration.',
    delivered: ['Outfit photo rating', 'Digital wardrobe', 'Personalized style suggestions', 'App Store release'],
    architecture: 'A FlutterFlow app integrated with an AI service that analyzes outfit photos and returns ratings and suggestions.',
    stack: ['FlutterFlow', 'AI'],
    image: '/ai-betterfits.png',
    imageAlt: 'Betterfits outfit rating screens',
    outcome: {
      kind: 'capability',
      text: 'Released on the App Store with AI outfit rating, a digital wardrobe and personalized style suggestions.',
    },
    links: { appStore: 'https://apps.apple.com/us/app/betterfits/id1640318479' },
    color: 'from-blue-500 to-cyan-600',
  },
  {
    id: 'purebites',
    title: 'PureBites',
    client: { descriptor: 'Food safety start-up' },
    industry: 'Food & health · Consumer AI',
    primaryArea: 'ai',
    areas: ['mobile', 'ai'],
    summary: 'AI app that analyzes restaurant menus to help people with Celiac disease eat out safely.',
    challenge:
      'People with Celiac disease find it hard to know which restaurants are safe for them. The client wanted an app that assesses menus and shows only safe options.',
    constraints: ['Only verified safe locations may be shown', 'Guidance must be easy to get while out'],
    role: 'Mobile delivery with AI and maps integration.',
    delivered: [
      'Automatic restaurant menu analysis',
      'Celiac Safety Score',
      'Map of verified safe locations',
      'AI chatbot (Celi-Bot) for gluten guidance',
    ],
    architecture: 'A FlutterFlow app using an OpenAI integration for menu analysis and the chatbot, and Google Maps for location search.',
    stack: ['FlutterFlow', 'OpenAI', 'Google Maps'],
    image: '/ai-purebites.png',
    imageAlt: 'PureBites safe restaurant map',
    outcome: {
      kind: 'capability',
      text: 'Delivered automatic menu analysis, a Celiac Safety Score, a map of verified safe locations and an AI chatbot.',
    },
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 'dingit',
    title: 'DingIT',
    client: { descriptor: 'Consumer social start-up' },
    industry: 'Social & habits · Consumer',
    primaryArea: 'backend',
    areas: ['mobile', 'backend'],
    summary: 'Social accountability app with micro-payments routed to wallets, group goals or charities.',
    challenge:
      'The client wanted a social app where friends keep each other accountable for habits, with optional micro-payments when someone slips.',
    constraints: ['Payments can go to personal wallets, group goals or charities', 'Must support organizations as well as individuals'],
    role: 'Mobile delivery with payments integration and gamification.',
    delivered: [
      'Habit accountability ("Dings") between friends',
      'Stripe micro-payments and wallets',
      'Charity and group-goal routing',
      'Gamification and leaderboards',
      'Organization support',
    ],
    architecture: 'A FlutterFlow app on Firebase, with Stripe handling micro-payments and payouts.',
    stack: ['FlutterFlow', 'Firebase', 'Stripe'],
    image: '/ai-dingit.png',
    imageAlt: 'DingIT accountability app screens',
    outcome: {
      kind: 'capability',
      text: 'Delivered friend accountability, Stripe micro-payments with charity routing, and leaderboards.',
    },
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'moneyu',
    title: 'MoneyU',
    client: { descriptor: 'Financial education start-up' },
    industry: 'Financial education · Consumer',
    primaryArea: 'mobile',
    areas: ['mobile', 'backend'],
    summary: 'Gamified financial literacy app for young adults and college athletes with NIL income.',
    challenge:
      'Young adults and college athletes earning NIL (name, image and likeness) income needed an approachable way to learn personal finance.',
    constraints: ['Content had to be short and engaging', 'Market data had to be live'],
    role: 'Mobile delivery with financial data integration.',
    delivered: [
      '200+ swipeable lesson cards across 8 topics',
      'Celebrity-matched tiers',
      'Streaks and friend challenges',
      'Real-time stock and crypto market data',
    ],
    architecture: 'A FlutterFlow app on Firebase, integrated with financial market data APIs.',
    stack: ['FlutterFlow', 'Firebase', 'REST APIs'],
    image: '/ai-moneyu.png',
    imageAlt: 'MoneyU financial literacy cards',
    outcome: {
      kind: 'capability',
      text: 'Delivered 200+ lessons across 8 topics, streaks and challenges, and live market data.',
    },
    color: 'from-emerald-500 to-green-600',
  },
  {
    id: 'feed-the-flock',
    title: 'Feed the Flock',
    client: { descriptor: 'Faith-based community organization' },
    industry: 'Community marketplace',
    primaryArea: 'full-stack',
    areas: ['full-stack', 'backend'],
    summary: 'Community marketplace and learning platform for homesteaders, traders and local businesses.',
    challenge:
      'A faith-based community wanted one platform for local trade, skill-sharing classes and teaching content, with paid membership tiers.',
    constraints: ['Paid membership tiers control access to content', 'Members discover sellers and classes near them'],
    role: 'Web platform build with subscriptions.',
    delivered: [
      'Local trade marketplace',
      'Skill-sharing classes and teaching content',
      'Tiered memberships with RevenueCat',
      'Map-based discovery',
    ],
    architecture: 'A FlutterFlow web app on Firebase, with RevenueCat managing membership subscriptions.',
    stack: ['FlutterFlow', 'Firebase', 'RevenueCat'],
    image: '/ai-feed-the-flock.png',
    imageAlt: 'Feed the Flock marketplace screens',
    outcome: {
      kind: 'capability',
      text: 'Marketplace, classes and paid memberships delivered in one web platform.',
    },
    links: { webApp: 'https://feed-the-flock.flutterflow.app/' },
    color: 'from-orange-500 to-amber-600',
  },
  {
    id: 'terrapoint',
    title: 'TerraPoint',
    client: { descriptor: 'Travel risk consultancy' },
    industry: 'Travel safety',
    primaryArea: 'mobile',
    areas: ['mobile', 'backend'],
    summary: 'Travel risk planning app with risk reports, pre-travel alerts and offline access.',
    challenge:
      'Individuals and groups needed help planning safer trips: understanding risks, finding embassy and hospital resources, and being warned before they travel.',
    constraints: ['Must work with poor or no connectivity while travelling', 'Risk reports must be shareable as documents'],
    role: 'Mobile delivery: app, report generation and offline support.',
    delivered: [
      'Structured trip intake',
      'Risk reports with embassy and hospital resources',
      'Pre-travel alerts',
      'PDF report generation',
      'Offline-first caching',
    ],
    architecture: 'A FlutterFlow app on Firebase with offline-first local caching and a PDF API for report generation.',
    stack: ['FlutterFlow', 'Firebase', 'PDF generation'],
    image: '/ai-terrapoint.png',
    imageAlt: 'TerraPoint trip risk report screens',
    outcome: {
      kind: 'capability',
      text: 'Delivered trip intake, risk reports, pre-travel alerts and PDF export that work offline.',
    },
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'xxtra-seat',
    title: 'XXTRA Seat',
    client: { descriptor: 'Outdoor recreation start-up' },
    industry: 'Outdoor recreation · Consumer',
    primaryArea: 'mobile',
    areas: ['mobile'],
    summary: 'Ride-sharing app matching drivers with spare seats to riders looking for outdoor adventures.',
    challenge:
      'Outdoor enthusiasts with spare seats (off-roading, boating, overlanding) had no easy way to find riders, and riders had no easy way to find trips.',
    constraints: ['Drivers and riders must trust each other before meeting', 'Matching has to be quick and simple'],
    role: 'Mobile delivery: matching, chat and ratings.',
    delivered: ['Swipe-based matching', 'Driver and rider profiles', 'In-app chat after a match', 'Ratings and reviews'],
    architecture: 'A FlutterFlow app on Firebase, with Google Maps for trip locations.',
    stack: ['FlutterFlow', 'Firebase', 'Google Maps'],
    image: '/ai-xxtra-seat.png',
    imageAlt: 'XXTRA Seat matching screens',
    outcome: {
      kind: 'capability',
      text: 'Live on the App Store with swipe matching, in-app chat and ratings.',
    },
    links: { appStore: 'https://apps.apple.com/us/app/xxtra-seat/id6748836621' },
    color: 'from-purple-500 to-pink-600',
  },
  {
    id: 'selfull',
    title: 'Selfull',
    client: { descriptor: 'Wellness start-up' },
    industry: 'Health & wellness · Consumer',
    primaryArea: 'mobile',
    areas: ['mobile'],
    summary: 'Self-improvement app for daily routines, mindfulness, journaling and habit coaching.',
    challenge: 'The client wanted an app that helps people build healthier daily routines through mindfulness, goals and journaling.',
    constraints: ['Launch on both iOS and Android', 'Reminders must arrive reliably'],
    role: 'Mobile delivery and store releases.',
    delivered: ['Mindfulness practices', 'Goal-setting and journaling', 'Habit coaching', 'Daily routine builder', 'Push reminders'],
    architecture: 'A FlutterFlow app on Firebase, with Firebase Cloud Messaging for reminders.',
    stack: ['FlutterFlow', 'Firebase'],
    image: '/ai-selfull.png',
    imageAlt: 'Selfull routine builder screens',
    outcome: {
      kind: 'capability',
      text: 'Live on the App Store and Google Play with routines, journaling and habit coaching.',
    },
    links: {
      appStore: 'https://apps.apple.com/us/app/selffull/id6747490335',
      playStore: 'https://play.google.com/store/apps/details?id=com.mycompany.selffull',
    },
    color: 'from-teal-500 to-cyan-600',
  },
  {
    id: 'figma-uiux',
    title: 'UI/UX Design Work',
    client: { descriptor: 'Several clients' },
    industry: 'Multiple industries',
    primaryArea: 'ui-ux',
    areas: ['ui-ux'],
    summary: 'Design systems, app prototypes and brand UI kits, from wireframes to developer handoff.',
    challenge: 'Clients needed product designs that developers could build without guesswork.',
    constraints: ['Designs had to be consistent across many screens', 'Specs had to be ready for developer handoff'],
    role: 'Product design: wireframes, UI, prototypes and design systems.',
    delivered: ['Design systems and UI kits', 'Interactive prototypes', 'Pixel-accurate UI', 'Developer handoff specs'],
    architecture: 'Figma component libraries and prototypes, with specs prepared for developer handoff.',
    stack: ['Figma', 'UI/UX'],
    image: '/ai-figma.png',
    imageAlt: 'Figma design system samples',
    outcome: {
      kind: 'capability',
      text: 'Handoff-ready design systems and prototypes delivered for products across several industries.',
    },
    color: 'from-rose-500 to-pink-600',
  },
];

export const featuredCaseStudies = caseStudies
  .filter((c) => c.featured !== undefined)
  .sort((a, b) => a.featured! - b.featured!);

/** Proof areas with at least one published case study (so empty filters are never shown) */
export const coveredProofAreas = proofAreas.filter((a) => caseStudies.some((c) => c.areas.includes(a.id)));

export const SIMILAR_CHALLENGE_CTA = 'Have a similar challenge? Talk to our team.';
