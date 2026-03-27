import SectionHeader from "../components/SectionHeader";
import { PROJECTS } from "../data/data";

const Projects = () => {
  return (
    <section
      id="projects"
      style={{ padding: "100px 2rem", background: "#030810" }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeader tag="03" title="Project Work" />

        <div
          className="projects-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
            gap: "2rem",
            marginTop: "3rem",
          }}
        >
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="card-hover"
              style={{
                background: "#0a1628",
                border: "1px solid #00e5ff22",
                borderRadius: 12,
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <span style={{ fontSize: "2.5rem" }}>{project.icon}</span>
                <span
                  style={{
                    fontSize: "0.72rem",
                    color: "#00e5ff",
                    fontFamily: "'Share Tech Mono', monospace",
                    background: "#00e5ff15",
                    padding: "4px 10px",
                    borderRadius: 4,
                    border: "1px solid #00e5ff33",
                  }}
                >
                  {project.period}
                </span>
              </div>

              <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#fff" }}>
                {project.title}
              </h3>

              <p
                style={{
                  color: "#78849e",
                  lineHeight: 1.7,
                  fontSize: "0.9rem",
                  flexGrow: 1,
                }}
              >
                {project.description}
              </p>

              <div>
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
