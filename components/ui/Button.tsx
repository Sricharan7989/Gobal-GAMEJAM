import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-accent text-on-accent border-accent hover:opacity-90",
  ghost: "border-base text-hi hover:bg-raised",
};

export const buttonSizes = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-8 text-base",
};

export const buttonClass = (
  variant: keyof typeof variants,
  size: keyof typeof buttonSizes,
) =>
  `inline-flex items-center justify-center gap-2 rounded-md border font-semibold ${variants[variant]} ${buttonSizes[size]}`;

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof buttonSizes;
}

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
}: ButtonProps) {
  const className = buttonClass(variant, size);

  // Hash links stay plain anchors so Lenis can handle the scroll.
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
