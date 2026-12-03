"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, registerSwissMotion } from "@/lib/motion";

registerSwissMotion();

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>{}#";
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Mono label that decodes from random glyphs into its real text once (~500ms).
 * The real text is in the DOM from the first render and exposed via aria-label.
 */
export default function ScrambleText({
    text,
    className = "",
    trigger = "view",
    delay = 0,
}: {
    text: string;
    className?: string;
    trigger?: "view" | "load";
    delay?: number;
}) {
    const ref = useRef<HTMLSpanElement>(null);

    useIso(() => {
        const el = ref.current;
        if (!el || prefersReducedMotion()) return;
        const chars = Array.from(text);
        const duration = 500;
        const garble = (done: number) =>
            chars
                .map((c, i) =>
                    i < done || c === " " || c === "," || c === "/"
                        ? c
                        : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
                )
                .join("");
        el.textContent = garble(0);

        let raf = 0;
        let timer = 0;
        let st: ScrollTrigger | null = null;
        const run = () => {
            const start = performance.now();
            let lastSwap = 0;
            const tick = (now: number) => {
                const t = Math.min(1, (now - start) / duration);
                if (now - lastSwap > 40 || t === 1) {
                    lastSwap = now;
                    el.textContent = t === 1 ? text : garble(Math.floor(t * chars.length));
                }
                if (t < 1) raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
        };
        const begin = () => {
            timer = window.setTimeout(run, delay);
        };
        if (trigger === "load") begin();
        else
            st = ScrollTrigger.create({
                trigger: el,
                start: "top 90%",
                once: true,
                onEnter: begin,
            });

        return () => {
            cancelAnimationFrame(raf);
            window.clearTimeout(timer);
            st?.kill();
            el.textContent = text;
        };
    }, [text, trigger, delay]);

    return (
        <span ref={ref} aria-label={text} role="text" className={className}>
            {text}
        </span>
    );
}
