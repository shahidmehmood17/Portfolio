"use client";
import { useEffect, useRef, useState } from "react";
import land from "@/data/land.json";

// Equal-spaced land samples derived from Natural Earth via world-atlas 2.0.2.
const rad = Math.PI / 180;
const dots: number[][] = [];
for (let i = 0; i < land.length; i += 2) {
  const lon = land[i] * rad,
    lat = land[i + 1] * rad;
  dots.push([
    Math.sin(lon) * Math.cos(lat),
    -Math.sin(lat),
    Math.cos(lon) * Math.cos(lat),
  ]);
}

const initial = "Hello World";
export default function HelloWorld() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [message, setMessage] = useState(initial);
  const [paused, setPaused] = useState(false);
  const burst = useRef(-10);
  const time = useRef(0);
  const output = useRef(initial);
  const pending = useRef<number | undefined>(undefined);
  const editing = useRef(false);
  const phase = useRef(0);
  function launch(value: string, typing = false) {
    window.clearTimeout(pending.current);
    editing.current = typing;
    if (typing) {
      output.current = value;
      phase.current = time.current;
      burst.current = -10;
      pending.current = window.setTimeout(() => launch(value), 450);
      if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
        canvas.current?.dispatchEvent(new Event("paint"));
      return;
    }
    phase.current = time.current;
    output.current = value;
    burst.current = time.current;
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
      canvas.current?.dispatchEvent(new Event("paint"));
  }
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      visible = false;
    let backdrop: HTMLCanvasElement | undefined;
    function draw(now: number) {
      if (!ctx) return;
      const moving = !paused && !reduced.matches;
      if (moving && last) time.current += Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = time.current,
        age = moving ? t - burst.current : 10;
      const scale = el.width / 600;
      ctx.setTransform(scale, 0, 0, scale, el.width / 2, el.height / 2);
      ctx.clearRect(-300, -300, 600, 600);
      const chars = Array.from(output.current);
      const radius = 180;
      function orbit(front: boolean) {
        if (!ctx) return;
        ctx.save();
        ctx.rotate(-0.24);
        ctx.font =
          "800 " + Math.min(61, 720 / chars.length) + "px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const split = Math.sin(Math.PI * Math.min(1, age / 1.5));
        for (let i = 0; i < chars.length; i++) {
          const a =
            (i - (chars.length - 1) / 2) * Math.min(0.17, 2.1 / chars.length) +
            (editing.current
              ? 0
              : Math.max(0, t - phase.current - (burst.current < 0 ? 0 : 1.5)) *
                0.49) +
            Math.PI * 2 * Math.min(1, age / 1.5);
          const z = Math.cos(a);
          if (z >= 0 !== front) continue;
          const direction = i * 2.4;
          ctx.save();
          ctx.translate(
            244 * Math.sin(a) + Math.cos(direction) * split * 145,
            54 * z +
              Math.sin(direction) * split * 210 +
              (age < 1.5
                ? -24 *
                  Math.abs(Math.sin(age * Math.PI * 2)) *
                  Math.max(0, 1 - age / 1.5)
                : 0),
          );
          ctx.rotate(split * direction * 0.45);
          ctx.scale(0.45 + 0.55 * Math.abs(z), 0.84 + 0.16 * z);
          ctx.fillStyle = front ? "#fff" : "#809bff";
          ctx.shadowColor = "#00154b";
          ctx.shadowBlur = 10 * scale;
          ctx.fillText(chars[i], 0, 0);
          ctx.restore();
        }
        ctx.restore();
      }
      orbit(false);
      if (!backdrop) {
        backdrop = document.createElement("canvas");
        backdrop.width = backdrop.height = el.width;
        const bg = backdrop.getContext("2d")!;
        bg.setTransform(scale, 0, 0, scale, el.width / 2, el.height / 2);
        const ocean = bg.createRadialGradient(-84, -106, 8, 0, 0, 188);
        ocean.addColorStop(0, "#4389ff");
        ocean.addColorStop(0.6, "#1644cd");
        ocean.addColorStop(0.95, "#071a65");
        ocean.addColorStop(1, "#578eff");
        bg.fillStyle = ocean;
        bg.shadowBlur = 42 * scale;
        bg.shadowColor = "#235bff99";
        bg.beginPath();
        bg.arc(0, 0, radius, 0, Math.PI * 2);
        bg.fill();
        bg.shadowBlur = 0;
      }
      ctx.drawImage(backdrop, -300, -300, 600, 600);
      ctx.strokeStyle = "#d9eeff38";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      for (let i = -6; i <= 5; i++) {
        const angle = (i * Math.PI) / 12;
        const y = radius * Math.sin(angle),
          w = radius * Math.cos(angle);
        ctx.moveTo(-w, y);
        ctx.lineTo(w, y);
        const x = radius * Math.sin(angle + ((t * 0.21) % (Math.PI / 12)));
        ctx.moveTo(0, -radius);
        ctx.ellipse(
          0,
          0,
          Math.abs(x),
          radius,
          0,
          -Math.PI / 2,
          Math.PI / 2,
          x < 0,
        );
      }
      ctx.stroke();
      const c = Math.cos(t * 0.21 - 0.55),
        s = Math.sin(t * 0.21 - 0.55);
      ctx.fillStyle = "#bdeaff";
      ctx.beginPath();
      for (const [x, y, z] of dots) {
        const depth = z * c - x * s;
        if (depth <= 0) continue;
        const px = (x * c + z * s) * radius,
          py = y * radius,
          r = 0.65 + depth * 1.65;
        ctx.moveTo(px + r, py);
        ctx.arc(px, py, r, 0, Math.PI * 2);
      }
      ctx.fill();
      orbit(true);
      if (visible && moving) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      last = 0;
      draw(performance.now());
    }
    const resize = new ResizeObserver(() => {
      if (
        el.width ===
        Math.round(el.clientWidth * Math.min(devicePixelRatio, 1.5))
      )
        return;
      backdrop = undefined;
      el.width = el.height = Math.round(
        el.clientWidth * Math.min(devicePixelRatio, 1.5),
      );
      refresh();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(el);
    resize.observe(el);
    reduced.addEventListener("change", refresh);
    el.addEventListener("paint", refresh);
    return () => {
      window.clearTimeout(pending.current);
      editing.current = false;
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", refresh);
      el.removeEventListener("paint", refresh);
    };
  }, [paused]);
  return (
    <section className="helloLab" aria-label="Interactive C++ greeting">
      <div>
        <small>01 / Interactive experiment</small>
        <h2>
          Hello, world<em>.</em>
        </h2>
        <div className="editor">
          <div className="fileBar">
            <span>main.cpp</span>
            <button
              type="button"
              onClick={() => {
                setMessage(initial);
                launch(initial);
              }}
            >
              Reset ↺
            </button>
          </div>
          <code
            onClick={(e) => {
              if (!(e.target instanceof HTMLInputElement)) launch(message);
            }}
          >
            <span>
              #include <b>&lt;iostream&gt;</b>
            </span>
            <span>
              <i>int</i> main() {"{"}
            </span>
            <span>
              {" "}
              std::cout &lt;&lt;
              <br className="codeBreak" /> &quot;
              <input
                aria-label="Greeting"
                autoCapitalize="off"
                autoCorrect="off"
                enterKeyHint="done"
                value={message}
                maxLength={18}
                spellCheck={false}
                style={{ width: Math.max(message.length, 4) + "ch" }}
                onChange={(e) => {
                  const value = e.target.value.replace(/["\\]/g, "");
                  setMessage(value);
                  launch(value, true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                    launch(message);
                    e.currentTarget.blur();
                  }
                }}
              />
              &quot;{";"}
            </span>
            <span>
              {" "}
              <i>return</i> 0;
            </span>
            <span>{"}"}</span>
          </code>
          <div className="fileBar">
            <span>Edit the greeting</span>
            <button onClick={() => launch(message)}>▶ Replay</button>
          </div>
        </div>
      </div>
      <div className="planet">
        <canvas ref={canvas} aria-hidden="true" />
        <output>{message}</output>
        <button
          className="round"
          aria-label={paused ? "Rotate globe" : "Pause globe"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
      </div>
    </section>
  );
}
