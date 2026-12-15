"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { INDEX_STOP, STEP_HOLD, onGoToStop } from "@/lib/projectStops";
import { panelProgress } from "./useScrollytelling";

// One wheel gesture = one project on /projects, however big the gesture is.
// The wheel is taken over before Lenis sees it, and each gesture glides to the
// neighbouring stop: index, every project, page end. A gesture ends when the
// wheel goes quiet, so a long flick or trackpad inertia never skips a project.
// Only runs when the panels are pinned: small screens, touch and reduced
// motion keep their normal scroll.

const GLIDE = 0.9; // seconds between two neighbouring stops
const QUIET = 200; // ms without a wheel event before a new gesture counts
// Below this, an intro taller than the screen is only padding: step over it.
const INTRO_SLACK = 140;

type Stop = { key: string; top: number };

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function readStops(): { stops: Stop[]; introEnd: number } | null {
  const deck = document.querySelector<HTMLElement>(".deck");
  if (!deck || !deck.querySelector(".story-ready")) return null;
  const vh = window.innerHeight;
  const sheets = Array.from(deck.querySelectorAll<HTMLElement>(":scope > .sheet"));
  const stops: Stop[] = [];
  let introEnd = 0;
  // Sticky sheets report shifted positions once pinned, so natural positions
  // are rebuilt from the deck's top and the sheets' heights.
  let sheetTop = deck.getBoundingClientRect().top + window.scrollY;
  sheets.forEach((sheet, i) => {
    if (i === 0) {
      const overflow = sheetTop + sheet.offsetHeight - vh;
      introEnd = overflow > INTRO_SLACK ? overflow : 0;
      stops.push({ key: INDEX_STOP, top: introEnd });
    }
    const track = sheet.querySelector<HTMLElement>(".story-track");
    if (track) {
      let top = sheetTop;
      for (
        let el: HTMLElement | null = track;
        el && el !== sheet;
        el = el.offsetParent as HTMLElement | null
      ) {
        top += el.offsetTop;
      }
      const panels = Array.from(track.querySelectorAll<HTMLElement>(".story-panel"));
      const range = track.offsetHeight - vh;
      panels.forEach((panel, n) => {
        stops.push({
          key: panel.dataset.stop ?? "",
          top: top + range * panelProgress(n, panels.length, STEP_HOLD),
        });
      });
    }
    sheetTop += sheet.offsetHeight;
  });
  stops.push({ key: "end", top: document.documentElement.scrollHeight - vh });
  return { stops, introEnd };
}

export default function StepScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenisOf = () => (window as unknown as { __lenis?: Lenis }).__lenis;
    let busyUntil = 0;
    let lastWheel = -Infinity;

    const glide = (top: number, duration = GLIDE) => {
      busyUntil = performance.now() + duration * 1000;
      lenisOf()?.scrollTo(top, { duration, easing: ease, force: true });
    };

    const step = (stops: Stop[], dir: 1 | -1) => {
      const y = window.scrollY;
      const next =
        dir > 0
          ? stops.find((s) => s.top > y + 8)
          : stops.filter((s) => s.top < y - 8).pop();
      if (next) glide(next.top);
    };

    const onWheel = (e: WheelEvent) => {
      // Leave pinch zoom and sideways scroll alone.
      if (e.ctrlKey || e.deltaY === 0 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const lenis = lenisOf();
      const read = lenis && readStops();
      if (!lenis || !read) return;
      e.preventDefault();
      e.stopImmediatePropagation();

      // Event time, not handling time: a slow frame in the middle of a gesture
      // must not look like a pause.
      const newGesture = e.timeStamp - lastWheel > QUIET;
      lastWheel = e.timeStamp;
      if (performance.now() < busyUntil) return;

      const { stops, introEnd } = read;
      const dir = e.deltaY > 0 ? 1 : -1;
      const y = window.scrollY;
      // An index taller than the screen scrolls freely, but stops at its end.
      if (introEnd > 0 && (dir > 0 ? y < introEnd - 4 : y <= introEnd + 4)) {
        const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;
        const to = Math.max(0, Math.min(introEnd, lenis.targetScroll + e.deltaY * unit));
        lenis.scrollTo(to, { duration: 0.6 });
        return;
      }
      if (newGesture) step(stops, dir);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === " " && el?.closest("button")) return;
      const down =
        e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey);
      const up = e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      const read = lenisOf() && readStops();
      if (!read) return;
      const y = window.scrollY;
      if (read.introEnd > 0 && (down ? y < read.introEnd - 4 : y <= read.introEnd + 4)) return;
      e.preventDefault();
      if (performance.now() >= busyUntil) step(read.stops, down ? 1 : -1);
    };

    const offGoTo = onGoToStop((key) => {
      const stop = readStops()?.stops.find((s) => s.key === key);
      if (stop) glide(key === INDEX_STOP ? 0 : stop.top, 1.2);
    });

    // Capture: runs before Lenis's own wheel listener on window.
    window.addEventListener("wheel", onWheel, { capture: true, passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("keydown", onKey);
      offGoTo();
    };
  }, []);

  return null;
}
