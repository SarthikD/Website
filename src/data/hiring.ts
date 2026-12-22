/**
 * Facts and commercial terms shown on /hire-developers.
 *
 * RULE (same as src/data/company.ts): a commercial promise is only rendered word-for-word when `verified: true`.
 * Set it to true only once the same wording is in the written client agreement / MSA. Until then the page shows
 * the neutral `pending` text, which says the term is fixed in writing before work starts.
 *
 * Removed after the Hire Developers audit (2026-12) because no written policy backed them:
 *  - "Start in 48 hours"            -> replaced with the 1–2 week estimate already used on the homepage FAQ
 *  - "2-week risk-free trial"        -> see `terms.trial`
 *  - "Full refund, no questions asked" -> see `terms.refund`
 *  - "Top 3% talent" / "5-step vetting" -> no data behind the percentage
 *
 * OPEN for the site owner to confirm:
 *  - Billing cadence per model (monthly / bi-weekly / weekly) is carried over from the old page.
 *  - Price basis: the monthly prices below are shown as USD, full-time (160 hrs/month), starting rates.
 *    Confirm that is what $1,900 / $2,500 / $3,000 always meant, and whether part-time/hourly have published rates.
 *  - Each `terms.*` entry: approve or rewrite `text`, then set `verified: true`.
 */

export const currency = 'USD';

export interface EngagementModel {
  id: 'full-time' | 'part-time' | 'hourly';
  title: string;
  commitment: string;
  /** how monthly hours are counted for billing */
  monthlyHours: string;
  minimum: string;
  billing: string;
  bestFor: string;
}

export const engagementModels: EngagementModel[] = [
  {
    id: 'full-time',
    title: 'Full-Time',
    commitment: '40 hrs/week',
    monthlyHours: 'Billed as 160 hrs/month (4 × 40 hrs)',
    minimum: 'Full working week, dedicated to your project',
    billing: 'Monthly billing',
    bestFor: 'Ongoing product development where one engineer works only on your project.',
  },
  {
    id: 'part-time',
    title: 'Part-Time',
    commitment: '20 hrs/week',
    monthlyHours: 'Billed as 80 hrs/month (4 × 20 hrs)',
    minimum: 'Fixed 20 hrs every week',
    billing: 'Bi-weekly billing',
    bestFor: 'Steady but partial capacity: extending an existing team or maintaining a live product.',
  },
  {
    id: 'hourly',
    title: 'Hourly',
    commitment: 'On demand',
    monthlyHours: 'Billed on hours actually logged',
    minimum: 'Minimum 10 hrs/week (about 40 hrs/month)',
    billing: 'Weekly billing against timesheets',
    bestFor: 'Short tasks, code reviews, bug fixes and consultation sessions.',
  },
];

export interface RoleProfile {
  id: string;
  title: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  /** starting monthly price for a full-time engineer, in `currency`. null = quoted per profile. */
  fullTimeFrom: number | null;
}

export const roleProfiles: RoleProfile[] = [
  {
    id: 'flutter',
    title: 'Flutter / FlutterFlow Developer',
    summary: 'Builds and maintains cross-platform iOS, Android and web apps.',
    responsibilities: [
      'Build screens, navigation and state management from your designs',
      'Integrate REST/GraphQL APIs, Firebase or Supabase',
      'Write custom widgets and code where FlutterFlow runs out',
      'Prepare App Store and Google Play releases',
    ],
    skills: ['Flutter / Dart', 'FlutterFlow', 'Riverpod / Bloc', 'Firebase', 'App Store & Play Console'],
    fullTimeFrom: 1900,
  },
  {
    id: 'full-stack',
    title: 'Full-Stack Developer',
    summary: 'Owns features end to end, from the React front end to the API and database.',
    responsibilities: [
      'Build front-end features in React / Next.js',
      'Design and implement API endpoints and database changes',
      'Add AI features such as LLM calls, search or document processing',
      'Write tests and take part in code review',
    ],
    skills: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'OpenAI / Gemini APIs'],
    fullTimeFrom: 2500,
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    summary: 'Builds the APIs, integrations and data layer behind web and mobile apps.',
    responsibilities: [
      'Design and build REST or GraphQL APIs',
      'Integrate third-party services such as payments, CRMs and ERPs',
      'Model data, write migrations and tune slow queries',
      'Add logging, error handling and automated tests',
    ],
    skills: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'MongoDB', 'Redis'],
    fullTimeFrom: null,
  },
  {
    id: 'ai-ml',
    title: 'AI/ML Engineer',
    summary: 'Builds AI features and machine learning models, and keeps them working in production.',
    responsibilities: [
      'Build LLM features such as chatbots, assistants and document search',
      'Set up retrieval (RAG) pipelines over your own data',
      'Prepare data, then train or fine-tune models where needed',
      'Deploy models behind APIs and track quality, latency and cost',
    ],
    skills: ['Python', 'OpenAI / Gemini APIs', 'RAG', 'Vector Databases', 'TensorFlow'],
    fullTimeFrom: null,
  },
  {
    id: 'devops',
    title: 'AWS / DevOps Engineer',
    summary: 'Runs your cloud infrastructure and the pipelines that ship code to it.',
    responsibilities: [
      'Build and maintain CI/CD pipelines',
      'Manage AWS infrastructure as code with Terraform',
      'Containerise services with Docker and Kubernetes',
      'Set up monitoring and alerting, and review cloud costs',
    ],
    skills: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions', 'CloudWatch'],
    fullTimeFrom: 3000,
  },
  {
    id: 'linux',
    title: 'Linux Administrator',
    summary: 'Keeps your Linux servers patched, secure, backed up and monitored.',
    responsibilities: [
      'Apply OS and package updates on an agreed schedule',
      'Harden SSH, firewalls and user access',
      'Configure and test backups and restores',
      'Monitor servers and respond to alerts',
    ],
    skills: ['Ubuntu / RHEL', 'Bash', 'Nginx / Apache', 'systemd', 'Ansible'],
    fullTimeFrom: null,
  },
];

/** Shown next to every price so a buyer knows what the number covers. */
export const priceIncludes = [
  'The engineer’s time for the hours in your engagement model',
  'Recruitment, payroll, benefits, equipment and HR',
  'A YOHOSys account contact and regular check-ins on performance and fit',
];

export const priceExcludes = [
  'Third-party costs such as cloud hosting, software licences, API usage and app store fees',
  'Work beyond the agreed hours, unless you approve it in writing first',
  'Applicable taxes',
];

export const priceNotes = [
  `Prices are starting monthly rates in ${currency} for a full-time (40 hrs/week) engineer.`,
  'The final rate depends on seniority and stack, and is confirmed in a written quote before work starts.',
  'Part-time and hourly rates are quoted per profile.',
];

/** How hiring works, step by step. These describe our process, not contractual guarantees. */
export const hiringProcess = [
  {
    title: 'Hiring call',
    detail: 'We go through the role, stack, seniority, time commitment, time-zone overlap and how your team works.',
  },
  {
    title: 'Selection',
    detail: 'We shortlist engineers from our team whose experience matches the role and send you their profiles: skills, seniority and relevant projects.',
  },
  {
    title: 'Your interview',
    detail: 'You interview the shortlisted engineers, technically or otherwise, and choose who joins.',
  },
  {
    title: 'Onboarding',
    detail: 'You give access to your repositories, tools and channels. We hold a kickoff with your team and agree working hours and overlap.',
  },
  {
    title: 'Day-to-day work',
    detail: 'The engineer works in your sprints, joins stand-ups and uses your Slack or Teams. You set priorities; we handle HR and administration.',
  },
  {
    title: 'Reporting & review',
    detail: 'You get weekly written progress updates, plus timesheets for hourly work. We check in with you regularly on performance and fit, so problems are raised early.',
  },
];

export const ownership = [
  'Code is written in your repositories, and you own it and all work product.',
  'Infrastructure runs in your own cloud accounts.',
  'Confidentiality terms are part of the written agreement.',
  'When an engagement ends, access is removed and handover notes are provided.',
];

export interface Term {
  title: string;
  /** proposed wording; rendered only when verified */
  text: string;
  verified: boolean;
}

const PENDING = 'Set out in your written agreement before work starts. Ask us on the hiring call.';

export const terms: Record<'trial' | 'refund' | 'replacement' | 'cancellation' | 'notice', Term> = {
  trial: {
    title: 'Trial period',
    text: 'The first two weeks are a trial. If the engineer is not the right fit, you can end the engagement at the end of the trial without a notice period.',
    verified: false,
  },
  refund: {
    title: 'Refunds',
    text: 'If you end the engagement during the trial, you pay only for hours already worked; any prepaid amount for the remaining period is refunded.',
    verified: false,
  },
  replacement: {
    title: 'Replacement',
    text: 'If an engineer is not working out, or has to leave, we propose a replacement at no extra cost and help with the handover.',
    verified: false,
  },
  cancellation: {
    title: 'Cancellation',
    text: 'You can end a full-time or part-time engagement with written notice. Hourly engagements can stop at the end of any week.',
    verified: false,
  },
  notice: {
    title: 'Notice period',
    text: 'Full-time and part-time engagements require 30 days’ written notice to end or reduce hours.',
    verified: false,
  },
};

export const termText = (t: Term) => (t.verified ? t.text : PENDING);

export const hiringFaqs = [
  {
    q: 'How quickly can a developer start?',
    a: 'Usually within one to two weeks of agreeing the role, depending on the skills required. We confirm a start date when we send profiles.',
  },
  {
    q: 'Are the prices on this page fixed?',
    a: `No. They are starting monthly rates in ${currency} for a full-time engineer. The final rate depends on seniority and stack and is confirmed in a written quote before work starts.`,
  },
  {
    q: 'Who manages the developer day to day?',
    a: 'You do, through your normal sprint process. YOHOSys handles HR and administration and checks in regularly on performance and fit.',
  },
  {
    q: 'What hours do your developers work?',
    a: 'Working hours overlap with US time zones. The exact overlap window is agreed during onboarding, and developers join your stand-ups and team channels.',
  },
  {
    q: 'Who owns the code?',
    a: 'You do. Engineers work in your repositories and cloud accounts from the first day.',
  },
];
