"use client";
import { useEffect, useRef } from "react";

const QUALITIES = [
  { icon:"\u26A1", title:"Full Stack Development",  desc:"End-to-end web applications with React.js, Node.js, Express.js, and FastAPI." },
  { icon:"\uD83E\uDD16", title:"AI Integration",          desc:"Building intelligent solutions with Gemini API, OpenAI API, and keyword extraction." },
  { icon:"\uD83D\uDD10", title:"Secure APIs & Auth",      desc:"Designing RESTful APIs with JWT authentication, PostgreSQL, and MongoDB." },
  { icon:"\uD83D\uDCD0", title:"Responsive & Scalable",   desc:"Crafting clean Tailwind CSS interfaces backed by AWS, Cloudinary, and Sentry." },
];

const INFO = [
  { label:"Focus",      value:"Full Stack Web Development" },
  { label:"Stack",      value:"MERN \u00B7 FastAPI \u00B7 TypeScript" },
  { label:"Education",  value:"B.E. CSE (CGPA 8.25)" },
  { label:"College",    value:"CAHCET, Anna University" },
  { label:"Location",   value:"Arcot, Ranipet, India" },
  { label:"Status",     value:"Open to opportunities" },
];

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);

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
    <section id="about" ref={ref} style={{ background:"var(--bg-secondary)", padding:"120px 0", position:"relative", overflow:"hidden" }}>
      {/* Separator top */}
      <div style={{ position:"absolute", top:0, left:0, right:0, height:"1px", background:"linear-gradient(90deg, transparent, rgba(32,120,207,0.12) 50%, transparent)", pointerEvents:"none" }} />
      {/* Ambient */}
      <div style={{ position:"absolute", right:"-120px", top:"15%", width:"450px", height:"450px", borderRadius:"50%", background:"radial-gradient(circle, rgba(14,78,178,0.12) 0%, transparent 70%)", pointerEvents:"none" }} />

      <div className="section-container" style={{ position:"relative", zIndex:1 }}>

        <div className="reveal section-label" style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"16px" }}>
          <span style={{ display:"inline-block", width:"28px", height:"1px", background:"var(--taupe)" }} />
          01 / ABOUT ME
        </div>

        <h2 className="reveal reveal-delay-1" style={{ fontSize:"clamp(2.2rem,4.5vw,3.4rem)", fontWeight:600, fontFamily:"var(--font-cormorant),Georgia,serif", letterSpacing:"0.02em", color:"var(--cream)", marginBottom:"64px", maxWidth:"580px", lineHeight:1.1 }}>
          Curious by nature.{" "}
          <span style={{ color:"#2078CF", fontStyle:"normal" }}>Developer</span>{" "}
          by craft.
        </h2>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"80px", alignItems:"start" }} className="about-grid">

          {/* Text column */}
          <div>
            <div className="reveal reveal-delay-2">
              <p style={{ color:"var(--text-secondary)", lineHeight:1.85, fontSize:"1.15rem", marginBottom:"20px" }}>
                I&apos;m a passionate{" "}
                <strong style={{ color:"var(--cream)", fontWeight:600 }}>Full Stack Developer</strong>{" "}
                and final-year Computer Science student, dedicated to building real-world web applications that solve meaningful problems.
              </p>
              <p style={{ color:"var(--text-secondary)", lineHeight:1.85, fontSize:"1.15rem", marginBottom:"20px" }}>
                My work spans{" "}
                <strong style={{ color:"var(--cream)" }}>frontend interfaces</strong>,{" "}
                <strong style={{ color:"var(--cream)" }}>backend systems</strong>, database design, and cloud integrations. I care about how things work beneath the surface just as much as how they look on screen.
              </p>
              <p style={{ color:"var(--text-secondary)", lineHeight:1.85, fontSize:"1.15rem", marginBottom:"40px" }}>
                Always exploring new technologies, refining my craft, and building projects that bridge the gap between ideas and reality.
              </p>
            </div>

            {/* Info table */}
            <div className="reveal reveal-delay-3 about-info-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1px", background:"var(--border-subtle)", border:"1px solid var(--border-card)", borderRadius:"12px", overflow:"hidden" }}>
              {INFO.map(({ label, value }) => (
                <div key={label} style={{ background:"var(--bg-elevated)", padding:"14px 18px" }}>
                  <div style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"10px", color:"var(--taupe-dim)", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"4px" }}>{label}</div>
                  <div style={{ fontSize:"13px", color:"var(--cream)", fontWeight:500 }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Qualities grid */}
          <div className="about-qualities-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px" }}>
            {QUALITIES.map(({ icon, title, desc }, i) => (
              <div key={title} className={`card-burg reveal reveal-delay-${i + 2}`} style={{ padding:"24px 20px" }}>
                <div style={{ fontSize:"22px", marginBottom:"12px" }}>{icon}</div>
                <h3 style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"16px", fontWeight:600, color:"var(--cream)", marginBottom:"8px", lineHeight:1.3 }}>{title}</h3>
                <p style={{ fontSize:"12.5px", color:"var(--text-muted)", lineHeight:1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){ .about-grid{grid-template-columns:1fr!important; gap:48px!important;} }
        @media(max-width:600px){ #about{padding:72px 0!important;} .about-info-grid, .about-qualities-grid{grid-template-columns:1fr!important;} }
      `}</style>
    </section>
  );
}
