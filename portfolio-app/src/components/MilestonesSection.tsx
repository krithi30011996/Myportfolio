"use client";
import { useEffect, useRef, useState } from "react";

interface MilestoneItem {
  id: number;
  org: string;
  role: string;
  period: string;
  type: string;
  typeColor: string;
  description: string;
  skills: string[];
  icon: string;
  certificates?: { title: string; src: string }[];
}

const timeline: MilestoneItem[] = [
  {
    id: 1,
    org: "CodSoft",
    role: "Full Stack Development Intern",
    period: "Jun 15 – Jul 15, 2026",
    type: "Internship",
    typeColor: "#10B981",
    description:
      "Completed a full stack development internship, building and deploying real-world web applications. Gained hands-on experience with the MERN stack, REST API design, and modern deployment workflows.",
    skills: ["React", "Node.js", "MongoDB", "Express", "REST APIs"],
    icon: "\uD83D\uDCBC",
    certificates: [
      { title: "CodSoft Web Development Internship Certificate", src: "/images/certs/codsoft.png" },
    ],
  },
  {
    id: 2,
    org: "NoviTech R&D",
    role: "Full Stack MasterClass",
    period: "Jul 10 – Aug 16, 2025",
    type: "Training",
    typeColor: "#A78BFA",
    description:
      "Intensive full stack training program covering advanced frontend architecture, backend design patterns, database optimization, and cloud deployment fundamentals.",
    skills: ["Full Stack", "Architecture", "Cloud", "Databases"],
    icon: "\uD83D\uDEE0\uFE0F",
    certificates: [
      { title: "NoviTech 30 Days Full Stack MasterClass Certificate", src: "/images/certs/novitech.jpg" },
    ],
  },
  {
    id: 3,
    org: "Amazon Web Services",
    role: "AWS Cloud Practitioner Essentials & AWS Cloud Essentials",
    period: "2026",
    type: "Certification",
    typeColor: "#FF9900",
    description:
      "Earned AWS Cloud Practitioner Essentials and AWS Cloud Essentials certifications, demonstrating proficiency in cloud computing concepts, architecture, and core AWS services.",
    skills: ["AWS", "Cloud Practitioner Essentials", "AWS Cloud Essentials"],
    icon: "\u2601\uFE0F",
    certificates: [
      { title: "AWS Cloud Practitioner Essentials", src: "/images/certs/aws-practitioner.jpg" },
      { title: "AWS Foundations: Getting Started with AWS Cloud Essentials", src: "/images/certs/aws-essentials.jpg" },
    ],
  },
  {
    id: 4,
    org: "Google",
    role: "Google Cyber Security",
    period: "2026",
    type: "Certification",
    typeColor: "#38BDF8",
    description:
      "Completed Google Cyber Security certification, gaining expertise in security principles, threat detection, identity management, and security operations.",
    skills: ["Cyber Security", "Threat Detection", "IAM", "Security Ops"],
    icon: "\uD83D\uDD10",
    certificates: [
      { title: "Google Cloud Cybersecurity Certificate", src: "/images/certs/google-cybersecurity.png" },
    ],
  },
];

export default function MilestonesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<MilestoneItem | null>(null);
  const [certIndex, setCertIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (carouselRef.current) carouselRef.current.scrollTo({ left: 0 });
  }, [selectedItem]);

  const scrollToCert = (idx: number) => {
    if (!carouselRef.current) return;
    const width = carouselRef.current.clientWidth;
    carouselRef.current.scrollTo({ left: idx * width, behavior: "smooth" });
    setCertIndex(idx);
  };

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedItem]);

  return (
    <section
      id="experience"
      style={{
        padding: "120px 0",
        background: "var(--bg-secondary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(ellipse 50% 40% at 10% 50%, rgba(14,78,178,0.1) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div className="section-container" style={{ position: "relative" }}>
        {/* Header */}
        <div style={{ marginBottom: "72px" }}>
          <div className="section-label">04 / CREDENTIALS</div>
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
            Credentials &amp; Milestones
          </h2>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            className="exp-line"
            style={{
              position: "absolute",
              left: "24px",
              top: "0",
              bottom: "0",
              width: "1px",
              background:
                "linear-gradient(to bottom, transparent, var(--border-card) 10%, var(--border-card) 90%, transparent)",
            }}
          />

          <div
            className="exp-list"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "40px",
              paddingLeft: "72px",
            }}
          >
            {timeline.map((item, index) => {
              const isHovered = hoveredIndex === index;

              return (
                <div
                  key={item.id}
                  style={{ position: "relative" }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Timeline dot */}
                  <div
                    className="exp-dot"
                    style={{
                      position: "absolute",
                      left: "-60px",
                      top: "24px",
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      background: isHovered
                        ? "linear-gradient(135deg, #0E4EB2, #011F65)"
                        : "var(--bg-elevated)",
                      border: isHovered
                        ? "2px solid var(--taupe)"
                        : "2px solid var(--border-card)",
                      boxShadow: isHovered
                        ? "0 0 12px rgba(199,183,163,0.25)"
                        : "none",
                      transition: "all 0.3s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 2,
                    }}
                  >
                    <div
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: isHovered ? "var(--taupe)" : "var(--border-card)",
                        transition: "background 0.3s ease",
                      }}
                    />
                  </div>

                  {/* Card */}
                  <div
                    suppressHydrationWarning
                    className="card-burg exp-card"
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${item.org} — ${item.role} certificate`}
                    onClick={() => { setCertIndex(0); setSelectedItem(item); }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setCertIndex(0);
                        setSelectedItem(item);
                      }
                    }}
                    style={{
                      padding: "32px",
                      cursor: "pointer",
                      borderLeft: isHovered
                        ? "2px solid var(--taupe)"
                        : "2px solid var(--border-subtle)",
                      transition: "all 0.3s ease",
                      transform: isHovered ? "translateX(4px)" : "translateX(0)",
                    }}
                  >
                    {/* Top row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: "16px",
                        flexWrap: "wrap",
                        marginBottom: "16px",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            marginBottom: "6px",
                          }}
                        >
                          <span style={{ fontSize: "18px" }}>{item.icon}</span>
                          <h3
                            style={{
                              fontSize: "18px",
                              fontWeight: 700,
                              color: "var(--cream)",
                              margin: 0,
                              letterSpacing: "-0.01em",
                            }}
                          >
                            {item.org}
                          </h3>
                        </div>
                        <p
                          style={{
                            margin: 0,
                            fontSize: "14px",
                            color: "var(--taupe-muted)",
                            fontWeight: 500,
                          }}
                        >
                          {item.role}
                        </p>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
                        <span
                          style={{
                            padding: "4px 12px",
                            borderRadius: "20px",
                            fontSize: "11px",
                            fontWeight: 600,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: item.typeColor,
                            background: `${item.typeColor}15`,
                            border: `1px solid ${item.typeColor}30`,
                          }}
                        >
                          {item.type}
                        </span>
                        <span
                          style={{
                            fontSize: "12px",
                            color: "var(--text-muted)",
                            fontFamily: "var(--font-cormorant),Georgia,serif",
                          }}
                        >
                          {item.period}
                        </span>
                      </div>
                    </div>

                    {/* Divider */}
                    <div
                      style={{
                        height: "1px",
                        background: "var(--border-subtle)",
                        marginBottom: "16px",
                      }}
                    />

                    {/* Description */}
                    <p
                      style={{
                        fontSize: "14px",
                        lineHeight: 1.75,
                        color: "var(--text-secondary)",
                        margin: "0 0 20px",
                      }}
                    >
                      {item.description}
                    </p>

                    {/* Skills + View Certificate hint */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            style={{
                              padding: "4px 10px",
                              borderRadius: "6px",
                              fontSize: "11px",
                              color: "var(--taupe-muted)",
                              background: "rgba(199,183,163,0.05)",
                              border: "1px solid var(--border-subtle)",
                              fontFamily: "var(--font-cormorant),Georgia,serif",
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      <span
                        style={{
                          fontSize: "13px",
                          fontStyle: "italic",
                          fontFamily: "var(--font-cormorant),Georgia,serif",
                          color: isHovered ? "#60B4FF" : "var(--taupe-muted)",
                          transition: "color 0.2s ease",
                        }}
                      >
                        View Certificate &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(0, 5, 33, 0.85)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "720px",
              background: "linear-gradient(145deg, #020C47 0%, #000521 100%)",
              border: "1px solid rgba(32,120,207,0.45)",
              borderRadius: "18px",
              padding: "28px",
              boxShadow: "0 28px 80px rgba(0,0,0,0.75), 0 0 50px rgba(14,78,178,0.3)",
              position: "relative",
            }}
          >
            {/* Modal Header */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", marginBottom: "20px" }}>
              <div>
                <div style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#60B4FF", marginBottom: "4px" }}>
                  {selectedItem.type} &middot; {selectedItem.period}
                </div>
                <h3 style={{ fontSize: "24px", fontWeight: 600, fontFamily: "var(--font-cormorant),Georgia,serif", color: "var(--cream)", margin: 0 }}>
                  {selectedItem.org} — {selectedItem.role}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close certificate"
                onClick={() => setSelectedItem(null)}
                style={{
                  background: "rgba(32,120,207,0.12)",
                  border: "1px solid rgba(32,120,207,0.35)",
                  color: "#E8F0FF",
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontSize: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                &#10005;
              </button>
            </div>

            {/* Certificate Content — Horizontal Swiping Carousel */}
            {(() => {
              const certs = selectedItem.certificates ?? [];
              const total = certs.length;

              return (
                <div>
                  {total > 1 && (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px", gap: "12px" }}>
                      <span style={{ fontSize: "13px", color: "#A8D0FF", fontFamily: "var(--font-cormorant),Georgia,serif", fontStyle: "italic" }}>
                        {certs[certIndex]?.title} ({certIndex + 1} / {total})
                      </span>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <button
                          type="button"
                          aria-label="Previous certificate"
                          onClick={() => scrollToCert(Math.max(0, certIndex - 1))}
                          disabled={certIndex === 0}
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            background: "rgba(32,120,207,0.14)",
                            border: "1px solid rgba(32,120,207,0.35)",
                            color: certIndex === 0 ? "rgba(144,184,232,0.35)" : "#E8F0FF",
                            cursor: certIndex === 0 ? "default" : "pointer",
                            fontSize: "16px",
                          }}
                        >
                          &#8249;
                        </button>
                        <button
                          type="button"
                          aria-label="Next certificate"
                          onClick={() => scrollToCert(Math.min(total - 1, certIndex + 1))}
                          disabled={certIndex === total - 1}
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            background: "rgba(32,120,207,0.14)",
                            border: "1px solid rgba(32,120,207,0.35)",
                            color: certIndex === total - 1 ? "rgba(144,184,232,0.35)" : "#E8F0FF",
                            cursor: certIndex === total - 1 ? "default" : "pointer",
                            fontSize: "16px",
                          }}
                        >
                          &#8250;
                        </button>
                      </div>
                    </div>
                  )}

                  <div
                    ref={carouselRef}
                    onScroll={(e) => {
                      const el = e.currentTarget;
                      if (el.clientWidth > 0) {
                        const idx = Math.round(el.scrollLeft / el.clientWidth);
                        if (idx !== certIndex) setCertIndex(idx);
                      }
                    }}
                    style={{
                      display: "flex",
                      overflowX: "auto",
                      scrollSnapType: "x mandatory",
                      scrollBehavior: "smooth",
                      scrollbarWidth: "none",
                      borderRadius: "12px",
                      border: "1px solid rgba(32,120,207,0.3)",
                      background: "#ffffff",
                    }}
                  >
                    {certs.map((cert) => {
                      const isPdf = cert.src.endsWith(".pdf");
                      const isGoogleBadge = cert.src.includes("google-cybersecurity");

                      return (
                        <div
                          key={cert.src}
                          style={{
                            minWidth: "100%",
                            width: "100%",
                            flexShrink: 0,
                            scrollSnapAlign: "start",
                          }}
                        >
                          {isPdf ? (
                            <iframe
                              src={`${cert.src}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                              title={cert.title}
                              style={{ width: "100%", aspectRatio: "1.414 / 1", border: "none", display: "block", background: "#ffffff" }}
                            />
                          ) : isGoogleBadge ? (
                            <div
                              style={{
                                width: "100%",
                                aspectRatio: "1.414 / 1",
                                background: "linear-gradient(135deg, #f8fafc 0%, #eef4ff 100%)",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: "32px",
                                textAlign: "center",
                                color: "#0f172a",
                                position: "relative",
                              }}
                            >
                              <div style={{ position: "absolute", inset: "14px", border: "1.5px solid rgba(66, 133, 244, 0.25)", borderRadius: "8px", pointerEvents: "none" }} />
                              <img
                                src={cert.src}
                                alt={cert.title}
                                style={{ width: "160px", height: "160px", objectFit: "contain", marginBottom: "16px" }}
                              />
                              <div style={{ fontSize: "12px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4285F4", fontWeight: 600, marginBottom: "6px" }}>
                                Google Cloud &middot; Completion Certificate
                              </div>
                              <div style={{ fontSize: "28px", fontWeight: 700, fontFamily: "var(--font-cormorant),Georgia,serif", color: "#0f172a", marginBottom: "6px" }}>
                                Google Cloud Cybersecurity
                              </div>
                              <div style={{ fontSize: "16px", color: "#475569" }}>
                                Awarded to <strong style={{ color: "#0f172a" }}>Kavipriya Magalingam</strong> &middot; 2026
                              </div>
                            </div>
                          ) : (
                            <img
                              src={cert.src}
                              alt={cert.title}
                              loading="lazy"
                              decoding="async"
                              style={{ width: "100%", maxHeight: "500px", objectFit: "contain", display: "block", margin: "0 auto", background: "#ffffff" }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {total > 1 && (
                    <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "14px" }}>
                      {certs.map((c, idx) => (
                        <button
                          key={c.src}
                          type="button"
                          aria-label={`View ${c.title}`}
                          onClick={() => scrollToCert(idx)}
                          style={{
                            width: certIndex === idx ? "24px" : "8px",
                            height: "8px",
                            borderRadius: "100px",
                            border: "none",
                            cursor: "pointer",
                            background: certIndex === idx ? "#60B4FF" : "rgba(32,120,207,0.35)",
                            transition: "all 0.25s ease",
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}
      <style>{`
        @media (max-width: 640px) {
          #experience { padding: 72px 0 !important; }
          .exp-line { left: 10px !important; }
          .exp-list { padding-left: 34px !important; gap: 24px !important; }
          .exp-dot { left: -33px !important; top: 20px !important; }
          .exp-card { padding: 20px !important; }
        }
      `}</style>
    </section>
  );
}
