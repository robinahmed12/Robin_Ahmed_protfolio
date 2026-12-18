import Image from "next/image";
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import ContactActions from "@/components/ContactActions";
import ContactFormDialog from "@/components/ContactFormDialog";
import SectionNav from "@/components/SectionNav";
import ThemeToggle from "@/components/ThemeToggle";
import PortfolioPanel from "@/components/panels/PortfolioPanel";
import SkillsPanel from "@/components/panels/SkillsPanel";
import db from "@/data/db.json";

const focusAreas = [
  "Agentic Engineering",
  "Spec-Driven Development",
  "Multi-Agent Orchestration",
  "AI-Driven SDLC",
];

const workflow = [
  ["Requirements", "Clarify the problem, constraints, and what success looks like."],
  ["Specification", "Use OpenSpec to record intended behavior and acceptance criteria."],
  ["Architecture", "Define component boundaries, API contracts, and data flows."],
  ["Agentic Implementation", "Scope tasks for Codex and Antigravity. Coordinate parallel work around shared contracts."],
  ["Testing", "Check the implementation against the specification and cover edge cases."],
  ["Review", "Inspect diffs, test evidence, and trade-offs before approving changes."],
  ["Delivery", "Integrate the reviewed changes and verify the release."],
];

const coursework = [
  {
    title: "Angular Signals",
    instructor: "Vasco Cavalheiro",
    provider: "Udemy",
    href: "https://www.udemy.com/course/angular-signals/",
  },
  {
    title: "RxJS and Observables",
    instructor: "Jurek Wozniak",
    provider: "Udemy",
    href: "https://www.udemy.com/course/rxjs-and-observables/",
  },
  {
    title: "Angular – The Complete Guide",
    instructor: "Maximilian Schwarzmüller",
    provider: "Udemy",
    href: "https://www.udemy.com/course/the-complete-guide-to-angular-2/",
  },
  {
    title: "AI Coder: From Vibe Coder to Agentic Engineer",
    instructor: "Ed Donner",
    provider: "Udemy",
    href: "https://www.udemy.com/course/ai-coder-from-vibe-coder-to-agentic-engineer/",
  },
  {
    title: "System Design and Application Architecture Workshop",
    instructor: "HM Nayem",
    provider: "Stack Learner",
    href: "https://www.youtube.com/playlist?list=PL_XxuZqN0xVAiu5oODf-SmeXG2Y_RG2pz",
  },
];

export default function Home() {
  const { profile } = db;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a href="#top" className="wordmark" aria-label="Robin Ahmed, home">
            <svg className="monogram" viewBox="0 14 64 36" aria-hidden="true" focusable="false">
              <use href="/monogram.svg#ra-mark" />
            </svg>
            <span>{profile.name}</span>
          </a>
          <SectionNav />
          <ThemeToggle />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="wrap" aria-labelledby="hero-heading">
          <div className="hero">
            <div className="hero-content">
              <p className="kicker identity"><span aria-hidden="true" />{profile.name} / Software Engineer</p>
              <h1 id="hero-heading">
                Building reliable software.{" "}
                <em>Engineering with AI.</em>
              </h1>
              <p className="hero-summary">
                I build and maintain web applications with Angular, React, Next.js, Node.js, .NET Core, PostgreSQL, and SQL Server. I follow an AI-driven SDLC and verify changes through testing and code review.
              </p>
              <div className="action-row">
                <a className="action action-primary" href="#portfolio">Explore My Work <ArrowDown aria-hidden="true" /></a>
                <a className="action action-outline" href="/docs/Resume_of_Robin_Ahmed_.pdf" download="Robin_Ahmed_Resume.pdf">
                  Download Resume <ArrowDownToLine aria-hidden="true" />
                </a>
              </div>
              <div className="social-links mt-2">
                <a href={profile.github} target="_blank" rel="noreferrer" className="text-link">GitHub <ArrowUpRight aria-hidden="true" /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-link">LinkedIn <ArrowUpRight aria-hidden="true" /></a>
              </div>
            </div>
            <figure className="portrait">
              <div className="portrait-frame">
                <div className="portrait-crop">
                  <Image
                    src="/IMG-20260726-WA0002(1)---.JPG"
                    alt="Robin Ahmed"
                    width={3120}
                    height={4160}
                    preload
                    sizes="(max-width: 420px) 130vw, (max-width: 680px) 530px, (max-width: 1000px) 67vw, 690px"
                  />
                </div>
              </div>
              <figcaption className="kicker"><MapPin aria-hidden="true" /> {profile.location}</figcaption>
            </figure>
          </div>

          <div className="focus-strip">
            <p className="kicker">Engineering focus</p>
            <ul>
              {focusAreas.map((area) => <li key={area}>{area}</li>)}
            </ul>
          </div>
        </section>

        <section className="section wrap split-section about" id="about" aria-labelledby="about-heading">
          <h2 id="about-heading">About me<span>.</span></h2>
          <div className="about-copy">
            <p className="about-lead">I’m Robin, a software developer based in Dhaka, Bangladesh.</p>
            <p>I build and maintain web applications across the stack. My work spans Angular interfaces, REST API integration, and backend development with .NET Core and Entity Framework Core. My personal projects also use React, Next.js, Node.js, and PostgreSQL.</p>
            <p>I care about code that teammates can understand and change. I start by making requirements explicit and work with developers and QA to check that the result does what we agreed it should.</p>
            <p className="kicker languages">{db.languages.map(({ name, level }) => `${name} · ${level}`).join(" / ")}</p>
          </div>
        </section>

        <section className="section experience-band" id="experience" aria-labelledby="experience-heading">
          <div className="wrap split-section">
            <h2 id="experience-heading">Professional<br />experience<span>.</span></h2>
            <ol className="timeline">
              {db.experience.map((job) => (
                <li key={job.company}>
                  <p className="kicker">{job.period}</p>
                  <h3>{job.title}</h3>
                  <p className="company">{job.company}</p>
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <SkillsPanel
          id="skills"
          title="Engineering toolkit"
          description="Technologies, frameworks, and tools I use to build, test, and deliver software."
          skills={db.skills}
        />

        <SkillsPanel
          id="agentic-engineering"
          title="Agentic engineering"
          description="AI agents, specification-driven workflows, and intelligent automation tools I use to accelerate software engineering."
          skills={db.agenticEngineering.categories}
          exploring={db.agenticEngineering.exploring}
        />

        <section className="wrap section selected-work" id="portfolio" aria-labelledby="work-heading">
          <div className="section-intro">
            <h2 id="work-heading">Selected work<span>.</span></h2>
            <p>Full-stack applications for equipment rentals, delivery operations, recruitment, and more.</p>
          </div>
          <PortfolioPanel projects={db.projects} />
        </section>

        <section className="wrap split-section education-section" id="education" aria-labelledby="education-heading">
          <h2 id="education-heading">Education &amp; Professional Development</h2>
          <dl className="toolkit">
            <div>
              <dt>Education</dt>
              <dd>
                <p>Bachelor of Arts (B.A.)</p>
                <p className="education-provider">Cumilla Victoria Degree College · 2021–2024</p>
              </dd>
            </div>
            <div>
              <dt>Certifications</dt>
              <dd>
                <p className="kicker">Programming Hero</p>
                <ul className="education-courses" role="list">
                  <li><a href="/Certificate/certificate.pdf" target="_blank" rel="noreferrer">Complete Web Development Course (PDF)</a></li>
                  <li><a href="/Certificate/STN.jpg" target="_blank" rel="noreferrer">Soft-Tech Nexus Batch 7 (Certificate of Stellar)</a></li>
                </ul>
              </dd>
            </div>
            <div>
              <dt>Additional Coursework &amp; Workshops</dt>
              <dd>
                <ul className="education-courses" role="list">
                  {coursework.map(({ title, instructor, provider, href }) => (
                    <li key={href}>
                      <a href={href} target="_blank" rel="noreferrer">{title}</a>
                      <span className="education-provider"> · {instructor}, {provider}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </section>

        <section className="dark-band section" id="approach" aria-labelledby="approach-heading">
          <div className="wrap">
            <div className="section-intro">
              <div>
                <p className="kicker">Engineering approach</p>
                <h2 id="approach-heading">From requirements<br />to release<span>.</span></h2>
              </div>
              <p>I use specs to give agents a shared understanding of the work. I keep architecture decisions, review, and release approval in human hands.</p>
            </div>
            <ol className="workflow">
              {workflow.map(([stage, description], index) => (
                <li key={stage}>
                  <div className="step-marker" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {index < workflow.length - 1 && <ArrowRight size={15} />}
                  </div>
                  <h3>{stage}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
            <p className="review-note"><strong>Human oversight</strong> Review the spec before implementation and check the evidence before release.</p>
          </div>
        </section>

        <section className="section dark-band contact" id="contact" aria-labelledby="contact-heading">
          <div className="wrap split-section">
            <div>
              <p className="kicker">Contact</p>
              <h2 id="contact-heading">Let’s talk<span>.</span></h2>
              <p className="section-note">Open to software engineering roles and freelance projects.</p>
              <ContactFormDialog recipientEmail={profile.email} />
            </div>
            <dl className="contact-list">
              <div><dt className="kicker">Email</dt><dd>
                <ContactActions type="email" value={profile.email} triggerClassName="contact-link">
                  {profile.email} <ArrowUpRight aria-hidden="true" />
                </ContactActions>
              </dd></div>
              <div><dt className="kicker">Phone</dt><dd>
                <ContactActions type="phone" value={profile.phone} triggerClassName="contact-link">
                  {profile.phone} <ArrowUpRight aria-hidden="true" />
                </ContactActions>
              </dd></div>
              <div><dt className="kicker">Elsewhere</dt><dd className="social-links">
                <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link">GitHub <ArrowUpRight aria-hidden="true" /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link">LinkedIn <ArrowUpRight aria-hidden="true" /></a>
              </dd></div>
            </dl>
          </div>
        </section>
      </main>
      <footer className="dark-band page-footer">
        <div className="wrap footer-inner">
          <p>{profile.name} <span aria-hidden="true">/</span> {profile.location}</p>
          <a href="#top">Back to top <ArrowUp aria-hidden="true" size={15} /></a>
        </div>
      </footer>
    </>
  );
}
