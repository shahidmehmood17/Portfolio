"use client";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Lenis from "lenis";

export default function Effects() {
  const path = usePathname();
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.17, anchors: true });
      const slides = document.querySelectorAll<HTMLElement>(".deckWindow");
      const visibility = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) =>
            e.target.toggleAttribute("data-in-view", e.isIntersecting),
          ),
        { rootMargin: "150px" },
      );
      slides.forEach((el) => visibility.observe(el));
      const tick = (s: number) => lenis.raf(s * 1000);
      gsap.ticker.add(tick);
      lenis.on("scroll", ScrollTrigger.update);

      document.querySelectorAll<HTMLElement>(".lifeStep").forEach((step) => {
        const art = step.querySelector(".lifeArt");
        const copy = step.querySelector(".lifeText");
        gsap
          .timeline({
            scrollTrigger: {
              trigger: step,
              start: "top 92%",
              end: "bottom 8%",
              scrub: 0.5,
            },
          })
          .fromTo(
            art,
            { yPercent: 12, opacity: 0.1 },
            { yPercent: 0, opacity: 1, duration: 0.36, ease: "sine.out" },
            0,
          )
          .from(
            copy,
            { y: 48, opacity: 0, duration: 0.25, ease: "power2.out" },
            0.06,
          )
          .to(
            art,
            { yPercent: -9, opacity: 0.22, duration: 0.34, ease: "sine.in" },
            0.66,
          );
      });
      if (document.querySelector(".designStory")) {
        document.querySelector(".designStory")?.setAttribute("data-ready", "");
        const story = gsap.timeline({
          scrollTrigger: {
            trigger: ".designStory",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.28,
          },
        });
        const tones = ["#e6edff", "#fff0db", "#dcf5ed", "#ffdfd7", "#e3ddff"];
        const marks = document.querySelectorAll(".designSteps i");
        if (document.querySelector(".playground")) {
          story
            .to(
              ".playground h1 span:first-child",
              { rotationX: 90, opacity: 0, duration: 0.35 },
              1.18,
            )
            .from(
              ".playground h1 span:last-child",
              { rotationX: -90, opacity: 0, duration: 0.35 },
              1.51,
            );
        }
        gsap.set(marks, { opacity: 0.18 });
        document.querySelectorAll(".designWord").forEach((word, i) => {
          const at = i * 1.6,
            letters = word.querySelectorAll("span"),
            props = word.querySelectorAll("svg");
          if (i === 0) {
            gsap.set(marks[0], { opacity: 1 });
          } else
            story
              .to(
                ".designFrame",
                { backgroundColor: tones[i], duration: 0.5 },
                at,
              )
              .to(marks[i], { opacity: 1, duration: 0.22 }, at)
              .from(
                letters,
                {
                  yPercent: 75,
                  rotationX: -75,
                  rotation: i % 2 ? -12 : 12,
                  opacity: 0,
                  stagger: 0.16 / letters.length,
                  duration: 0.42,
                  ease: "back.out(1.35)",
                },
                at,
              )
              .from(
                props,
                {
                  scale: 0.05,
                  rotation: -115,
                  opacity: 0,
                  stagger: 0.08,
                  duration: 0.68,
                  ease: "back.out(1.55)",
                },
                at,
              )
              .to(
                props,
                {
                  rotation: (j: number) => (j ? 48 : -48),
                  yPercent: -12,
                  duration: 1,
                  ease: "sine.inOut",
                },
                at + 0.72,
              );
          if (i < marks.length - 1)
            story
              .to(
                letters,
                {
                  yPercent: -70,
                  rotationX: 60,
                  opacity: 0,
                  stagger: 0.02,
                  duration: 0.34,
                  ease: "power2.in",
                },
                at + 1.22,
              )
              .to(props, { scale: 0.3, opacity: 0, duration: 0.36 }, at + 1.24);
        });
      }
      const heroMotion = gsap.matchMedia();
      if (document.querySelector(".intro")) {
        heroMotion.add(
          "(min-width:701px) and (min-height:501px), (min-width:951px)",
          () => {
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: "#home",
                  start: "top top",
                  end: "bottom 45%",
                  scrub: 0.35,
                },
              })
              .to(".profileLayers", {
                "--scroll-reveal": 0.56,
                duration: 0.4,
                ease: "sine.inOut",
              })
              .to(".profileLayers", {
                "--scroll-reveal": 0,
                duration: 0.6,
                ease: "sine.inOut",
              });
            gsap.from(".intro h1 span", {
              yPercent: 25,
              stagger: 0.04,
              duration: 0.46,
              ease: "power3.out",
            });
            gsap.to(".intro", {
              yPercent: 0,
              opacity: 0,
              scrollTrigger: {
                trigger: "#home",
                start: "top top",
                end: "bottom 46%",
                scrub: true,
              },
            });

            const profile =
              document.querySelector<HTMLElement>(".profileHero")!;
            const photo = profile.querySelector<HTMLElement>(".profileLayers")!;
            const followX = gsap.quickTo(photo, "x", {
              duration: 0.48,
              ease: "power3.out",
            });
            const followY = gsap.quickTo(photo, "y", {
              duration: 0.48,
              ease: "power3.out",
            });
            const reveal = gsap.quickTo(photo, "--hover-reveal", {
              duration: 0.2,
              ease: "sine.out",
            });
            const maskX = gsap.quickTo(photo, "--mx", {
              duration: 0.14,
              ease: "power2.out",
            });
            const maskY = gsap.quickTo(photo, "--my", {
              duration: 0.14,
              ease: "power2.out",
            });
            let active = false,
              idle = 0;
            function rest() {
              clearTimeout(idle);
              if (!active) return;
              active = false;
              reveal.tween.duration(1.65);
              reveal(0);
              followX(0);
              followY(0);
            }
            function swipe(e: PointerEvent) {
              const box = profile.getBoundingClientRect(),
                x = (e.clientX - box.left) / box.width,
                y = (e.clientY - box.top) / box.height;
              if (((x - 0.49) / 0.29) ** 2 + ((y - 0.35) / 0.25) ** 2 > 1) {
                rest();
                return;
              }
              maskX(x * 100);
              maskY(y * 100);
              if (!active) {
                reveal.tween.duration(0.2);
                reveal(0.88);
                active = true;
              }
              clearTimeout(idle);
              idle = window.setTimeout(rest, 1050);
              followX((x - 0.5) * 24);
              followY((y - 0.31) * 18);
            }
            profile.addEventListener("pointermove", swipe);
            profile.addEventListener("pointerdown", swipe);
            profile.addEventListener("pointerleave", rest);
            profile.addEventListener("pointercancel", rest);
            window.addEventListener("blur", rest);
            window.addEventListener("scroll", rest, { passive: true });
            return () => {
              clearTimeout(idle);
              profile.removeEventListener("pointermove", swipe);
              profile.removeEventListener("pointerdown", swipe);
              profile.removeEventListener("pointerleave", rest);
              profile.removeEventListener("pointercancel", rest);
              window.removeEventListener("blur", rest);
              window.removeEventListener("scroll", rest);
            };
          },
        );
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".quality",
              start: "top 46%",
              end: "bottom 54%",
              scrub: 0.26,
            },
          })
          .from(".quality strong", {
            opacity: 0,
            yPercent: 22,
            duration: 0.36,
            ease: "power2.out",
          })
          .to(
            ".quality strong",
            { opacity: 0, yPercent: -14, duration: 0.3, ease: "sine.inOut" },
            0.7,
          );
        const translation = gsap.timeline({
          scrollTrigger: {
            trigger: ".cogito",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.38,
          },
        });
        translation
          .from(
            ".cube",
            {
              opacity: 0,
              yPercent: 54,
              duration: 0.56,
              stagger: 0.32,
              ease: "power3.out",
            },
            0.12,
          )
          .from(
            ".thoughtArt,.ideaArt",
            {
              scale: 0,
              opacity: 0,
              rotation: -60,
              stagger: 0.2,
              duration: 0.7,
              ease: "back.out(1.5)",
            },
            0.22,
          )
          .to(
            ".cube",
            { rotationX: 90, stagger: 1, duration: 0.85, ease: "power3.inOut" },
            1.92,
          )
          .to(
            ".thoughtArt",
            { rotation: 165, yPercent: 18, duration: 4.3, ease: "none" },
            1,
          )
          .to(
            ".ideaArt",
            { rotation: 18, yPercent: -18, duration: 4.3, ease: "sine.inOut" },
            1,
          );
        // Hide the edge-on faces between turns to prevent subpixel seams.
        document.querySelectorAll(".cube").forEach((cube, i) => {
          const turn = 1.92 + i;
          translation
            .fromTo(
              cube.children[1],
              { opacity: 0 },
              { opacity: 1, duration: 0.1 },
              turn + 0.14,
            )
            .to(cube.children[0], { opacity: 0, duration: 0.1 }, turn + 0.61);
        });
        const quote = document.querySelector<HTMLElement>(".manifesto")!;
        // Finish before the sticky stage releases so the whole line can be read.
        gsap.from(quote.querySelectorAll("blockquote span"), {
          yPercent: 36,
          opacity: 0,
          duration: 0.26,
          stagger: 0.26,
          ease: "power2.out",
          scrollTrigger: {
            trigger: quote,
            start: "top 40%",
            end: "bottom 132%",
            scrub: 0.24,
          },
        });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: "#about .lead",
              start: "top 88%",
              once: true,
            },
          })
          .from("#about .lead span", {
            opacity: 0,
            duration: 0.32,
            stagger: 0.055,
          })
          .from("#about .lead + p span", {
            opacity: 0,
            duration: 0.28,
            stagger: 0.026,
          });
        for (const stage of [quote, document.querySelector(".quality")!]) {
          gsap.fromTo(
            stage.querySelectorAll(".sideArt"),
            { rotation: -15, yPercent: 15 },
            {
              rotation: 12,
              yPercent: -12,
              ease: "none",
              scrollTrigger: {
                trigger: stage,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.4,
              },
            },
          );
        }
        gsap.from(".portrait", {
          opacity: 0.3,
          scrollTrigger: {
            trigger: "#about",
            start: "top 90%",
            end: "top 48%",
            scrub: true,
          },
        });
      }
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (
          el.closest("#book, #skills") &&
          matchMedia("(max-width:700px), (pointer:coarse)").matches
        )
          return;
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.48,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
      // Store a position relative to the gallery so a responsive reflow above it
      // does not drop visitors into the quote when returning from a project.
      const gallery = document.querySelector<HTMLElement>("#work");
      function remember(event: MouseEvent) {
        if (
          !gallery ||
          !(event.target instanceof Element) ||
          !event.target.closest("article a") ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey
        )
          return;
        history.replaceState(
          { ...history.state, workOffset: gallery.getBoundingClientRect().top },
          "",
        );
      }
      let restoreFrame = 0;
      function restore() {
        cancelAnimationFrame(restoreFrame);
        restoreFrame = requestAnimationFrame(() => {
          const offset = history.state?.workOffset;
          if (!gallery || typeof offset !== "number") return;
          const rect = gallery.getBoundingClientRect();
          if (rect.bottom <= 0 || rect.top >= innerHeight)
            lenis.scrollTo(gallery, { offset: -offset, immediate: true });
        });
      }
      gallery?.addEventListener("click", remember);
      window.addEventListener("pageshow", restore);
      const frame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        restore();
      });
      return () => {
        document.querySelector(".designStory")?.removeAttribute("data-ready");
        visibility.disconnect();
        slides.forEach((el) => el.removeAttribute("data-in-view"));
        gallery?.removeEventListener("click", remember);
        window.removeEventListener("pageshow", restore);
        cancelAnimationFrame(restoreFrame);
        heroMotion.revert();
        cancelAnimationFrame(frame);

        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    mm.add(
      "(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)",
      () => {
        const cursor = document.getElementById("cursor")!;
        const x = gsap.quickTo(cursor, "x", { duration: 0.2 }),
          y = gsap.quickTo(cursor, "y", { duration: 0.2 });
        let last: HTMLElement | null = null;
        function move(e: PointerEvent) {
          const target = e.target as HTMLElement,
            btn = target.closest<HTMLElement>(".magnet");
          if (last && last !== btn)
            gsap.to(last, { x: 0, y: 0, overwrite: true });
          last = btn;
          if (btn) {
            const r = btn.getBoundingClientRect();
            gsap.to(btn, {
              x: (e.clientX - r.left - r.width / 2) * 0.1,
              y: (e.clientY - r.top - r.height / 2) * 0.15,
              duration: 0.3,
              overwrite: true,
            });
          }
          const label = target.closest(".info")
            ? "View"
            : target.closest(".portrait")
              ? "SM"
              : "";
          if (cursor.textContent !== label) cursor.textContent = label;
          cursor.style.opacity = label && !btn ? "1" : "0";
          if (!label) return;
          x(e.clientX + 14);
          y(e.clientY + 12);
        }
        window.addEventListener("pointermove", move);
        return () => {
          window.removeEventListener("pointermove", move);
          if (last) {
            gsap.killTweensOf(last);
            gsap.set(last, { clearProps: "transform" });
          }
          cursor.style.opacity = "0";
        };
      },
    );
    return () => mm.revert();
  }, [path]);
  return <div id="cursor" aria-hidden="true" />;
}
