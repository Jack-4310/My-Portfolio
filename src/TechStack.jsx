import SectionHead from "./SectionHead";
import { icon } from "./icons";

const TECH = [
  ["React.js", "react"],
  ["Next.js", "nextdotjs"],
  ["TypeScript", "typescript"],
  ["Tailwind CSS", "tailwindcss"],
  ["Node.js", "nodedotjs"],
  ["MongoDB", "mongodb"],
];

export default function TechStack() {
  return (
    <section>
      <SectionHead
        title="Tech Stack & Expertise"
        sub="Technologies I work with to build products"
        tag="Stack"
      />
      <div className="tech">
        {TECH.map(([n, s]) => (
          <div className="card" key={s}>
            <img src={icon(s)} alt="" />
            {n}
          </div>
        ))}
      </div>
    </section>
  );
}
