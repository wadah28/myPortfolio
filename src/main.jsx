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
    value: 40,
    note: "Objektorientierung, Basics, kleine Anwendungen",
    color: "#4fd1c5",
  },
  {
    name: "C",
    value: 20,
    note: "Grundlagen, Speicherdenken, strukturierte Programme",
    color: "#f4b860",
  },
  {
    name: "Web",
    value: 20,
    note: "HTML, CSS, JavaScript und PHP",
    color: "#7dd3fc",
  },
  {
    name: "Python",
    value: 20,
    note: "Scripting, Logik, Automatisierung",
    color: "#a7f3d0",
  },
];

const projects = [
  {
    name: "KI_minMax_UCS",
    language: "Python",
    updated: "Updated last month",
    accent: "#4f9fe5",
    description: "KI-Projekt mit MinMax- und UCS-Ansatz.",
  },
  {
    name: "LeetCode",
    language: "Java",
    updated: "Updated on May 19",
    accent: "#d59625",
    description: "Sammlung von Algorithmus- und Coding-Aufgaben.",
  },
  {
    name: "RailDesk",
    language: "Java",
    updated: "Updated on May 12",
    accent: "#d59625",
    description: "Java-Projekt rund um Verwaltung und Logik.",
  },
  {
    name: "ChoasBank_Spring",
    language: "Java",
    updated: "Updated on May 12",
    accent: "#d59625",
    description: "Spring-Projekt fuer Bank- und Backend-Funktionen.",
  },
  {
    name: "PrinterIssue_SpringFW",
    language: "Java",
    updated: "Updated on May 12",
    accent: "#d59625",
    description: "Spring Framework Projekt fuer Printer-Issue-Handling.",
  },
  {
    name: "MazeBot",
    language: "Java",
    updated: "Updated on May 12",
    accent: "#d59625",
    description: "Bot-Projekt mit Maze-Logik und Java-Basics.",
  },
];

const linkPlaceholders = [
  {
    label: "GitHub",
    href: "#",
    icon: Github,
  },
  {
    label: "E-Mail",
    href: "#",
    icon: Mail,
  },
  {
    label: "Weitere Links",
    href: "#",
    icon: ArrowUpRight,
  },
];

function SkillsDonut() {
  let offset = 0;

  return (
    <div className="skill-showcase">
      <div className="donut-panel">
        <div
          className="donut"
          aria-label="Skill-Verteilung: Java 40 Prozent, C 20 Prozent, Web 20 Prozent, Python 20 Prozent"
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
    <a className="project-card" href="#" aria-label={`${project.name} auf GitHub oeffnen`}>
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
            <Terminal size={22} />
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
            <Sparkles size={18} />
            Developer Portfolio
          </div>
          <h1 id="hero-title">Hallo, ich baue digitale Ideen mit Code.</h1>
          <p>
            Eine moderne Portfolio-Seite fuer meine Programmier-Skills, Projekte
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
            Ein Kreis zeigt die komplette Verteilung meiner aktuellen Skills:
            Java, C, Web und Python zusammen als animierte Grafik.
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
            Hier ist Platz fuer deine GitHub-Projekte. Die Karten sind schon
            vorbereitet, damit du spaeter nur noch die echten Links eintragen musst.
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
          <h2 id="links-title">Platz fuer GitHub und weitere Profile</h2>
        </div>

        <div className="link-grid">
          {linkPlaceholders.map(({ label, href, icon: Icon }) => (
            <a className="profile-link" href={href} key={label}>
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
