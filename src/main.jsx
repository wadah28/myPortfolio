import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Code2,
  FolderGit2,
  Github,
  Mail,
  Sparkles,
  Terminal,
} from "lucide-react";
import "./styles.css";

const skills = [
  {
    name: "Java",
    value: 37,
    note: "Java-Anteil aus den  GitHub-Projekten",
    color: "#d1784f",
  },
  {
    name: "Web",
    value: 25,
    note: "HTML, CSS und JavaScript aus den Projekten",
    color: "#7dfc8e",
  },
  {
    name: "Python",
    value: 11,
    note: "Python-Anteil aus KI- und Suchalgorithmus-Projekten",
    color: "#5328c9",
  },
  {
    name: "C/C++",
    value: 8,
    note: "C, C++ und CMake-Anteil",
    color: "#f4b860",
  },
  {
    name: "Weitere",
    value: 19,
    note: "Dart, Swift, Kotlin, Shell und weitere Projektanteile",
    color: "#91f2e8",
  },
];

const projects = [
  {
    name: "KI_minMax_UCS",
    href: "https://github.com/wadah28/KI_minMax_UCS",
    language: "Python",
    updated: "Aktualisiert am 20. Mai 2026",
    accent: "#4f9fe5",
    description: "KI-Projekt mit MinMax- und UCS-Ansatz.",
  },
  {
    name: "MazeBot",
    href: "https://github.com/wadah28/MazeBot",
    language: "Java",
    updated: "Aktualisiert am 12. Mai 2026",
    accent: "#d59625",
    description: "Bot-Projekt mit Maze-Logik, Java und Web-Anteilen.",
  },
  {
    name: "WebEntwicklungPosterManager",
    href: "https://github.com/wadah28/WebEntwicklungPosterManager",
    language: "HTML",
    updated: "Aktualisiert am 22. April 2026",
    accent: "#7dd3fc",
    description: "Webanwendung zum Erstellen und Verwalten von Postern.",
  },
  {
    name: "Astar",
    href: "https://github.com/wadah28/Astar",
    language: "Python",
    updated: "Aktualisiert am 24. Juni 2026",
    accent: "#4f9fe5",
    description: "Python-Projekt zum A*-Suchalgorithmus.",
  },
  {
    name: "ManagmentApp",
    href: "https://github.com/wadah28/ManagmentApp",
    language: "Java",
    updated: "Aktualisiert am 25. Juni 2026",
    accent: "#d59625",
    description: "Management-App fuer die Verwaltung von Mitarbeitern.",
  },
  {
    name: "knowledge_base_reasoning",
    href: "https://github.com/wadah28/knowledge_base_reasoning",
    language: "Python",
    updated: "Aktualisiert am 25. Juni 2026",
    accent: "#4f9fe5",
    description: "Python-Projekt fuer Knowledge-Base-Reasoning.",
  },
];

const linkPlaceholders = [
  {
    label: "GitHub",
    href: "https://github.com/wadah28",
    icon: Github,
  },
];

function SkillsDonut() {
  let offset = 0;

  return (
    <div className="skill-showcase">
      <div className="donut-panel">
        <div
          className="donut"
          aria-label="Skill-Verteilung aus den gepinnten GitHub-Projekten: Java 37 Prozent, Web 25 Prozent, Python 11 Prozent, C/C++ 8 Prozent, Weitere 19 Prozent"
        >
          <svg viewBox="0 0 220 220" role="img">
            <circle className="donut-track" cx="110" cy="110" r="78" />
            {skills.map((skill, index) => {
              const currentOffset = offset;
              offset += skill.value;

              return (
                <circle
                  className="donut-segment"
                  cx="110"
                  cy="110"
                  key={skill.name}
                  pathLength="100"
                  r="78"
                  strokeDasharray={`${skill.value} ${100 - skill.value}`}
                  strokeDashoffset={-currentOffset}
                  style={{
                    "--accent": skill.color,
                    "--delay": `${index * 150}ms`,
                  }}
                />
              );
            })}
          </svg>
          <div className="donut-center">
            <strong>100%</strong>
            <span>Skills</span>
          </div>
        </div>
      </div>

      <div className="skill-list">
        {skills.map((skill) => (
          <article className="skill-row" key={skill.name} style={{ "--accent": skill.color }}>
            <div>
              <span className="skill-dot" />
              <h3>{skill.name}</h3>
            </div>
            <strong>{skill.value}%</strong>
            <p>{skill.note}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <a
      className="project-card"
      href={project.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.name} auf GitHub oeffnen`}
    >
      <div className="project-title">
        <FolderGit2 size={22} />
        <h3>{project.name}</h3>
        <span>Public</span>
      </div>
      <p>{project.description}</p>
      <div className="project-meta">
        <span className="language" style={{ "--accent": project.accent }}>
          {project.language}
        </span>
        <span>{project.updated}</span>
        <ArrowUpRight size={18} />
      </div>
    </a>
  );
}

function App() {
  return (
    <main className="page-shell">
      <section className="hero" aria-labelledby="hero-title">
        <nav className="topbar" aria-label="Hauptnavigation">
          <a className="brand" href="#top" aria-label="Startseite">
            <Terminal size={50} />
            <span>Mein Portfolio</span>
          </a>
          <div className="nav-links">
            <a href="#skills">Skills</a>
            <a href="#projects">Projekte</a>
            <a href="#links">Links</a>
          </div>
        </nav>

        <div className="hero-content" id="top">
          <div className="eyebrow">
            <Sparkles size={40} />
            Developer Portfolio
          </div>
          <h1 id="hero-title">Hallo, ich baue digitale Ideen mit Code.</h1>
          <p>
            meine Programmier-Skills, Projekte
            und spaeter meine wichtigsten Links.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#skills">
              Was ich kann
              <ArrowUpRight size={19} />
            </a>
            <a className="secondary-action" href="#projects">
              Projekte ansehen
            </a>
          </div>
        </div>
      </section>

      <section className="skills-section" id="skills" aria-labelledby="skills-title">
        <div className="section-heading">
          <span>
            <Code2 size={18} />
            Skills
          </span>
          <h2 id="skills-title">Was ich kann</h2>
          <p>
            Ein Kreis zeigt die Verteilung aus den gepinnten GitHub-Projekten:
            Java, Web, Python, C/C++ und weitere Anteile als animierte Grafik.
          </p>
        </div>

        <SkillsDonut />
      </section>

      <section className="projects-section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <span>
            <FolderGit2 size={18} />
            Projekte
          </span>
          <h2 id="projects-title">Meine Projekte</h2>
          <p>
            Sechs ausgewaehlte Repositories aus meinem GitHub-Profil, die meine
            wichtigsten Projektbereiche zeigen.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.name} />
          ))}
        </div>
      </section>

      <section className="links-section" id="links" aria-labelledby="links-title">
        <div className="section-heading compact">
          <span>Links</span>
        </div>

        <div className="link-grid">
          {linkPlaceholders.map(({ label, href, icon: Icon }) => (
            <a
              className="profile-link"
              href={href}
              key={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}>
              <Icon size={21} />
              <span>{label}</span>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
