import Arrow from "@/components/Arrow";
import { book, person } from "@/data/content";
import sharp from "sharp";
import { existsSync } from "node:fs";

import Stage from "@/scenes/Stage";
export default async function Book({ full = false }: { full?: boolean }) {
  const Tag = full ? "h1" : "h2",
    path = "/images/books/fictional-life.webp";
  const cover = existsSync("public" + path) ? path : undefined;
  const meta = cover ? await sharp("public" + cover).metadata() : undefined;
  const ratio = meta ? meta.width / meta.height : 2 / 3;
  return (
    <section id="book" className="pair pad">
      <Stage book cover={cover} ratio={ratio} />
      <div>
        <small>
          {full ? "Manuscript" : "03 / Book"} · {book.status}
        </small>
        <Tag data-reveal>{book.title}</Tag>
        <h3>{book.subtitle}</h3>
        <p>By {person.name}</p>
        <blockquote>{book.tagline}</blockquote>
        <small>Preliminary synopsis</small>
        <p>{book.synopsis}</p>
        <a className="action glass magnet" href={full ? "/#book" : "/book"}>
          {full ? "Back to portfolio" : "Explore the book"} <Arrow />
        </a>
      </div>
    </section>
  );
}
