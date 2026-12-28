"use client";
import Image from "next/image";
import { useRef, useState } from "react";
const decks = [
  ["hubble", "Hubble Space Telescope"],
  ["social", "Social Media Report"],
  ["technology", "Technology"],
  ["computers", "Computer Knowledge"],
  ["inheritance", "The Concept of Inheritance"],
  ["cybersecurity", "AI in Cybersecurity"],
  ["company", "Tech Company"],
  ["vr", "Virtual Reality"],
];
const words = ["feels.", "inspires.", "connects.", "moves."];
function Prop({ kind }: { kind: number }) {
  return (
    <svg className="designProp" viewBox="-100 -100 200 200" aria-hidden="true">
      {kind === 0 &&
        Array.from({ length: 12 }, (_, i) => (
          <ellipse
            key={i}
            rx="21"
            ry="52"
            cy="-42"
            transform={"rotate(" + 30 * i + ")"}
          />
        ))}
      {kind === 1 && (
        <path d="M0 -98 Q10 -10 98 0 Q10 10 0 98 Q-10 10 -98 0 Q-10 -10 0 -98" />
      )}
      {kind === 2 &&
        Array.from({ length: 13 }, (_, i) => (
          <ellipse
            key={i}
            rx="85"
            ry="38"
            transform={"rotate(" + 14 * i + ")"}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
        ))}
      {kind === 3 && (
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="20"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M-75 58L-24 -56L12 54L72 -65M25 -45L72 -65L83 -12" />
        </g>
      )}
    </svg>
  );
}
export function Design({ playground = false }: { playground?: boolean }) {
  const labels = playground
    ? ["My Playground", "build.", "design.", "create.", "animate."]
    : words;
  return (
    <section
      className={playground ? "designStory playground" : "designStory"}
      id="design"
      aria-label={playground ? "My Playground" : "Design"}
    >
      <div className="designFrame">
        {playground ? (
          <h1 aria-label="Welcome to My Playground">
            <span>Welcome to</span>
            <span>Where I</span>
          </h1>
        ) : (
          <h2>Design that</h2>
        )}
        <div className="designWords">
          {labels.map((word, i) => (
            <div className="designWord" key={word}>
              <Prop kind={i % 4} />
              <strong aria-hidden="true">
                {Array.from(word).map((c, j) => (
                  <span aria-hidden="true" key={j}>
                    {c === " " ? "\u00a0" : c}
                  </span>
                ))}
              </strong>
              <Prop kind={(i + 2) % 4} />
            </div>
          ))}
        </div>
        <p className="sr-only">
          {labels
            .map((word, i) =>
              playground ? (i ? "Where I " + word : "") : "Design that " + word,
            )
            .join(" ")}
        </p>
        <div className="designSteps" aria-hidden="true">
          {labels.map((w) => (
            <i key={w} />
          ))}
        </div>
      </div>
    </section>
  );
}
export default function Showcase({ work = false }: { work?: boolean }) {
  const [paused, pause] = useState(false),
    [selected, select] = useState(0),
    [slide, setSlide] = useState(1),
    [open, show] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [key, title] = decks[selected],
    count = key === "inheritance" ? 2 : 5;
  function step(dir: number) {
    setSlide((s) => ((s - 1 + dir + count) % count) + 1);
  }
  return (
    <>
      {!work && <Design />}
      <section id="presentations" aria-label="Presentations">
        <div className="deckHead">
          <h2>
            Presentation Design<em>.</em>
          </h2>
          <button
            type="button"
            className="round"
            onClick={() => pause(!paused)}
            aria-label={paused ? "Play presentations" : "Pause presentations"}
          >
            {paused ? "▶" : "Ⅱ"}
          </button>
        </div>
        {[0, 4].map((start) => (
          <div key={start} className="deckWindow">
            <div className="deckTrack" data-paused={paused || open}>
              {[0, 1].map((copy) => (
                <div key={copy} className="deckSet" aria-hidden={copy === 1}>
                  {decks.slice(start, start + 4).map(([id, label], i) => (
                    <button
                      key={id}
                      aria-haspopup="dialog"
                      aria-label={"Preview " + label}
                      tabIndex={copy ? -1 : 0}
                      onClick={() => {
                        select(i + start);
                        setSlide(1);
                        show(true);
                        dialog.current?.showModal();
                      }}
                    >
                      <Image
                        src={"/slides/" + id + "-thumb.webp"}
                        width={1280}
                        height={720}
                        alt=""
                        unoptimized
                      />
                      <span>
                        {label} <i aria-hidden>↗</i>
                      </span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
        <dialog
          ref={dialog}
          data-lenis-prevent
          aria-label={title}
          onCancel={() => show(false)}
          onClose={() => show(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <div className="deckBar">
            <strong>{title}</strong>
            <button
              aria-label="Close preview"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </div>
          {open && (
            <Image
              src={"/slides/" + key + "-" + slide + ".webp"}
              loading="eager"
              alt={title + " slide " + slide + " of " + count}
              width={1280}
              height={720}
              unoptimized
            />
          )}
          <div className="deckBar">
            <button aria-label="Previous slide" onClick={() => step(-1)}>
              ←
            </button>
            <span className="micro" aria-live="polite">
              Preview {slide} / {count}
            </span>
            <button aria-label="Next slide" onClick={() => step(1)}>
              →
            </button>
          </div>
        </dialog>
      </section>
    </>
  );
}
