import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  highlight?: boolean;
  className?: string;
}

export default function Card({
  children,
  highlight = false,
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-lg border bg-raised p-6 ${highlight ? "border-accent" : "border-base"} ${className}`}
    >
      {children}
    </div>
  );
}
