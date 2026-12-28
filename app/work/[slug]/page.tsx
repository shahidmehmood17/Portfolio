import { pageMetadata } from "@/data/metadata";
import Motion from "@/motion/Motion";
import { projects } from "@/data/content";
import { notFound } from "next/navigation";
import Image from "next/image";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  return pageMetadata(
    "/work/" + slug,
    p.name + " — " + p.category,
    p.summary + " " + p.question,
  );
}
export default async function Case({ params }: Props) {
  const { slug } = await params,
    i = projects.findIndex((p) => p.slug === slug),
    p = projects[i];
  if (!p) notFound();
  const prev = projects[(i + projects.length - 1) % projects.length],
    next = projects[(i + 1) % projects.length];
  return (
    <div className="case">
      <div className="banner">
        <Image
          src={p.cover ?? "/images/" + slug + ".webp"}
          alt=""
          fill
          preload
          sizes="(orientation: portrait) 178vh, 100vw"
          style={{ viewTransitionName: slug }}
        />
        <div>
          <small>
            0{i + 1} / {p.category} · {p.status || "Concept brief"}
          </small>
          <h1>{p.name}</h1>
          <p>{p.summary}</p>
        </div>
      </div>
      <div className="chapter">
        {p.status && (
          <Image
            src={p.cover ?? "/images/" + slug + ".webp"}
            alt={p.name + " web interface"}
            width={1200}
            height={675}
            className="projectScreen"
            sizes="85vw"
          />
        )}
        <small>Project overview</small>
        <h2 data-reveal>{p.problem}</h2>
        <p>{p.overview ?? p.summary}</p>
        {[
          ["Problem and objective", p.challenge],
          ...(p.contribution ? [["My contribution", p.contribution]] : []),
          [p.status ? "Development process" : "Proposed approach", p.approach],
          [p.status ? "Outcome" : "Proposed solution", p.solution],
          ...(p.stack ? [["Technologies used", p.stack]] : []),
          p.lessons
            ? ["Lessons learned", p.lessons]
            : ["Question to test", p.question],
        ].map(([title, copy]) => (
          <div className="rule" key={title}>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        ))}
        {p.screens?.map((img) => (
          <figure key={img.src}>
            <Image
              className="projectScreen"
              {...img}
              alt={img.alt}
              width={1200}
              height={675}
              sizes="85vw"
            />
            <figcaption>{img.alt}</figcaption>
          </figure>
        ))}
        <div className="sources">
          {p.repos?.map(([label, repo]) => (
            <a
              key={repo}
              className="action glass"
              href={"https://github.com/shahidmehmood17/" + repo}
            >
              GitHub · {label}
            </a>
          ))}
          {p.live && (
            <a className="action glass" href={p.live}>
              Live demo
            </a>
          )}
        </div>
        <footer>
          <a href={"/work/" + prev.slug}>← {prev.name}</a>
          <a href="/projects">All work</a>
          <a href={"/work/" + next.slug}>{next.name} →</a>
        </footer>
      </div>
      <Motion />
    </div>
  );
}
