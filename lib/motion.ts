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
    CustomEase.create("swissInOut", "0.77,0,0.175,1");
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
