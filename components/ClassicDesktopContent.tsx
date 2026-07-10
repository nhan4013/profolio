"use client";

import { useEffect, useMemo, useState } from "react";
import {
  experience,
  posts,
  profile,
  projects,
  socials,
} from "@/data/portfolio";

const navItems = [
  ["HOME", "home"],
  ["ABOUT", "about"],
  ["EXPERIENCE", "experience"],
  ["PROJECTS", "projects"],
  ["SKILLS", "skills"],
  ["BLOG", "blog"],
  ["CONTACT", "contact"],
] as const;

type SectionId = (typeof navItems)[number][1];
type ShortcutGlyph = "cv" | "github" | "linkedin" | "projects" | "mail";
type DesktopIcon =
  | { kind: "link"; label: string; icon: ShortcutGlyph; href: string }
  | { kind: "section"; label: string; icon: ShortcutGlyph; section: SectionId };

const desktopIcons = [
  { kind: "link", label: "My CV", icon: "cv", href: profile.resumeUrl },
  {
    kind: "link",
    label: "GitHub",
    icon: "github",
    href: "https://github.com/nhan4013",
  },
  {
    kind: "link",
    label: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/xnhan0205/",
  },
  { kind: "section", label: "Projects", icon: "projects", section: "projects" },
  { kind: "link", label: "Mail", icon: "mail", href: `mailto:${profile.email}` },
] satisfies DesktopIcon[];

const isSectionId = (value: string): value is SectionId =>
  navItems.some(([, id]) => id === value);

const getHashSection = (): SectionId => {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.slice(1);
  return isSectionId(hash) ? hash : "home";
};

function ShortcutIcon({ name }: { name: ShortcutGlyph }) {
  const common = {
    viewBox: "0 0 32 32",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
  } as const;

  if (name === "github") {
    return (
      <svg {...common}>
        <path
          fill="currentColor"
          d="M16 3.2C8.9 3.2 3.2 9 3.2 16.1c0 5.7 3.7 10.5 8.8 12.2.6.1.9-.3.9-.6v-2.3c-3.6.8-4.4-1.5-4.4-1.5-.6-1.5-1.4-1.9-1.4-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.1 2 3 1.4 3.7 1.1.1-.8.4-1.4.8-1.7-2.9-.3-5.9-1.4-5.9-6.4 0-1.4.5-2.6 1.3-3.5-.1-.3-.6-1.7.1-3.5 0 0 1.1-.3 3.5 1.3 1-.3 2.1-.4 3.2-.4s2.2.1 3.2.4c2.4-1.6 3.5-1.3 3.5-1.3.7 1.8.2 3.2.1 3.5.8.9 1.3 2.1 1.3 3.5 0 5-3 6.1-5.9 6.4.5.4.9 1.2.9 2.5v3.3c0 .3.2.7.9.6 5.1-1.7 8.8-6.5 8.8-12.2C28.8 9 23.1 3.2 16 3.2Z"
        />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="24" height="24" rx="2.5" fill="#0a66c2" />
        <path
          fill="#fff"
          d="M10.7 13.8h3.1v9.6h-3.1v-9.6Zm1.5-4.7c1 0 1.8.8 1.8 1.8s-.8 1.8-1.8 1.8-1.8-.8-1.8-1.8.8-1.8 1.8-1.8Zm3.6 4.7h3v1.3h.1c.4-.8 1.5-1.6 3-1.6 3.2 0 3.8 2.1 3.8 4.8v5.1h-3.1v-4.5c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4v4.6h-3.1v-9.6Z"
        />
      </svg>
    );
  }

  if (name === "projects") {
    return (
      <svg {...common}>
        <path
          fill="currentColor"
          d="M3.5 9.2c0-1.1.9-2 2-2h7.1l2.2 2.7h11.7c1.1 0 2 .9 2 2v2.2h-25V9.2Z"
        />
        <path
          fill="currentColor"
          opacity=".72"
          d="M3.5 13h25l-2.1 11c-.2 1-1 1.7-2 1.7H7.1c-1 0-1.8-.7-2-1.7L3.5 13Z"
        />
      </svg>
    );
  }

  if (name === "mail") {
    return (
      <svg {...common}>
        <rect x="4" y="7" width="24" height="18" rx="2.5" fill="currentColor" />
        <path
          d="m6.5 10 9.5 7.1L25.5 10"
          stroke="#eef2de"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m7 23 6.6-6M25 23l-6.6-6"
          stroke="#eef2de"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path
        fill="currentColor"
        d="M8 3.5h11.3L25 9.2v19.3H8V3.5Z"
      />
      <path fill="#eef2de" d="M18.5 4.5v6h6" opacity=".9" />
      <path
        stroke="#eef2de"
        strokeWidth="1.8"
        strokeLinecap="round"
        d="M11.5 14h9M11.5 18h9M11.5 22h6"
      />
      <path
        fill="#eef2de"
        d="M11.2 8.4h5.4v3.2h-5.4z"
        opacity=".75"
      />
    </svg>
  );
}

function AddressBookIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        fill="#f3f0dd"
        stroke="#2f6fe8"
        strokeWidth="2"
        d="M7 4.5h18c1.1 0 2 .9 2 2v19c0 1.1-.9 2-2 2H7V4.5Z"
      />
      <path
        fill="#2f6fe8"
        d="M4.8 7.3h4.4v3.2H4.8zM4.8 14.4h4.4v3.2H4.8zM4.8 21.5h4.4v3.2H4.8z"
      />
      <path
        fill="#2f6fe8"
        d="M17 9.2a3.4 3.4 0 1 1 0 6.8 3.4 3.4 0 0 1 0-6.8Zm-6 13.2c.8-3.1 3.1-4.7 6-4.7s5.2 1.6 6 4.7H11Z"
      />
    </svg>
  );
}

export default function ClassicDesktopContent() {
  const [active, setActive] = useState<SectionId>("home");
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setActive(getHashSection());
    const onHashChange = () => setActive(getHashSection());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const activeLabel = useMemo(
    () => navItems.find(([, id]) => id === active)?.[0] ?? "HOME",
    [active]
  );

  const openSection = (section: SectionId) => {
    setActive(section);
    window.history.replaceState(null, "", `#${section}`);
  };

  const clock = now
    ? now.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      })
    : "";
  const date = now
    ? now.toLocaleDateString([], {
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <div className="classic-desktop">
      <aside className="classic-icons" aria-label="Desktop shortcuts">
        {desktopIcons.map((icon, index) => (
          <div
            key={icon.label}
            className="classic-icon"
            style={{ top: `${26 + index * 108}px` }}
          >
            {icon.kind === "section" ? (
              <button type="button" onClick={() => openSection(icon.section)}>
                <span className={`classic-icon-img classic-icon-${icon.icon}`}>
                  <ShortcutIcon name={icon.icon} />
                </span>
                <span>{icon.label}</span>
              </button>
            ) : (
              <a href={icon.href} target="_blank" rel="noreferrer">
                <span className={`classic-icon-img classic-icon-${icon.icon}`}>
                  <ShortcutIcon name={icon.icon} />
                </span>
                <span>{icon.label}</span>
              </a>
            )}
          </div>
        ))}
      </aside>

      <div className="classic-window" role="document">
        <div className="classic-titlebar">
          <div className="classic-title-left">
            <span className="classic-app-icon">N</span>
            <span>Lucas Xuan Nhan - Developer Portfolio</span>
          </div>
          <div className="classic-window-buttons" aria-label="Window controls">
            <button type="button" className="classic-window-button classic-minimize" aria-label="Hide window">
              _
            </button>
            <button type="button" className="classic-window-button classic-maximize" aria-label="Maximize window">
              □
            </button>
            <button type="button" className="classic-window-button classic-close" aria-label="Exit window">
              ×
            </button>
          </div>
        </div>

        <div className="classic-window-body">
          <nav className="classic-sidebar" aria-label="Portfolio sections">
            <h1>
              Lucas
              <span>Xuan Nhan</span>
            </h1>
            <p>
              Full-Stack Engineer
              <br />
              <span>Backend · Cloud · ERP</span>
              <br />
              <span>Vietnam</span>
            </p>
            <ul>
              {navItems.map(([label, id]) => (
                <li key={id} onClick={() => openSection(id)}>
                  <button
                    type="button"
                    className={active === id ? "is-active" : undefined}
                    onClick={() => openSection(id)}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <main className="classic-main" aria-label={`${activeLabel} content`}>
            {active === "home" && (
            <section id="home" className="classic-section classic-hero">
              <div className="classic-home-top">
                <div>
                  <h2>{profile.role}</h2>
                  <p className="classic-lead">{profile.tagline}</p>
                  <p>
                    I build backend systems, API products, data pipelines, and
                    cloud-ready applications with a practical full-stack mindset.
                  </p>
                </div>
                <div className="classic-photo" aria-label="Retro computer scene">
                  <div className="classic-photo-screen">API</div>
                  <div className="classic-photo-caption">
                    Fig. 1: Building systems on a vintage workstation :)
                  </div>
                </div>
              </div>

              <div className="classic-home-grid">
                <article className="classic-card">
                  <h3>Profile</h3>
                  <p>
                    {profile.location} · 3+ years building APIs,
                    microservices, and data-heavy web systems.
                  </p>
                  <button type="button" onClick={() => openSection("about")}>
                    Read about me
                  </button>
                </article>
                <article className="classic-card">
                  <h3>Featured Work</h3>
                  <p>
                    {projects
                      .filter((project) => project.highlight)
                      .slice(0, 2)
                      .map((project) => project.name)
                      .join(" · ")}
                  </p>
                  <button type="button" onClick={() => openSection("projects")}>
                    Open projects
                  </button>
                </article>
                <article className="classic-card">
                  <h3>Core Stack</h3>
                  <p>
                    Python · Java · React · PostgreSQL · Docker · AWS · Redis
                  </p>
                  <button type="button" onClick={() => openSection("skills")}>
                    View skills
                  </button>
                </article>
                <article className="classic-card">
                  <h3>Contact</h3>
                  <p>Open to software engineering opportunities and collaboration.</p>
                  <button type="button" onClick={() => openSection("contact")}>
                    Contact me
                  </button>
                </article>
              </div>
            </section>
            )}

            {active === "about" && (
            <section id="about" className="classic-section">
              <h2>About Me</h2>
              {profile.bio.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <div className="classic-stats">
                <span>3+ years exp</span>
                <span>AWS SAA</span>
                <span>Ho Chi Minh City</span>
              </div>
            </section>
            )}

            {active === "experience" && (
            <section id="experience" className="classic-section">
              <h2>Experience</h2>
              {experience.map((job) => (
                <article key={`${job.role}-${job.period}`} className="classic-card">
                  <h3>{job.role}</h3>
                  <p className="classic-meta">
                    {job.company} · {job.period}
                  </p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </section>
            )}

            {active === "projects" && (
            <section id="projects" className="classic-section">
              <h2>Projects</h2>
              {projects.map((project) => (
                <article key={project.slug} className="classic-card">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <p className="classic-tags">{project.stack.join(" · ")}</p>
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      Open source files
                    </a>
                  )}
                </article>
              ))}
            </section>
            )}

            {active === "skills" && (
            <section id="skills" className="classic-section">
              <h2>Skills</h2>
              <div className="classic-properties-grid">
                {[
                  {
                    file: "Backend.dll",
                    type: "Core capability",
                    opensWith: "Python, Java, Django, Spring Boot",
                    usedFor: "REST APIs, microservices, auth, reporting services",
                    evidence: "ecommerce-springboot, SAP ERP pipeline",
                    status: "Production-ready",
                  },
                  {
                    file: "Frontend.exe",
                    type: "Interface capability",
                    opensWith: "React, Next.js, TypeScript, GraphQL",
                    usedFor: "Responsive UI, SaaS screens, reusable components",
                    evidence: "SaaSNoteApp, React-Project",
                    status: "Comfortable shipping",
                  },
                  {
                    file: "DataLayer.sys",
                    type: "Persistence capability",
                    opensWith: "PostgreSQL, MySQL, Redis",
                    usedFor: "Schema design, queries, caching, data access",
                    evidence: "API services, reporting pipelines",
                    status: "Daily driver",
                  },
                  {
                    file: "CloudOps.cpl",
                    type: "Infrastructure capability",
                    opensWith: "AWS, Docker, Linux, Nginx",
                    usedFor: "Deployments, service runtime, reverse proxy, cloud design",
                    evidence: "AWS SAA, production deployments",
                    status: "Certified foundation",
                  },
                  {
                    file: "EnterpriseERP.log",
                    type: "Integration capability",
                    opensWith: "SAP ERP, ETL, Python, PostgreSQL",
                    usedFor: "ERP module integration, data pipelines, reporting",
                    evidence: "Manufacturing SAP integration project",
                    status: "Real project experience",
                  },
                ].map((item) => (
                  <article key={item.file} className="classic-properties-card">
                    <div className="classic-properties-title">
                      <span className="classic-file-icon">◆</span>
                      <strong>{item.file} Properties</strong>
                    </div>
                    <dl>
                      <div>
                        <dt>Type:</dt>
                        <dd>{item.type}</dd>
                      </div>
                      <div>
                        <dt>Opens with:</dt>
                        <dd>{item.opensWith}</dd>
                      </div>
                      <div>
                        <dt>Used for:</dt>
                        <dd>{item.usedFor}</dd>
                      </div>
                      <div>
                        <dt>Evidence:</dt>
                        <dd>{item.evidence}</dd>
                      </div>
                      <div>
                        <dt>Status:</dt>
                        <dd>
                          <span className="classic-status-pill">{item.status}</span>
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </section>
            )}

            {active === "blog" && (
            <section id="blog" className="classic-section">
              <h2>Writing</h2>
              {posts.map((post) => (
                <article key={post.slug} className="classic-card">
                  <h3>{post.title}</h3>
                  <p className="classic-meta">
                    {post.date} · {post.readingTime}
                  </p>
                  <p>{post.excerpt}</p>
                </article>
              ))}
            </section>
            )}

            {active === "contact" && (
            <section id="contact" className="classic-section">
              <h2>Network Connections</h2>
              <div className="classic-connection-panel">
                <div className="classic-connection-header">
                  <div className="classic-connection-computer" aria-hidden>
                    <AddressBookIcon />
                  </div>
                  <div>
                    <h3>Lucas Address Book</h3>
                    <p>Connection Status: <strong>Online</strong></p>
                    <p>Location: {profile.location}</p>
                  </div>
                </div>

                <div className="classic-channel-list">
                  {socials.map((social) => (
                    <article key={social.label} className="classic-channel">
                      <span className="classic-channel-icon">
                        <ShortcutIcon
                          name={
                            social.label === "GitHub"
                              ? "github"
                              : social.label === "LinkedIn"
                                ? "linkedin"
                                : "mail"
                          }
                        />
                      </span>
                      <div>
                        <h3>{social.label}</h3>
                        <p>{social.handle}</p>
                      </div>
                      <a href={social.url} target="_blank" rel="noreferrer">
                        {social.label === "Email" ? "Send Message" : "Open Profile"}
                      </a>
                    </article>
                  ))}
                </div>

                <div className="classic-compose-box">
                  <div>
                    <strong>Message Shortcut</strong>
                    <p>To: Lucas · Subject: Portfolio Inquiry</p>
                  </div>
                  <a href={`mailto:${profile.email}?subject=Portfolio%20Inquiry`}>
                    Launch Mail Client
                  </a>
                </div>

                <div className="classic-connection-status">
                  <span className="classic-online-dot" />
                  Ready to connect
                </div>
              </div>
            </section>
            )}
          </main>
        </div>

      </div>

      <div className="classic-taskbar" aria-label="Windows XP style taskbar">
        <button type="button" className="classic-start">
          <span className="classic-start-orb">▶</span>
          Start
        </button>
        <button type="button" className="classic-task">
          <span className="classic-task-icon">N</span>
          My Showcase
        </button>
        <div className="classic-tray" aria-label={`Current time ${clock}`}>
          <span className="classic-tray-icon">▣</span>
          <span className="classic-clock">{clock}</span>
          <span className="classic-date">{date}</span>
        </div>
      </div>
    </div>
  );
}
