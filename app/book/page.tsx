import Arrow from "@/components/Arrow";
import Motion from "@/motion/Motion";
import Book from "@/components/Book";
import { book } from "@/data/content";
export const metadata = { title: book.title, description: book.synopsis };
export default function Page() {
  return (
    <>
      <Book full />
      <div className="chapter">
        <small>Writing notes</small>
        <h2>Inside the manuscript</h2>
        <p>
          The starting point is a familiar habit of overthinking. A conversation
          lasts a few minutes. Its possible meanings can occupy the rest of the
          day.
        </p>
        <p>
          I’m exploring that gap through fiction, looking at the ways a
          character’s inner account of an event can differ from what someone
          else saw.
        </p>
        <a href="/#contact">
          Contact the author <Arrow />
        </a>
      </div>
      <Motion />
    </>
  );
}
