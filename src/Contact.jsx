import { useState } from "react";
import SectionHead from "./SectionHead";

const EMAIL = "jacobkeya470@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
     const send = async () => {
    if (!form.message.trim()) return setStatus("Write a message first.");
    setStatus("Sending...");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "58ee572c-6024-4c21-89f3-688f1672d77d",
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("Message sent! I'll get back to you soon.");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus(`Something went wrong. Please email ${EMAIL} directly.`);
      }
    } catch {
      setStatus(`Network error. Please email ${EMAIL} directly.`);
    }
  };

  return (
    <section id="contact">
      <SectionHead
        tag="Get in Touch"
        title="Let’s Work Together"
        sub="Have a project in mind? Let’s discuss it."
      />
      <div className="two">
        <div className="card fields">
          {[
            ["name", "Name", "Your name"],
            ["email", "Email", "your.email@example.com"],
            ["message", "Message", "Tell me about your project…"],
          ].map(([k, label, hint]) => {
            const Tag = k === "message" ? "textarea" : "input";
            return (
              <label key={k}>
                {label}
                <Tag
                  placeholder={hint}
                  rows={k === "message" ? 5 : undefined}
                  value={form[k]}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                />
              </label>
            );
          })}
          <button className="send" onClick={send}>
            Send Message ➤
          </button>
          <p role="status">{status}</p>
        </div>
        <div>
          <h3>Let’s Connect</h3>
          <p className="muted">
            I’m open to new projects, creative ideas and opportunities. Reach
            out.
          </p>
          <div className="card">
            Email
            <br />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div className="card">
            Location
            <br />
            Kisii, Kenya
          </div>
          <div className="filters left">
            {[
              { name: "GitHub", url: "https://github.com/Jack-4310" },
              { name: "LinkedIn", url: "https://www.linkedin.com/in/jacob-keya-2b8394355/"},
              { name: "X", url: "https://x.com/JacobKeya2015"},
            ].map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
