import Arrow from "@/components/Arrow";
import Motion from "@/motion/Motion";
import { person, skills } from "@/data/content";

import Book from "@/components/Book";
import Showcase from "@/components/Showcase";
import Work from "@/components/Work";
import Image from "next/image";
export default function Home() {
  return (
    <>
      <section id="home">
        <div className="profileHero">
          <div className="profileLayers">
            <Image
              src="/images/shahid-blue.webp"
              alt={person.name}
              fetchPriority="high"
              unoptimized
              width={1122}
              height={1402}
              draggable={false}
            />
            <span className="temple" aria-hidden="true" />
          </div>
        </div>
        <div className="intro">
          <h1>
            <span>Beyond</span> <span>The</span>{" "}
            <span>
              Ordinary<em>.</em>
            </span>
          </h1>
          <div className="byline">
            <strong>
              {person.name}
              <em>.</em>
            </strong>
            <p>Creative Developer. Computer Science Student. Storyteller.</p>
          </div>
        </div>
        <a className="explore micro" href="#about">
          <span className="round magnet">↓</span>Scroll to explore
        </a>
      </section>
      <section id="about" className="pair pad">
        <div className="portrait">
          {person.portrait ? (
            <Image
              src={person.portrait}
              unoptimized
              alt={person.name}
              fill
              sizes="(max-width: 760px) 88vw, (max-width: 959px) 60vw, 38vw"
            />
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
            I&apos;m pursuing computer science, turning hands-on work in service
            and marketing into technical impact.
          </p>
          <p>
            My career began in customer service, where I built strong
            communication and client-handling skills. After a year managing
            social media, campaigns, and digital strategy, I&apos;m now focused
            on programming, systems, and emerging technologies.
          </p>
          <div className="rule">{person.education}</div>
          {person.experience}
          <a className="action glass" href="/vision">
            My journey <Arrow />
          </a>
        </div>
      </section>
      <section className="manifesto" aria-label="A personal motto">
        <div className="quoteStage">
          <svg className="fearArt" aria-hidden="true" viewBox="0 0 120 120">
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
            >
              <path d="M60 98C-45 44 37 -1 60 37L48 55L65 65L60 98Z" />
              <path d="M60 98C165 44 83 -1 60 37L48 55L65 65L60 98Z" />
            </g>
          </svg>
          <svg className="burstArt" aria-hidden="true" viewBox="0 0 120 120">
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                transform={"rotate(" + i * 30 + " 60 60)"}
                d="M60 6V36"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
              />
            ))}
          </svg>
          <blockquote className="firstQuote">
            <span className="verse">Always have</span>{" "}
            <span className="verse">the fear of being</span>{" "}
            <em className="punch">
              <span>normal.</span>
              <svg viewBox="0 0 680 214" aria-hidden="true">
                <path
                  pathLength="1"
                  d="M541 30C425 1 170 12 53 87C-96 187 228 226 486 175C704 132 761 8 456 21C344 25 260 44 209 59"
                />
              </svg>
            </em>
          </blockquote>
          <blockquote className="legend">
            <span>Breaking The</span>{" "}
            <em>
              FEAR
              <svg viewBox="0 0 640 48" aria-hidden="true">
                <path pathLength="1" d="M8 37 Q250 -3 630 11 Q492 12 357 34" />
              </svg>
            </em>
          </blockquote>
          <div className="quoteTrack" aria-hidden="true">
            <b />
          </div>
        </div>
      </section>
      <Work />
      <Showcase />
      <section className="cogito" aria-label="Cogito Ergo Sum">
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
            {[
              ["Cogito", "I Think"],
              ["Ergo", "Therefore"],
              ["Sum", "I AM"],
            ].map(([a, b]) => (
              <div className="cube" key={a}>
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
      <section id="skills" className="pad">
        <small>04 / Skills</small>
        <h2 data-reveal>
          What I practice<em>.</em>
        </h2>
        {skills.map(([s, level, detail]) => (
          <details key={s}>
            <summary>
              {s}
              <span>{level}</span>
            </summary>
            <p>{detail}</p>
          </details>
        ))}
      </section>
      <section id="contact" className="pad">
        <small>05 / Contact</small>
        <h2 data-reveal>
          Let’s build
          <br />
          something
          <br />
          different<em>.</em>
        </h2>
        <div className="flex flex-wrap gap-4 items-center">
          {[
            ["LinkedIn", person.linkedin],
            ["Email", person.email ? "mailto:" + person.email : ""],
            ["GitHub", person.github],
            ["Résumé", person.resume],
          ].map(([name, url]) =>
            url ? (
              <a
                key={name}
                className="action glass magnet"
                href={url}
                download={name === "Résumé"}
              >
                {name} <Arrow />
              </a>
            ) : null,
          )}
        </div>
        <footer>
          © {person.name}
          <a href="#home">Back to top ↑</a>
        </footer>
      </section>
      <Motion />
    </>
  );
}
