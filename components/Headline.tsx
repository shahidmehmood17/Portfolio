"use client";
import { useEffect, useState, useRef } from "react";

const phrases = [
  "Beyond the Ordinary",
  "Meet The Legendary",
  "Against The Clock",
  "Code In Motion",
  "Stories In Pixels",
  "Ideas Into Reality",
  "Break The Mold",
  "Design With Soul",
];

export default function Headline() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [text, setText] = useState(phrases[0]);
  const [paused, setPaused] = useState(false);
  const hold = useRef(false);
  const resume = useRef<() => void>(() => {});
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let index = 0,
      length = phrases[0].length,
      deleting = true,
      visible = false,
      timer: number;
    const tick = () => {
      if (hold.current) return;
      const phrase = phrases[index];
      length += deleting ? -1 : 1;
      setText(phrase.slice(0, length));
      let delay = deleting ? 37 : 78;
      if (!length) {
        index = (index + 1) % phrases.length;
        deleting = false;
        delay = 180;
      } else if (length === phrase.length) {
        deleting = true;
        delay = 5600;
      }
      timer = window.setTimeout(tick, delay);
    };
    function sync() {
      clearTimeout(timer);
      if (media.matches) {
        setText(phrases[0]);
        index = 0;
        length = phrases[0].length;
        deleting = true;
      } else if (visible && !document.hidden && !hold.current)
        timer = window.setTimeout(
          tick,
          length === phrases[index].length ? 5800 : 100,
        );
    }
    resume.current = sync;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(heading.current!);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  const words = text.split(" ");
  const complete = phrases.includes(text);
  return (
    <>
      <h1
        ref={heading}
        aria-label="Beyond the Ordinary."
        className="typeTitle"
        data-paused={paused}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            aria-hidden="true"
            data-long={words[0] === "Meet" && i === 2}
            className={i === words.length - 1 && !complete ? "typing" : ""}
          >
            {words[i]}
            {i === 2 && complete && <em>.</em>}
          </span>
        ))}
      </h1>
      <button
        className="typePause"
        onClick={() => {
          hold.current = !paused;
          setPaused(!paused);
          resume.current();
        }}
        aria-label={paused ? "Resume typing" : "Pause typing"}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </>
  );
}
