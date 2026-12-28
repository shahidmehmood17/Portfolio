import ContactForm from "@/components/ContactForm";
import { pageMetadata } from "@/data/metadata";
import Experience from "@/components/Experience";
import Arrow from "@/components/Arrow";
import Image from "next/image";
import Motion from "@/motion/Motion";
import { person } from "@/data/content";
export const metadata = pageMetadata(
  "/vision",
  "About Shahid Mehmood",
  "Follow Shahid’s path into computer science, from school to work in finance, dispatch and email marketing. View certificates, résumé and contact details.",
);
export default function Vision() {
  return (
    <div className="vision">
      <section className="pair pad">
        <div>
          <small>About / {person.name}</small>
          <h1 data-reveal>
            About<em>.</em>
          </h1>
          <p className="lead">
            I’m Shahid, a computer science student, creative developer and
            visual designer. I also write fiction.
          </p>
          <p>
            In Villa Horizon, I wanted visitors to pause in a room or walk back
            through a doorway. That small choice says a lot about how I design.
            I like to leave the pace of a story in the reader’s hands.
          </p>
          <p>
            Writing{" "}
            <a href="/book">
              <i>Fictional Life</i>
            </a>{" "}
            gives me a different way to explore time. A conversation can end in
            minutes and replay in your head for days.
          </p>
        </div>
        <div className="portrait">
          <Image src={person.portrait} alt={person.name} fill unoptimized />
        </div>
      </section>
      <section className="journey" aria-label="My journey">
        {[
          [
            "School",
            "One more",
            "question.",
            "At school, a change in the world around me would send me looking for a book. I usually closed it with more questions than I started with.",
            "school",
            "Shahid in his school uniform",
          ],
          [
            "College",
            "Finding my",
            "voice.",
            "College helped me find my voice. I liked listening to how others approached a problem, then finding my own way to explain it.",
            "",
            "",
          ],
          [
            "Toward graduation",
            "An idea you",
            "can use.",
            "As I work toward my computer science degree, I can turn those questions into tools. I built SkyRoute so someone comparing flights could see how much a shorter trip would cost.",
            "graduation",
            "Shahid in a graduation gown holding a diploma",
          ],
        ].map(([stage, line, accent, body, photo, alt], i) => (
          <section key={stage} className={"lifeStep " + (photo || "college")}>
            <div
              className="lifeArt"
              aria-hidden="true"
              data-index={"0" + (i + 1)}
            >
              {photo && (
                <Image
                  src={"/images/" + photo + ".png"}
                  alt={alt}
                  width={photo === "school" ? 1023 : 672}
                  height={photo === "school" ? 1537 : 1536}
                  sizes="(max-width:700px) 80vw,42vw"
                />
              )}
            </div>
            <div className="lifeText">
              <small>
                0{i + 1} / {stage}
              </small>
              <h2>
                {line}
                <br />
                <em>{accent}</em>
              </h2>
              <p>{body}</p>
            </div>
          </section>
        ))}
      </section>
      <Experience />
      <section className="pad socials">
        <aside>
          <small>06 / Connect</small>
          <h2>
            Let’s connect<em>.</em>
          </h2>
          <div>
            {[
              ["Email", "mailto:" + person.email],
              ["LinkedIn", person.linkedin],
              ["GitHub", person.github],
              ["WhatsApp", person.whatsapp],
              ["Facebook", person.facebook],

              ["Instagram", person.instagram],
            ].map(([label, url]) =>
              url ? (
                <a key={label} href={url}>
                  {label} <Arrow />
                </a>
              ) : null,
            )}
          </div>
        </aside>
        <ContactForm email={person.email} />
      </section>
      <div className="journeyEnd">
        <footer>
          <a href="/#about">← About</a>
          <a href="/projects">
            Projects <Arrow />
          </a>
        </footer>
      </div>
      <Motion />
    </div>
  );
}
