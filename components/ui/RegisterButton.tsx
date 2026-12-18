import type { ReactNode } from "react";
import { registerLink } from "@/lib/content";
import Button, { buttonSizes } from "./Button";

interface RegisterButtonProps {
  children: ReactNode;
  size?: keyof typeof buttonSizes;
}

export default function RegisterButton({
  children,
  size = "md",
}: RegisterButtonProps) {
  return <Button href={registerLink.href} size={size}>{children}</Button>;
}
