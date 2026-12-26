"use client";
import Arrow from "@/components/Arrow";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { sections, person } from "@/data/content";
import gsap from "gsap";
function destination(s: string) {
  return s === "Journey"
    ? "/vision"
    : s === "Projects"
      ? "/" + s.toLowerCase()
      : "/#" + s.toLowerCase();
}
export default function Navigation() {
  const path = usePathname(),
    nav = useRef<HTMLElement>(null),
    button = useRef<HTMLButtonElement>(null);
  const [open, set] = useState(false),
    [light, setLight] = useState(false),
    [current, activate] = useState(0),
    [focus, select] = useState<number | null>(null);
  useEffect(() => {
    const update = () => {
      const work = document
        .querySelector(
          path === "/vision"
            ? ".college"
            : path.startsWith("/work/")
              ? ".banner"
              : "#work",
        )
        ?.getBoundingClientRect();
      setLight(!!work && (work.top > 70 || work.bottom < 70));
      activate(
        path === "/"
          ? window.scrollY <= 1
            ? 0
            : Math.max(
                0,
                sections.findLastIndex(
                  (s) =>
                    (document
                      .getElementById(s.toLowerCase())
                      ?.getBoundingClientRect().top ?? Infinity) <
                    innerHeight * 0.55,
                ),
              )
          : path === "/book"
            ? sections.indexOf("Book")
            : path === "/vision"
              ? 7
              : 6,
      );
    };
    const outside = (e: Event) => {
      if (!nav.current?.contains(e.target as Node)) set(false);
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("pointerdown", outside);
    };
  }, [path]);
  useEffect(() => {
    if (open && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const ctx = gsap.context(() => {
        gsap.from(".items a", {
          opacity: 0,
          y: 18,
          stagger: 0.04,
          duration: 0.36,
        });
      }, nav);
      return () => ctx.revert();
    }
  }, [open]);
  return (
    <header data-light={light} data-section={sections[current]}>
      <div className="meter" />
      <Link className="brand" href="/#home">
        <svg viewBox="0 0 52 28" aria-hidden>
          <path
            fill="currentColor"
            d="M0 26l4-7h12l1-2H6L15 2h17l-4 7H17l-1 2h11l-9 15zm20 0L34 2h7l-2 11L48 2h4l-5 24h-7l2-10-8 10h-4l2-10-6 10z"
          />
        </svg>
        {person.name}
      </Link>
      <nav
        ref={nav}
        className={"glass " + (open ? "open" : "")}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) set(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            set(false);
            button.current?.focus();
          }
        }}
      >
        <button
          aria-expanded={open}
          aria-controls="items"
          ref={button}
          onClick={() => {
            select(null);
            set(!open);
          }}
        >
          <span key={current}>
            <i />
            {sections[current]}
          </span>
          {open ? "Close" : "Menu"}
          <b className="bars" />
        </button>
        <div
          data-lenis-prevent
          id="items"
          className="items"
          inert={!open}
          onMouseLeave={() => select(null)}
        >
          <div
            className="lens"
            style={{
              transform: "translateY(" + 100 * (focus ?? current) + "%)",
            }}
          />
          {sections.map((s, i) => (
            <Link
              key={s}
              aria-current={current === i ? "location" : undefined}
              onMouseEnter={() => select(i)}
              onFocus={() => select(i)}
              href={destination(s)}
              onClick={() => set(false)}
            >
              <small>0{i + 1}</small>
              {s}
              <span>
                <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </nav>
      <noscript>
        <style>{"header nav{display:none}"}</style>
        <div className="plain">
          {sections.map((s) => (
            <a key={s} href={destination(s)}>
              {s}{" "}
            </a>
          ))}
        </div>
      </noscript>
    </header>
  );
}
