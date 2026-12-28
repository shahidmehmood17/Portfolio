"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { person } from "@/data/content";
const pages = [
  ["Home", "/#home"],
  ["Work", "/projects"],
  ["About", "/vision"],
];
export default function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (
        e.target instanceof Element &&
        !e.target.closest("#mainNav, .menuToggle")
      )
        setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  const current =
    path === "/vision"
      ? 2
      : path === "/projects" || path.startsWith("/work/")
        ? 1
        : 0;
  return (
    <header data-section={pages[current][0]}>
      <Link className="brand" href="/#home">
        <svg viewBox="0 0 52 28" aria-hidden>
          <path
            fill="currentColor"
            d="M0 26l4-7h12l1-2H6L15 2h17l-4 7H17l-1 2h11l-9 15zm20 0L34 2h7l-2 11L48 2h4l-5 24h-7l2-10-8 10h-4l2-10-6 10z"
          />
        </svg>
        {person.name}
      </Link>
      <button
        ref={button}
        className="menuToggle glass"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mainNav"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="mainNav" className="capsule" aria-label="Main">
        <i
          aria-hidden
          style={{ transform: "translateX(" + current * 100 + "%)" }}
        />
        {pages.map(([name, url], i) => (
          <Link
            key={name}
            onClick={() => setOpen(false)}
            href={url}
            aria-current={i === current ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
