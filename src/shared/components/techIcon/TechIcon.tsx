import type { IconType } from "react-icons";
import { LuCloud, LuCode, LuDatabase } from "react-icons/lu";
import {
  SiC, SiCisco, SiCss, SiDocker, SiGit, SiGithub, SiGooglegemini, SiHtml5, SiJavascript,
  SiLinux, SiMongodb, SiMysql, SiNodedotjs, SiOpenjdk, SiPython, SiReact,
} from "react-icons/si";

const TECH: Record<string, { icon: IconType; label: string }> = {
  python: { icon: SiPython, label: "Python" },
  java: { icon: SiOpenjdk, label: "Java" },
  c: { icon: SiC, label: "C" },
  html: { icon: SiHtml5, label: "HTML" },
  css: { icon: SiCss, label: "CSS" },
  sql: { icon: LuDatabase, label: "SQL" },
  aws: { icon: LuCloud, label: "AWS Cloud" },
  github: { icon: SiGithub, label: "GitHub" },
  gemini: { icon: SiGooglegemini, label: "Gemini API" },
  cisco: { icon: SiCisco, label: "Cisco Networking" },
  javascript: { icon: SiJavascript, label: "JavaScript" },
  react: { icon: SiReact, label: "React" },
  nodejs: { icon: SiNodedotjs, label: "Node.js" },
  git: { icon: SiGit, label: "Git" },
  linux: { icon: SiLinux, label: "Linux" },
  mysql: { icon: SiMysql, label: "MySQL" },
  mongodb: { icon: SiMongodb, label: "MongoDB" },
  docker: { icon: SiDocker, label: "Docker" },
};

/** Known names get a logo; any other word is shown as text with a generic icon. */
export default function TechIcon({ id }: { id: string }) {
  const { icon: Icon, label } = TECH[id.toLowerCase()] ?? { icon: LuCode, label: id };
  return (
    <span className="mx-6 flex items-center gap-3 text-subtle transition-colors duration-300 hover:text-fg md:mx-9">
      <Icon className="size-6" aria-hidden />
      <span className="text-lg font-medium tracking-tight whitespace-nowrap">{label}</span>
    </span>
  );
}
