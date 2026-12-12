import SectionHead from "./SectionHead";

const SERVICES = [
  ["Frontend Development", "Fast, responsive web apps with React and Next.js."],
  [
    "Responsive Design",
    "Mobile-first interfaces that work on every screen size.",
  ],
  ["UI/UX Design", "Clear, usable and accessible interface design."],
  ["Custom Components", "Reusable component libraries and design systems."],
  ["Performance", "Faster loading through code splitting and lazy loading."],
  ["Code Review", "Reviews and technical guidance for your codebase."],
];

export default function Services() {
  return (
    <section id="services">
      <SectionHead
        tag="What I Offer"
        title="Built for innovation. Designed for results."
        sub="Solutions that turn your ideas into digital experiences."
      />
      <div className="services">
        {SERVICES.map(([t, d]) => (
          <article className="card" key={t}>
            <i>✦</i>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
