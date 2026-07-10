import { profile } from "@/data/portfolio";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" command="cat about.txt">
      <div className="term-border rounded-md bg-term-panel/40 p-5 sm:p-6">
        <div className="space-y-4 text-xl text-term-text/90 sm:text-2xl">
          {profile.bio.map((line, i) => (
            <p key={i}>
              <span className="text-term-greenDim">{">"} </span>
              {line}
            </p>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 text-lg sm:grid-cols-3">
          {[
            ["3+", "years exp"],
            ["AWS", "SAA certified"],
            ["18+", "repos shipped"],
          ].map(([n, label]) => (
            <div
              key={label}
              className="term-border rounded bg-term-green/5 p-3 text-center"
            >
              <div className="font-pixel text-base text-term-green text-glow sm:text-lg">
                {n}
              </div>
              <div className="mt-2 text-term-muted">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
