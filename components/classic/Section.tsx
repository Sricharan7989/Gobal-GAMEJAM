import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export default function Section(props: SectionProps) {
  const { id, eyebrow, title, subtitle, children } = props;
  const heading = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={heading}
      className="border-t border-base py-12 sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <p className="font-mono text-sm tracking-widest text-accent uppercase">
          {eyebrow}
        </p>
        <h2
          id={heading}
          className="mt-3 text-[clamp(1.75rem,6vw,3rem)] font-bold tracking-tight"
        >
          {title}
        </h2>
        {subtitle && <p className="mt-3 max-w-3xl text-base text-lo sm:mt-4 sm:text-lg">{subtitle}</p>}
        <div className="mt-8 sm:mt-10">{children}</div>
      </div>
    </section>
  );
}
