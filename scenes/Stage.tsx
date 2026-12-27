"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState, useRef, Component, ReactNode } from "react";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
class Boundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? null : this.props.children;
  }
}
let supported: boolean | undefined;
function supportsGL() {
  if (supported === undefined) {
    const probe = document.createElement("canvas").getContext("webgl2");
    supported = !!probe;
    probe?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return supported;
}
export default function Stage({
  book = false,
  cover,
  ratio = 2 / 3,
}: {
  book?: boolean;
  cover?: string;
  ratio?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, set] = useState(false),
    [reveal, toggle] = useState(false),
    [paused, pause] = useState(false),
    [ready, show] = useState(false);
  useEffect(() => {
    const el = host.current!,
      query = matchMedia(
        book
          ? "(min-width: 701px) and (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)"
          : "(prefers-reduced-motion: no-preference)",
      );
    if (typeof WebGL2RenderingContext === "undefined") return;
    let onscreen = false;
    function check() {
      const active = onscreen && query.matches && supportsGL();
      set(active);
      if (!active) show(false);
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        onscreen = e.isIntersecting;
        if (book && onscreen) obs.disconnect();
        check();
      },
      { rootMargin: book ? "600px 0px" : "0px" },
    );
    obs.observe(el);
    query.addEventListener("change", check);

    return () => {
      obs.disconnect();
      query.removeEventListener("change", check);
    };
  }, [book]);
  return (
    <>
      <div
        ref={host}
        className={"stage " + (ready ? "live" : "")}
        aria-hidden="true"
      >
        <div className="poster">
          {book ? (
            <div className="mock" style={{ aspectRatio: ratio }}>
              {cover && <Image src={cover} alt="" fill unoptimized />}
            </div>
          ) : (
            <Image
              src="/images/duality.webp"
              alt=""
              fill
              priority
              unoptimized
            />
          )}
        </div>
        {visible && (
          <Boundary>
            <Scene
              ratio={ratio}
              book={book}
              cover={cover}
              paused={paused}
              reveal={reveal}
              show={show}
            />
          </Boundary>
        )}
      </div>
      {book ? (
        !cover && <span className="placeholder micro">Cover pending</span>
      ) : (
        <div className="caption micro">
          <span>Fig. 01</span> <b />{" "}
          {ready ? (
            <button
              className="revealToggle"
              aria-pressed={reveal}
              onClick={() => {
                pause(false);
                toggle(!reveal);
              }}
            >
              {reveal ? "Restore robot" : "Reveal face"}
            </button>
          ) : (
            "Identity"
          )}
          {ready && (
            <button
              className="round magnet"
              aria-label={paused ? "Play portrait" : "Pause portrait"}
              onClick={() => pause(!paused)}
            >
              {paused ? "▶" : <i />}
            </button>
          )}
        </div>
      )}
    </>
  );
}
