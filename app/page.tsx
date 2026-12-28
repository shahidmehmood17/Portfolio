import Certificates, { Props } from "@/components/Certificates";
import { pageMetadata } from "@/data/metadata";
import Headline from "@/components/Headline";
import Arrow from "@/components/Arrow";
import Motion from "@/motion/Motion";
import { person, skills } from "@/data/content";

import Book from "@/components/Book";
import Showcase from "@/components/Showcase";
import Work from "@/components/Work";
import Image from "next/image";
export const metadata = pageMetadata(
  "/",
  "Shahid Mehmood — Creative Developer & Visual Designer",
  "Explore Shahid Mehmood’s interactive websites, visual presentations and fiction, from a scroll-controlled villa tour to Fictional Life.",
);
function Words({ children }: { children: string }) {
  return children.split(" ").map((word, i) => <span key={i}>{word} </span>);
}
export default function Home() {
  return (
    <>
      <section id="home">
        <div className="profileHero">
          <div className="profileLayers">
            <picture>
              <source
                media="(max-width:700px), (max-width:950px) and (max-height:500px)"
                srcSet="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
              />
              <Image
                src="/images/shahid-blue.webp"
                loading="eager"
                alt={person.name}
                fetchPriority="high"
                unoptimized
                width={1122}
                height={1402}
                draggable={false}
              />
            </picture>
            <span className="temple" aria-hidden="true" />
          </div>
        </div>
        <div className="intro">
          <Headline />
          <div className="byline">
            <strong>
              {person.name}
              <em>.</em>
            </strong>
            <p>Creative Developer &amp; Visual Designer.</p>
            <a className="action primary" href="/projects">
              Explore My Work <Arrow />
            </a>
          </div>
        </div>
        <a className="explore micro" href="#about">
          <span className="round magnet">↓</span>Scroll to explore
        </a>
      </section>
      <section id="about" className="pair pad">
        <div className="portrait">
          {person.portrait ? (
            <Image src={person.portrait} alt={person.name} fill unoptimized />
          ) : (
            <div aria-label="Portrait placeholder" role="img">
              SM
            </div>
          )}
        </div>
        <div>
          <small>01 / About</small>
          <h2 data-reveal>
            Hi, I’m Shahid<em>.</em>
          </h2>
          <p className="lead">
            <Words>
              A student of computer science and passionated about Modern
              Technology and Developing Tools of New.
            </Words>
          </p>
          <p>
            <Words>
              Customer service taught me to listen for the question behind a
              request. A year in digital marketing taught me how to hold
              someone’s attention. I bring both lessons to my work, whether I’m
              explaining a calculation or guiding someone through a virtual
              house.
            </Words>
          </p>
          <div className="rule">{person.education}</div>
          {person.experience}
          <a className="action glass journeyLink" href="/vision">
            My journey <Arrow />
          </a>
        </div>
      </section>
      <section className="manifesto" aria-label="Design philosophy">
        <div className="quoteStage">
          <Props />
          <blockquote>
            <span>I built</span> <span>what I wish</span> <span>existed.</span>
          </blockquote>
        </div>
      </section>
      <Work />
      <Showcase />
      <section
        className="cogito"
        aria-label="A reflection before Fictional Life"
      >
        <div>
          <svg
            aria-hidden
            className="thoughtArt"
            viewBox="0 0 160 160"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            {[0, 60, 120].map((r) => (
              <ellipse
                key={r}
                transform={"rotate(" + r + " 80 80)"}
                cx="80"
                cy="80"
                rx="74"
                ry="28"
              />
            ))}
            <circle cx="80" cy="80" r="10" fill="currentColor" />
            <circle cx="154" cy="80" r="6" fill="currentColor" />
          </svg>
          <blockquote>
            <p className="sr-only">
              <span lang="la">Cogito, ergo sum.</span> I think, therefore I am.
            </p>
            {[
              ["Cogito,", "I think,"],
              ["ergo", "therefore"],
              ["sum.", "I am."],
            ].map(([a, b]) => (
              <div className="cube" aria-hidden="true" key={a}>
                <span>{a}</span>
                <span>{b}</span>
              </div>
            ))}
          </blockquote>
          <svg
            aria-hidden
            className="ideaArt"
            viewBox="0 0 120 120"
            stroke="currentColor"
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
          >
            <path d="M46 84C46 72 31 68 31 50A29 29 0 1 1 89 50C89 68 74 72 74 84ZM48 97H72M54 109H66M60 84V60L50 50M60 60L70 50M10 50H17M103 50H110M60 3V9M22 13L29 20M98 13L91 20" />
          </svg>
        </div>
      </section>
      <Book />
      <Certificates />
      <section id="skills" className="pad">
        <small>05 / Skills</small>
        <h2 data-reveal>
          What I practice<em>.</em>
        </h2>
        {skills.map(([s, detail]) => (
          <details key={s}>
            <summary>{s}</summary>
            <p>{detail}</p>
          </details>
        ))}
      </section>
      <section id="contact" className="pad">
        <small>06 / Contact</small>
        <h2 data-reveal>
          Let’s build
          <br />
          something
          <br />
          different<em>.</em>
        </h2>
        <div className="flex flex-wrap gap-4 items-center">
          {[
            ["Email", "mailto:" + person.email],
            ["LinkedIn", person.linkedin],
            ["GitHub", person.github],
            ["WhatsApp", person.whatsapp],
            ["Facebook", person.facebook],
            ["Instagram", person.instagram],
          ].map(([name, url]) =>
            url ? (
              <a key={name} className="action glass magnet" href={url}>
                {name} <Arrow />
              </a>
            ) : null,
          )}
        </div>
        <footer>
          <span>
            © {new Date().getFullYear()} {person.name}. All rights reserved.
          </span>
          <a href={"mailto:" + person.email}>{person.email}</a>
          <a href="#home">Back to top ↑</a>
        </footer>
      </section>
      <Motion />
    </>
  );
}
