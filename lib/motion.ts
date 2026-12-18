"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

/** Registers GSAP plugins and Swiss cubic-bezier eases once on the client. */
export function registerSwissMotion(): void {
    if (typeof window === "undefined" || registered) return;
    gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
    CustomEase.create("swissOut", "0.23,1,0.32,1");
    CustomEase.create("swissInOut", "0.16,1,0.3,1");
    registered = true;
}

/** Returns true when the user prefers reduced motion (safe during SSR). */
export function prefersReducedMotion(): boolean {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Returns true when the primary input supports hover with a fine pointer (safe during SSR). */
export function finePointer(): boolean {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/** Subscribes to changes on both reduced-motion and fine-pointer media queries. */
export function subscribeMotionPreferences(onChange: () => void): () => void {
    if (typeof window === "undefined") return () => {};
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    reduceQuery.addEventListener("change", onChange);
    fineQuery.addEventListener("change", onChange);
    return () => {
        reduceQuery.removeEventListener("change", onChange);
        fineQuery.removeEventListener("change", onChange);
    };
}

/** Fired on window when the first-load preloader has lifted. */
export const PRELOAD_DONE = "preloader:done";

/** Runs cb once the preloader is gone (immediately when it is not showing). Returns a cleanup. */
export function onPreloadDone(cb: () => void): () => void {
    if (typeof document === "undefined" || document.documentElement.dataset.preload !== "on") {
        cb();
        return () => {};
    }
    window.addEventListener(PRELOAD_DONE, cb, { once: true });
    return () => window.removeEventListener(PRELOAD_DONE, cb);
}

/** Press feedback: a short ripple from the pointer (or the centre for keyboard clicks). Host needs relative + overflow-hidden. */
export function pressSpark(e: { currentTarget: HTMLElement; clientX: number; clientY: number; detail: number }): void {
    if (prefersReducedMotion()) return;
    const host = e.currentTarget;
    const r = host.getBoundingClientRect();
    const x = e.detail ? e.clientX - r.left : r.width / 2;
    const y = e.detail ? e.clientY - r.top : r.height / 2;
    const d = Math.max(r.width, r.height) * 1.6;
    const s = document.createElement("span");
    s.setAttribute("aria-hidden", "true");
    s.style.cssText = `position:absolute;left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px;border-radius:50%;background:currentColor;pointer-events:none`;
    host.appendChild(s);
    gsap.fromTo(s, { scale: 0.2, opacity: 0.28 }, { scale: 1, opacity: 0, duration: 0.28, ease: "swissOut", onComplete: () => s.remove() });
}

/** Reveals every [data-reveal] once as it scrolls into view: data-reveal="clip" wipes in with clip-path, anything else fades and lifts. Call inside useGSAP. */
export function revealOnScroll(root: HTMLElement, selector = "[data-reveal]"): void {
    if (prefersReducedMotion()) return;
    gsap.utils.toArray<HTMLElement>(selector, root).forEach((el, i) => {
        const st = { trigger: el, start: "top 90%", once: true };
        if (el.dataset.reveal === "clip") {
            gsap.from(el, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "swissOut", clearProps: "clipPath", scrollTrigger: st });
            return;
        }
        gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            delay: (i % 4) * 0.06,
            ease: "swissOut",
            clearProps: "transform,opacity",
            scrollTrigger: st,
        });
    });
}
