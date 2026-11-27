"use client";
import { useState, useRef } from "react";

const contactLinks = [
  {
    id: "email",
    label: "Email",
    value: "kavipriyamagalingam@gmail.com",
    href: "mailto:kavipriyamagalingam@gmail.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
  {
    id: "phone",
    label: "Phone",
    value: "+91 9566777090 · Arcot, Ranipet",
    href: "tel:+919566777090",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "kavipriya-magalingam",
    href: "https://www.linkedin.com/in/kavipriya-magalingam/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    value: "krithi30011996",
    href: "https://github.com/krithi30011996",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
      </svg>
    ),
  },
];

export default function ContactSection() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("sending");
    try {
      const form = formRef.current!;
      const data = new FormData(form);
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setSubmitStatus("success");
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        setSubmitStatus("error");
        setTimeout(() => setSubmitStatus("idle"), 4000);
      }
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 4000);
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: "120px 0",
        background: "var(--bg-primary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(ellipse 60% 50% at 50% 100%, rgba(14,78,178,0.1) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div className="section-container" style={{ position: "relative" }}>
        {/* Header */}
        <div style={{ marginBottom: "72px", textAlign: "center" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>05 / CONTACT</div>
          <h2
            style={{
              fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)",
              fontWeight: 600,
              fontFamily: "var(--font-cormorant),Georgia,serif",
              letterSpacing: "0.02em",
              color: "var(--cream)",
              margin: "16px 0 12px",
              lineHeight: 1.1,
            }}
          >
            Let&apos;s build something great together
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "var(--text-secondary)",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Have a project in mind or want to collaborate? I&apos;d love to hear from you.
            Reach out through any channel or send a message below.
          </p>
        </div>

        {/* Two-column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            alignItems: "start",
          }}
        >
          {/* Left column — contact links + resume */}
          <div>
            <h3
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--taupe)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "24px",
              }}
            >
              Get in touch
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "36px" }}>
              {contactLinks.map((link) => {
                const isHovered = hoveredLink === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={link.id === "linkedin" || link.id === "github" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHoveredLink(link.id)}
                    onMouseLeave={() => setHoveredLink(null)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      padding: "20px 24px",
                      borderRadius: "12px",
                      background: isHovered ? "rgba(14,78,178,0.2)" : "var(--bg-card)",
                      border: isHovered
                        ? "1px solid var(--taupe)"
                        : "1px solid var(--border-card)",
                      textDecoration: "none",
                      transition: "all 0.3s ease",
                      transform: isHovered ? "translateX(4px)" : "translateX(0)",
                    }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        background: isHovered ? "rgba(199,183,163,0.12)" : "rgba(199,183,163,0.06)",
                        border: "1px solid var(--border-subtle)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--taupe)",
                        flexShrink: 0,
                        transition: "all 0.3s ease",
                      }}
                    >
                      {link.icon}
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: "11px",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "var(--text-muted)",
                          marginBottom: "2px",
                        }}
                      >
                        {link.label}
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          color: isHovered ? "var(--cream)" : "var(--text-secondary)",
                          fontWeight: 500,
                          transition: "color 0.3s ease",
                        }}
                      >
                        {link.value}
                      </div>
                    </div>
                    <div style={{ marginLeft: "auto", color: "var(--taupe-dim)", opacity: isHovered ? 1 : 0, transition: "opacity 0.3s ease" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Resume download */}
            <a
              href="/images/Kavipriya_Resume.pdf"
              download
              className="btn-ghost"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                width: "100%",
                justifyContent: "center",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </a>
          </div>

          {/* Right column — form */}
          <div>
            <h3
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--taupe)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "24px",
              }}
            >
              Send a message
            </h3>

            <form
              ref={formRef}
              action="https://api.web3forms.com/submit"
              method="POST"
              onSubmit={handleSubmit}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-card)",
                borderRadius: "16px",
                padding: "32px",
              }}
            >
              <input type="hidden" name="access_key" value="f761aa3d-0c12-407a-8879-2e7a3793045a" />
              <input type="hidden" name="subject" value="New message from portfolio contact form" />

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    style={{
                      display: "block",
                      fontSize: "12px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--taupe-dim)",
                      marginBottom: "8px",
                    }}
                  >
                    Your Name
                  </label>
                  <input
                    suppressHydrationWarning
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Enter your name"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "10px",
                      background: "var(--bg-elevated)",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--text-primary)",
                      fontSize: "14px",
                      outline: "none",
                      boxSizing: "border-box",
                      fontFamily: "var(--font-cormorant),Georgia,serif",
                      transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "var(--taupe)";
                      e.target.style.boxShadow = "0 0 0 3px rgba(199,183,163,0.08)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "var(--border-subtle)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    style={{
                      display: "block",
                      fontSize: "12px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--taupe-dim)",
                      marginBottom: "8px",
                    }}
                  >
                    Email Address
                  </label>
                  <input
                    suppressHydrationWarning
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="your@email.com"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "10px",
                      background: "var(--bg-elevated)",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--text-primary)",
                      fontSize: "14px",
                      outline: "none",
                      boxSizing: "border-box",
                      fontFamily: "var(--font-cormorant),Georgia,serif",
                      transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "var(--taupe)";
                      e.target.style.boxShadow = "0 0 0 3px rgba(199,183,163,0.08)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "var(--border-subtle)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    style={{
                      display: "block",
                      fontSize: "12px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--taupe-dim)",
                      marginBottom: "8px",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    suppressHydrationWarning
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about your project or just say hello..."
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "10px",
                      background: "var(--bg-elevated)",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--text-primary)",
                      fontSize: "14px",
                      outline: "none",
                      boxSizing: "border-box",
                      fontFamily: "var(--font-cormorant),Georgia,serif",
                      resize: "vertical",
                      minHeight: "120px",
                      transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "var(--taupe)";
                      e.target.style.boxShadow = "0 0 0 3px rgba(199,183,163,0.08)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "var(--border-subtle)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                {/* Submit */}
                <button
                  suppressHydrationWarning
                  type="submit"
                  disabled={submitStatus === "sending" || submitStatus === "success"}
                  className="btn-primary"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    opacity: submitStatus === "sending" ? 0.7 : 1,
                    cursor: submitStatus === "sending" ? "not-allowed" : "pointer",
                  }}
                >
                  {submitStatus === "idle" && (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                      Send Message
                    </>
                  )}
                  {submitStatus === "sending" && "Sending…"}
                  {submitStatus === "success" && "✓ Message sent!"}
                  {submitStatus === "error" && "Failed — please try again"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          #contact { padding: 72px 0 !important; }
          #contact .section-container > div:last-child {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
          #contact form { padding: 22px !important; }
        }
        input::placeholder, textarea::placeholder {
          color: var(--text-muted);
          opacity: 0.7;
        }
      `}</style>
    </section>
  );
}
