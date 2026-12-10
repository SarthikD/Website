'use client';

import { useState, type ComponentType } from 'react';
import Image from 'next/image';
import { Globe, Smartphone, Cloud, GitBranch, Sparkles, Terminal } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import {
  FlutterFlowIcon,
  FlutterIcon,
  FirebaseIcon,
  SupabaseIcon,
  AzureIcon,
  NextJsIcon,
  ReactIcon,
  NodeJsIcon,
  AWSIcon,
  TensorFlowIcon,
} from '../icons/TechIcons';

type Tech = { name: string; Icon?: ComponentType<{ size?: number }>; src?: string };
type Group = {
  id: string;
  name: string;
  division: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  technologies: Tech[];
};

/** Keep this list to technologies the team actively supports today. */
const groups: Group[] = [
  {
    id: 'web',
    name: 'Web & Backend',
    division: 'Software & Product Engineering',
    icon: Globe,
    technologies: [
      { name: 'React', Icon: ReactIcon },
      { name: 'Next.js', Icon: NextJsIcon },
      { name: 'Node.js', Icon: NodeJsIcon },
      { name: 'Nest.js', src: '/ic_nestjs.svg' },
      { name: 'Python', src: '/ic_python.svg' },
      { name: 'Java', src: '/ic_java.svg' },
      { name: 'PostgreSQL', src: '/ic_postgresql.svg' },
      { name: 'MongoDB', src: '/ic_mongodb.svg' },
      { name: 'GraphQL', src: '/ic_graphql.svg' },
      { name: 'WebSocket', src: '/ic_websocket.svg' },
      { name: 'REST APIs', src: '/ic_rest-api.svg' },
      { name: 'Stripe', src: '/ic_stripe.svg' },
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile',
    division: 'Software & Product Engineering',
    icon: Smartphone,
    technologies: [
      { name: 'Flutter', Icon: FlutterIcon },
      { name: 'FlutterFlow', Icon: FlutterFlowIcon },
      { name: 'iOS', src: '/ic_apple.svg' },
      { name: 'Android', src: '/ic_android.svg' },
      { name: 'Firebase', Icon: FirebaseIcon },
      { name: 'Supabase', Icon: SupabaseIcon },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud & Infrastructure',
    division: 'Cloud, DevOps & Infrastructure',
    icon: Cloud,
    technologies: [
      { name: 'AWS', Icon: AWSIcon },
      { name: 'Linux' },
      { name: 'Google Cloud', src: '/ic_gcp.svg' },
      { name: 'Azure', Icon: AzureIcon },
      { name: 'Terraform', src: '/ic_terraform.svg' },
      { name: 'Kubernetes', src: '/ic_kubernates.svg' },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps & CI/CD',
    division: 'Cloud, DevOps & Infrastructure',
    icon: GitBranch,
    technologies: [
      { name: 'Docker', src: '/ic_docker.svg' },
      { name: 'GitHub Actions', src: '/ic_github-action.svg' },
      { name: 'GitLab CI', src: '/ic_gitlab.svg' },
      { name: 'GitHub', src: '/ic_github.svg' },
      { name: 'Git', src: '/ic_git.svg' },
    ],
  },
  {
    id: 'ai',
    name: 'AI Integration',
    division: 'Software & Product Engineering',
    icon: Sparkles,
    technologies: [
      { name: 'OpenAI', src: '/ic_chatgpt.svg' },
      { name: 'Claude', src: '/ic_claude.svg' },
      { name: 'Gemini', src: '/ic_gemini.svg' },
      { name: 'Groq', src: '/ic_groq.svg' },
      { name: 'TensorFlow', Icon: TensorFlowIcon },
    ],
  },
];

export default function TechStack() {
  const [activeId, setActiveId] = useState(groups[0].id);
  const active = groups.find((g) => g.id === activeId) ?? groups[0];

  return (
    <section className="section-padding bg-surface relative overflow-hidden">
      <div className="container-custom mx-auto px-4 lg:px-8 relative z-10">
        <SectionHeading
          badge="Technology Stack"
          title='Technologies We <span class="gradient-text">Actively Support</span>'
          subtitle="Grouped by service area, so you can see who covers what in your project."
        />

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Tabs */}
          <div role="tablist" aria-label="Technology groups" className="lg:w-1/3 flex lg:flex-col gap-3 overflow-x-auto pb-2 lg:pb-0">
            {groups.map((g) => {
              const selected = g.id === activeId;
              return (
                <button
                  key={g.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(g.id)}
                  className={`shrink-0 flex items-center gap-4 p-4 rounded-2xl text-left border transition-all ${
                    selected
                      ? 'bg-primary/10 border-primary/20 text-primary'
                      : 'bg-white border-transparent text-muted hover:border-primary/20 hover:text-foreground'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      selected ? 'bg-primary text-white' : 'bg-primary/5 text-primary'
                    }`}
                  >
                    <g.icon size={20} />
                  </span>
                  <span>
                    <span className="block font-bold leading-tight">{g.name}</span>
                    <span className="hidden lg:block text-xs text-muted mt-0.5">{g.division}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div role="tabpanel" className="lg:w-2/3 bg-white border border-gray-100 rounded-3xl p-6 md:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {active.technologies.map((t) => (
                <div
                  key={t.name}
                  className="group p-5 rounded-2xl border border-gray-100 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-3 p-2 relative">
                    {t.Icon ? (
                      <t.Icon size={30} />
                    ) : t.src ? (
                      <Image src={t.src} alt="" fill className="object-contain p-2" />
                    ) : (
                      <Terminal size={26} className="text-foreground" aria-hidden="true" />
                    )}
                  </div>
                  <span className="text-xs font-bold text-gray-700 group-hover:text-primary transition-colors">
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
