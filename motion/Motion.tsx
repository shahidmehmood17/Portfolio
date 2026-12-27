"use client";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
export default function Motion() {
  const path = usePathname();
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.145, anchors: true });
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
        const story = gsap.timeline({
          scrollTrigger: {
            trigger: ".designStory",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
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
                stagger: 0.22 / letters.length,
                duration: 0.52,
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
                at + 1.16,
              )
              .to(props, { scale: 0.3, opacity: 0, duration: 0.36 }, at + 1.24);
        });
      }
      let removeSwipe: (() => void) | undefined;
      if (document.querySelector(".intro")) {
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
        gsap.from(".intro h1 span,.byline", {
          yPercent: 25,
          opacity: 0,
          stagger: 0.07,
          duration: 0.7,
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

        const profile = document.querySelector<HTMLElement>(".profileHero")!;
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
          photo.style.setProperty("--mx", x * 100 + "%");
          photo.style.setProperty("--my", y * 100 + "%");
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
        removeSwipe = () => {
          clearTimeout(idle);
          profile.removeEventListener("pointermove", swipe);
          profile.removeEventListener("pointerdown", swipe);
          profile.removeEventListener("pointerleave", rest);
          profile.removeEventListener("pointercancel", rest);
          window.removeEventListener("blur", rest);
          window.removeEventListener("scroll", rest);
        };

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
            .fromTo(cube.children[1], { opacity: 0 }, { opacity: 1, duration: 0.1 }, turn + 0.14)
            .to(cube.children[0], { opacity: 0, duration: 0.1 }, turn + 0.61);
        });
        const quote = document.querySelector<HTMLElement>(".manifesto")!;
        const lines = quote.querySelectorAll(".verse");
        const words = new SplitText(lines, { type: "words", mask: "words" });
        const letters = new SplitText(".punch span", { type: "chars" });
        const ending = quote.querySelector<HTMLElement>(".legend")!;
        const glyphs = new SplitText(".legend em", {
          type: "chars",
          ignore: "svg",
        });
        letters.chars.forEach((letter) => {
          letter.setAttribute("data-glyph", letter.textContent || "");
          letter.classList.add("fragment");
        });
        const sequence = gsap.timeline({
          scrollTrigger: {
            trigger: quote,
            start: "top 65%",
            end: "bottom 85%",
            scrub: 0.38,
          },
        });
        sequence
          .from(
            ".fearArt,.burstArt",
            {
              scale: 0,
              rotation: -60,
              opacity: 0,
              stagger: 0.13,
              duration: 0.6,
              ease: "back.out(1.4)",
            },
            0.64,
          )
          .to(
            ".fearArt path",
            {
              x: (i: number) => (i ? 48 : -48),
              rotation: (i: number) => (i ? 32 : -32),
              transformOrigin: "center",
              opacity: 0,
              duration: 0.67,
              ease: "power2.in",
            },
            2.15,
          )
          .to(
            ".burstArt",
            { rotation: 155, scale: 1.16, duration: 2.45, ease: "sine.inOut" },
            1.4,
          );
        sequence
          .from(
            words.words,
            {
              yPercent: 110,
              rotation: 6,
              stagger: 0.09,
              duration: 0.42,
              ease: "power3.out",
            },
            0,
          )
          .from(
            letters.chars,
            {
              opacity: 0,
              yPercent: 70,
              rotation: 22,
              scale: 0.68,
              transformOrigin: "50% 100%",
              stagger: 0.05,
              duration: 0.42,
              ease: "back.out(1.35)",
            },
            0.64,
          )
          .from(
            ".punch path",
            { strokeDashoffset: 1, duration: 0.68, ease: "power1.inOut" },
            1.08,
          )
          .to(
            ".firstQuote",
            { scale: 1.055, duration: 0.55, ease: "sine.inOut" },
            1.43,
          )
          // Hold the complete opening line before the circled word fractures.
          .to(
            ".punch svg",
            {
              scale: 1.25,
              rotation: 9,
              opacity: 0,
              duration: 0.33,
              ease: "power2.in",
            },
            2.21,
          )
          .to(
            letters.chars,
            {
              "--dx": (i: number) => (i % 2 ? 95 : -105) + "%",
              "--dy": (i: number) => (i % 2 ? -80 : 78) + "%",
              "--spin": (i: number) => (i % 2 ? -50 : 54) + "deg",
              stagger: { from: "center", each: 0.026 },
              duration: 0.48,
              ease: "power2.in",
            },
            2.22,
          )
          .to(
            letters.chars,
            {
              opacity: 0,
              duration: 0.24,
              stagger: { from: "center", each: 0.026 },
            },
            2.47,
          )
          .to(
            ".verse > div",
            {
              xPercent: (i: number) => [-65, 68, -95, -42, 56, 88][i % 6],
              yPercent: (i: number) => [-135, -165, 90, -140, 100, -55][i % 6],
              rotation: (i: number) => (i % 2 ? 24 : -27),
              opacity: 0,
              duration: 0.48,
              stagger: { each: 0.02, from: "center" },
              ease: "power2.in",
            },
            2.23,
          )
          .set(ending, { visibility: "visible" }, 2.62)
          .from(
            ".legend > span",
            { opacity: 0, yPercent: 45, duration: 0.45, ease: "power3.out" },
            2.62,
          )
          .from(
            glyphs.chars,
            {
              opacity: 0,
              scale: 1.42,
              yPercent: 28,
              rotation: 6,
              stagger: 0.035,
              duration: 0.45,
              ease: "power3.out",
            },
            2.79,
          )
          .from(
            ".legend path",
            { strokeDashoffset: 1, duration: 0.46, ease: "power2.inOut" },
            3.34,
          )
          .from(
            ".quoteTrack b",
            { scaleX: 0, duration: 4.03, ease: "none" },
            0,
          );
        gsap.from(".portrait", {
          scale: 0.97,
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
        const split = new SplitText(el, { type: "words", mask: "words" });
        gsap.from(split.words, {
          yPercent: 105,
          stagger: 0.065,
          duration: 0.65,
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
        gallery?.removeEventListener("click", remember);
        window.removeEventListener("pageshow", restore);
        cancelAnimationFrame(restoreFrame);
        removeSwipe?.();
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
          cursor.innerText = label;
          cursor.style.opacity = label && !btn ? "1" : "0";
          x(e.clientX + 14);
          y(e.clientY + 12);
        }
        window.addEventListener("pointermove", move);
        return () => {
          window.removeEventListener("pointermove", move);
          cursor.style.opacity = "0";
        };
      },
    );
    return () => mm.revert();
  }, [path]);
  return <div id="cursor" aria-hidden="true" />;
}
