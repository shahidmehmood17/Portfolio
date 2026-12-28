import { pageMetadata } from "@/data/metadata";
import Image from "next/image";
import { projects } from "@/data/content";
import Curiosity from "@/components/Curiosity";
import HelloWorld from "@/components/HelloWorld";
import Showcase, { Design } from "@/components/Showcase";
import Work from "@/components/Work";
import Motion from "@/motion/Motion";
export const metadata = pageMetadata(
  "/projects",
  "Projects, Presentation Design & Creative Lab",
  "Explore interactive websites, presentation design and creative coding experiments by Shahid Mehmood. Edit a C++ greeting and watch it orbit a globe.",
);
export default function Projects() {
  return (
    <>
      <Design playground />
      <HelloWorld />
      <Work archive />
      <Showcase work />
      <section className="lab pad">
        <small>Experiments &amp; prototypes</small>
        <h2>
          Creative Lab<em>.</em>
        </h2>
        <p>
          I use small experiments to test a single question before I commit to a
          full build.
        </p>
        <div>
          {projects.slice(4).map((p) => (
            <a href={"/work/" + p.slug} key={p.slug}>
              <Image
                src={"/images/" + p.slug + ".webp"}
                width={800}
                height={450}
                sizes="(max-width:700px) 88vw,30vw"
                alt=""
              />
              <small>{p.status || "Concept brief"}</small>
              <h3>{p.name} ↗</h3>
              <p>{p.question}</p>
            </a>
          ))}
        </div>
      </section>
      <Curiosity />
      <Motion />
    </>
  );
}
