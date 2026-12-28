import type { Metadata } from "next";
import { person } from "./content";

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const shareTitle = path === "/" ? title : title + " | " + person.name;
  const image = {
    url: "/portfolio-preview.jpg",
    width: 1200,
    height: 630,
    alt: "Shahid Mehmood, Creative Developer & Visual Designer",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: person.name,
      title: shareTitle,
      url: path,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image],
    },
  };
}
