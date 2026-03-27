import SectionHeader from "../components/SectionHeader";
import { EDUCATION } from "../data/data";

const Education = () => {
  return (
    <section
      id="education"
      style={{ padding: "100px 2rem", maxWidth: 800, margin: "0 auto" }}
    >
      <SectionHeader tag="04" title="Education" />

      <div
        style={{
          marginTop: "3rem",
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >
        {EDUCATION.map((edu, index) => (
          <div key={edu.degree} style={{ display: "flex", gap: "1.5rem" }}>
            {/* Timeline indicator */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div className="timeline-dot" />
              {index < EDUCATION.length - 1 && (
                <div className="timeline-line" style={{ height: 60 }} />
              )}
            </div>

            {/* Card */}
            <div
              className="card-hover"
              style={{
                background: "#0a1628",
                border: "1px solid #00e5ff18",
                borderRadius: 10,
                padding: "1.2rem 1.5rem",
                marginBottom: index < EDUCATION.length - 1 ? "1rem" : 0,
                flex: 1,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: "#e8eaf6", fontSize: "0.95rem" }}>
                    {edu.degree}
                  </div>
                  <div style={{ color: "#78849e", fontSize: "0.82rem", marginTop: 4 }}>
                    {edu.school}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "0.72rem",
                    color: "#00e5ff",
                    fontFamily: "'Share Tech Mono', monospace",
                    background: "#00e5ff10",
                    padding: "3px 8px",
                    borderRadius: 4,
                    border: "1px solid #00e5ff33",
                    whiteSpace: "nowrap",
                  }}
                >
                  {edu.period}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
