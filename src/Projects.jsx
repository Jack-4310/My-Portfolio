import { useRef, useState } from "react";
import SectionHead from "./SectionHead";
import { icon } from "./icons";

const PROJECTS = [
  [
    "E-Commerce Platform",
    "Full Stack",
    "An online shop with stock tracking and secure checkout.",
    "React, Node.js, MongoDB",
  ],
  [
    "Task Dashboard",
    "Web Apps",
    "A team board with drag-and-drop cards and live updates.",
    "React, TypeScript, Firebase",
  ],
  [
    "Component Library",
    "UI Components",
    "Reusable, accessible components with documentation.",
    "React, Storybook, CSS",
  ],
  [
    "Weather App",
    "Web Apps",
    "Hourly forecasts and alerts for your location.",
    "React, Weather API",
  ],
  [
    "Portfolio Template",
    "UI Components",
    "A dark, customisable portfolio for developers.",
    "React, Vite, CSS",
  ],
];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const row = useRef(null);
  const move = (d) =>
    row.current.scrollBy({
      left: d * row.current.clientWidth * 0.8,
      behavior: "smooth",
    });

  return (
    <section id="projects">
      <SectionHead
        tag="My Work"
        title="Featured Projects"
        sub="Showcasing my best work"
      />
      <div className="filters">
        {["All", "Web Apps", "UI Components", "Full Stack"].map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="row" ref={row}>
        {PROJECTS.filter((p) => filter === "All" || p[1] === filter).map(
          ([t, type, d, tags]) => (
            <article className="card project" key={t}>
              <div className="shot">
                <span>{type}</span>Your screenshot
                <nav-links>
                  <a href="#projects" aria-label={`${t} live demo`}>
                    ↗
                  </a>
                  <a href="#projects" aria-label={`${t} on GitHub`}>
                    <img src={icon("github")} alt="" />
                  </a>
                </nav-links>
              </div>
              <h3>{t}</h3>
              <p>{d}</p>
              <div className="chips">
                {tags.split(", ").map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </article>
          ),
        )}
      </div>
      <div className="arrows">
        <button onClick={() => move(-1)} aria-label="Previous">
          ‹
        </button>
        <button onClick={() => move(1)} aria-label="Next">
          ›
        </button>
      </div>
    </section>
  );
}
