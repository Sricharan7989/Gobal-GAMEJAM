import {
  Briefcase,
  Camera,
  CodeXml,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

// lucide-react ships no brand logos, so these are generic stand-ins.
export const socialIcons: Record<string, LucideIcon> = {
  instagram: Camera,
  discord: MessageCircle,
  linkedin: Briefcase,
  github: CodeXml,
};
