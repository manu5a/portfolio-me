import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Contact"];

const SKILLS = {
  "AI & ML": ["Python", "scikit-learn", "TensorFlow", "HuggingFace", "LangChain", "NLP", "RAG"],
  "Web Dev": ["React", "JavaScript", "FastAPI", "Node.js", "HTML/CSS"],
  "Data": ["PostgreSQL", "Pandas", "NumPy", "Data Visualisation"],
  "Tools": ["Git", "GitHub", "Docker", "Streamlit", "VS Code"],
};

const PROJECTS = [
  {
    id: 0,
    title: "Fine-Tuning LLMs: A Computational Study",
    desc: "MSc research: fine-tuned TinyLlama-1.1B using LoRA on a Tesla T4 GPU, reducing perplexity from 250 to 2.5 — a 99% improvement — training only 0.29% of model parameters. Demonstrates resource-efficient, accessible LLM adaptation.",
    tags: ["Python", "LoRA / PEFT", "HuggingFace", "TinyLlama", "Google Colab"],
    github: "https://github.com/manu5a",
    demo: "#",
    highlight: true,
    emoji: "🧠",
  },
  {
    id: 1,
    title: "ATS Resume Matcher",
    desc: "AI-powered resume analyser that uses NLP to match CV skills against job descriptions and returns a compatibility score — helping job seekers understand exactly where they stand.",
    tags: ["Python", "NLP", "Streamlit", "scikit-learn"],
    github: "https://github.com/manu5a/Ats_matcher",
    demo: "#",
    highlight: false,
    emoji: "🤖",
  },
  {
    id: 2,
    title: "Waste Tracker",
    desc: "Full-stack waste management application with a Python backend and JavaScript frontend, helping users log, categorise, and monitor waste output over time.",
    tags: ["Python", "JavaScript", "CSS", "Fullstack"],
    github: "https://github.com/manu5a/waste_tracker",
    demo: "#",
    highlight: false,
    emoji: "♻️",
  },
  {
    id: 3,
    title: "Job Tracker",
    desc: "Personal productivity tool built in JavaScript to track job applications, statuses, and follow-up dates — built out of necessity during the real job hunt.",
    tags: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/manu5a/Job-Tracking",
    demo: "#",
    highlight: false,
    emoji: "📋",
  },
  {
    id: 4,
    title: "Movie Search Web App",
    desc: "A responsive movie search application using a public API, featuring dynamic search, filtering, and clean card-based results display.",
    tags: ["JavaScript", "REST API", "HTML", "CSS"],
    github: "https://github.com/manu5a/Movie-Search-web",
    demo: "#",
    highlight: false,
    emoji: "🎬",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
  };

  const handleForm = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#09090b", color: "#e4e4e7", minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: #6ee7b7; color: #09090b; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #09090b; }
        ::-webkit-scrollbar-thumb { background: #3f3f46; border-radius: 4px; }
        a { color: inherit; text-decoration: none; }
        .nav-link { position: relative; font-size: 14px; font-weight: 500; color: #a1a1aa; cursor: pointer; transition: color 0.2s; letter-spacing: 0.02em; }
        .nav-link:hover, .nav-link.active { color: #e4e4e7; }
        .nav-link.active::after { content: ''; position: absolute; bottom: -4px; left: 0; right: 0; height: 1.5px; background: #6ee7b7; border-radius: 2px; }
        .tag { display: inline-block; font-size: 11px; font-weight: 500; padding: 3px 10px; border-radius: 100px; background: #18181b; border: 0.5px solid #3f3f46; color: #a1a1aa; letter-spacing: 0.04em; }
        .btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 22px; border-radius: 8px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; border: none; font-family: inherit; }
        .btn-primary { background: #6ee7b7; color: #09090b; }
        .btn-primary:hover { background: #a7f3d0; transform: translateY(-1px); }
        .btn-ghost { background: transparent; color: #a1a1aa; border: 0.5px solid #3f3f46; }
        .btn-ghost:hover { border-color: #71717a; color: #e4e4e7; transform: translateY(-1px); }
        .skill-pill { display: inline-block; font-size: 12px; font-weight: 500; padding: 5px 14px; border-radius: 100px; background: #18181b; border: 0.5px solid #27272a; color: #d4d4d8; margin: 4px; transition: all 0.2s; cursor: default; }
        .skill-pill:hover { border-color: #6ee7b7; color: #6ee7b7; transform: translateY(-2px); }
        .project-card { background: #111113; border: 0.5px solid #27272a; border-radius: 16px; padding: 28px; transition: all 0.3s; cursor: default; }
        .project-card:hover { border-color: #3f3f46; transform: translateY(-4px); background: #131316; }
        .project-card.highlight { border-color: #166534; background: #0a160f; }
        .project-card.highlight:hover { border-color: #16a34a; }
        .input-field { width: 100%; background: #111113; border: 0.5px solid #27272a; border-radius: 8px; padding: 12px 16px; color: #e4e4e7; font-size: 14px; font-family: inherit; transition: border-color 0.2s; outline: none; }
        .input-field:focus { border-color: #6ee7b7; }
        .input-field::placeholder { color: #52525b; }
        .section-label { font-size: 11px; font-weight: 500; letter-spacing: 0.12em; color: #6ee7b7; text-transform: uppercase; margin-bottom: 12px; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes pulse-ring { 0%{transform:scale(0.95);opacity:0.5} 70%{transform:scale(1.05);opacity:0.1} 100%{transform:scale(0.95);opacity:0.5} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        .available-badge { display: inline-flex; align-items: center; gap: 8px; background: #0a160f; border: 0.5px solid #166534; border-radius: 100px; padding: 6px 14px; font-size: 12px; color: #4ade80; font-weight: 500; }
        .available-dot { width: 7px; height: 7px; border-radius: 50%; background: #4ade80; animation: pulse-ring 2s ease infinite; }
        .grid-bg { position: absolute; inset: 0; background-image: linear-gradient(#27272a22 1px, transparent 1px), linear-gradient(90deg, #27272a22 1px, transparent 1px); background-size: 48px 48px; mask-image: radial-gradient(ellipse 80% 80% at 50% 0%, black 40%, transparent 100%); }
        .glow { position: absolute; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, #6ee7b715 0%, transparent 70%); top: -200px; left: 50%; transform: translateX(-50%); pointer-events: none; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .hero-title { font-size: 48px !important; }
          .two-col { grid-template-columns: 1fr !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-nav { display: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 24px",
        background: scrolled ? "rgba(9,9,11,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "0.5px solid #18181b" : "none",
        transition: "all 0.3s",
        height: "60px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "18px", letterSpacing: "-0.02em" }}>
          MK<span style={{ color: "#6ee7b7" }}>.</span>
        </div>
        <div className="desktop-nav" style={{ display: "flex", gap: "32px" }}>
          {NAV_LINKS.map(l => (
            <span key={l} className={`nav-link ${activeNav === l ? "active" : ""}`} onClick={() => scrollTo(l)}>{l}</span>
          ))}
        </div>
        <button className="btn btn-primary" style={{ padding: "8px 18px", fontSize: "13px" }} onClick={() => scrollTo("Contact")}>
          Hire me
        </button>
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", color: "#e4e4e7", cursor: "pointer", fontSize: "20px", padding: "4px" }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE NAV */}
      {menuOpen && (
        <div className="mobile-nav" style={{ position: "fixed", top: 60, left: 0, right: 0, background: "#09090b", borderBottom: "0.5px solid #27272a", padding: "16px 24px", zIndex: 99, display: "flex", flexDirection: "column", gap: "16px" }}>
          {NAV_LINKS.map(l => (
            <span key={l} className="nav-link" style={{ fontSize: "16px" }} onClick={() => scrollTo(l)}>{l}</span>
          ))}
        </div>
      )}

      {/* HERO */}
      <section id="about" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px 60px", overflow: "hidden" }}>
        <div className="grid-bg" />
        <div className="glow" />
        <div style={{ position: "relative", maxWidth: "760px", width: "100%", textAlign: "center" }}>
          <div style={{ animation: "float 6s ease-in-out infinite", marginBottom: "28px" }}>
            <div className="available-badge" style={{ margin: "0 auto", width: "fit-content" }}>
              <div className="available-dot" />
              Available for work · Dublin, Ireland
            </div>
          </div>

          <h1
            className="hero-title"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "68px",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              marginBottom: "24px",
              background: "linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Manoj Kumar<br />
            <span style={{ background: "linear-gradient(135deg, #6ee7b7 0%, #34d399 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Arigachetta
            </span>
          </h1>

          <p style={{ fontSize: "18px", color: "#71717a", lineHeight: 1.7, maxWidth: "560px", margin: "0 auto 36px", fontWeight: 300 }}>
            Software Engineer & AI Developer. MSc Software Design with AI — TUS Athlone.
            Building intelligent applications with Python, React, and machine learning.
          </p>

          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-primary" onClick={() => scrollTo("Projects")}>
              View my work <span>→</span>
            </button>
            <a href="https://github.com/manu5a" target="_blank" rel="noopener noreferrer">
              <button className="btn btn-ghost">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                GitHub
              </button>
            </a>
            <a href="https://www.linkedin.com/in/manoj-kumar-arigachetta-ai/" target="_blank" rel="noopener noreferrer">
              <button className="btn btn-ghost">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </button>
            </a>
          </div>

          <div style={{ display: "flex", gap: "40px", justifyContent: "center", marginTop: "64px", flexWrap: "wrap" }}>
            {[["MSc AI", "TUS Athlone 2025"], ["BSc IT", "Graduated 2023"], ["Authorised", "Full-time work rights"]].map(([val, lbl]) => (
              <div key={val} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "20px", color: "#6ee7b7" }}>{val}</div>
                <div style={{ fontSize: "12px", color: "#52525b", marginTop: "4px", letterSpacing: "0.04em" }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "100px 24px", maxWidth: "900px", margin: "0 auto" }}>
        <FadeIn>
          <div className="section-label">What I work with</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "40px", letterSpacing: "-0.02em", marginBottom: "48px", color: "#fafafa" }}>
            Skills & Technologies
          </h2>
        </FadeIn>
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          {Object.entries(SKILLS).map(([cat, skills], i) => (
            <FadeIn key={cat} delay={i * 0.1}>
              <div style={{ background: "#111113", border: "0.5px solid #27272a", borderRadius: "16px", padding: "24px" }}>
                <div style={{ fontSize: "12px", fontWeight: 500, letterSpacing: "0.08em", color: "#52525b", textTransform: "uppercase", marginBottom: "16px" }}>{cat}</div>
                <div>
                  {skills.map(s => <span key={s} className="skill-pill">{s}</span>)}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "20px 24px 100px", maxWidth: "900px", margin: "0 auto" }}>
        <FadeIn>
          <div className="section-label">What I've built</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "40px", letterSpacing: "-0.02em", marginBottom: "12px", color: "#fafafa" }}>
            Projects
          </h2>
          <p style={{ color: "#52525b", fontSize: "15px", marginBottom: "48px" }}>
            Fresher — but these are real builds, not tutorials.
          </p>
        </FadeIn>
        <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.id} delay={i * 0.1}>
              <div className={`project-card ${p.highlight ? "highlight" : ""}`}>
                {p.highlight && (
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#14532d", borderRadius: "100px", padding: "3px 10px", fontSize: "11px", fontWeight: 500, color: "#4ade80", marginBottom: "16px", letterSpacing: "0.04em" }}>
                    ✦ Featured
                  </div>
                )}
                <div style={{ fontSize: "28px", marginBottom: "12px" }}>{p.emoji}</div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "18px", marginBottom: "10px", color: "#fafafa" }}>{p.title}</h3>
                <p style={{ fontSize: "13px", color: "#71717a", lineHeight: 1.7, marginBottom: "20px" }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                    <button className="btn btn-ghost" style={{ padding: "7px 14px", fontSize: "12px" }}>
                      Code
                    </button>
                  </a>
                  <button className="btn btn-ghost" style={{ padding: "7px 14px", fontSize: "12px", opacity: p.demo === "#" ? 0.4 : 1, cursor: p.demo === "#" ? "not-allowed" : "pointer" }}>
                    {p.demo === "#" ? "Demo soon" : "Live demo →"}
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "20px 24px 120px", maxWidth: "640px", margin: "0 auto" }}>
        <FadeIn>
          <div className="section-label">Get in touch</div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "40px", letterSpacing: "-0.02em", marginBottom: "12px", color: "#fafafa" }}>
            Let's talk
          </h2>
          <p style={{ color: "#52525b", fontSize: "15px", marginBottom: "8px" }}>
            Open to junior developer, graduate programme, and AI/ML roles in Ireland.
          </p>
          <p style={{ color: "#3f3f46", fontSize: "13px", marginBottom: "40px" }}>
            manojarigachetta@gmail.com · Based in Athlone / open to relocation
          </p>
        </FadeIn>

        {sent ? (
          <FadeIn>
            <div style={{ background: "#0a160f", border: "0.5px solid #166534", borderRadius: "16px", padding: "40px", textAlign: "center" }}>
              <div style={{ fontSize: "40px", marginBottom: "16px" }}>✓</div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "20px", color: "#4ade80", marginBottom: "8px" }}>Message sent!</h3>
              <p style={{ color: "#71717a", fontSize: "14px" }}>I'll get back to you within 24 hours.</p>
            </div>
          </FadeIn>
        ) : (
          <FadeIn delay={0.1}>
            <form onSubmit={handleForm} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <input className="input-field" placeholder="Your name" value={formState.name} onChange={e => setFormState({ ...formState, name: e.target.value })} required />
                <input className="input-field" type="email" placeholder="Your email" value={formState.email} onChange={e => setFormState({ ...formState, email: e.target.value })} required />
              </div>
              <textarea className="input-field" rows={5} placeholder="Tell me about the role or project..." value={formState.message} onChange={e => setFormState({ ...formState, message: e.target.value })} required style={{ resize: "vertical" }} />
              <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start", padding: "12px 28px" }}>
                Send message →
              </button>
            </form>
          </FadeIn>
        )}
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "0.5px solid #18181b", padding: "24px", textAlign: "center" }}>
        <p style={{ fontSize: "13px", color: "#3f3f46" }}>
          Built with React · Manoj Kumar Arigachetta · TUS Athlone Graduate · Ireland
        </p>
      </footer>
    </div>
  );
}
