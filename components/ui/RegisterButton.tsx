import type { ReactNode } from "react";
import { registerLink, registrationClosedLabel } from "@/lib/content";
import Button, { buttonSizes } from "./Button";
import RegistrationGate from "./RegistrationGate";

interface RegisterButtonProps {
  children: ReactNode;
  size?: keyof typeof buttonSizes;
}

export default function RegisterButton({
  children,
  size = "md",
}: RegisterButtonProps) {
  return (
    <RegistrationGate
      open={
        <Button href={registerLink.href} size={size}>
          {children}
        </Button>
      }
      closed={
        <span
          data-registration="closed"
          className={`inline-flex cursor-not-allowed items-center justify-center rounded-md border border-base bg-raised text-center font-semibold text-lo ${buttonSizes[size]}`}
        >
          {registrationClosedLabel}
        </span>
      }
    />
  );
}
