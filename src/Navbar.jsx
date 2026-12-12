import { useEffect, useRef, useState } from "react";

const LINKS = ["About", "Skills", "Projects", "Services", "Contact"];

function Navbar() {
  const [open, setOpen] = useState(false);
  const nav = useRef(null);
  const close = () => setOpen(false);

  // Close the dropdown on Escape or a tap outside it
  useEffect(() => {
    if (!open) return;
    const dismiss = (e) => {
      if (
        e.type === "keydown"
          ? e.key === "Escape"
          : !nav.current.contains(e.target)
      )
        close();
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [open]);

  return (
    <nav ref={nav}>
      <a className="logo" href="#home" onClick={close}>
        &lt; &gt; Jacob Keya
      </a>
      <div id="menu" className={open ? "links open" : "links"}>
        {LINKS.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={close}>
            {l}
          </a>
        ))}
      </div>
      <a className="btn" href="#contact" onClick={close}>
        Hire Me
      </a>
      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="menu"
      >
        {open ? "✕" : "☰"}
      </button>
    </nav>
  );
}
 export default Navbar