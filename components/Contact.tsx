"use client";

import { useState, type FormEvent } from "react";
import { profile, socials } from "@/data/portfolio";
import Section from "./Section";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Open the user's mail client pre-filled — no backend required.
    const subject = encodeURIComponent(`Portfolio contact from ${name || "someone"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass =
    "w-full bg-transparent px-1 text-xl text-term-greenBright outline-none placeholder:text-term-greenFaint";

  return (
    <Section id="contact" command="./contact.sh --send">
      <div className="grid gap-6 md:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="term-border rounded-md bg-term-panel/40 p-5 sm:p-6"
        >
          <p className="mb-4 text-lg text-term-muted">
            # fill the fields below and hit enter to launch your mail client
          </p>

          <label className="mb-4 block">
            <span className="text-lg text-term-greenDim">name $</span>
            <input
              className={inputClass}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="your_name"
              required
            />
          </label>

          <label className="mb-4 block">
            <span className="text-lg text-term-greenDim">email $</span>
            <input
              type="email"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="mb-5 block">
            <span className="text-lg text-term-greenDim">message $</span>
            <textarea
              className={`${inputClass} min-h-[96px] resize-y`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="type your message..."
              required
            />
          </label>

          <button
            type="submit"
            className="term-border w-full rounded bg-term-green/10 px-4 py-2 text-xl text-term-green transition-all hover:bg-term-green/20 hover:text-glow"
          >
            [ execute send() ]
          </button>

          {sent && (
            <p className="mt-4 text-lg text-term-green text-glow">
              &gt; process exited 0 — mail client launched ✓
            </p>
          )}
        </form>

        <div className="term-border rounded-md bg-term-panel/40 p-5 sm:p-6">
          <h3 className="mb-4 text-xl text-term-green text-glow">
            ~/contact/links
          </h3>
          <ul className="space-y-3 text-xl">
            {socials.map((s) => (
              <li key={s.label}>
                <span className="text-term-greenDim">{s.cmd} → </span>
                <a
                  href={s.url}
                  target={s.url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="term-link break-all"
                >
                  {s.handle}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-term-green/20 pt-5 text-lg text-term-muted">
            <p>
              <span className="text-term-greenDim">location:</span>{" "}
              {profile.location}
            </p>
            <p className="mt-1">
              <span className="text-term-greenDim">availability:</span> open to
              new opportunities
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
