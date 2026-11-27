"use client";
import { useEffect, useRef, useState } from "react";

const PARTICLES = [
  { top:"18%", left:"12%", size:3, delay:"0s",   dur:"4.5s" },
  { top:"28%", left:"42%", size:4, delay:"1.2s", dur:"5.2s" },
  { top:"72%", left:"22%", size:3, delay:"0.7s", dur:"4.8s" },
  { top:"82%", left:"55%", size:4, delay:"2.1s", dur:"5.6s" },
  { top:"14%", left:"78%", size:3, delay:"1.6s", dur:"4.2s" },
  { top:"64%", left:"88%", size:4, delay:"0.4s", dur:"5.0s" },
  { top:"44%", left:"6%",  size:3, delay:"2.4s", dur:"4.7s" },
  { top:"36%", left:"92%", size:3, delay:"1.9s", dur:"5.4s" },
];

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 50, y: 45 });

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold:0.05 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y });
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{ minHeight:"100vh", display:"flex", alignItems:"center", position:"relative", overflow:"hidden", paddingTop:"80px", background:"var(--bg-primary)" }}
    >

      {/* Interactive cursor-reactive electric glow */}
      <div
        style={{
          position:"absolute",
          inset:0,
          background:`radial-gradient(600px circle at ${cursor.x}% ${cursor.y}%, rgba(32,120,207,0.16), transparent 65%)`,
          pointerEvents:"none",
          transition:"background 0.15s ease-out",
        }}
      />

      {/* Ambient layers */}
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 70% 60% at 68% 40%, rgba(14,78,178,0.18) 0%, transparent 70%)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 50% 45% at 15% 75%, rgba(1,31,101,0.28) 0%, transparent 60%)", pointerEvents:"none" }} />

      {/* Sweeping electric light beam across the hero */}
      <div
        className="animate-beam-sweep"
        style={{
          position:"absolute",
          top:0,
          bottom:0,
          width:"38%",
          background:"linear-gradient(90deg, transparent, rgba(32,120,207,0.08), rgba(96,180,255,0.12), rgba(32,120,207,0.08), transparent)",
          pointerEvents:"none",
          filter:"blur(16px)",
        }}
      />

      {/* Full-screen animated electric circuit & neural-network backdrop */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none", zIndex:0 }}
      >
        {/* Static faint circuit traces spanning the whole home screen */}
        <path d="M 0 170 L 180 170 L 245 235 L 430 235" stroke="rgba(32,120,207,0.13)" strokeWidth="1" />
        <path d="M 0 690 L 210 690 L 290 610 L 520 610" stroke="rgba(32,120,207,0.13)" strokeWidth="1" />
        <path d="M 520 110 L 660 110 L 730 180 L 920 180" stroke="rgba(32,120,207,0.12)" strokeWidth="1" />
        <path d="M 560 760 L 740 760 L 820 680 L 1060 680" stroke="rgba(32,120,207,0.13)" strokeWidth="1" />
        <path d="M 1440 210 L 1220 210 L 1140 290 L 980 290" stroke="rgba(32,120,207,0.15)" strokeWidth="1" />
        <path d="M 1440 580 L 1240 580 L 1160 500 L 990 500" stroke="rgba(32,120,207,0.15)" strokeWidth="1" />
        <path d="M 880 0 L 880 140 L 950 210" stroke="rgba(32,120,207,0.11)" strokeWidth="1" />
        <path d="M 380 900 L 380 790 L 450 720" stroke="rgba(32,120,207,0.11)" strokeWidth="1" />

        {/* Animated electric energy pulses traveling across the whole screen */}
        <path d="M 0 170 L 180 170 L 245 235 L 430 235" stroke="#60B4FF" strokeWidth="1.4" strokeDasharray="48 240" className="animate-circuit-flow" />
        <path d="M 0 690 L 210 690 L 290 610 L 520 610" stroke="#2078CF" strokeWidth="1.4" strokeDasharray="44 240" className="animate-circuit-flow" style={{ animationDelay:"1.3s" }} />
        <path d="M 520 110 L 660 110 L 730 180 L 920 180" stroke="#60B4FF" strokeWidth="1.3" strokeDasharray="40 240" className="animate-circuit-flow" style={{ animationDelay:"0.7s" }} />
        <path d="M 560 760 L 740 760 L 820 680 L 1060 680" stroke="#2078CF" strokeWidth="1.4" strokeDasharray="48 240" className="animate-circuit-flow" style={{ animationDelay:"2.0s" }} />
        <path d="M 1440 210 L 1220 210 L 1140 290 L 980 290" stroke="#60B4FF" strokeWidth="1.5" strokeDasharray="48 240" className="animate-circuit-flow" style={{ animationDelay:"0.4s" }} />
        <path d="M 1440 580 L 1240 580 L 1160 500 L 990 500" stroke="#2078CF" strokeWidth="1.5" strokeDasharray="44 240" className="animate-circuit-flow" style={{ animationDelay:"1.7s" }} />

        {/* Glowing circuit junction nodes across the viewport */}
        <circle cx="180"  cy="170" r="3" fill="#60B4FF" opacity="0.7" />
        <circle cx="430"  cy="235" r="2.5" fill="#2078CF" opacity="0.7" />
        <circle cx="290"  cy="610" r="3" fill="#60B4FF" opacity="0.65" />
        <circle cx="730"  cy="180" r="3" fill="#60B4FF" opacity="0.6" />
        <circle cx="820"  cy="680" r="3" fill="#2078CF" opacity="0.65" />
        <circle cx="1220" cy="210" r="3.5" fill="#60B4FF" opacity="0.8" />
        <circle cx="1220" cy="210" r="9" fill="rgba(96,180,255,0.18)" />
        <circle cx="1240" cy="580" r="3.5" fill="#2078CF" opacity="0.8" />
        <circle cx="1240" cy="580" r="9" fill="rgba(32,120,207,0.18)" />
      </svg>

      {/* Subtle dot grid */}
      <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle, rgba(32,120,207,0.09) 1px, transparent 1px)", backgroundSize:"38px 38px", pointerEvents:"none" }} />

      {/* Glowing electric top line accent */}
      <div style={{ position:"absolute", top:"68px", left:0, right:0, height:"1px", background:"linear-gradient(90deg, transparent, rgba(32,120,207,0.45) 50%, transparent)", boxShadow:"0 0 14px rgba(32,120,207,0.4)", pointerEvents:"none" }} />

      {/* Floating electric spark particles & domain code glyphs across hero */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          style={{
            position:"absolute",
            top:p.top,
            left:p.left,
            width:`${p.size}px`,
            height:`${p.size}px`,
            borderRadius:"50%",
            background:"#60B4FF",
            boxShadow:"0 0 12px rgba(32,120,207,0.95), 0 0 24px rgba(96,180,255,0.5)",
            animation:`particle-float ${p.dur} ease-in-out ${p.delay} infinite`,
            pointerEvents:"none",
          }}
        />
      ))}

      {/* Subtle glowing developer syntax glyphs */}
      {[
        { glyph:"< />", top:"16%", left:"48%", delay:"0.4s" },
        { glyph:"{ }",  top:"76%", left:"44%", delay:"1.4s" },
        { glyph:"=>",   top:"22%", left:"90%", delay:"2.1s" },
      ].map(({ glyph, top, left, delay }) => (
        <span
          key={glyph}
          style={{
            position:"absolute",
            top,
            left,
            fontFamily:"var(--font-mono),monospace",
            fontSize:"13px",
            color:"rgba(96,180,255,0.22)",
            textShadow:"0 0 14px rgba(32,120,207,0.45)",
            animation:`particle-float 6s ease-in-out ${delay} infinite`,
            pointerEvents:"none",
            userSelect:"none",
          }}
        >
          {glyph}
        </span>
      ))}

      <div className="section-container hero-container" style={{ position:"relative", zIndex:1, width:"100%", paddingTop:"40px", paddingBottom:"48px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"32px", alignItems:"center" }} className="hero-grid">

          {/* LEFT */}
          <div className="hero-text">
            {/* Status pill with electric glow */}
            <div className="reveal hero-pill" style={{ display:"inline-flex", alignItems:"center", gap:"8px", background:"rgba(14,78,178,0.18)", border:"1px solid rgba(32,120,207,0.38)", borderRadius:"100px", padding:"6px 16px", marginBottom:"32px", boxShadow:"0 0 20px rgba(32,120,207,0.18)" }}>
              <span style={{ width:"7px", height:"7px", borderRadius:"50%", background:"#60B4FF", display:"inline-block", boxShadow:"0 0 12px rgba(96,180,255,0.95)" }} className="animate-shimmer" />
              <span style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"12px", color:"#A8D0FF", letterSpacing:"0.06em" }}>Available for opportunities</span>
            </div>

            {/* Greeting */}
            <p className="reveal reveal-delay-1" style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"17px", color:"#5A90C8", marginBottom:"8px", fontWeight:400, letterSpacing:"0.08em", textTransform:"uppercase" }}>
              Hi, I&apos;m
            </p>

            {/* Name with subtle electric radiance */}
            <h1 className="reveal reveal-delay-1" style={{ margin:"0 0 18px", lineHeight:1.0 }}>
              <span style={{
                display:"block",
                fontFamily:"var(--font-cormorant),Georgia,serif",
                fontStyle:"italic",
                fontWeight:300,
                fontSize:"clamp(3.8rem, 8vw, 6.5rem)",
                color:"#E8F0FF",
                letterSpacing:"0.02em",
                lineHeight:1.0,
                textShadow:"0 0 42px rgba(32,120,207,0.38)",
              }}>
                Kavipriya
              </span>
            </h1>

            {/* Title with glowing electric line */}
            <div className="reveal reveal-delay-2" style={{ display:"flex", alignItems:"center", gap:"14px", marginBottom:"24px" }}>
              <span style={{ display:"inline-block", width:"42px", height:"1px", background:"linear-gradient(90deg, #60B4FF, rgba(32,120,207,0.2))", boxShadow:"0 0 8px rgba(32,120,207,0.7)" }} />
              <span style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontStyle:"normal", fontSize:"clamp(0.95rem,1.8vw,1.15rem)", fontWeight:500, color:"#90B8E8", letterSpacing:"0.12em", textTransform:"uppercase" }}>
                Full Stack Developer
              </span>
            </div>

            {/* Description */}
            <p className="reveal reveal-delay-2" style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"clamp(1.05rem,1.5vw,1.2rem)", color:"#6B96C4", lineHeight:1.85, maxWidth:"500px", marginBottom:"40px" }}>
              I build <span style={{ color:"#A8D0FF", textShadow:"0 0 16px rgba(32,120,207,0.35)" }}>modern, scalable, and user-focused</span> web applications from polished frontends to reliable backend systems and APIs.
            </p>

            {/* CTAs */}
            <div className="reveal reveal-delay-3" style={{ display:"flex", gap:"14px", flexWrap:"wrap", marginBottom:"44px" }}>
              <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior:"smooth" }); }} className="btn-primary" style={{ boxShadow:"0 0 24px rgba(32,120,207,0.35)" }}>
                View My Projects
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 7h10M8 3l4 4-4 4"/></svg>
              </a>
              <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById("about")?.scrollIntoView({ behavior:"smooth" }); }} className="btn-ghost">
                About Me
              </a>
            </div>

            {/* Socials */}
            <div className="reveal reveal-delay-4" style={{ display:"flex", gap:"12px", alignItems:"center" }}>
              <span style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"11px", color:"#426B99", letterSpacing:"0.1em" }}>FIND ME ON</span>
              {[
                { label:"GitHub", href:"https://github.com/krithi30011996",
                  icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg> },
                { label:"LinkedIn", href:"https://www.linkedin.com/in/kavipriya-magalingam/",
                  icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
              ].map(({ label, href, icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  style={{ display:"flex", alignItems:"center", justifyContent:"center", width:"42px", height:"42px", borderRadius:"10px", background:"var(--bg-elevated)", border:"1px solid var(--border-card)", color:"#5880B0", textDecoration:"none", transition:"all 0.2s" }}
                  onMouseEnter={(e) => { const el=e.currentTarget as HTMLAnchorElement; el.style.color="#60B4FF"; el.style.borderColor="rgba(32,120,207,0.65)"; el.style.background="rgba(32,120,207,0.16)"; el.style.boxShadow="0 0 18px rgba(32,120,207,0.4)"; }}
                  onMouseLeave={(e) => { const el=e.currentTarget as HTMLAnchorElement; el.style.color="#5880B0"; el.style.borderColor="var(--border-card)"; el.style.background="var(--bg-elevated)"; el.style.boxShadow="none"; }}
                >{icon}</a>
              ))}
            </div>
          </div>

          {/* RIGHT — Clean Circular Portrait */}
          <div className="hero-visual" style={{ position:"relative", display:"flex", alignItems:"center", justifyContent:"center", minHeight:"440px" }}>
            <div style={{ position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
              {/* Pulsing electric corona centered directly behind portrait */}
              <div
                className="animate-electric-pulse"
                style={{
                  position:"absolute",
                  width:"440px",
                  height:"440px",
                  borderRadius:"50%",
                  background:"radial-gradient(circle, rgba(32,120,207,0.4) 0%, rgba(14,78,178,0.18) 48%, transparent 74%)",
                  top:"50%",
                  left:"50%",
                  filter:"blur(16px)",
                  pointerEvents:"none",
                }}
              />

              {/* Clean circular portrait (no outer circles) */}
              <div
                className="hero-portrait"
                style={{
                  position:"relative",
                  zIndex:2,
                  width:"380px",
                  height:"380px",
                  borderRadius:"50%",
                  overflow:"hidden",
                  boxShadow:"0 28px 70px rgba(0,0,0,0.75), 0 0 48px rgba(32,120,207,0.38)",
                }}
              >
                <img
                  src="/images/profile.jpg"
                  alt="Kavipriya — Full Stack Developer portrait"
                  width={380}
                  height={380}
                  fetchPriority="high"
                  decoding="async"
                  style={{
                    width:"100%",
                    height:"100%",
                    objectFit:"cover",
                    objectPosition:"52% 20%",
                    transform:"scale(1.06)",
                    display:"block",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom electric scroll indicator */}
      <a
        href="#about"
        onClick={(e) => { e.preventDefault(); document.getElementById("about")?.scrollIntoView({ behavior:"smooth" }); }}
        style={{
          position:"absolute",
          bottom:"22px",
          left:"50%",
          transform:"translateX(-50%)",
          display:"flex",
          flexDirection:"column",
          alignItems:"center",
          gap:"8px",
          textDecoration:"none",
          zIndex:2,
        }}
      >
        <span style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontSize:"11px", letterSpacing:"0.18em", textTransform:"uppercase", color:"#5A90C8" }}>
          Explore
        </span>
        <span
          className="animate-scroll-line"
          style={{
            display:"block",
            width:"1px",
            height:"28px",
            background:"linear-gradient(to bottom, #60B4FF, transparent)",
            boxShadow:"0 0 8px rgba(96,180,255,0.8)",
          }}
        />
      </a>

      <style>{`
        @media(max-width:900px){
          .hero-container{padding-bottom:110px!important;}
          .hero-grid{grid-template-columns:1fr!important; gap:24px!important;}
          .hero-text{display:contents!important;}
          .hero-text > *{order:3;}
          .hero-pill{order:1!important; justify-self:start!important; margin-bottom:4px!important;}
          .hero-visual{order:2!important; justify-content:center!important; min-height:270px!important;}
          .hero-portrait{width:240px!important; height:240px!important;}
        }
        @media(max-width:480px){ .hero-container{padding-top:24px!important; padding-bottom:112px!important;} .hero-visual{min-height:240px!important;} .hero-portrait{width:210px!important; height:210px!important;} }
      `}</style>
    </section>
  );
}
