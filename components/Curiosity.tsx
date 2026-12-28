"use client";
import { useRef, useState } from "react";
const questions = [
  [
    "Motion",
    "Can a scroll feel like a camera move?",
    "In Villa Horizon, I let the visitor walk through a house with the scroll wheel. The fun part was making it feel just as natural to walk backwards.",
    "villa-horizon",
  ],
  [
    "Algorithms",
    "Is the cheapest flight worth the wait?",
    "I built SkyRoute to compare price, time and stops on the same trip. Now I can see exactly what those extra hours save me.",
    "skyroute",
  ],
  [
    "Learning",
    "What happens between two lines of math?",
    "In Matrix Solver, I wanted to see every row operation. Watching one fraction change at a time taught me more than seeing the final matrix.",
    "matrix-solver",
  ],
];
export default function Curiosity() {
  const eye = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const [topic, question, copy, slug] = questions[index];
  return (
    <section
      className="curious pad"
      onPointerMove={(e) => {
        const el = eye.current!;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2,
          y = e.clientY - rect.top - rect.height / 2;
        const len = Math.max(Math.hypot(x, y), rect.width * 0.55);
        el.style.setProperty("--look-x", (x / len) * 48 + "%");
        el.style.setProperty("--look-y", (y / len) * 20 + "%");
      }}
      onPointerLeave={() => {
        eye.current?.style.removeProperty("--look-x");
        eye.current?.style.removeProperty("--look-y");
      }}
    >
      <div>
        <small>Curiosity / 0{index + 1} of 03</small>
        <h2>
          Every blink,
          <br />
          <i>a new question.</i>
        </h2>
        <p>
          What excites me about technology is how often a small question turns
          into something I can build.
        </p>
      </div>
      <button
        ref={eye}
        aria-label="Blink for another question"
        onClick={() => setIndex((index + 1) % questions.length)}
      >
        <svg viewBox="0 0 360 240" aria-hidden="true">
          <path
            d="M30 57L10 37M72 30L59 4M320 190l21 19M271 214l10 23"
            stroke="#ffbd73"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <g className="blink" key={index}>
            <path d="M6 120Q180 -86 354 120Q180 326 6 120" fill="#faf9ef" />
            <g className="iris">
              <circle cx="180" cy="120" r="65" fill="#121726" />
              <circle
                cx="180"
                cy="120"
                r="49"
                fill="none"
                stroke="#5273ff"
                strokeWidth="3"
                strokeDasharray="2 6"
              />
              <path
                d="M180 78Q181 118 222 120Q181 122 180 162Q179 122 138 120Q179 118 180 78"
                fill="#fff"
              />
              <circle cx="207" cy="94" r="7" fill="white" />
            </g>
          </g>
        </svg>
        Blink for another question ↻
      </button>
      <div className="answer" aria-live="polite">
        <div key={topic}>
          <small>{topic}</small>
          <h3>{question}</h3>
          <p>{copy}</p>
          <a href={"/work/" + slug}>Explore the project ↗</a>
        </div>
      </div>
    </section>
  );
}
