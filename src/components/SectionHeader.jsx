const SectionHeader = ({ tag, title, center }) => {
  return (
    <div style={{ textAlign: center ? "center" : "left" }}>
      <span
        style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "0.72rem",
          color: "#00e5ff",
          letterSpacing: 3,
          opacity: 0.7,
        }}
      >
        {tag} /
      </span>
      <h2
        style={{
          fontSize: "2.5rem",
          fontWeight: 800,
          marginTop: "0.25rem",
          color: "#fff",
          fontFamily: "'Orbitron', sans-serif",
        }}
      >
        {title}
        <span style={{ color: "#00e5ff" }}>.</span>
      </h2>
      <div
        style={{
          width: 50,
          height: 3,
          background: "linear-gradient(to right, #00e5ff, transparent)",
          marginTop: "0.75rem",
          borderRadius: 2,
          marginLeft: center ? "auto" : 0,
          marginRight: center ? "auto" : 0,
        }}
      />
    </div>
  );
};

export default SectionHeader;
