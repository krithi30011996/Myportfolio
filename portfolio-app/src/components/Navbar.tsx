"use client";
import { useState, useEffect, useCallback } from "react";

const NAV_LINKS = [
  { label:"Home",       href:"#home" },
  { label:"About",      href:"#about" },
  { label:"Skills",     href:"#skills" },
  { label:"Projects",   href:"#projects" },
  { label:"Credentials", href:"#experience" },
  { label:"Contact",    href:"#contact" },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [active,    setActive]    = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive:true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const observe = useCallback(() => {
    const ids = ["home","about","skills","projects","experience","contact"];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin:"-40% 0px -55% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  useEffect(() => { const cleanup = observe(); return cleanup; }, [observe]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.getElementById(href.replace("#",""))?.scrollIntoView({ behavior:"smooth" });
  };

  const navBg = scrolled ? "rgba(0,5,33,0.92)" : "transparent";
  const navBorder = scrolled ? "rgba(32,120,207,0.15)" : "transparent";

  return (
    <>
      <nav aria-label="Primary navigation" style={{
        position:"fixed", top:0, left:0, right:0, zIndex:50,
        background:navBg, borderBottom:`1px solid ${navBorder}`,
        backdropFilter: scrolled ? "blur(20px)" : "none",
        transition:"background 0.4s ease, border-color 0.4s ease",
      }}>
        <div className="section-container" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", height:"68px" }}>

          {/* Signature Wordmark */}
          <button
            suppressHydrationWarning
            onClick={() => scrollTo("#home")}
            style={{ background:"none", border:"none", cursor:"pointer", display:"inline-flex", flexDirection:"column", alignItems:"flex-start", gap:"3px", padding:"2px 0", transition:"transform 0.25s ease, filter 0.25s ease" }}
            onMouseEnter={(e) => { const el=e.currentTarget; el.style.transform="translateY(-1px)"; el.style.filter="drop-shadow(0 0 18px rgba(96,180,255,0.65))"; }}
            onMouseLeave={(e) => { const el=e.currentTarget; el.style.transform="translateY(0)"; el.style.filter="drop-shadow(0 0 10px rgba(32,120,207,0.35))"; }}
            aria-label="Top"
          >
            <span style={{ display:"inline-flex", alignItems:"baseline", gap:"4px" }}>
              <span
                style={{
                  fontFamily:"var(--font-cormorant),Georgia,serif",
                  fontStyle:"italic",
                  fontWeight:600,
                  fontSize:"30px",
                  letterSpacing:"0.03em",
                  lineHeight:1,
                  background:"linear-gradient(135deg, #FFFFFF 0%, #B8DBFF 52%, #60B4FF 100%)",
                  WebkitBackgroundClip:"text",
                  WebkitTextFillColor:"transparent",
                  backgroundClip:"text",
                }}
              >
                Kavipriya
              </span>
              <span style={{ width:"5px", height:"5px", borderRadius:"50%", background:"#60B4FF", boxShadow:"0 0 8px rgba(96,180,255,0.95)", display:"inline-block" }} />
            </span>
            <span style={{ width:"72%", height:"1px", background:"linear-gradient(90deg, rgba(96,180,255,0.75), rgba(32,120,207,0.2), transparent)", display:"block" }} />
          </button>

          {/* Desktop nav links */}
          <ul style={{ display:"flex", gap:"2px", listStyle:"none", alignItems:"center" }} className="desktop-nav">
            {NAV_LINKS.map(({ label, href }) => {
              const id   = href.replace("#","");
              const isAc = active === id;
              return (
                <li key={label}>
                  <button suppressHydrationWarning onClick={() => scrollTo(href)} style={{
                    background: isAc ? "rgba(32,120,207,0.12)" : "none",
                    border:"none", cursor:"pointer",
                    fontFamily:"var(--font-cormorant),Georgia,serif",
                    fontStyle:"italic",
                    fontSize:"17px",
                    fontWeight: isAc ? 600 : 400,
                    color: isAc ? "#E8F0FF" : "#90B8E8",
                    padding:"6px 14px", borderRadius:"8px",
                    letterSpacing:"0.02em",
                    transition:"color 0.2s, background 0.2s",
                  }}
                    onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.color="#E8F0FF"; }}
                    onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.color = isAc ? "#E8F0FF" : "#90B8E8"; }}
                  >{label}</button>
                </li>
              );
            })}
          </ul>

          {/* Resume + hamburger */}
          <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
            <a href="/images/Kavipriya_Resume.pdf" download className="desktop-nav"
              style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontStyle:"italic", fontSize:"16px", fontWeight:600, color:"#E8F0FF", background:"linear-gradient(135deg,#0E4EB2,#2078CF)", padding:"8px 22px", borderRadius:"8px", textDecoration:"none", border:"1px solid rgba(32,120,207,0.4)", transition:"box-shadow 0.2s", letterSpacing:"0.03em" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.boxShadow="0 0 20px rgba(32,120,207,0.5)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.boxShadow="none"; }}
            >
              Resume ↓
            </a>

            <button suppressHydrationWarning onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded={menuOpen}
              style={{ background:"none", border:"1px solid rgba(32,120,207,0.25)", cursor:"pointer", width:"40px", height:"40px", borderRadius:"8px", display:"none", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:"5px", padding:"8px" }}
            >
              <span style={{ display:"block", width:"18px", height:"1.5px", background:"#E8F0FF", transition:"transform 0.3s, opacity 0.3s", transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "none" }} />
              <span style={{ display:"block", width:"18px", height:"1.5px", background:"#E8F0FF", opacity: menuOpen ? 0 : 1, transition:"opacity 0.3s" }} />
              <span style={{ display:"block", width:"18px", height:"1.5px", background:"#E8F0FF", transition:"transform 0.3s, opacity 0.3s", transform: menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "none" }} />
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div style={{ position:"fixed", inset:0, zIndex:40, background:"rgba(0,5,33,0.98)", backdropFilter:"blur(24px)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"8px" }} className="animate-slide-down">
          {NAV_LINKS.map(({ label, href }) => (
            <button key={label} onClick={() => scrollTo(href)}
              style={{ background:"none", border:"none", cursor:"pointer", fontFamily:"var(--font-cormorant),Georgia,serif", fontStyle:"italic", fontSize:"38px", fontWeight:400, color:"#E8F0FF", padding:"12px 24px", letterSpacing:"0.03em" }}>
              {label}
            </button>
          ))}
          <a href="/images/Kavipriya_Resume.pdf" download
            style={{ fontFamily:"var(--font-cormorant),Georgia,serif", fontStyle:"italic", fontSize:"16px", color:"#90B8E8", marginTop:"24px", textDecoration:"none", border:"1px solid rgba(32,120,207,0.35)", padding:"10px 28px", borderRadius:"8px", letterSpacing:"0.03em" }}>
            Download Resume
          </a>
        </div>
      )}

      <style>{`
        @media(max-width:768px){ .desktop-nav{display:none!important;} .mobile-menu-btn{display:flex!important;} }
      `}</style>
    </>
  );
}
