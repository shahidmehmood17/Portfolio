import { person } from "@/data/content";
import Image from "next/image";
import Arrow from "./Arrow";
const roles = [
  [
    "FTC",
    "Finance Manager",
    "I manage cash flow and work directly with clients. Tracking incoming and outgoing payments has taught me to explain financial details clearly.",
  ],
  [
    "Truck dispatching",
    "Dispatch systems",
    "I work with a truck dispatching system. It’s taught me how much drivers and office teams depend on clear, timely updates.",
  ],
  [
    "Estimation Wise LLC",
    "Email marketing",
    "I work on email marketing campaigns and use Google Workspace Studio to automate recurring email tasks. I’ve learned to break a campaign down into steps that can be repeated reliably.",
  ],
];
const certificates = [
  ["gemini", "Gemini Certified Student", "Google for Education"],
  ["sql", "SQL Analytics and BI on Databricks", "Simplilearn SkillUp"],
  ["ai-studio", "Introduction to Generative AI Studio", "Simplilearn SkillUp"],
  ["claude-code", "Claude Code 101", "Claude Academy"],
  ["graphic-design", "Graphic Designer", "Coursera"],
  ["claude", "Claude 101", "Claude Academy"],
];
export default function Experience() {
  return (
    <>
      <section className="pad history">
        <small>04 / Experience</small>
        <h2 data-reveal>
          Beyond the screen<em>.</em>
        </h2>
        <a className="action glass" href={person.resume} download>
          Download résumé (PDF) ↓
        </a>
        {roles.map(([company, role, description]) => (
          <article key={company}>
            <div>
              <h3>{company}</h3>
              <strong>{role}</strong>
            </div>
            <p>{description}</p>
          </article>
        ))}
      </section>
      <section className="pad credentials">
        <small>05 / Learning</small>
        <h2 data-reveal>
          Certificates<em>.</em>
        </h2>
        <div>
          {certificates.map(([id, title, issuer]) => {
            const src = "/certificates/" + id + ".webp";
            return (
              <a href={src} key={id} target="_blank" rel="noopener">
                <div>
                  <Image
                    fill
                    sizes="(max-width:650px) 88vw, (max-width:1000px) 44vw, 29vw"
                    src={src}
                    alt=""
                  />
                </div>
                <h3>
                  {title}
                  <Arrow />
                </h3>
                <p>{issuer}</p>
                <span className="sr-only">Open certificate in a new tab</span>
              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}
