export default function About() {
  return (
    <section id="about" className="two">
      <div>
        <span className="tag">&lt;/&gt; Full-Stack Developer ✦</span>
        <h2>
          Crafting Digital
          <br />
          Experiences That Matter
        </h2>
        <p className="muted">
          I'm a React developer who builds scalable web applications with
          intuitive interfaces.
        </p>
        <p className="muted">
          I work with React, Next.js, TypeScript and modern CSS, and I care
          about clean, maintainable code.
        </p>
        <p className="muted">
          When I'm not coding, I explore new design ideas and open-source
          projects.
        </p>
        <div className="counts">
          {[
            ["X+", "Happy Clients"],
            ["X+", "Code Commits"],
            ["X+", "GitHub Stars"],
          ].map(([v, l]) => (
            <div key={l}>
              <b>{v}</b>
              {l}
            </div>
          ))}
        </div>
        <a className="btn" href="/resume.pdf" download>
          ↓ Download Resume
        </a>
      </div>
      <div className="bento">
        {[
          [
            "</>",
            "Expertise",
            "Building scalable web apps with modern tools and best practices.",
          ],
          [
            "✦",
            "Clean Code",
            "Maintainable, well-documented code that scales.",
          ],
          ["↓", "Performance", "Speed and efficiency in every project."],
        ].map(([i, t, d]) => (
          <article className="card" key={t}>
            <i>{i}</i>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
        <div className="card trio">
          <span>
            <b>X%</b>Client Satisfaction
          </span>
          <span>
            <b>X/7</b>Support Available
          </span>
          <span>
            <b>Fast</b>Delivery Time
          </span>
        </div>
      </div>
    </section>
  );
}
