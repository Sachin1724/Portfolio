"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { prefersReducedMotion, registerSwissMotion } from "@/lib/motion";

registerSwissMotion();

const WORDMARK = "Sachin Dada";
const LETTERS = Array.from(WORDMARK);

/**
 * Full-width poster-style footer wordmark: letters rise from a mask with 30ms
 * stagger on viewport enter; fine-pointer hover lifts each letter 6%.
 */
export default function FooterWordmark() {
    const containerRef = useRef<HTMLParagraphElement>(null);

    useGSAP(
        () => {
            const el = containerRef.current;
            if (!el || prefersReducedMotion()) return;

            const letters = el.querySelectorAll<HTMLElement>(".footer-letter-rise");
            if (letters.length === 0) return;

            gsap.fromTo(
                letters,
                { yPercent: 105, willChange: "transform" },
                {
                    yPercent: 0,
                    duration: 0.65,
                    stagger: 0.03,
                    ease: "swissOut",
                    clearProps: "transform,willChange",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 92%",
                        once: true,
                    },
                }
            );

            return () => {
                ScrollTrigger.getAll().forEach((st) => {
                    if (st.trigger === el) st.kill();
                });
            };
        },
        { scope: containerRef, revertOnUpdate: true }
    );

    return (
        <>
        <p
            ref={containerRef}
            className="m-0 mt-8 w-full select-none overflow-hidden font-display text-[clamp(2.5rem,13.6vw,12.25rem)] leading-[0.88] tracking-[-0.04em] text-fg"
        >
            <span className="sr-only">{WORDMARK}</span>
            {LETTERS.map((char, index) => (
                <span
                    key={`${char}-${index}`}
                    aria-hidden="true"
                    className="footer-letter-mask"
                >
                    <span className="footer-letter-rise">
                        <span className="footer-letter-hover">
                            {char === " " ? "\u00A0" : char}
                        </span>
                    </span>
                </span>
            ))}
        </p>
        <p className="m-0 mt-4 font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-muted">
            Built with Next.js, GSAP and three.js. Type: Bricolage Grotesque, Instrument Serif, JetBrains Mono.
        </p>
        </>
    );
}
