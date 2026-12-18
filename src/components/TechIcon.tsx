import Image from "next/image";
import type { ComponentType, CSSProperties, SVGProps } from "react";
import { DiMsqlServer } from "react-icons/di";
import {
  SiAngular,
  SiCss,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiGit,
  SiGithub,
  SiGreensock,
  SiHtml5,
  SiJsonwebtokens,
  SiModelcontextprotocol,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencode,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRedis,
  SiShadcnui,
  SiStripe,
  SiSwagger,
  SiTailwindcss,
  SiTanstack,
  SiTypescript,
  SiZod,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  Bot,
  ChartLine,
  ClipboardCheck,
  Clock,
  Code,
  DatabaseZap,
  FileText,
  GitPullRequest,
  Layers,
  ListChecks,
  MonitorSmartphone,
  Network,
  Plug,
  Repeat2,
  ScanSearch,
  ShieldCheck,
  TestTube,
  Users,
  Wallet,
  Workflow,
  Wrench,
} from "lucide-react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;
type Entry = { Icon: IconComponent; brand?: string } | { asset: string };

const icons: Record<string, Entry> = {
  HTML5: { Icon: SiHtml5, brand: "#e34f26" },
  CSS3: { Icon: SiCss, brand: "#663399" },
  JavaScript: { asset: "javascript" },
  TypeScript: { Icon: SiTypescript, brand: "#3178c6" },
  Angular: { Icon: SiAngular, brand: "#dd0031" },
  "React.js": { Icon: SiReact, brand: "#61dafb" },
  "Next.js": { Icon: SiNextdotjs },
  "Tailwind CSS": { Icon: SiTailwindcss, brand: "#06b6d4" },
  "Responsive Design": { Icon: MonitorSmartphone },

  "C#": { asset: "csharp" },
  "ASP.NET Core": { Icon: SiDotnet, brand: "#512bd4" },
  "Node.js": { Icon: SiNodedotjs, brand: "#5fa04e" },
  "Express.js": { Icon: SiExpress },
  "REST APIs": { Icon: Network },
  "JWT Authentication": { Icon: SiJsonwebtokens, brand: "#fb015b" },
  RBAC: { Icon: ShieldCheck },

  "SQL Server": { Icon: DiMsqlServer, brand: "#cc2927" },
  PostgreSQL: { Icon: SiPostgresql, brand: "#4169e1" },
  MongoDB: { Icon: SiMongodb, brand: "#47a248" },
  "Entity Framework Core": { Icon: DatabaseZap },
  "Prisma ORM": { Icon: SiPrisma },

  Zod: { Icon: SiZod, brand: "#3e67b1" },
  "React Hook Form": { Icon: SiReacthookform, brand: "#ec5990" },
  "TanStack Form": { Icon: SiTanstack, brand: "#ff4154" },
  "TanStack Query": { Icon: SiReactquery, brand: "#ff4154" },

  Redis: { Icon: SiRedis, brand: "#ff4438" },
  BullMQ: { Icon: Workflow },
  "Node Cron": { Icon: Clock },

  Playwright: { asset: "playwright" },
  Postman: { Icon: SiPostman, brand: "#ff6c37" },
  Swagger: { Icon: SiSwagger, brand: "#85ea2d" },
  "API Testing": { Icon: TestTube },
  "E2E Automation": { Icon: ListChecks },

  Git: { Icon: SiGit, brand: "#f05032" },
  GitHub: { Icon: SiGithub },
  Docker: { Icon: SiDocker, brand: "#2496ed" },
  "VS Code": { Icon: VscVscode, brand: "#007acc" },
  "Chrome DevTools": { asset: "chrome" },

  Figma: { asset: "figma" },
  "Firebase Auth": { asset: "firebase" },
  Stripe: { Icon: SiStripe, brand: "#635bff" },
  bKash: { Icon: Wallet, brand: "#e2136e" },
  Recharts: { Icon: ChartLine },
  GSAP: { Icon: SiGreensock, brand: "#88ce02" },
  "shadcn/ui": { Icon: SiShadcnui },

  "OpenAI Codex": { Icon: Bot },
  OpenCode: { Icon: SiOpencode },
  OpenSpec: { Icon: FileText },
  "Model Context Protocol (MCP)": { Icon: SiModelcontextprotocol },
  "Playwright MCP": { asset: "playwright" },
  "Agent Skills": { Icon: ListChecks },
  Plugins: { Icon: Plug },
  "Custom Tools": { Icon: Wrench },
  Conductor: { Icon: Workflow },
  "Multi-Agent Workflows": { Icon: Network },
  "Context Engineering": { Icon: Layers },
  "Ralph Loop": { Icon: Repeat2 },
  "Human-in-the-Loop": { Icon: Users },
  "Agent-assisted Testing": { Icon: ScanSearch },
  "Code Review": { Icon: GitPullRequest },
  "Automated Validation": { Icon: ClipboardCheck },
};

export default function TechIcon({ skill }: { skill: string }) {
  const entry = icons[skill] ?? { Icon: Code };

  if ("asset" in entry) {
    return (
      <Image
        src={`/icons/devicon/${entry.asset}.svg`}
        alt=""
        aria-hidden="true"
        className="tech-icon"
        width={22}
        height={22}
      />
    );
  }

  const { Icon, brand } = entry;
  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      className="tech-icon"
      style={brand ? { "--tech-icon-brand": brand } as CSSProperties : undefined}
    />
  );
}
