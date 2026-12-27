"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { person } from "@/data/content";
const pages = [
  ["Home", "/#home"],
  ["Work", "/projects"],
  ["About", "/vision"],
];
export default function Navigation() {
  const path = usePathname();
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
      <nav className="capsule" aria-label="Main">
        <i
          aria-hidden
          style={{ transform: "translateX(" + current * 100 + "%)" }}
        />
        {pages.map(([name, url], i) => (
          <Link
            key={name}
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
