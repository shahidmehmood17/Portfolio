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
  cover,
  ratio = 2 / 3,
}: {
  cover?: string;
  ratio?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, set] = useState(false),
    [ready, show] = useState(false);
  useEffect(() => {
    const el = host.current!,
      query = matchMedia(
        "(min-width: 701px) and (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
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
        if (onscreen) obs.disconnect();
        check();
      },
      { rootMargin: "320px 0px" },
    );
    obs.observe(el);
    query.addEventListener("change", check);

    return () => {
      obs.disconnect();
      query.removeEventListener("change", check);
    };
  }, []);
  return (
    <>
      <div
        ref={host}
        className={"stage " + (ready ? "live" : "")}
        role="img"
        aria-label="Fictional Life by Shahid Mehmood. A white goat rises against red lettering and a dark mountain landscape."
      >
        <div className="poster">
          <div className="mock" style={{ aspectRatio: ratio }}>
            {cover && <Image src={cover} alt="" fill unoptimized />}
          </div>
        </div>
        {visible && (
          <Boundary>
            <Scene
              ratio={ratio}

              cover={cover}

              show={show}
            />
          </Boundary>
        )}
      </div>
    </>
  );
}
