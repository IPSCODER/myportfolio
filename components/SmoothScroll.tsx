"use client";

import { useEffect } from "react";

// Eased, inertial page scrolling for mouse wheels and trackpads (like Lenis / Framer sites).
// The page still scrolls natively underneath, so sticky and pinned sections keep working.
// Off on touch devices and when the visitor prefers reduced motion.
const EASE = 0.1; // lower = smoother and slower to settle
const HEADER_OFFSET = 96; // keeps anchor targets clear of the fixed nav

export default function SmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const root = document.documentElement;
    root.classList.add("smooth-scroll");

    let current = window.scrollY;
    let target = current;
    let frame = 0;
    let animating = false;

    const max = () => root.scrollHeight - window.innerHeight;
    const clamp = (v: number) => Math.min(max(), Math.max(0, v));

    const loop = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        animating = false;
      }
      window.scrollTo({ top: current, behavior: "instant" });
      frame = animating ? requestAnimationFrame(loop) : 0;
    };

    const start = () => {
      if (!animating) {
        animating = true;
        current = window.scrollY;
        frame = requestAnimationFrame(loop);
      }
    };

    // Let inner scrollers (code blocks, the apps strip on narrow screens) scroll themselves.
    const innerCanScroll = (el: EventTarget | null, dy: number, dx: number) => {
      let node = el instanceof Element ? el : null;
      while (node && node !== document.body) {
        const s = getComputedStyle(node);
        if (/(auto|scroll)/.test(s.overflowY) && node.scrollHeight > node.clientHeight) {
          if ((dy > 0 && node.scrollTop + node.clientHeight < node.scrollHeight) || (dy < 0 && node.scrollTop > 0)) return true;
        }
        if (Math.abs(dx) > Math.abs(dy) && /(auto|scroll)/.test(s.overflowX) && node.scrollWidth > node.clientWidth) return true;
        node = node.parentElement;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return; // pinch-zoom
      if (innerCanScroll(e.target, e.deltaY, e.deltaX)) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // horizontal swipe
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      if (!animating) target = window.scrollY;
      target = clamp(target + e.deltaY * unit);
      start();
    };

    // Keyboard, scrollbar drags and browser jumps move the page directly: stay in sync.
    const onScroll = () => {
      if (!animating) current = target = window.scrollY;
    };

    // Same-page anchor links glide to their section.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      history.pushState(null, "", url.hash);
      target = clamp(el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
      start();
      el.focus?.({ preventScroll: true });
    };

    const onResize = () => {
      target = clamp(target);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("click", onClick, true);

    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("smooth-scroll");
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}
