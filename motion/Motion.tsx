"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Effects = dynamic(() => import("./Effects"), { ssr: false });

export default function Motion() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = matchMedia("(min-width:701px)");
    const about = document.querySelector("#about");
    // The phone portrait is static. Defer scroll effects until the intro approaches.
    let reached = false;
    function sync() {
      setEnabled(
        preference.matches &&
          (desktop.matches ||
            !about ||
            reached ||
            !!location.hash ||
            window.scrollY > 0),
      );
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          reached = true;
          observer.disconnect();
          sync();
        }
      },
      { rootMargin: "0px 0px -4px" },
    );
    if (about) observer.observe(about);
    window.addEventListener("scroll", sync, { once: true, passive: true });
    sync();
    preference.addEventListener("change", sync);
    desktop.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", sync);
      preference.removeEventListener("change", sync);
      desktop.removeEventListener("change", sync);
    };
  }, []);
  return enabled ? <Effects /> : null;
}
