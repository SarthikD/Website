import FadeIn from './FadeIn';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      {badge && (
        <FadeIn>
          <span
            className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium mb-4 ${
              light
                ? 'bg-white/10 text-white/80 border border-white/10'
                : 'bg-primary/10 text-primary border border-primary/20'
            }`}
          >
            {badge}
          </span>
        </FadeIn>
      )}
      <FadeIn delay={0.1}>
        <h2
          className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 ${
            light ? 'text-white' : 'text-foreground'
          }`}
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.2}>
          <p
            className={`text-lg max-w-3xl leading-relaxed ${
              centered ? 'mx-auto' : ''
            } ${light ? 'text-gray-400' : 'text-muted'}`}
          >
            {subtitle}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
