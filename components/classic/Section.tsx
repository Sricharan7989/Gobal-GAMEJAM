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
      className="border-t border-base py-16 md:py-24"
    >
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <p className="font-mono text-sm tracking-widest text-accent uppercase">
          {eyebrow}
        </p>
        <h2
          id={heading}
          className="mt-3 text-3xl font-bold tracking-tight md:text-5xl"
        >
          {title}
        </h2>
        {subtitle && <p className="mt-4 text-lg text-lo">{subtitle}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
