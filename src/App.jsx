import { useState, useEffect } from "react";
import "./index.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Education from "./pages/Education";
import Contact from "./pages/Contact";

function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Track mouse for cursor glow effect
  useEffect(() => {
    const handler = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  // Highlight active nav link on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        }),
      { threshold: 0.4 }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: "#050a14", color: "#e8eaf6", minHeight: "100vh" }}>
      {/* Cursor glow */}
      <div
        style={{
          position: "fixed",
          top: mousePos.y - 150,
          left: mousePos.x - 150,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, #00e5ff0a 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
          transition: "top 0.1s, left 0.1s",
        }}
      />

      <Navbar activeSection={activeSection} scrollTo={scrollTo} />

      <main>
        <About scrollTo={scrollTo} />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
