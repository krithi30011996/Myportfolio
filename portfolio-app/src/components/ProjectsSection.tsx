"use client";
import { useEffect, useRef, useState } from "react";

const INITIAL_VISIBLE_COUNT = 3;

const projects: {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  live: string | null;
  github: string;
  gradient: string;
  accent: string;
  image?: string;
}[] = [
  {
    number: "01",
    title: "Pathzy",
    subtitle: "AI-Powered Job Discovery Platform",
    description:
      "An AI-powered platform to discover relevant jobs, internships, and walk-in opportunities in one place. Integrated Gemini AI for intelligent opportunity assistance and implemented resume upload, keyword extraction, and personalized opportunity discovery.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "FastAPI", "Python", "PostgreSQL", "Gemini API"],
    live: "https://pathzy.kavipriya.in/",
    github: "https://github.com/krithi30011996/Pathzy",
    gradient: "linear-gradient(135deg, #000521 0%, #011F65 40%, #2078CF 100%)",
    accent: "#E8F0FF",
    image: "/images/pathzy.jpg",
  },
  {
    number: "02",
    title: "Rank Pilot",
    subtitle: "AI-Powered SEO Tracking Platform",
    description:
      "An AI-powered SEO tracker built with MERN that monitors keyword rankings via REST APIs and surfaces auto-generated SEO reports through an interactive React dashboard.",
    tech: ["TypeScript", "Node.js", "MongoDB", "Gemini API"],
    live: "https://seo.kavipriya.in/",
    github: "https://github.com/krithi30011996/SEO_Rank_Tracker",
    gradient: "linear-gradient(135deg, #000521 0%, #011F65 50%, #0E4EB2 100%)",
    accent: "#90B8E8",
    image: "/images/rankpilot.jpg",
  },
  {
    number: "03",
    title: "InsiderJobs",
    subtitle: "Full-Stack Job Portal",
    description:
      "A full-stack MERN job portal enabling employers to post jobs and candidates to apply, with a responsive Tailwind CSS interface. Features secure REST API endpoints and JWT-based authentication to manage user login and access control.",
    tech: ["React.js", "Node.js", "Cloudinary", "Sentry", "Tailwind CSS"],
    live: "https://insiderjobs.kavipriya.in/",
    github: "https://github.com/krithi30011996/Insiderjobs",
    gradient: "linear-gradient(135deg, #000521 0%, #020C47 50%, #011F65 100%)",
    accent: "#5A90C8",
    image: "/images/insiderjobs.jpg",
  },
  {
    number: "04",
    title: "QuizSphere",
    subtitle: "Quiz Platform",
    description:
      "A real-time MERN quiz platform delivering instant scoring and a responsive interface, backed by secure REST APIs to handle quiz data and real-time score updates.",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
    live: null,
    github: "https://github.com/krithi30011996/QuizSphere",
    gradient: "linear-gradient(135deg, #000521 0%, #011F65 55%, #0E4EB2 100%)",
    accent: "#90B8E8",
    image: "/images/quizsphere.jpg",
  },
];

export default function ProjectsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredBtn, setHoveredBtn] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showExtra, setShowExtra] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const collapseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const initialProjects = projects.slice(0, INITIAL_VISIBLE_COUNT);
  const extraProjects = projects.slice(INITIAL_VISIBLE_COUNT);
  const hasMoreProjects = extraProjects.length > 0;

  useEffect(() => {
    return () => {
      if (collapseTimerRef.current) {
        clearTimeout(collapseTimerRef.current);
      }
    };
  }, []);

  const handleToggleExpand = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (collapseTimerRef.current) {
      clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }

    if (!isExpanded) {
      setShowExtra(true);
      if (prefersReducedMotion) {
        setIsExpanded(true);
      } else {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsExpanded(true);
          });
        });
      }
      return;
    }

    setIsExpanded(false);
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }

    collapseTimerRef.current = setTimeout(
      () => {
        setShowExtra(false);
        collapseTimerRef.current = null;
      },
      prefersReducedMotion ? 0 : 320
    );
  };

  const renderProjectCard = (project: (typeof projects)[number], index: number) => {
    const isHovered = hoveredIndex === index;
    const isReversed = index % 2 !== 0;

    return (
      <div
        key={project.number}
        className="project-card"
        onMouseEnter={() => setHoveredIndex(index)}
        onMouseLeave={() => setHoveredIndex(null)}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "48px",
          alignItems: "center",
          flexDirection: isReversed ? "row-reverse" : "row",
          transition: "all 0.3s ease",
        }}
      >
        {/* Visual panel */}
        <div
          className="project-visual"
          style={{
            order: isReversed ? 2 : 1,
            background: project.gradient,
            borderRadius: "16px",
            padding: project.image ? "0" : "48px 40px",
            minHeight: "300px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
            border: isHovered
              ? `1px solid ${project.accent}50`
              : "1px solid var(--border-subtle)",
            transition: "border-color 0.3s ease",
            boxShadow: isHovered
              ? `0 24px 60px rgba(0,0,0,0.5), inset 0 1px 0 ${project.accent}20`
              : "0 8px 32px rgba(0,0,0,0.3)",
          }}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} — ${project.subtitle} preview`}
              loading="lazy"
              decoding="async"
              style={{
                width: "100%",
                height: "100%",
                minHeight: "300px",
                objectFit: "cover",
                display: "block",
                transform: isHovered ? "scale(1.03)" : "scale(1)",
                transition: "transform 0.4s ease",
              }}
            />
          ) : (
            <>
              {/* Ghost project number */}
              <span
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: "120px",
                  fontWeight: 900,
                  color: `${project.accent}08`,
                  letterSpacing: "-0.05em",
                  lineHeight: 1,
                  userSelect: "none",
                  fontFamily: "var(--font-cormorant),Georgia,serif",
                }}
              >
                {project.number}
              </span>

              {/* Inner content */}
              <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                <div
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    color: project.accent,
                    textTransform: "uppercase",
                    marginBottom: "8px",
                    fontFamily: "var(--font-cormorant),Georgia,serif",
                  }}
                >
                  {project.number}
                </div>
                <div
                  style={{
                    fontSize: "24px",
                    fontWeight: 600,
                    color: "var(--cream)",
                    fontFamily: "var(--font-cormorant),Georgia,serif",
                    letterSpacing: "0.02em",
                  }}
                >
                  {project.title}
                </div>
                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "13px",
                    color: "var(--text-muted)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {project.subtitle}
                </div>
                <div
                  style={{
                    margin: "24px auto 0",
                    width: "48px",
                    height: "2px",
                    background: `linear-gradient(90deg, transparent, ${project.accent}60, transparent)`,
                    borderRadius: "2px",
                  }}
                />
              </div>
            </>
          )}
        </div>

        {/* Content panel */}
        <div
          className="project-content"
          style={{
            order: isReversed ? 1 : 2,
            padding: "8px 0",
          }}
        >
          <div className="project-header">
            {/* Number badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "20px",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.15em",
                  color: "var(--taupe)",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-cormorant),Georgia,serif",
                }}
              >
                {project.number} / 0{projects.length}
              </span>
              <span
                style={{
                  display: "inline-block",
                  width: "32px",
                  height: "1px",
                  background: "var(--border-card)",
                }}
              />
            </div>

            <h3
              style={{
                fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)",
                fontWeight: 600,
                fontFamily: "var(--font-cormorant),Georgia,serif",
                letterSpacing: "0.02em",
                color: "var(--cream)",
                margin: "0 0 6px",
                lineHeight: 1.1,
              }}
            >
              {project.title}
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "var(--taupe)",
                margin: "0 0 20px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {project.subtitle}
            </p>
          </div>

          <div
            style={{
              width: "40px",
              height: "2px",
              background: isHovered
                ? `linear-gradient(90deg, ${project.accent}, ${project.accent}40)`
                : "var(--border-card)",
              borderRadius: "2px",
              marginBottom: "24px",
              transition: "background 0.3s ease, width 0.3s ease",
            }}
          />

          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.75,
              color: "var(--text-secondary)",
              margin: "0 0 28px",
            }}
          >
            {project.description}
          </p>

          {/* Tech stack */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "32px",
            }}
          >
            {project.tech.map((t) => (
              <span
                key={t}
                style={{
                  padding: "5px 12px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontFamily: "var(--font-cormorant),Georgia,serif",
                  letterSpacing: "0.05em",
                  color: "var(--taupe-muted)",
                  background: "rgba(199,183,163,0.06)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                onMouseEnter={() => setHoveredBtn(`live-${index}`)}
                onMouseLeave={() => setHoveredBtn(null)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  textDecoration: "none",
                  transform:
                    hoveredBtn === `live-${index}`
                      ? "translateY(-2px)"
                      : "translateY(0)",
                  transition: "transform 0.2s ease",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                Live Demo
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              onMouseEnter={() => setHoveredBtn(`gh-${index}`)}
              onMouseLeave={() => setHoveredBtn(null)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                textDecoration: "none",
                transform:
                  hoveredBtn === `gh-${index}`
                    ? "translateY(-2px)"
                    : "translateY(0)",
                transition: "transform 0.2s ease",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{
        padding: "120px 0",
        background: "var(--bg-primary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(ellipse 60% 40% at 80% 20%, rgba(14,78,178,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 50% 30% at 20% 80%, rgba(1,31,101,0.07) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div className="section-container" style={{ position: "relative" }}>
        {/* Header */}
        <div style={{ marginBottom: "72px" }}>
          <div className="section-label">03 / PROJECTS</div>
          <h2
            style={{
              fontSize: "clamp(2.2rem,4.5vw,3.4rem)",
              fontWeight: 600,
              fontFamily: "var(--font-cormorant),Georgia,serif",
              letterSpacing: "0.02em",
              color: "var(--cream)",
              margin: "16px 0 0",
              lineHeight: 1.1,
            }}
          >
            Things I&apos;ve built
          </h2>
        </div>

        {/* Projects list */}
        <div className="projects-list" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {initialProjects.map((project, index) => renderProjectCard(project, index))}

          {hasMoreProjects && showExtra && (
            <div
              id="extra-projects"
              aria-hidden={!isExpanded}
              className={`extra-projects-wrapper${isExpanded ? " is-expanded" : ""}`}
            >
              <div className="extra-projects-inner">
                {extraProjects.map((project, idx) =>
                  renderProjectCard(project, INITIAL_VISIBLE_COUNT + idx)
                )}
              </div>
            </div>
          )}
        </div>

        {hasMoreProjects && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "56px",
            }}
          >
            <button
              type="button"
              onClick={handleToggleExpand}
              aria-expanded={isExpanded}
              aria-controls="extra-projects"
              className="btn-ghost projects-toggle-btn"
            >
              <span>{isExpanded ? "View Less" : "View More"}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`projects-toggle-icon${isExpanded ? " is-rotated" : ""}`}
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Responsive & transition styles */}
      <style>{`
        .extra-projects-wrapper {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          transform: translateY(12px);
          transition: grid-template-rows 0.32s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.28s ease,
            transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .extra-projects-wrapper.is-expanded {
          grid-template-rows: 1fr;
          opacity: 1;
          transform: translateY(0);
        }
        .extra-projects-inner {
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 48px;
        }
        .projects-toggle-btn {
          padding: 13px 32px;
          font-size: 16px;
          letter-spacing: 0.03em;
          transition: background 0.25s ease, border-color 0.25s ease, transform 0.2s ease, box-shadow 0.25s ease;
        }
        .projects-toggle-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 20px rgba(32, 120, 207, 0.28);
        }
        .projects-toggle-btn:focus-visible {
          outline: 2px solid #60B4FF;
          outline-offset: 3px;
          box-shadow: 0 0 20px rgba(96, 180, 255, 0.35);
        }
        .projects-toggle-btn:active {
          transform: translateY(0) scale(0.98);
        }
        .projects-toggle-icon {
          transition: transform 0.28s ease;
        }
        .projects-toggle-icon.is-rotated {
          transform: rotate(180deg);
        }
        @media (prefers-reduced-motion: reduce) {
          .extra-projects-wrapper,
          .projects-toggle-btn,
          .projects-toggle-icon {
            transition: none !important;
          }
        }
        @media (max-width: 768px) {
          #projects { padding: 72px 0 !important; }
          #projects .project-card {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          #projects .project-content {
            display: contents !important;
          }
          #projects .project-header {
            order: 1 !important;
          }
          #projects .project-header p {
            margin-bottom: 4px !important;
          }
          #projects .project-visual {
            order: 2 !important;
            min-height: 220px !important;
          }
          #projects .project-content > *:not(.project-header) {
            order: 3 !important;
          }
          #projects img {
            min-height: 220px !important;
          }
        }
      `}</style>
    </section>
  );
}
