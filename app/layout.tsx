import "./styles.css";
import { person, origin } from "@/data/content";
import Navigation from "@/components/Navigation";

const title = person.name + " — Beyond the Ordinary";
const description =
  "Creative developer, computer science student and storyteller. Selected projects, motion design and Fictional Life.";
export const metadata = {
  metadataBase: new URL(origin),
  title: { default: title, template: "%s | " + person.name },
  description,
  openGraph: { title, description, images: ["/images/shahid-blue.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style>
          {
            "@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}}"
          }
        </style>
        <link
          rel="preload"
          href="/fonts/inter.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      {/* Writing extensions such as Grammarly add attributes directly to body before hydration. */}
      <body suppressHydrationWarning>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Navigation />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}





