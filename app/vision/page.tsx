import Arrow from "@/components/Arrow";
import Image from "next/image";
import Motion from "@/motion/Motion";
import { person } from "@/data/content";
export const metadata = { title: "About" };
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
            writer.
          </p>
          <p>
            I like giving people control over the pace of a story. In Villa
            Horizon, you can stop in a room or walk back to the entrance. In
            Matrix Solver, you can pause at the exact step where the numbers
            stop making sense.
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
          <Image
            src={person.portrait} unoptimized
            alt={person.name}
            fill
            sizes="(max-width:959px) 88vw,38vw"
          />
        </div>
      </section>
      <section className="journey" aria-label="My journey">
        {[
          [
            "School",
            "One more",
            "question.",
            "At school, I kept finding new things to wonder about. A change in the world around me would send me looking for a book. By the time I closed it, I usually had more questions than I started with. That was my favorite part.",
            "school",
            "Shahid in his school uniform",
          ],
          [
            "College",
            "Finding my",
            "voice.",
            "In college I started paying attention to the questions I kept coming back to. I liked hearing how other people saw a problem, then trying to explain it in my own words. I was beginning to recognize myself in the things I chose to do.",
            "",
            "",
          ],
          [
            "Toward graduation",
            "An idea you",
            "can use.",
            "Now I’m studying computer science. When I wondered how to compare the fastest flight with the cheapest one, I could build SkyRoute and try both. That’s the part of programming I love. Someone else can take a question I had and find their own answer.",
            "graduation",
            "Shahid in a graduation gown holding a diploma",
          ],
        ].map(([stage, line, accent, body, photo, alt], i) => (
          <section key={stage} className={"lifeStep " + (photo || "college")}>
            <div className="lifeArt" aria-hidden="true">
              <span>0{i + 1}</span>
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
