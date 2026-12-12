import photo from "./profile.jpg";
import { icon } from "./icons";

const STACK = [
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "MongoDB", slug: "mongodb" },
];

// Replace the X values with your real numbers
const STATS = [
  ["X+", "Years\nExperience"],
  ["X+", "Projects\nCompleted"],
  ["X+", "Technologies"],
  ["X%", "Client\nSatisfaction"],
];

export default function Hero() {
  return (
    <main className="hero">
      <section>
        <div className="badge">
          ★ React Developer &amp; UI/UX Enthusiast | Based in Kakamega
        </div>
        <h1>
          React.js Developer
          <br />
          Portfolio
        </h1>
        <p className="lead">
          I build fast, responsive web apps with React and JavaScript, turning
          ideas into clear interfaces that people enjoy using.
        </p>
        <a className="btn" href="#contact">
          Get in Touch
        </a>
        <ul className="stats">
          {STATS.map(([value, label]) => (
            <li key={label}>
              <b>{value}</b>
              {label}
            </li>
          ))}
        </ul>
      </section>

      <div className="portrait">
        <div className="ring halo" aria-hidden="true" />
        <div className="ring">
          <div className="inner">
            <img
              src={photo}
              alt="Developer portrait: grey suit, striped tie, arms crossed"
            />
          </div>
        </div>
        <ul className="stack" aria-label="Tech stack">
          {STACK.map(({ name, slug }) => (
            <li key={slug} tabIndex={0} title={name}>
              <img src={icon(slug)} alt={name} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
