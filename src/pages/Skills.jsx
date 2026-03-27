import SectionHeader from "../components/SectionHeader";
import { SKILLS } from "../data/data";

const Skills = () => {
  return (
    <section
      id="skills"
      style={{ padding: "100px 2rem", maxWidth: 1100, margin: "0 auto" }}
    >
      <SectionHeader tag="02" title="Technical Skills" />

      <div
        className="skills-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
          marginTop: "3rem",
        }}
      >
        {SKILLS.map((skill) => (
          <div
            key={skill.category}
            className="card-hover"
            style={{
              background: "#0a1628",
              border: "1px solid #00e5ff18",
              borderRadius: 12,
              padding: "1.5rem",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1rem",
              }}
            >
              <span style={{ fontSize: "1.5rem" }}>{skill.icon}</span>
              <span style={{ fontWeight: 700, color: "#e8eaf6", fontSize: "0.95rem" }}>
                {skill.category}
              </span>
            </div>
            <div>
              {skill.items.map((item) => (
                <span key={item} className="skill-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
