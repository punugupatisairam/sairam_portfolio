import SectionHeader from "../components/SectionHeader";
import { CONTACT_LINKS } from "../data/data";

const Contact = () => {
  return (
    <section
      id="contact"
      style={{ padding: "100px 2rem", background: "#030810" }}
    >
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <SectionHeader tag="05" title="Contact" center />

        <p
          style={{
            color: "#78849e",
            marginTop: "1rem",
            marginBottom: "3rem",
            lineHeight: 1.8,
          }}
        >
          I'm actively looking for opportunities in Cloud, DevOps, and Network Administration.
          Let's connect!
        </p>

        {/* Contact Links */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            alignItems: "center",
          }}
        >
          {CONTACT_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
                background: "#0a1628",
                border: "1px solid #00e5ff18",
                borderRadius: 10,
                padding: "1rem 2rem",
                width: "100%",
                maxWidth: 480,
                textDecoration: "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = "#00e5ff66";
                e.currentTarget.style.boxShadow = "0 0 20px #00e5ff18";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = "#00e5ff18";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span style={{ fontSize: "1.4rem" }}>{item.icon}</span>
              <div style={{ textAlign: "left" }}>
                <div
                  style={{
                    fontSize: "0.7rem",
                    color: "#00e5ff",
                    fontFamily: "'Share Tech Mono', monospace",
                    letterSpacing: 1,
                  }}
                >
                  {item.label}
                </div>
                <div style={{ color: "#e8eaf6", fontSize: "0.88rem", marginTop: 2 }}>
                  {item.value}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Resume Download */}
        <div style={{ marginTop: "2rem" }}>
          <a
            href="/sairam_resume_2025__.pdf"
            download="SaiRam_Punugupati_Resume.pdf"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
              background: "linear-gradient(135deg, #00ff8815, #00e5ff15)",
              border: "1px solid #00ff8844",
              borderRadius: 10,
              padding: "1.2rem 2rem",
              width: "100%",
              maxWidth: 480,
              margin: "0 auto",
              textDecoration: "none",
              transition: "box-shadow 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.boxShadow = "0 0 24px #00ff8833";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <span style={{ fontSize: "1.8rem" }}>📄</span>
            <div style={{ textAlign: "left" }}>
              <div
                style={{
                  fontSize: "0.7rem",
                  color: "#00ff88",
                  fontFamily: "'Share Tech Mono', monospace",
                  letterSpacing: 1,
                }}
              >
                DOWNLOAD
              </div>
              <div
                style={{
                  color: "#e8eaf6",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  marginTop: 2,
                }}
              >
                SaiRam_Punugupati_Resume.pdf
              </div>
            </div>
            <span style={{ marginLeft: "auto", color: "#00ff88", fontSize: "1.3rem" }}>⬇</span>
          </a>
        </div>

        {/* Personal Profile */}
        <div
          style={{
            marginTop: "3rem",
            padding: "1.5rem",
            background: "#0a1628",
            border: "1px solid #00e5ff18",
            borderRadius: 10,
            textAlign: "left",
          }}
        >
          <div
            style={{
              fontWeight: 700,
              color: "#00e5ff",
              marginBottom: "1rem",
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "0.8rem",
              letterSpacing: 2,
            }}
          >
            PERSONAL PROFILE
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0.6rem",
            }}
          >
            {[
              ["DOB", "5th May 1998"],
              ["Gender", "Male"],
              ["Nationality", "Indian"],
              ["Languages", "English, Telugu, Hindi (basic)"],
            ].map(([key, value]) => (
              <div key={key}>
                <span
                  style={{
                    color: "#78849e",
                    fontSize: "0.75rem",
                    fontFamily: "'Share Tech Mono', monospace",
                  }}
                >
                  {key}:{" "}
                </span>
                <span style={{ color: "#e8eaf6", fontSize: "0.85rem" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
