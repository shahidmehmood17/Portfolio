import Showcase, { Design } from "@/components/Showcase";
import Work from "@/components/Work";
import Motion from "@/motion/Motion";
export const metadata = { title: "Projects" };
export default function Projects() {
  return (
    <>
      <Design playground />
      <Work archive />
      <Showcase work />
      <Motion />
    </>
  );
}
