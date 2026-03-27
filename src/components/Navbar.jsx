import { NAV_LINKS } from "../data/data";

const Navbar = ({ activeSection, scrollTo }) => {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "#050a14ee",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #00e5ff18",
        padding: "0 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 60,
      }}
    >
      <span
        style={{
          fontWeight: 800,
          fontSize: "1.2rem",
          color: "#00e5ff",
          fontFamily: "'Orbitron', sans-serif",
          letterSpacing: 2,
        }}
      >
        SR/
      </span>

      <div style={{ display: "flex", gap: "2rem" }}>
        {NAV_LINKS.map((link) => (
          <span
            key={link}
            className={`nav-link${activeSection === link.toLowerCase() ? " active" : ""}`}
            style={{
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "#9198b1",
              textTransform: "uppercase",
            }}
            onClick={() => scrollTo(link.toLowerCase())}
          >
            {link}
          </span>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
