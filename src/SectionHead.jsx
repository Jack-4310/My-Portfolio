export default function SectionHead({ tag, title, sub }) {
  return (
    <header className="head">
      <span className="tag">{tag}</span>
      <h2>{title}</h2>
      <p>{sub}</p>
    </header>
  );
}
