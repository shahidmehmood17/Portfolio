"use client";
import { useState } from "react";
import Arrow from "@/components/Arrow";
import Image from "next/image";
import { projects } from "@/data/content";
export default function Work({ archive = false }: { archive?: boolean }) {
  const [paused, set] = useState(false);
  const rows = archive
    ? [projects.slice(0, 2), projects.slice(2, 4)]
    : [projects.slice(0, 3), projects.slice(3).reverse()];
  return (
    <section id="work" className={archive ? "archive" : "selected"}>
      <div className="galleryHead">
        {archive ? (
          <h2>
            Featured Projects<em>.</em>
          </h2>
        ) : (
          <>
            <h2 className="micro">02 / Selected work</h2>
            <a href="/projects">
              All projects <Arrow />
            </a>
          </>
        )}
        <button
          className="round"
          onClick={() => set(!paused)}
          aria-label={paused ? "Play projects" : "Pause projects"}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
      </div>
      <div className="gallery">
        {rows.map((row, index) => (
          <div className="deckWindow" key={index}>
            <div className="deckTrack" data-paused={paused}>
              {[0, 1].map((copy) => (
                <div className="deckSet" key={copy} aria-hidden={!!copy}>
                  {row.map((p) => (
                    <article key={p.slug}>
                      <a tabIndex={copy ? -1 : 0} href={"/work/" + p.slug}>
                        <div className="tile">
                          <Image
                            fill
                            sizes={
                              archive
                                ? "(max-width:700px) 88vw,50vw"
                                : "(max-width:700px) 88vw,(max-width:959px) 44vw,35vw"
                            }
                            src={p.cover ?? "/images/" + p.slug + ".webp"}
                            alt=""
                            style={{
                              viewTransitionName: copy ? undefined : p.slug,
                            }}
                          />
                        </div>
                        <div className="tileTitle">
                          <h3>{p.name}</h3>
                          <span aria-hidden>
                            <Arrow />
                          </span>
                        </div>
                        <>
                          <small>
                            0{projects.indexOf(p) + 1} / {p.category}
                            {!p.status
                              ? " · Concept"
                              : p.status === "Interface demo"
                                ? " · Demo"
                                : ""}
                          </small>
                          {archive && <p>{p.summary}</p>}
                        </>
                      </a>
                    </article>
                  ))}
                  {!archive && (
                    <a
                      className="slideLink"
                      tabIndex={copy ? -1 : 0}
                      href="#presentations"
                    >
                      <div className="tile">
                        <Image
                          src={
                            index
                              ? "/slides/vr-4.webp"
                              : "/slides/hubble-3.webp"
                          }
                          alt=""
                          fill
                          sizes="(max-width:700px) 90vw,36vw"
                        />
                      </div>
                      <div className="tileTitle">
                        {index ? "Virtual Reality" : "Hubble Space Telescope"}
                        <Arrow />
                      </div>
                      <small>Presentation</small>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
