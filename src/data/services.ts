import {
  Code2, Cloud, Users, Globe, Smartphone, Server, Zap, CloudCog, GitBranch, Terminal, Wrench,
  UserPlus, Palette, TestTube, BrainCircuit,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const SITE_URL = 'https://www.yohosys.com';

export type DivisionId = 'software' | 'cloud' | 'support';

export type Cta =
  | { label: string; kind: 'booking' }
  | { label: string; kind: 'link'; href: string };

export interface Division {
  id: DivisionId;
  eyebrow: string;
  title: string;
  description: string;
  /** Landing page for the whole division; divisions without one link to their card on /services */
  hubSlug?: string;
  includes: string[];
  cta: Cta;
  icon: LucideIcon;
  accent: string;
  tint: string;
}

export interface CaseStudy {
  name: string;
  context: string;
  work: string;
  stack: string[];
  outcome?: string;
  href?: string;
}

export interface ServiceDetail {
  slug: string;
  division: DivisionId;
  /** primary services get their own card on /services; supporting ones are listed beneath */
  tier: 'primary' | 'supporting';
  title: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  problems: { title: string; detail: string }[];
  scope: { title: string; detail: string }[];
  approach: { title: string; detail: string }[];
  tech: string[];
  caseStudies: CaseStudy[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  icon: LucideIcon;
}

export const divisions: Division[] = [
  {
    id: 'software',
    eyebrow: 'Build',
    title: 'Software & Product Engineering',
    description:
      'Custom software, web platforms and mobile apps, plus the backend, APIs and AI features behind them.',
    includes: [
      'Custom software',
      'Full-stack web apps',
      'Mobile apps',
      'Flutter & FlutterFlow',
      'Backend & API development',
      'AI/ML development',
    ],
    cta: { label: 'Book a Free Consultation', kind: 'booking' },
    icon: Code2,
    accent: 'from-purple-500 to-violet-600',
    tint: 'bg-purple-50',
  },
  {
    id: 'cloud',
    eyebrow: 'Run',
    title: 'Cloud, DevOps & Infrastructure',
    description:
      'Design, deploy and operate the infrastructure your software runs on, so releases are routine and production stays healthy.',
    hubSlug: 'cloud-devops',
    includes: [
      'AWS architecture & management',
      'DevOps & CI/CD',
      'Linux administration',
      'Docker & Kubernetes',
      'Monitoring',
      'Security & cost optimization',
    ],
    cta: { label: 'Book a Free Consultation', kind: 'booking' },
    icon: Cloud,
    accent: 'from-blue-500 to-cyan-500',
    tint: 'bg-blue-50',
  },
  {
    id: 'support',
    eyebrow: 'Extend',
    title: 'Dedicated Engineering & Support',
    description:
      'Add engineers to your team, or hand us ongoing responsibility for an application that is already live.',
    includes: [
      'Dedicated developers & teams',
      'App maintenance',
      'Upgrades',
      'Bug fixing',
      'Production support',
      'Technical assistance',
    ],
    cta: { label: 'Hire a Developer', kind: 'link', href: '/hire-developers' },
    icon: Users,
    accent: 'from-emerald-500 to-teal-600',
    tint: 'bg-emerald-50',
  },
];

/* Case studies, summarized from src/data/portfolio.ts. Keep these in sync; only use confirmed figures as `outcome`. */
const anzer: CaseStudy = {
  name: 'Anzer',
  context: 'BOM management and component-sourcing platform for electronics manufacturing.',
  work: 'Users upload Bill of Materials files; the platform parses them and compares component availability and pricing across Digi-Key, Mouser, Arrow and Avnet.',
  stack: ['React', 'Node.js', 'AWS'],
  outcome: '70% reduction in procurement time',
  href: 'https://anzer-usa.com/',
};
const fhaAssist: CaseStudy = {
  name: 'FHA Assist',
  context: 'Property eligibility assessment web app for a US real estate valuation firm.',
  work: 'Property management, structured PDF report generation and an admin oversight dashboard that streamline FHA approval workflows.',
  stack: ['FlutterFlow', 'Firebase Cloud Functions'],
  href: 'https://app.fhaassist.com/',
};
const rvPark: CaseStudy = {
  name: 'RV Park',
  context: 'Operations management platform for RV parks.',
  work: 'Role-based dashboards, lot occupancy tracking, maintenance tickets and Stripe payments in a single web app.',
  stack: ['FlutterFlow', 'Stripe'],
  href: 'https://rvlot.flutterflow.app/',
};
const back2basic: CaseStudy = {
  name: 'Back2Basic',
  context: 'Wellness app for activity, nutrition, hydration, sleep and energy.',
  work: 'Designed in Figma and built in FlutterFlow: a Lifestyle Score, guided strength workouts, progress insights and community challenges, live on both app stores.',
  stack: ['Figma', 'FlutterFlow', 'Firebase'],
  href: 'https://apps.apple.com/us/app/back2basics-your-health-coach/id6569245884',
};
const quicReach: CaseStudy = {
  name: 'QuicReach',
  context: 'Shared mobility and intercity travel platform in Karnataka.',
  work: 'Airport transfers and long-distance rides with live tracking, seat-based pooling and multiple ride types.',
  stack: ['FlutterFlow', 'Firebase', 'Google Maps'],
  href: 'https://play.google.com/store/apps/details?id=com.app.quickreach',
};
const trainology: CaseStudy = {
  name: 'Trainology Pro',
  context: 'Sports training and club management app.',
  work: 'Player and coach management, club join requests and invoicing, released on the App Store and Google Play.',
  stack: ['FlutterFlow', 'Firebase'],
  href: 'https://apps.apple.com/us/app/trainology-pro/id6745908389',
};
const betterfits: CaseStudy = {
  name: 'Betterfits',
  context: 'AI-powered fashion assistant.',
  work: 'Outfit photo rating, a digital wardrobe and personalized style suggestions, built in FlutterFlow with an AI integration.',
  stack: ['FlutterFlow', 'AI'],
  href: 'https://apps.apple.com/us/app/betterfits/id1640318479',
};
const pureBites: CaseStudy = {
  name: 'PureBites',
  context: 'AI app that helps people with Celiac disease eat out safely.',
  work: 'Automatic restaurant menu analysis, a Celiac Safety Score, a map of verified safe locations and an AI chatbot for gluten guidance.',
  stack: ['FlutterFlow', 'OpenAI', 'Google Maps'],
};
const wun: CaseStudy = {
  name: 'WUN',
  context: 'Creator-first platform for musicians and artists.',
  work: 'Music and beat sales, ticketed events and a creator marketplace with Stripe payments and privacy controls.',
  stack: ['FlutterFlow', 'Firebase', 'Stripe'],
  href: 'https://apps.apple.com/us/app/wun-app/id6738779331',
};

export const services: ServiceDetail[] = [
  /* ---------------- Software & Product Engineering ---------------- */
  {
    slug: 'full-stack-development',
    division: 'software',
    tier: 'primary',
    title: 'Full-Stack Web Development',
    summary: 'Custom web platforms, portals and SaaS products built end to end with React, Next.js and Node.js.',
    metaTitle: 'Full-Stack Web Development | React, Next.js | YOHOSys',
    metaDescription:
      'Custom web platforms, SaaS products and internal tools built with React, Next.js, Node.js and PostgreSQL. Frontend, backend, database and deployment.',
    headline: 'Custom Web Platforms, Built End to End',
    intro:
      'When off-the-shelf software no longer fits how your business works, we design and build the web application you need: the interface your users see, the backend and database behind it, and the cloud setup it runs on. One team owns the whole stack, so nothing falls between a frontend agency and a backend contractor.',
    problems: [
      {
        title: 'Spreadsheets and workarounds are running the business',
        detail: 'Processes have outgrown email, spreadsheets and SaaS tools stitched together, and you need one system built around how you actually work.',
      },
      {
        title: 'You need a SaaS product or customer portal shipped',
        detail: 'You have a validated idea or customers waiting, and need a production-quality first release rather than a prototype that will have to be rebuilt.',
      },
      {
        title: 'An existing web app has become hard to change',
        detail: 'Every new feature breaks something, pages are slow and the original developers are gone. You need someone to take ownership and modernize it.',
      },
    ],
    scope: [
      { title: 'Frontend development', detail: 'Responsive React and Next.js interfaces, with server-side rendering where SEO and load speed matter.' },
      { title: 'Backend & business logic', detail: 'Node.js services that implement your workflows, permissions and rules, with automated tests around the critical paths.' },
      { title: 'Database design', detail: 'PostgreSQL schemas, migrations and query tuning designed for the data you have and the reporting you need.' },
      { title: 'Authentication & roles', detail: 'Sign-in, SSO, role-based access and audit trails for admin, staff and customer users.' },
      { title: 'Integrations', detail: 'Payments, CRMs, ERPs, email and third-party APIs connected so data flows without manual re-entry.' },
      { title: 'Deployment & handover', detail: 'CI/CD, hosting in your cloud account, monitoring and documentation, so the platform is maintainable from day one.' },
    ],
    approach: [
      { title: 'Discovery & scoping', detail: 'We map users, workflows and integrations, then agree a written scope, milestones and estimate before development starts.' },
      { title: 'Architecture & design', detail: 'Data model, system design and clickable UI flows reviewed with you, so expensive decisions are made on paper first.' },
      { title: 'Iterative build', detail: 'Two-week sprints with a working demo at the end of each, deployed to a staging environment you can use.' },
      { title: 'Testing & hardening', detail: 'Automated tests, cross-browser checks, performance tuning and a security review before go-live.' },
      { title: 'Launch & support', detail: 'Production release with monitoring in place, followed by a support period or an ongoing maintenance plan.' },
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'GraphQL', 'REST APIs', 'AWS', 'Docker'],
    caseStudies: [anzer, rvPark, fhaAssist],
    deliverables: [
      'Source code in your own Git repository',
      'Application running in your own cloud account',
      'Architecture and data-model documentation',
      'Automated test suite and CI/CD pipeline',
      'Admin and deployment runbooks',
    ],
    faqs: [
      {
        q: 'Do you only build with React and Next.js?',
        a: 'It is our default for new web platforms because it is fast, SEO-friendly and easy to hire for. We also work on existing Node.js, Flutter Web and FlutterFlow codebases, and recommend a different stack when your requirements call for it.',
      },
      {
        q: 'Can you take over a web app another team built?',
        a: 'Yes. We start with a short code and infrastructure audit, share what we find and the risks, then propose either incremental improvements or a staged rewrite of the parts that need it.',
      },
      {
        q: 'How long does a custom web platform take?',
        a: 'It depends mostly on the number of user roles, integrations and how much existing data needs migrating. After discovery you get a milestone plan with dates, and a working staging version early in the project.',
      },
      {
        q: 'Who owns the code?',
        a: 'You do. Code lives in your repository and the application runs in your cloud account from the start, so there is no lock-in.',
      },
    ],
    related: ['backend-development', 'aws-cloud-services', 'application-maintenance'],
    icon: Globe,
  },
  {
    slug: 'mobile-app-development',
    division: 'software',
    tier: 'primary',
    title: 'Mobile App Development',
    summary: 'iOS and Android apps built with Flutter or FlutterFlow, from first release through App Store updates.',
    metaTitle: 'Mobile App Development | iOS, Android & Flutter | YOHOSys',
    metaDescription:
      'iOS and Android app development with Flutter and FlutterFlow: design, backend integrations, App Store and Google Play release, and post-launch support.',
    headline: 'iOS and Android Apps, From Idea to App Store',
    intro:
      'We build cross-platform mobile apps with Flutter and FlutterFlow, so you ship to iOS and Android from one codebase. That includes the parts that usually cause delays: backend and payment integrations, store submission and review, and the updates that follow launch.',
    problems: [
      {
        title: 'You need an app in the stores, not just a prototype',
        detail: 'You have a concept or a design and need a team that can take it all the way through App Store and Google Play review.',
      },
      {
        title: 'Two native codebases cost too much',
        detail: 'Maintaining separate iOS and Android code is slowing releases and doubling the cost of every feature.',
      },
      {
        title: 'Your current app is unstable or outdated',
        detail: 'Crashes, poor reviews or an old Flutter version are holding you back, and the original developer is not available.',
      },
    ],
    scope: [
      { title: 'App UI & UX', detail: 'Platform-appropriate screens, navigation and onboarding, designed in Figma before development starts.' },
      { title: 'Cross-platform development', detail: 'Flutter or FlutterFlow apps for iOS and Android, with custom Dart code where visual building reaches its limits.' },
      { title: 'Backend & integrations', detail: 'Firebase, Supabase or a custom API, plus payments, maps, video calling and push notifications.' },
      { title: 'Device features', detail: 'Camera, location, biometrics, offline storage, background tasks and health-data integrations.' },
      { title: 'Store release', detail: 'App Store and Google Play listings, signing, TestFlight and internal testing tracks, and handling reviewer feedback.' },
      { title: 'Post-launch updates', detail: 'Crash monitoring, OS and SDK upgrades, and feature releases on a regular cadence.' },
    ],
    approach: [
      { title: 'Discovery & scope', detail: 'We agree the users, core flows, integrations and a release plan, with a written estimate.' },
      { title: 'Design & prototype', detail: 'A clickable Figma prototype to validate the main flows with real users before any code is written.' },
      { title: 'Sprint development', detail: 'Two-week sprints with builds you can install on your own phone through TestFlight or Google Play internal testing.' },
      { title: 'QA on real devices', detail: 'Testing across iOS and Android devices and screen sizes, including poor-network and offline scenarios.' },
      { title: 'Store submission & launch', detail: 'We prepare the listings, submit the builds and resolve review issues until the app is live.' },
    ],
    tech: ['Flutter', 'FlutterFlow', 'Dart', 'Firebase', 'Supabase', 'Stripe', 'Google Maps', 'REST APIs'],
    caseStudies: [back2basic, quicReach, trainology],
    deliverables: [
      'Apps published under your own App Store and Google Play accounts',
      'Full source code (FlutterFlow project and/or Flutter repository)',
      'Backend configured in your own Firebase, Supabase or cloud account',
      'Crash reporting and analytics set up',
      'Release checklist and store-submission notes',
    ],
    faqs: [
      {
        q: 'Should we use Flutter or FlutterFlow?',
        a: 'FlutterFlow is faster for standard screens and suits MVPs and business apps. Flutter gives full control for complex UI, heavy offline logic or large teams. Many projects start in FlutterFlow and add custom Flutter code; we recommend one after discovery.',
      },
      {
        q: 'Do you build fully native Swift or Kotlin apps?',
        a: 'Our mobile work is Flutter-based. Where a feature needs platform-specific behaviour, we add native plugins inside the Flutter app. If you need a pure Swift or Kotlin codebase, we will tell you upfront whether we are the right fit.',
      },
      {
        q: 'Will you handle App Store and Google Play submission?',
        a: 'Yes. We manage signing and builds, submit the app and respond to reviewer feedback until it is approved. Apps are published under your own developer accounts.',
      },
      {
        q: 'What happens after launch?',
        a: 'Mobile apps need regular updates for new OS versions and store policy changes. Most clients move onto an application maintenance plan covering upgrades, bug fixes and new features.',
      },
    ],
    related: ['flutterflow-development', 'backend-development', 'application-maintenance'],
    icon: Smartphone,
  },
  {
    slug: 'backend-development',
    division: 'software',
    tier: 'primary',
    title: 'Backend & API Development',
    summary: 'APIs, integrations, authentication, AI features and the server-side systems your apps depend on.',
    metaTitle: 'Backend & API Development Services | YOHOSys',
    metaDescription:
      'API design, third-party integrations, authentication, databases, AI integrations and server-side systems built with Node.js, PostgreSQL, REST and GraphQL.',
    headline: 'APIs and Backend Systems Your Products Can Rely On',
    intro:
      'Many product problems that look like frontend bugs start in the backend: slow queries, fragile integrations, unclear permissions. We design and build the APIs, data layer and integrations behind your web and mobile apps, documented so your own team and partners can build on them.',
    problems: [
      {
        title: 'Your app has outgrown its backend',
        detail: 'A no-code or Firebase-only setup is hitting limits on business logic, reporting or data ownership.',
      },
      {
        title: 'Integrations are manual or brittle',
        detail: 'Data is copied between your CRM, ERP, payment provider and app by hand, or by scripts that fail silently.',
      },
      {
        title: 'The API is slow, undocumented or insecure',
        detail: 'Partners and frontend developers struggle to use it, and nobody is sure who can access what.',
      },
      {
        title: 'You want to add AI features safely',
        detail: 'You want to use LLMs or ML models on your own data, with predictable cost and without exposing sensitive information.',
      },
    ],
    scope: [
      { title: 'API design', detail: 'REST or GraphQL APIs designed contract-first with OpenAPI specs, versioning and consistent error handling.' },
      { title: 'Third-party integrations', detail: 'Payment gateways, CRMs, ERPs, supplier and logistics APIs, webhooks and scheduled sync jobs.' },
      { title: 'Authentication & authorization', detail: 'OAuth, SSO, token-based sessions, role- and tenant-based permissions, and audit logging.' },
      { title: 'Databases & data modeling', detail: 'PostgreSQL, Firebase and Supabase schemas, migrations, indexing and query optimization.' },
      { title: 'AI integrations', detail: 'LLM and ML features connected to your data through the backend, with guardrails, logging and usage limits.' },
      { title: 'Background processing', detail: 'Queues, scheduled jobs, file processing and serverless functions for work that should not block users.' },
    ],
    approach: [
      { title: 'Assess', detail: 'We review existing systems, data and integration points and identify the risks before proposing changes.' },
      { title: 'Design the contract', detail: 'API specs and the data model are reviewed before implementation, so frontend and backend work can run in parallel.' },
      { title: 'Build & test', detail: 'Implementation with automated unit, integration and contract tests running in CI.' },
      { title: 'Secure & load-test', detail: 'Auth review, input validation, rate limiting and load tests on the endpoints that matter most.' },
      { title: 'Document & hand over', detail: 'API documentation, runbooks and monitoring, so the system can be supported by anyone on your team.' },
    ],
    tech: ['Node.js', 'TypeScript', 'PostgreSQL', 'GraphQL', 'REST APIs', 'Firebase', 'Supabase', 'AWS Lambda', 'Docker'],
    caseStudies: [
      {
        ...anzer,
        work: 'A backend that parses uploaded BOM files and queries distributor data from Digi-Key, Mouser, Arrow and Avnet to compare component availability and pricing.',
      },
      {
        ...fhaAssist,
        work: 'Firebase Cloud Functions that run property eligibility workflows and generate structured PDF reports for FHA approvals.',
      },
      wun,
    ],
    deliverables: [
      'OpenAPI or GraphQL schema documentation',
      'Source code and infrastructure in your own accounts',
      'Automated test suite running in CI',
      'Monitoring and alerting for API errors and latency',
      'Integration runbooks and credentials handover',
    ],
    faqs: [
      {
        q: 'Can you build a backend for an existing FlutterFlow or Firebase app?',
        a: 'Yes. We often add a Node.js or serverless API alongside Firebase or Supabase for business logic, integrations and reporting that the client app should not handle directly.',
      },
      {
        q: 'Should our API be REST or GraphQL?',
        a: 'REST is simpler to cache, secure and share with partners. GraphQL helps when several clients need different shapes of the same data. We choose based on who consumes the API.',
      },
      {
        q: 'How do you approach AI integrations?',
        a: 'We start with a narrow, measurable use case, connect the model to your data through your backend rather than the client app, and add logging, usage limits and human review wherever results affect customers.',
      },
      {
        q: 'Can you document an API that already exists?',
        a: 'Yes. We can produce an OpenAPI specification, example requests and a test suite for an existing API, which is usually the first step before improving it.',
      },
    ],
    related: ['full-stack-development', 'ai-ml-development', 'aws-cloud-services'],
    icon: Server,
  },
  {
    slug: 'ai-ml-development',
    division: 'software',
    tier: 'primary',
    title: 'AI/ML Development',
    summary: 'AI assistants, document search, LLM features and machine learning models built into your product.',
    metaTitle: 'AI/ML Development Services | LLM, RAG & ML | YOHOSys',
    metaDescription:
      'AI and machine learning development: chatbots and assistants, RAG search over your own data, document processing, custom models and production monitoring.',
    headline: 'AI Features That Work in Production, Not Just in a Demo',
    intro:
      'A promising AI demo is quick to build. Making it accurate on your own data, affordable to run and safe to put in front of customers takes engineering. We build LLM features and machine learning models into web apps, mobile apps and internal tools, and measure how well they work before and after launch.',
    problems: [
      {
        title: 'Your team spends hours on repetitive reading and typing',
        detail: 'Documents, emails or support requests are read, sorted and re-entered by hand, and the volume keeps growing.',
      },
      {
        title: 'Your AI prototype is not ready for customers',
        detail: 'It works in a demo, but answers are inconsistent, costs are unclear and nobody can say how accurate it is.',
      },
      {
        title: 'People cannot find answers in your own data',
        detail: 'Knowledge is spread across documents, tickets and databases, and general-purpose chatbots know nothing about it.',
      },
    ],
    scope: [
      { title: 'AI assistants & chatbots', detail: 'Assistants for customers or staff that answer from approved content and hand over to a person when needed.' },
      { title: 'Search over your data (RAG)', detail: 'Retrieval pipelines that find the right passages in your documents and databases, with links back to the source.' },
      { title: 'Document & image processing', detail: 'Extracting, classifying and summarizing information from PDFs, forms, emails and photos.' },
      { title: 'Machine learning models', detail: 'Classification, prediction and recommendation models trained on your data, where a ready-made model is not enough.' },
      { title: 'AI in existing apps', detail: 'LLM and ML features added to your current web or mobile app through a secure backend.' },
      { title: 'Evaluation & monitoring', detail: 'Test sets, quality checks, usage limits, and tracking of accuracy, response time and cost.' },
    ],
    approach: [
      { title: 'Pick the use case', detail: 'We choose one narrow, valuable problem and agree how success will be measured.' },
      { title: 'Check the data', detail: 'We review what data you have, its quality, and any privacy limits on how it can be used.' },
      { title: 'Prototype & evaluate', detail: 'A small working version tested on real examples, so you can decide whether to continue.' },
      { title: 'Build for production', detail: 'Integration with your app, access control, guardrails, logging and human review where results affect customers.' },
      { title: 'Launch & improve', detail: 'Gradual rollout, with quality and cost monitored and prompts or models updated as usage grows.' },
    ],
    tech: ['Python', 'TensorFlow', 'OpenAI', 'Claude', 'Gemini', 'Vector Databases', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    caseStudies: [pureBites, betterfits],
    deliverables: [
      'Working AI feature integrated into your application',
      'Source code, prompts and any trained models in your own accounts',
      'Evaluation test set with measured results',
      'Monitoring for quality, usage and cost',
      'Documentation covering data flow, limits and maintenance',
    ],
    faqs: [
      {
        q: 'Do we need to train our own model?',
        a: 'Usually not. Many use cases work well with an existing model connected to your data. We suggest training or fine-tuning only when testing shows that a ready-made model is not accurate, fast or affordable enough.',
      },
      {
        q: 'Which AI models do you work with?',
        a: 'We work with commercial models such as OpenAI, Claude and Gemini, and build custom models in Python. We compare options on your own examples and choose based on quality, cost, speed and data requirements.',
      },
      {
        q: 'Is our data safe?',
        a: 'We agree what data may be sent to a model provider before building anything. Requests go through your backend rather than the client app, sensitive fields can be removed first, and provider data-retention terms are reviewed with you.',
      },
      {
        q: 'How do you deal with wrong answers?',
        a: 'No AI system is right every time. We reduce errors by grounding answers in your content, testing against real examples and limiting what the system may do, and we add human review where a mistake would matter.',
      },
      {
        q: 'What does an AI feature cost to run?',
        a: 'It depends on the model, the number of requests and how much text or how many images each one processes. We estimate running costs during the prototype and set usage limits before launch.',
      },
    ],
    related: ['backend-development', 'full-stack-development', 'dedicated-developers'],
    icon: BrainCircuit,
  },
  {
    slug: 'flutterflow-development',
    division: 'software',
    tier: 'primary',
    title: 'FlutterFlow Development',
    summary: 'FlutterFlow apps for MVPs and businesses, extended with custom Flutter code where needed.',
    metaTitle: 'FlutterFlow Development Services | YOHOSys',
    metaDescription:
      'FlutterFlow app development for MVPs, internal tools and production apps: custom code, Firebase and Supabase backends, integrations and code export.',
    headline: 'FlutterFlow Apps That Hold Up in Production',
    intro:
      'FlutterFlow lets you ship mobile and web apps quickly, but production apps need more than drag-and-drop: custom code, clean data models, secure backends and a plan for when you outgrow the visual builder. We have shipped FlutterFlow apps across wellness, mobility, real estate and creator platforms, and know where the platform’s limits are.',
    problems: [
      {
        title: 'You want to launch an MVP quickly',
        detail: 'You need to validate with real users in weeks, while keeping the option to scale the same codebase later.',
      },
      {
        title: 'Your FlutterFlow project has hit a wall',
        detail: 'A feature cannot be built visually, performance is slipping or the project has become hard to change.',
      },
      {
        title: 'Your team needs FlutterFlow expertise',
        detail: 'Your team uses FlutterFlow but needs help with custom code, integrations or app store releases.',
      },
    ],
    scope: [
      { title: 'FlutterFlow app builds', detail: 'Mobile and web apps built in FlutterFlow, from first MVP through production releases.' },
      { title: 'Custom widgets & actions', detail: 'Custom Dart code, widgets and actions for features the visual builder cannot express.' },
      { title: 'Firebase & Supabase backends', detail: 'Data models, security rules, Cloud Functions and authentication configured for production.' },
      { title: 'API & payment integrations', detail: 'REST APIs, Stripe and Razorpay payments, maps, video and third-party services.' },
      { title: 'Project rescue & refactoring', detail: 'Cleaning up page structure, state management and queries in projects that have grown messy.' },
      { title: 'Code export & migration', detail: 'Exporting to a Flutter codebase with a repository and CI when the project is ready to move beyond FlutterFlow.' },
    ],
    approach: [
      { title: 'Discovery & scope', detail: 'We confirm FlutterFlow is the right fit for your features and agree a scope and estimate.' },
      { title: 'Design in Figma', detail: 'Screens and flows designed and approved before they are built.' },
      { title: 'Build in FlutterFlow', detail: 'Sprint-based development with test builds you can install and review.' },
      { title: 'Custom code & integrations', detail: 'Custom widgets, backend functions and integrations for the parts that need code.' },
      { title: 'QA & store release', detail: 'Testing on real devices, then App Store, Google Play or web deployment.' },
    ],
    tech: ['FlutterFlow', 'Flutter', 'Dart', 'Firebase', 'Supabase', 'Stripe', 'REST APIs'],
    caseStudies: [betterfits, wun, fhaAssist],
    deliverables: [
      'FlutterFlow project transferred to your account',
      'Exported Flutter source code on request',
      'Firebase or Supabase project with documented security rules',
      'Documented custom code',
      'Store listings published under your accounts',
    ],
    faqs: [
      {
        q: 'Is FlutterFlow suitable for production apps?',
        a: 'Yes, for most business and consumer apps. It generates real Flutter code. The risk is in data modeling, security rules and custom logic, which is where experienced developers make the difference.',
      },
      {
        q: 'Can we export the code and leave FlutterFlow later?',
        a: 'Yes. FlutterFlow exports a standard Flutter project. We can plan the move and set up a repository and CI pipeline for the exported code.',
      },
      {
        q: 'Can you fix a FlutterFlow project another developer started?',
        a: 'Yes. We review the project structure, backend and custom code, list the issues by priority and fix them, or recommend a partial rebuild if that is cheaper.',
      },
    ],
    related: ['mobile-app-development', 'ui-ux-design', 'dedicated-developers'],
    icon: Zap,
  },
  {
    slug: 'ui-ux-design',
    division: 'software',
    tier: 'supporting',
    title: 'UI/UX Design',
    summary: 'Research-based product design, prototypes and design systems, ready for development.',
    metaTitle: 'UI/UX Design Services | Product Design | YOHOSys',
    metaDescription:
      'UI/UX design for web and mobile products: user research, wireframes, Figma prototypes, design systems and developer-ready handoff.',
    headline: 'Product Design That Developers Can Build',
    intro:
      'Decisions made in a prototype are cheap; decisions made in code are not. Our designers work alongside our engineers, so what you approve in Figma is something that can be built on time and on budget, and that users can complete without help.',
    problems: [
      {
        title: 'Users drop off or need help to finish tasks',
        detail: 'Sign-up, checkout or key workflows lose people, and support requests keep coming in about the same screens.',
      },
      {
        title: 'You are starting a new product',
        detail: 'You need the product designed and validated before committing a development budget to it.',
      },
      {
        title: 'Your product no longer feels consistent',
        detail: 'Screens built over time by different people no longer look or behave like one product.',
      },
    ],
    scope: [
      { title: 'User research', detail: 'Stakeholder and user interviews, analytics review and competitor analysis.' },
      { title: 'Information architecture & flows', detail: 'Navigation, user journeys and task flows mapped before screens are designed.' },
      { title: 'Wireframes & prototypes', detail: 'Low- and high-fidelity Figma prototypes for testing and stakeholder sign-off.' },
      { title: 'Visual UI design', detail: 'Polished interfaces for web and mobile that follow your brand and platform conventions.' },
      { title: 'Design systems', detail: 'Reusable components, tokens and guidelines that keep future screens consistent.' },
      { title: 'Developer handoff', detail: 'Specs, assets and annotated states so developers build what was designed.' },
    ],
    approach: [
      { title: 'Understand', detail: 'Interviews, analytics and competitor review to understand users and business goals.' },
      { title: 'Map flows', detail: 'User journeys and information architecture agreed before visual design.' },
      { title: 'Prototype', detail: 'Clickable prototypes of the key flows.' },
      { title: 'Test with users', detail: 'Usability sessions to find problems while they are cheap to fix.' },
      { title: 'Hand off', detail: 'Final designs, design system and specs handed to developers, with designers available during the build.' },
    ],
    tech: ['Figma', 'FigJam', 'Design tokens', 'Material Design', 'Apple Human Interface Guidelines'],
    caseStudies: [
      {
        name: 'Figma UI/UX projects',
        context: 'Design systems, mobile app prototypes and brand UI kits.',
        work: 'A collection of pixel-perfect Figma design work produced for client products.',
        stack: ['Figma'],
      },
      back2basic,
    ],
    deliverables: [
      'Figma files built with reusable components',
      'Clickable prototype of the key flows',
      'Design system or UI kit',
      'Usability test findings',
      'Developer handoff specs and assets',
    ],
    faqs: [
      {
        q: 'Can you redesign our product without rebuilding everything?',
        a: 'Yes. We usually start with the flows that matter most to conversion or support volume, and introduce a design system gradually as screens are updated.',
      },
      {
        q: 'Do you design with FlutterFlow and Flutter in mind?',
        a: 'Yes. Because our designers work with our developers, designs account for what FlutterFlow and Flutter can build efficiently.',
      },
      {
        q: 'Can you work with our existing brand guidelines?',
        a: 'Yes. We extend your existing brand into product UI, or help define one if it does not exist yet.',
      },
    ],
    related: ['mobile-app-development', 'full-stack-development', 'qa-testing'],
    icon: Palette,
  },
  {
    slug: 'qa-testing',
    division: 'software',
    tier: 'supporting',
    title: 'QA & Testing',
    summary: 'Manual and automated testing for web apps, mobile apps and APIs, before every release.',
    metaTitle: 'QA & Software Testing Services | Test Automation | YOHOSys',
    metaDescription:
      'Manual and automated QA for web apps, mobile apps and APIs: test planning, regression suites, performance testing and CI integration.',
    headline: 'Find the Bugs Before Your Users Do',
    intro:
      'Without a repeatable test process, every release is a gamble and regressions reach customers. We set up QA that fits how often you release: manual testing where judgement matters, automation where repetition costs time.',
    problems: [
      {
        title: 'Releases break things that used to work',
        detail: 'Regressions keep reaching production because nothing checks existing features before release.',
      },
      {
        title: 'Testing happens at the last minute',
        detail: 'Developers test their own work right before release, so issues are found late or not at all.',
      },
      {
        title: 'You are preparing for a major launch',
        detail: 'You need confidence that the product works across devices, browsers and load before going live.',
      },
    ],
    scope: [
      { title: 'Test planning', detail: 'A risk-based test plan covering what to test, how and when.' },
      { title: 'Manual & exploratory testing', detail: 'Structured testing by people who look for the edge cases automation misses.' },
      { title: 'Test automation', detail: 'Regression suites with Playwright, Cypress or Flutter integration tests.' },
      { title: 'API testing', detail: 'Automated API and contract tests that catch backend changes before they break apps.' },
      { title: 'Performance & load testing', detail: 'Load tests that show how the system behaves under expected and peak traffic.' },
      { title: 'CI integration', detail: 'Tests running automatically on every pull request and release.' },
    ],
    approach: [
      { title: 'Review', detail: 'We look at the product, the release process and current testing to find the biggest risks.' },
      { title: 'Plan', detail: 'A test plan and the test cases for the most important flows.' },
      { title: 'Automate', detail: 'Automated regression tests for stable, high-value flows, added to CI.' },
      { title: 'Test each release', detail: 'Manual and automated testing for every release candidate.' },
      { title: 'Report', detail: 'Clear bug reports and a release-readiness summary.' },
    ],
    tech: ['Playwright', 'Cypress', 'Flutter integration_test', 'Postman', 'k6', 'JMeter', 'GitHub Actions'],
    caseStudies: [],
    deliverables: [
      'Test plan and test cases',
      'Automated regression suite in your repository',
      'Tests running in your CI pipeline',
      'Reproducible bug reports',
      'Release-readiness report for each release',
    ],
    faqs: [
      {
        q: 'Can you test an app we did not build?',
        a: 'Yes. QA can be engaged on its own, for any web or mobile app, whoever developed it.',
      },
      {
        q: 'Should we use manual or automated testing?',
        a: 'Both. Automation suits stable flows that are tested every release; manual testing finds usability issues and edge cases. We recommend the balance based on how often you release.',
      },
      {
        q: 'Do you test on real devices?',
        a: 'Yes. Mobile apps are tested on physical iOS and Android devices, supplemented by cloud device services when wider coverage is needed.',
      },
    ],
    related: ['mobile-app-development', 'full-stack-development', 'application-maintenance'],
    icon: TestTube,
  },

  /* ---------------- Cloud, DevOps & Infrastructure ---------------- */
  {
    slug: 'aws-cloud-services',
    division: 'cloud',
    tier: 'primary',
    title: 'AWS Cloud Services',
    summary: 'AWS architecture, migration, hosting, security and cost optimization, plus ongoing management.',
    metaTitle: 'AWS Cloud Services | Architecture & Migration | YOHOSys',
    metaDescription:
      'AWS architecture, migration, managed hosting, security reviews and cost optimization for startups and growing businesses, with ongoing AWS management.',
    headline: 'AWS Infrastructure That Is Secure, Documented and Sized Right',
    intro:
      'Many AWS accounts grow one console click at a time, until nobody is sure what is running, who has access or why the bill went up. We design new AWS environments properly, migrate workloads onto AWS, and take over day-to-day management of accounts that need an owner.',
    problems: [
      {
        title: 'Your AWS bill keeps climbing',
        detail: 'Costs grow faster than usage, and nobody can explain which resources are driving them.',
      },
      {
        title: 'You are moving to AWS',
        detail: 'You need to migrate from shared hosting, on-premise servers or another cloud without extended downtime or data loss.',
      },
      {
        title: 'Nobody owns the AWS account',
        detail: 'Access is shared, backups are untested and security settings have not been reviewed since the original setup.',
      },
    ],
    scope: [
      { title: 'Architecture & account setup', detail: 'Multi-account structure, VPC networking, IAM and environment separation designed for your workload and compliance needs.' },
      { title: 'Migration', detail: 'Assessment, migration plan and cutover for servers, databases and files, with rollback steps and minimal downtime.' },
      { title: 'Hosting & scaling', detail: 'EC2, ECS, Lambda, RDS, S3 and CloudFront configured for performance, availability and auto-scaling.' },
      { title: 'Security review & hardening', detail: 'Least-privilege IAM, encryption, security groups, CloudTrail and GuardDuty, with findings remediated.' },
      { title: 'Cost optimization', detail: 'Rightsizing, Savings Plans and Reserved Instances, storage lifecycle policies and removal of idle resources.' },
      { title: 'Ongoing management', detail: 'Monitoring, patching, backups, incident response and monthly reporting on cost and health.' },
    ],
    approach: [
      { title: 'Account audit', detail: 'An inventory of resources, access, cost and security posture, delivered as a prioritized findings report.' },
      { title: 'Target architecture', detail: 'A documented design and migration or remediation plan, with cost estimates.' },
      { title: 'Implement as code', detail: 'Changes made through Terraform or CloudFormation, so environments are reproducible and reviewable.' },
      { title: 'Validate & cut over', detail: 'Load, failover and backup-restore tests before production traffic is switched.' },
      { title: 'Operate & optimize', detail: 'Ongoing monitoring, a monthly cost review and continuous improvement.' },
    ],
    tech: ['EC2', 'ECS', 'Lambda', 'RDS', 'S3', 'CloudFront', 'IAM', 'CloudWatch', 'Terraform'],
    caseStudies: [
      {
        ...anzer,
        work: 'The React and Node.js sourcing platform was built and deployed on AWS.',
        outcome: undefined,
      },
    ],
    deliverables: [
      'AWS audit report with prioritized findings',
      'Architecture diagrams and documentation',
      'Infrastructure as code in your repository',
      'Tested backup and restore procedure',
      'Monthly cost and health report (managed plans)',
    ],
    faqs: [
      {
        q: 'Do you work only with AWS?',
        a: 'AWS is our primary cloud. We also work with Google Cloud, Azure, Firebase and Supabase, especially when an application already depends on them.',
      },
      {
        q: 'Do we keep ownership of the AWS account?',
        a: 'Yes. Everything runs in your AWS account. We work through IAM roles with least-privilege access that you can revoke at any time.',
      },
      {
        q: 'How much can cost optimization save?',
        a: 'It depends on how the account has been run. The audit report includes an estimate of potential savings before you commit to any changes.',
      },
      {
        q: 'Can you manage AWS for us on an ongoing basis?',
        a: 'Yes. Managed plans cover monitoring, patching, backups, security updates, cost reviews and incident response, billed monthly.',
      },
    ],
    related: ['devops-services', 'linux-administration', 'backend-development'],
    icon: CloudCog,
  },
  {
    slug: 'devops-services',
    division: 'cloud',
    tier: 'primary',
    title: 'DevOps Services',
    summary: 'CI/CD, Docker, Kubernetes, Terraform and monitoring that make releases routine.',
    metaTitle: 'DevOps Services | CI/CD, Docker, Kubernetes | YOHOSys',
    metaDescription:
      'DevOps consulting and implementation: CI/CD pipelines, Docker and Kubernetes, Terraform infrastructure as code, monitoring and release automation.',
    headline: 'Make Releases Routine, Not Risky',
    intro:
      'If deploying means one person running commands by hand, releases happen less often and break more. We automate how your software is built, tested and deployed, and put monitoring in place so problems are caught before customers report them.',
    problems: [
      {
        title: 'Deployments are manual and risky',
        detail: 'Releases depend on one engineer, take hours and sometimes take production down.',
      },
      {
        title: 'Environments drift apart',
        detail: 'Staging does not match production, so bugs appear only after release and are hard to reproduce.',
      },
      {
        title: 'You hear about outages from customers',
        detail: 'There are no useful alerts or dashboards, and incidents take too long to diagnose.',
      },
    ],
    scope: [
      { title: 'CI/CD pipelines', detail: 'GitHub Actions, GitLab CI or AWS CodePipeline pipelines that build, test and deploy on every merge.' },
      { title: 'Containerization', detail: 'Docker images for your services, with consistent local, staging and production environments.' },
      { title: 'Kubernetes & orchestration', detail: 'EKS or ECS, Helm charts, autoscaling and zero-downtime rollouts where the workload justifies it.' },
      { title: 'Infrastructure as code', detail: 'Terraform modules for networks, databases and services, reviewed through pull requests like application code.' },
      { title: 'Monitoring & alerting', detail: 'Metrics, logs, uptime checks and alerts routed to the right people, with dashboards for key services.' },
      { title: 'Release automation', detail: 'Preview environments, automated database migrations, feature flags and one-step rollback.' },
    ],
    approach: [
      { title: 'Assess the pipeline', detail: 'We trace how code gets from a developer’s laptop to production today, and where it breaks.' },
      { title: 'Plan', detail: 'A prioritized roadmap that starts with the changes that remove the most risk.' },
      { title: 'Automate incrementally', detail: 'Pipelines, containers and infrastructure as code introduced service by service, without freezing feature work.' },
      { title: 'Observe', detail: 'Monitoring, alerts and runbooks for the services that matter most.' },
      { title: 'Hand over & train', detail: 'Documentation and walkthroughs so your team can run and extend the setup.' },
    ],
    tech: ['GitHub Actions', 'GitLab CI', 'Docker', 'Kubernetes', 'Helm', 'Terraform', 'AWS', 'Prometheus', 'Grafana'],
    caseStudies: [],
    deliverables: [
      'CI/CD pipeline definitions in your repository',
      'Terraform modules, with state stored in your account',
      'Dockerfiles and container registry setup',
      'Monitoring dashboards and alert rules',
      'Deployment and rollback runbooks',
    ],
    faqs: [
      {
        q: 'Do we need Kubernetes?',
        a: 'Often not. Many products run well on ECS, serverless or a few well-managed servers. We recommend Kubernetes only when the number of services and your team’s needs justify the extra operational work.',
      },
      {
        q: 'Can you work alongside our existing developers?',
        a: 'Yes. Most DevOps engagements run alongside an in-house team. We set up pipelines and infrastructure, then train your developers to use and change them.',
      },
      {
        q: 'Which CI/CD tools do you use?',
        a: 'Usually GitHub Actions or GitLab CI, since they live next to your code. We also work with AWS CodePipeline, Bitbucket Pipelines and Jenkins where they are already in place.',
      },
      {
        q: 'Can we hire a dedicated DevOps engineer?',
        a: 'Yes. For ongoing work you can hire a dedicated or part-time DevOps engineer who joins your team’s channels and on-call rotation.',
      },
    ],
    related: ['aws-cloud-services', 'linux-administration', 'dedicated-developers'],
    icon: GitBranch,
  },
  {
    slug: 'linux-administration',
    division: 'cloud',
    tier: 'primary',
    title: 'Linux Server Administration',
    summary: 'Server setup, patching, hardening, monitoring, backups and troubleshooting for Linux servers.',
    metaTitle: 'Linux Server Administration Services | YOHOSys',
    metaDescription:
      'Managed Linux server administration: setup, patching, security hardening, monitoring, backups and troubleshooting for Ubuntu, Debian, RHEL and Amazon Linux.',
    headline: 'Linux Servers That Are Patched, Hardened and Watched',
    intro:
      'Linux servers rarely fail all at once. They drift: packages go unpatched, disks fill up, backups stop running and nobody notices until something breaks. We set up and look after Linux servers in the cloud or on-premise, so they stay secure, backed up and monitored.',
    problems: [
      {
        title: 'Servers have not been patched in months',
        detail: 'Security updates are behind, and nobody is sure what would break if they were applied.',
      },
      {
        title: 'The person who set up the servers has left',
        detail: 'There is no documentation, root passwords are shared and nobody has a clear picture of what each server does.',
      },
      {
        title: 'Recurring outages and slowdowns',
        detail: 'Full disks, memory leaks and crashed services cause downtime that takes hours to diagnose.',
      },
    ],
    scope: [
      { title: 'Server setup & configuration', detail: 'Ubuntu, Debian, RHEL, Rocky and Amazon Linux servers provisioned with web servers, databases and application runtimes.' },
      { title: 'Patching & updates', detail: 'Scheduled OS and package updates with testing, maintenance windows and rollback plans.' },
      { title: 'Security hardening', detail: 'SSH key access, firewall rules, intrusion prevention, CIS-aligned configuration and user and sudo audits.' },
      { title: 'Monitoring & alerting', detail: 'CPU, memory, disk, service and certificate monitoring, with alerts before users are affected.' },
      { title: 'Backups & recovery', detail: 'Automated off-server backups with regular restore tests and documented recovery steps.' },
      { title: 'Troubleshooting & support', detail: 'Diagnosis of performance problems, failed services, networking and permission issues.' },
    ],
    approach: [
      { title: 'Inventory & audit', detail: 'We document every server, what it runs, who has access and its patch and security status.' },
      { title: 'Stabilize', detail: 'Urgent fixes first: critical patches, exposed services and missing backups.' },
      { title: 'Standardize', detail: 'Configuration managed with Ansible or scripts, so servers are consistent and reproducible.' },
      { title: 'Monitor', detail: 'Alerts and dashboards in place for every managed server.' },
      { title: 'Maintain', detail: 'Scheduled patching, monthly reports and incident support.' },
    ],
    tech: ['Ubuntu', 'Debian', 'RHEL', 'Rocky Linux', 'Amazon Linux', 'Nginx', 'Ansible', 'Bash'],
    caseStudies: [],
    deliverables: [
      'Server inventory and access audit',
      'Hardening checklist recording every change made',
      'Patch schedule and maintenance log',
      'Tested backup and restore runbook',
      'Monitoring dashboards and alert routing',
    ],
    faqs: [
      {
        q: 'Which Linux distributions do you support?',
        a: 'Ubuntu, Debian, RHEL, Rocky Linux, AlmaLinux and Amazon Linux, on AWS, other clouds, VPS providers or on-premise hardware.',
      },
      {
        q: 'Can you manage servers we host ourselves?',
        a: 'Yes, as long as we have secure remote access, for example through a VPN or bastion host. The servers do not need to be in the cloud.',
      },
      {
        q: 'How do you stop patches from breaking production?',
        a: 'Updates are tested on a staging server or snapshot first, applied in an agreed maintenance window, and rolled back if post-update checks fail.',
      },
      {
        q: 'Do you provide emergency support?',
        a: 'Managed plans include incident response for the servers we look after, with response times agreed in your support plan.',
      },
    ],
    related: ['aws-cloud-services', 'devops-services', 'application-maintenance'],
    icon: Terminal,
  },

  /* ---------------- Dedicated Engineering & Support ---------------- */
  {
    slug: 'dedicated-developers',
    division: 'support',
    tier: 'primary',
    title: 'Dedicated Developers',
    summary: 'Full-time or part-time engineers and small teams who work inside your process and tools.',
    metaTitle: 'Hire Dedicated Developers & Teams | YOHOSys',
    metaDescription:
      'Dedicated full-stack, Flutter, FlutterFlow, AI/ML and DevOps engineers who join your team full-time or part-time, with overlap with US time zones.',
    headline: 'Engineers Who Join Your Team, Not Just Your Ticket Queue',
    intro:
      'When you have a roadmap but not enough people, hiring can take months. We provide dedicated developers and small teams who work in your repositories, channels and sprint process, while YOHOSys handles recruitment, HR and administration.',
    problems: [
      {
        title: 'Hiring is too slow',
        detail: 'You need engineers now, and a full recruitment cycle would delay the roadmap by months.',
      },
      {
        title: 'You need skills your team lacks',
        detail: 'A project needs Flutter, backend or DevOps experience that your in-house team does not have.',
      },
      {
        title: 'Your workload changes through the year',
        detail: 'You need extra capacity for a launch or a large project, without adding permanent headcount.',
      },
    ],
    scope: [
      { title: 'Full-stack developers', detail: 'React, Next.js and Node.js engineers for web platforms and APIs.' },
      { title: 'Mobile developers', detail: 'Flutter and FlutterFlow developers for iOS, Android and web apps.' },
      { title: 'AI/ML engineers', detail: 'Engineers for LLM features, RAG pipelines and machine learning models in production.' },
      { title: 'DevOps & cloud engineers', detail: 'AWS, CI/CD, Linux and Kubernetes engineers for infrastructure work.' },
      { title: 'Dedicated teams', detail: 'Small teams with a lead, developers and QA, owning a product or workstream.' },
      { title: 'Flexible engagements', detail: 'Full-time, part-time or hourly, depending on how much capacity you need.' },
      { title: 'Ongoing oversight', detail: 'Regular check-ins from YOHOSys on performance and fit, so issues are raised early.' },
    ],
    approach: [
      { title: 'Share requirements', detail: 'Tell us the role, skills, time commitment and how your team works.' },
      { title: 'Review profiles', detail: 'We send developer profiles matched to your stack and process.' },
      { title: 'Interview', detail: 'You interview the candidates and choose who joins.' },
      { title: 'Onboard', detail: 'Access, tools and a kickoff with your team, so the developer is productive quickly.' },
      { title: 'Deliver & review', detail: 'The developer works in your sprints; we check in regularly on performance and fit.' },
    ],
    tech: ['React', 'Next.js', 'Node.js', 'Python', 'Flutter', 'FlutterFlow', 'OpenAI / Gemini APIs', 'AWS', 'Docker', 'Terraform'],
    caseStudies: [],
    deliverables: [
      'Developer profiles matched to your requirements',
      'Interviews with candidates before you commit',
      'Engineers working in your repositories and Slack or Teams',
      'Monthly billing with no recruitment fees',
      'Regular performance check-ins',
    ],
    faqs: [
      {
        q: 'How quickly can a developer start?',
        a: 'Usually within one to two weeks of agreeing the role, depending on the skills required.',
      },
      {
        q: 'Will the developer work only on our project?',
        a: 'Full-time dedicated developers work only on your project. Part-time engineers have a fixed, agreed allocation each week.',
      },
      {
        q: 'Who manages the developer day to day?',
        a: 'You do, through your normal sprint process. YOHOSys handles HR and administration and checks in regularly on performance and fit.',
      },
      {
        q: 'What hours do your developers work?',
        a: 'Working hours overlap with US time zones, and developers join your stand-ups and team channels.',
      },
    ],
    related: ['application-maintenance', 'full-stack-development', 'devops-services'],
    icon: UserPlus,
  },
  {
    slug: 'application-maintenance',
    division: 'support',
    tier: 'primary',
    title: 'Application Maintenance & Support',
    summary: 'Bug fixes, upgrades, performance, security updates and ongoing support for live applications.',
    metaTitle: 'Application Maintenance & Support Services | YOHOSys',
    metaDescription:
      'Ongoing maintenance for web and mobile apps: bug fixes, framework and dependency upgrades, performance tuning, security patches and production support.',
    headline: 'Keep Your Live Application Healthy After Launch',
    intro:
      'Launch is the start of an application’s life, not the end. Frameworks release breaking changes, app stores update their rules, dependencies pick up vulnerabilities and users find bugs. We take ongoing responsibility for live web and mobile apps, including ones we did not build.',
    problems: [
      {
        title: 'Your developer or agency is no longer available',
        detail: 'The app is live and customers rely on it, but nobody is maintaining it.',
      },
      {
        title: 'Bugs are piling up',
        detail: 'Small issues go unfixed because the team is busy with new features, and users are noticing.',
      },
      {
        title: 'The tech stack is falling behind',
        detail: 'Outdated frameworks, SDKs or dependencies are blocking new features or store updates and creating security risk.',
      },
    ],
    scope: [
      { title: 'Bug fixing', detail: 'Reported issues triaged, reproduced and fixed, prioritized by user impact.' },
      { title: 'Framework & dependency upgrades', detail: 'Flutter, React, Next.js, Node.js and library upgrades, plus iOS and Android SDK updates.' },
      { title: 'Performance optimization', detail: 'Page speed, slow queries, app start-up time and memory usage measured and improved.' },
      { title: 'Security updates', detail: 'Dependency vulnerability scanning, patching and fixes for issues found in audits.' },
      { title: 'Production support', detail: 'Monitoring, error tracking and incident response, with agreed response times.' },
      { title: 'Small enhancements', detail: 'Ongoing improvements and minor features within your monthly hours.' },
    ],
    approach: [
      { title: 'Onboarding audit', detail: 'Code, infrastructure, access and known issues reviewed; you get a health report and a prioritized backlog.' },
      { title: 'Stabilize', detail: 'Critical bugs, security issues and monitoring gaps fixed first.' },
      { title: 'Agree a support plan', detail: 'Monthly hours, response times and priorities agreed in writing.' },
      { title: 'Ongoing maintenance', detail: 'Regular upgrades and fixes, with release notes for every change.' },
      { title: 'Monthly review', detail: 'A report on work done, open issues and recommendations for the next month.' },
    ],
    tech: ['React', 'Next.js', 'Node.js', 'Flutter', 'FlutterFlow', 'Firebase', 'Supabase', 'AWS'],
    caseStudies: [],
    deliverables: [
      'Application health report at onboarding',
      'Prioritized maintenance backlog',
      'Release notes for every change',
      'Error tracking and uptime monitoring',
      'Monthly support report',
    ],
    faqs: [
      {
        q: 'Can you maintain an app another team built?',
        a: 'Yes. We start with an onboarding audit so both sides know what condition the code and infrastructure are in before response times are agreed.',
      },
      {
        q: 'How is maintenance priced?',
        a: 'Usually as a monthly retainer with a set number of hours and agreed response times. Larger upgrades can be quoted as separate fixed-scope projects.',
      },
      {
        q: 'Which technologies do you maintain?',
        a: 'Web apps built with React, Next.js and Node.js, mobile apps built with Flutter and FlutterFlow, and the Firebase, Supabase or AWS backends behind them.',
      },
      {
        q: 'What if we need a larger new feature?',
        a: 'Small enhancements fit within monthly hours. Larger features are scoped and estimated separately, or handled by adding a dedicated developer.',
      },
    ],
    related: ['dedicated-developers', 'devops-services', 'full-stack-development'],
    icon: Wrench,
  },
];

/** Old URLs that have been replaced. They forward to the new page so existing links and rankings carry over. */
export const legacyServiceRedirects: Record<string, string> = {
  'web-development': '/services/full-stack-development/',
};

/** "Which service do I need?" prompts on the overview page. */
export const serviceFinder: { need: string; slug: string }[] = [
  { need: 'We need a new web platform, portal or SaaS product', slug: 'full-stack-development' },
  { need: 'We need an iOS and Android app', slug: 'mobile-app-development' },
  { need: 'Our app needs APIs, integrations or a stronger backend', slug: 'backend-development' },
  { need: 'We want to add AI features or automate manual work', slug: 'ai-ml-development' },
  { need: 'Our AWS bill is rising, or our account needs an owner', slug: 'aws-cloud-services' },
  { need: 'Deployments are manual and risky', slug: 'devops-services' },
  { need: 'Our Linux servers need patching, hardening or monitoring', slug: 'linux-administration' },
  { need: 'Our live app needs fixes, upgrades and support', slug: 'application-maintenance' },
  { need: 'We need extra engineers on our team', slug: 'dedicated-developers' },
];

export const serviceHref = (slug: string) => `/services/${slug}/`;
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getDivision = (id: DivisionId) => divisions.find((d) => d.id === id)!;
export const divisionHref = (d: Division) => (d.hubSlug ? serviceHref(d.hubSlug) : `/services/#${d.id}`);
export const servicesInDivision = (id: DivisionId) => services.filter((s) => s.division === id);
