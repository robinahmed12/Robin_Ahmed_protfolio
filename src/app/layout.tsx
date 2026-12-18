import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const heading = Space_Grotesk({ subsets: ["latin"], variable: "--type-heading", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--type-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--type-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Robin Ahmed | Software Engineering Portfolio",
  description:
    "Robin Ahmed is a software developer in Dhaka, Bangladesh. Explore his full-stack projects and spec-driven approach to agentic engineering.",
  icons: { icon: { url: "/monogram.svg", type: "image/svg+xml", sizes: "any" } },
};

const themeInitScript = `
try {
  const saved = localStorage.getItem("theme");
  document.documentElement.classList.toggle("dark",
    saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
} catch {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head>
      <body id="top"><TooltipProvider>{children}</TooltipProvider></body>
    </html>
  );
}
