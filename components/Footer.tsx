import { profile, socials } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-term-green/20 px-5 py-8 text-center sm:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-lg text-term-muted">
          <span className="text-term-greenDim">$</span> echo &quot;built with
          Next.js + Tailwind — hosted on the phosphor grid&quot;
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-4 text-lg">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target={s.url.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="term-link"
            >
              {s.label}
            </a>
          ))}
        </div>
        <p className="mt-4 text-base text-term-greenFaint">
          © {year} {profile.name}. All rights reserved.{" "}
          <span className="animate-blink">_</span>
        </p>
      </div>
    </footer>
  );
}
