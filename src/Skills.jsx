import SectionHead from "./SectionHead";

const SKILLS = {
  "Frontend Development": [
    ["React.js", "Expert", 92],
    ["JavaScript", "Expert", 92],
    ["TypeScript", "Advanced", 80],
    ["Next.js", "Advanced", 80],
    ["Tailwind CSS", "Expert", 92],
  ],
  "Backend & APIs": [
    ["Node.js", "Intermediate", 65],
    ["REST APIs", "Advanced", 80],
  ],
  "Tools & Others": [
    ["Git & GitHub", "Advanced", 80],
    ["Responsive Design", "Expert", 95],
    ["Figma", "Intermediate", 65],
    ["Vite", "Advanced", 80],
  ],
};

function Skills() {
  return (
    <section id="skills">
      <SectionHead
        tag="✦ My Expertise"
        title="Skills & Technologies"
        sub="My technical skills and proficiency levels"
      />
      <div className="three">
        {Object.entries(SKILLS).map(([group, list]) => (
          <article className="card" key={group}>
            <h3 className="bar">{group}</h3>
            {list.map(([n, level, pct]) => (
              <div className="skill" key={n}>
                <span>
                  {n}
                  <small>X+ years</small>
                </span>
                <em className={level}>{level}</em>
                <progress max="100" value={pct} aria-label={n} />
              </div>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}

export default  Skills