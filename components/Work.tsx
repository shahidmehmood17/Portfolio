import Arrow from "@/components/Arrow";
import Image from "next/image";
import { projects } from "@/data/content";
export default function Work({ archive = false }: { archive?: boolean }) {
  return (
    <section id="work" className={archive ? "archive" : "selected"}>
      <div className="galleryHead">
        {archive ? (
          <h1>Projects</h1>
        ) : (
          <>
            <h2 className="micro">02 / Selected work</h2>
            <a href="/projects">
              All projects <Arrow />
            </a>
          </>
        )}
      </div>
      <div className="gallery">
        {(archive
          ? [projects]
          : [projects.slice(0, 3), projects.slice(3).reverse()]
        ).map((row, index) => (
          <div className="workRow" key={index}>
            {row.map((p, i) => (
              <article key={p.slug}>
                <a href={"/work/" + p.slug}>
                  <div className="tile">
                    <Image
                      fill
                      sizes="(max-width:620px) 90vw,(max-width:959px) 44vw,32vw"
                      src={p.cover ?? "/images/" + p.slug + ".webp"}
                      alt=""
                      style={{ viewTransitionName: p.slug }}
                    />
                  </div>
                  <div className="tileTitle">
                    <h3>{p.name}</h3>
                    <span aria-hidden>
                      <Arrow />
                    </span>
                  </div>
                  {archive && (
                    <>
                      <small>
                        0{i + 1} / {p.category}
                        {!p.status && " · Concept"}
                      </small>
                      <p>{p.summary}</p>
                    </>
                  )}
                </a>
              </article>
            ))}
          </div>
        ))}
      </div>
      {archive && (
        <footer>
          <a href="/#work">← Portfolio</a>
          <a href="/vision">
            My journey <Arrow />
          </a>
        </footer>
      )}
    </section>
  );
}
