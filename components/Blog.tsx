import { posts } from "@/data/portfolio";
import Section from "./Section";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

export default function Blog() {
  return (
    <Section id="blog" command="tail -n 3 ~/blog/feed.log">
      <div className="term-border overflow-hidden rounded-md bg-term-panel/40">
        <ul className="divide-y divide-term-green/15">
          {posts.map((post) => (
            <li key={post.slug}>
              <a
                href={`#blog`}
                className="group flex flex-col gap-2 p-5 transition-all hover:bg-term-green/5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:p-6"
              >
                <div className="flex-1">
                  <h3 className="text-2xl text-term-green text-glow group-hover:text-term-greenBright">
                    {post.title}
                  </h3>
                  <p className="mt-1 text-lg text-term-text/80">
                    {post.excerpt}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <li key={tag} className="text-base text-term-cyan">
                        #{tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="shrink-0 text-left text-base text-term-muted sm:text-right">
                  <div>{formatDate(post.date)}</div>
                  <div>{post.readingTime} read</div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-lg text-term-muted">
        <span className="text-term-greenDim">$</span> more posts coming soon —
        subscribe via the contact form.
      </p>
    </Section>
  );
}
