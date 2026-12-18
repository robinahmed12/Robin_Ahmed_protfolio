"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type db from "@/data/db.json";

type Project = (typeof db.projects)[number] & { imageAlt?: string };

const filters = [
  { label: "All", matches: () => true },
  { label: "Next.js", matches: (project: Project) => project.tech.some((tech) => tech.startsWith("Next.js")) },
  ...["React.js", "Express.js", "Prisma", "PostgreSQL", "MongoDB"].map((label) => ({
    label,
    matches: (project: Project) => project.tech.includes(label),
  })),
];

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      <a href={project.links.live} target="_blank" rel="noreferrer" className="text-link">
        Live site <ArrowUpRight aria-hidden="true" />
      </a>
      <a href={project.links.client} target="_blank" rel="noreferrer" className="text-link">
        Client code <ArrowUpRight aria-hidden="true" />
      </a>
      <a href={project.links.server} target="_blank" rel="noreferrer" className="text-link">
        Server code <ArrowUpRight aria-hidden="true" />
      </a>
    </>
  );
}

function ProjectShowcase({ project }: { project: Project }) {
  return (
    <article className="project" aria-labelledby={`${project.slug}-heading`}>
      <figure className={`project-visual project-visual-${project.slug}`}>
        <div className="project-image">
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.name} interface screenshot`}
            fill
            sizes="(max-width: 820px) 79vw, (max-width: 1200px) 46vw, 570px"
          />
        </div>
      </figure>
      <div className="project-copy">
        <p className="kicker">{project.tagline}</p>
        <h3 id={`${project.slug}-heading`}>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="project-contributions" aria-label="Engineering contributions">
          {project.features.slice(0, 2).map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <p className="project-stack">{project.tech.slice(0, 5).join(" / ")}</p>
        <div className="project-links">
          <Dialog>
            <DialogTrigger
              render={<button type="button" className="text-link" aria-label={`Details about ${project.name}`} />}
            >
              Details <Plus aria-hidden="true" />
            </DialogTrigger>
            <DialogContent className="project-dialog sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>{project.name}</DialogTitle>
                <DialogDescription>{project.tagline}</DialogDescription>
              </DialogHeader>
              <p>{project.description}</p>
              <div>
                <h3>Engineering contributions</h3>
                <ul className="project-contributions">
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
              <div>
                <h3>Tech stack</h3>
                <p className="project-stack">{project.tech.join(" / ")}</p>
              </div>
              <div className="project-links"><ProjectLinks project={project} /></div>
            </DialogContent>
          </Dialog>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export default function PortfolioPanel({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState(filters[0]);
  const visible = projects.filter(filter.matches);

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter projects by technology">
        {filters.map((option) => {
          const count = projects.filter(option.matches).length;
          if (!count) return null;

          return (
            <button key={option.label} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}>
              {option.label} <span>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" role="status">{visible.length} projects shown</p>
      <div className="project-list">
        {visible.map((project) => <ProjectShowcase key={project.slug} project={project} />)}
      </div>
    </>
  );
}
