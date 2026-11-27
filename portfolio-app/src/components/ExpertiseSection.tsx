"use client";
import { useEffect, useRef, useState } from "react";

const SKILLS: Record<string, { name:string; icon:string }[]> = {
  "PROGRAMMING LANGUAGES": [
    { name:"JavaScript",   icon:"JS" },
    { name:"Python",       icon:"\uD83D\uDC0D" },
    { name:"TypeScript",   icon:"TS" },
  ],
  "FRONTEND DEVELOPMENT": [
    { name:"React.js",               icon:"\u269B\uFE0F" },
    { name:"Tailwind CSS",           icon:"\uD83D\uDCA8" },
    { name:"Responsive Web Design",  icon:"\uD83D\uDCF1" },
  ],
  "BACKEND DEVELOPMENT": [
    { name:"Node.js",            icon:"\uD83D\uDFE2" },
    { name:"Express.js",         icon:"\uD83D\uDE82" },
    { name:"FastAPI",            icon:"\u26A1" },
    { name:"REST APIs",          icon:"\uD83D\uDD17" },
    { name:"JWT Authentication", icon:"\uD83D\uDD10" },
  ],
  "DATABASES": [
    { name:"MongoDB",      icon:"\uD83C\uDF43" },
    { name:"PostgreSQL",   icon:"\uD83D\uDC18" },
  ],
  "TOOLS & CLOUD": [
    { name:"Git",          icon:"\uD83D\uDCE6" },
    { name:"GitHub",       icon:"\uD83D\uDC19" },
    { name:"AWS",          icon:"\u2601\uFE0F" },
    { name:"Sentry",       icon:"\uD83D\uDEE1\uFE0F" },
    { name:"Cloudinary",   icon:"\uD83C\uDF24\uFE0F" },
  ],
  "AI INTEGRATION": [
    { name:"Gemini API",   icon:"\u2728" },
    { name:"OpenAI API",   icon:"\uD83E\uDD16" },
  ],
};

export default function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<string|null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (e) => e.forEach((en) => { if (en.isIntersecting) en.target.classList.add("visible"); }),
      { threshold:0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} style={{ background:"var(--bg-primary)", padding:"120px 0", position:"relative", overflow:"hidden" }}>
      {/* Top separator */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", background:"linear-gradient(90deg, transparent, rgba(32,120,207,0.1) 50%, transparent)", pointerEvents:"none" }} />
      {/* Ambient */}
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:"600px", height:"400px", background:"radial-gradient(ellipse, rgba(14,78,178,0.14) 0%, transparent 70%)", pointerEvents:"none" }} />

      <div className="section-container" style={{ position:"relative", zIndex:1 }}>
        <div className="reveal section-label" style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"16px" }}>
          <span style={{ display:"inline-block", width:"28px", height:"1px", background:"var(--taupe)" }} />
          02 / SKILLS
        </div>

        <h2 className="reveal reveal-delay-1" style={{ fontSize:"clamp(2.2rem,4.5vw,3.4rem)", fontWeight:600, fontFamily:"var(--font-cormorant),Georgia,serif", letterSpacing:"0.02em", lineHeight:1.1, color:"var(--cream)", marginBottom:"16px" }}>
          Technologies I work with
        </h2>
        <p className="reveal reveal-delay-2" style={{ fontSize:"1.15rem", color:"var(--text-muted)", lineHeight:1.75, maxWidth:"520px", marginBottom:"64px" }}>
          A curated toolkit of technologies I use to build complete, production-ready web applications.
        </p>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:"24px" }} className="skills-grid">
          {Object.entries(SKILLS).map(([cat, skills], ci) => (
            <div key={cat} className={`reveal reveal-delay-${ci+1}`}
              style={{ background:"var(--bg-card)", border:"1px solid var(--border-card)", borderRadius:"16px", padding:"32px", position:"relative", overflow:"hidden" }}>
              {/* Category accent line */}
              <div style={{ position:"absolute", top:0, left:0, right:0, height:"2px", background:"linear-gradient(90deg, rgba(32,120,207,0.3), transparent)" }} />

              <div style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"13px", fontWeight:500, color:"var(--taupe)", letterSpacing:"0.18em", textTransform:"uppercase", marginBottom:"24px" }}>
                {cat}
              </div>

              <div style={{ display:"flex", flexWrap:"wrap", gap:"10px" }}>
                {skills.map(({ name, icon }) => {
                  const isHov = hovered === name;
                  return (
                    <span key={name}
                      onMouseEnter={() => setHovered(name)}
                      onMouseLeave={() => setHovered(null)}
                      style={{
                        display:"inline-flex", alignItems:"center", gap:"6px",
                        fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"14px",
                        fontWeight: isHov ? 600 : 400,
                        color: isHov ? "#E8F0FF" : "#90B8E8",
                        background: isHov ? "rgba(14,78,178,0.3)" : "rgba(32,120,207,0.05)",
                        border:`1px solid ${isHov ? "rgba(32,120,207,0.5)" : "rgba(32,120,207,0.12)"}`,
                        padding:"7px 14px", borderRadius:"8px", cursor:"default",
                        transition:"all 0.2s ease",
                        boxShadow: isHov ? "0 4px 16px rgba(14,78,178,0.3)" : "none",
                      }}
                    >
                      <span style={{ fontSize:"14px" }}>{icon}</span>
                      {name}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal reveal-delay-5" style={{ marginTop:"32px", textAlign:"center" }}>
          <p style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"13px", color:"var(--taupe-dim)", letterSpacing:"0.05em", fontStyle:"italic" }}>
            continuously expanding &middot; always learning
          </p>
        </div>
      </div>

      <style>{`
        @media(max-width:720px){ .skills-grid{grid-template-columns:1fr!important;} }
        @media(max-width:600px){ #skills{padding:72px 0!important;} .skills-grid > div{padding:22px!important;} }
      `}</style>
    </section>
  );
}
