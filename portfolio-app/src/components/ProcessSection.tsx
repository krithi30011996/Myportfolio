"use client";
import { useEffect, useRef } from "react";

const STEPS = [
  {
    num: "01", title: "UNDERSTAND",
    desc: "Understand the problem, requirements, and user needs before jumping into implementation.",
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>),
  },
  {
    num: "02", title: "PLAN",
    desc: "Structure the solution, define the architecture, and choose the appropriate technologies.",
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>),
  },
  {
    num: "03", title: "BUILD",
    desc: "Develop functional, maintainable, and responsive applications with clean code practices.",
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>),
  },
  {
    num: "04", title: "REFINE",
    desc: "Test, debug, improve, and refine the experience until it meets the highest quality standards.",
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>),
  },
];

export default function ProcessSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="process" ref={ref} style={{ background:"var(--bg-primary)", padding:"120px 0", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", bottom:0, right:0, width:"400px", height:"300px", background:"radial-gradient(ellipse at 100% 100%, rgba(21,88,201,0.12) 0%, transparent 70%)", pointerEvents:"none" }} />

      <div className="section-container" style={{ position:"relative", zIndex:1 }}>
        <div className="reveal section-label" style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"16px", color:"#D4FF24" }}>
          <span style={{ display:"inline-block", width:"28px", height:"1px", background:"#D4FF24" }} />
          04 / PROCESS
        </div>

        <h2 className="reveal reveal-delay-1" style={{ fontSize:"clamp(2rem, 4vw, 3rem)", fontWeight:700, letterSpacing:"-0.03em", color:"var(--text-primary)", marginBottom:"72px" }}>
          From idea to implementation.
        </h2>

        <div style={{ position:"relative" }}>
          {/* Connecting line */}
          <div className="process-line" style={{ position:"absolute", top:"44px", left:"0", right:"0", height:"1px", background:"linear-gradient(90deg, transparent, rgba(21,88,201,0.4) 15%, rgba(21,88,201,0.4) 85%, transparent)", zIndex:0 }} />

          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"24px", position:"relative", zIndex:1 }} className="process-grid">
            {STEPS.map((step, i) => (
              <div key={step.num} className={`reveal reveal-delay-${i + 1}`} style={{ display:"flex", flexDirection:"column", alignItems:"flex-start" }}>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-start", marginBottom:"24px" }}>
                  <div style={{ width:"48px", height:"48px", borderRadius:"12px", background:"var(--bg-elevated)", border:"1px solid rgba(21,88,201,0.3)", display:"flex", alignItems:"center", justifyContent:"center", color:"#D4FF24", marginBottom:"16px", boxShadow:"0 0 20px rgba(21,88,201,0.1)" }}>
                    {step.icon}
                  </div>
                  <span style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"13px", fontWeight:500, color:"#1558C9", letterSpacing:"0.05em" }}>{step.num}</span>
                </div>
                <h3 style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"15px", fontWeight:600, color:"var(--text-primary)", letterSpacing:"0.08em", marginBottom:"12px" }}>{step.title}</h3>
                <p style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"14px", lineHeight:1.7, color:"var(--text-muted)" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:720px){ .process-grid{ grid-template-columns:1fr 1fr !important; } .process-line{ display:none !important; } }
        @media(max-width:480px){ .process-grid{ grid-template-columns:1fr !important; } }
      `}</style>
    </section>
  );
}
