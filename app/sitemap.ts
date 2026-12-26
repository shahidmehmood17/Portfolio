import { projects, origin } from "@/data/content";
export default function sitemap() {
  return [
    "",
    "/book",
    "/projects",
    "/vision",
    ...projects.map((p) => "/work/" + p.slug),
  ].map((path) => ({ url: origin + path }));
}
