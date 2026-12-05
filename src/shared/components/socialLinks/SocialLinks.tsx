import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { LuMail, LuPhone } from "react-icons/lu";
import { LINKS } from "@constants";
import { cn } from "@utils";

const SOCIALS = [
  { href: LINKS.LINKEDIN, label: "LinkedIn", icon: FaLinkedinIn },
  { href: LINKS.GITHUB, label: "GitHub", icon: FaGithub },
  { href: LINKS.EMAIL, label: "Email", icon: LuMail },
  { href: LINKS.PHONE, label: "Phone", icon: LuPhone },
].filter((item) => item.href);

export default function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {SOCIALS.map(({ href, label, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            className="grid size-11 place-items-center rounded-full border border-border text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:text-fg"
          >
            <Icon className="size-[18px]" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
