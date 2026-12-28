"use client";
import Image from "next/image";
import { useState } from "react";
import { certificates } from "@/data/certificates";
import Arrow from "./Arrow";

export function Props({ seal = false }: { seal?: boolean }) {
  return (
    <>
      <svg
        aria-hidden
        className="sideArt leftArt"
        viewBox="0 0 120 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {seal ? (
          <>
            <path
              d="M39 68 21 109 42 101 51 115 63 76 79 114 85 98 106 106 82 64"
              fill="#fff"
            />
            <circle cx="60" cy="45" r="38" fill="currentColor" />
            <path d="m42 45 12 12 24-25" stroke="white" strokeWidth="8" />
          </>
        ) : (
          <path
            d="m32 34-26 26 26 26m56-52 26 26-26 26M73 14 47 106"
            strokeWidth="9"
          />
        )}
      </svg>
      <svg
        aria-hidden
        className="sideArt rightArt"
        viewBox="0 0 120 120"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      >
        {seal ? (
          <path d="M49 17Q51 65 96 67Q51 69 49 115Q47 69 4 67Q47 65 49 17M92 5Q94 25 114 27Q94 29 92 48Q90 29 71 27Q90 25 92 5" />
        ) : (
          <>
            <path d="M27 30 107 63 74 73 96 100 80 112 58 83 39 113Z" />
            <path d="M21 15 15 4M42 19 53 6M15 35 2 39" fill="none" />
          </>
        )}
      </svg>
    </>
  );
}

export default function Certificates() {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <section className="quality">
        <Props seal />
        <h2>
          Quality <strong>CERTIFIED</strong>
        </h2>
      </section>
      <section className="certificateTape" aria-label="Certificate previews">
        <div className="deckHead">
          <small>04 / Certificates</small>
          <button
            className="round"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play certificates" : "Pause certificates"}
          >
            {paused ? "▶" : "Ⅱ"}
          </button>
        </div>
        {[certificates, certificates.slice(3)].map((row, index) => (
          <div className="deckWindow" key={index}>
            <div className="deckTrack" data-paused={paused}>
              {[0, 1].map((copy) => (
                <div className="deckSet" key={copy} aria-hidden={!!copy}>
                  {row.map(([id, title, issuer]) => {
                    const src = "/certificates/" + id + ".webp";
                    return (
                      <a
                        href={src}
                        key={id}
                        tabIndex={copy ? -1 : 0}
                        target="_blank"
                        rel="noopener"
                      >
                        <Image
                          src={src}
                          alt=""
                          width={1200}
                          height={850}
                          unoptimized
                        />
                        <strong>
                          {title}
                          <Arrow />
                        </strong>
                        {issuer}
                        <span className="sr-only">
                          {" "}
                          Open certificate in a new tab
                        </span>
                      </a>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
