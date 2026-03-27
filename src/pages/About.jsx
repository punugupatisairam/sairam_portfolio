import { useState, useEffect, useRef } from "react";

const About = ({ scrollTo }) => {
  const heroRef = useRef(null);
  const [typed, setTyped] = useState("");
  const roles = ["Cloud Engineer", "DevOps Enthusiast", "AWS Developer", "Network Admin"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const delay = deleting ? 50 : 100;
    const timer = setTimeout(() => {
      if (!deleting) {
        setTyped(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1400);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setTyped(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setRoleIdx((r) => (r + 1) % roles.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, roleIdx]);

  return (
    <section
      id="about"
      ref={heroRef}
      className="grid-bg"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 2rem 2rem",
        position: "relative",
      }}
    >
      {/* Background glows */}
      <div
        style={{
          position: "absolute", top: "15%", right: "8%",
          width: 280, height: 280, borderRadius: "50%",
          background: "radial-gradient(circle, #00e5ff15 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute", bottom: "15%", left: "5%",
          width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, #1565c015 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      <div style={{ maxWidth: 960, width: "100%", position: "relative", zIndex: 1 }}>

        {/* Badge */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <div
            style={{
              display: "inline-block",
              padding: "6px 18px",
              border: "1px solid #00e5ff44",
              borderRadius: 40,
              fontSize: "0.75rem",
              color: "#00e5ff",
              fontFamily: "'Share Tech Mono', monospace",
              letterSpacing: 2,
            }}
          >
            OPEN TO OPPORTUNITIES
          </div>
        </div>

        {/* Hero: Photo + Name side by side */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "3.5rem",
            flexWrap: "wrap",
            marginBottom: "2.5rem",
          }}
        >
          {/* Profile Photo */}
          <div style={{ position: "relative", flexShrink: 0 }}>
            {/* Glowing ring */}
            <div
              style={{
                position: "absolute",
                inset: -4,
                borderRadius: "50%",
                background: "conic-gradient(#00e5ff, #1565c0, #00e5ff)",
                animation: "spin 4s linear infinite",
                zIndex: 0,
              }}
            />
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
            <div
              style={{
                position: "relative",
                zIndex: 1,
                width: 180,
                height: 180,
                borderRadius: "50%",
                overflow: "hidden",
                border: "4px solid #050a14",
                boxShadow: "0 0 30px #00e5ff44",
              }}
            >
              <img
                src="/profile.jpg"
                alt="SaiRam Punugupati"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>

          {/* Name & Typewriter */}
          <div style={{ textAlign: "left" }}>
            <h1
              className="hero-name glow"
              style={{
                fontSize: "4.5rem",
                fontWeight: 800,
                lineHeight: 1.05,
                color: "#fff",
                fontFamily: "'Orbitron', sans-serif",
              }}
            >
              SaiRam
              <br />
              <span style={{ color: "#00e5ff" }}>Punugupati</span>
            </h1>
            <div
              style={{
                fontSize: "1.3rem",
                fontWeight: 600,
                color: "#9198b1",
                margin: "1rem 0 0",
                fontFamily: "'Share Tech Mono', monospace",
                minHeight: "2rem",
              }}
            >
              <span style={{ color: "#00e5ff" }}>{typed}</span>
              <span className="cursor-blink" />
            </div>
          </div>
        </div>

        {/* Bio */}
        <p
          style={{
            maxWidth: 580,
            margin: "0 auto 2.5rem",
            lineHeight: 1.8,
            color: "#78849e",
            fontSize: "1rem",
            textAlign: "center",
          }}
        >
          M.Tech in Computer Science with expertise in cloud infrastructure, DevOps automation,
          and network administration. Passionate about building scalable, secure systems on AWS
          and modern cloud platforms.
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => scrollTo("contact")}
            style={{
              padding: "12px 32px", background: "#00e5ff", color: "#050a14",
              border: "none", borderRadius: 4, fontWeight: 700, fontSize: "0.9rem",
              cursor: "pointer", fontFamily: "'Rajdhani', sans-serif", letterSpacing: 1,
            }}
          >
            CONTACT ME
          </button>
          <button
            onClick={() => scrollTo("projects")}
            style={{
              padding: "12px 32px", background: "transparent", color: "#00e5ff",
              border: "1px solid #00e5ff", borderRadius: 4, fontWeight: 700,
              fontSize: "0.9rem", cursor: "pointer", fontFamily: "'Rajdhani', sans-serif", letterSpacing: 1,
            }}
          >
            VIEW PROJECTS
          </button>
          <a
            href="/sairam_resume_2025__.pdf"
            download="SaiRam_Punugupati_Resume.pdf"
            style={{
              padding: "12px 32px", background: "transparent", color: "#00ff88",
              border: "1px solid #00ff88", borderRadius: 4, fontWeight: 700,
              fontSize: "0.9rem", cursor: "pointer", fontFamily: "'Rajdhani', sans-serif",
              letterSpacing: 1, display: "inline-flex", alignItems: "center",
              gap: "8px", textDecoration: "none",
            }}
          >
            ⬇ DOWNLOAD RESUME
          </a>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex", gap: "3rem", justifyContent: "center",
            marginTop: "4rem", flexWrap: "wrap",
          }}
        >
          {[
            ["M.Tech", "Education Level"],
            ["5+", "Tech Stacks"],
            ["2", "Projects Built"],
            ["AWS", "Primary Cloud"],
          ].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div className="stat-num">{num}</div>
              <div
                style={{
                  color: "#78849e", fontSize: "0.75rem", marginTop: 4,
                  fontFamily: "'Share Tech Mono', monospace", letterSpacing: 1,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
