import Arrow from "@/components/Arrow";
import Motion from "@/motion/Motion";
import { person, skills } from "@/data/content";

import Book from "@/components/Book";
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
      <section className="cogito" aria-label="Favorite quote">
        <div>
          <p>My favorite Quote</p>
          <blockquote>
            <span>Cogito</span> <span>Ergo</span> <span>Sum</span>
          </blockquote>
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
            ) : name === "Résumé" ? (
              <span className="muted" key={name}>
                Résumé coming soon
              </span>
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
