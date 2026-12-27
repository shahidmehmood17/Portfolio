"use client";
import { useState } from "react";
import Arrow from "@/components/Arrow";
import Image from "next/image";
import { projects } from "@/data/content";
export default function Work({ archive = false }: { archive?: boolean }) {
  const [paused, set] = useState(false);
  return (
    <section id="work" className={archive ? "archive" : "selected"}>
      <div className="galleryHead">
        {archive ? (
          <h2>Projects</h2>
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
        {[projects.slice(0, 3), projects.slice(3).reverse()].map(
          (row, index) => (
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
                              sizes="(max-width:620px) 90vw,(max-width:959px) 44vw,32vw"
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
                          {archive && (
                            <>
                              <small>
                                0{projects.indexOf(p) + 1} / {p.category}
                                {!p.status && " · Concept"}
                              </small>
                              <p>{p.summary}</p>
                            </>
                          )}
                        </a>
                      </article>
                    ))}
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
                  </div>
                ))}
              </div>
            </div>
          ),
        )}
      </div>
    </section>
  );
}
