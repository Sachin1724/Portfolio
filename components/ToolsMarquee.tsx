"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { useContent } from "./ContentProvider";

/**
 * Swiss-token tools marquee sourced from content.skills with keyboard-accessible
 * pause/resume control and a static wrapped fallback under prefers-reduced-motion.
 */
export default function ToolsMarquee() {
    const { skills } = useContent();
    const TOOL_NAMES: string[] = skills.flatMap((category) =>
        category.skills.map((skill) => skill.name)
    );
    const [isPaused, setIsPaused] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () => setReducedMotion(mq.matches);
        sync();
        mq.addEventListener("change", sync);
        return () => mq.removeEventListener("change", sync);
    }, []);

    const stopped = isPaused || reducedMotion;
    const lenis = useLenis();
    const trackRef = useRef<HTMLDivElement>(null);
    const loopRef = useRef<HTMLUListElement>(null);
    const xRef = useRef(0);

    // One rAF loop: constant drift plus Lenis scroll velocity, skew eased back to 0.
    // Runs only while the marquee is on screen, not paused and motion is allowed.
    useEffect(() => {
        const track = trackRef.current;
        const first = loopRef.current;
        if (!track || !first || stopped) return;

        const BASE = 48; // px per second
        let x = xRef.current;
        let skew = 0;
        let width = first.offsetWidth;
        let raf = 0;
        let last = 0;
        let visible = false;

        const tick = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            const v = lenis?.velocity ?? 0;
            x -= (BASE + Math.min(Math.abs(v) * 14, 600)) * dt;
            if (width > 0 && x <= -width) x += width;
            const target = Math.max(-4, Math.min(4, v * 0.12));
            skew += (target - skew) * Math.min(1, dt * 8);
            track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
            raf = requestAnimationFrame(tick);
        };
        const start = () => {
            if (raf || !visible) return;
            last = performance.now();
            track.style.willChange = "transform";
            raf = requestAnimationFrame(tick);
        };
        const stop = () => {
            if (raf) cancelAnimationFrame(raf);
            raf = 0;
            track.style.willChange = "";
        };

        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) start();
            else stop();
        });
        io.observe(track);
        const ro = new ResizeObserver(() => {
            width = first.offsetWidth;
        });
        ro.observe(first);

        return () => {
            io.disconnect();
            ro.disconnect();
            stop();
            xRef.current = x;
            track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
        };
    }, [stopped, lenis]);

    return (
        <section
            aria-label="Tools and stack"
            className="border-t border-hair bg-bg text-fg overflow-hidden"
        >
            <div className="swiss-container flex items-center justify-between gap-4 py-4">
                <p className="m-0 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                    Stack and tools
                </p>

                {!reducedMotion ? (
                    <button
                        type="button"
                        aria-pressed={isPaused}
                        onClick={() => setIsPaused((prev) => !prev)}
                        className="btn btn-secondary btn-sm motion-reduce:hidden"
                    >
                        <span
                            aria-hidden="true"
                            className={`inline-block h-2 w-2 shrink-0 ${
                                isPaused ? "border border-rule" : "bg-accent"
                            }`}
                        />
                        <span>{isPaused ? "Resume marquee" : "Pause marquee"}</span>
                    </button>
                ) : null}
            </div>

            <div className="overflow-hidden border-y border-hair py-5 sm:py-7">
                <div ref={trackRef} className="marquee-track">
                    <ul
                        ref={loopRef}
                        className="m-0 flex shrink-0 list-none flex-nowrap items-baseline gap-x-6 gap-y-2 p-0 pr-6 sm:gap-x-10 sm:pr-10 motion-reduce:flex-wrap motion-reduce:px-[clamp(16px,4vw,48px)]"
                    >
                        {TOOL_NAMES.map((tool) => (
                            <li
                                key={tool}
                                className="inline-flex shrink-0 items-baseline gap-6 sm:gap-10"
                            >
                                <span className="font-display text-[clamp(1.75rem,3.85vw,3.25rem)] uppercase leading-[0.95] tracking-[-0.02em] text-fg whitespace-nowrap">
                                    {tool}
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="font-mono text-[13px] text-muted"
                                >
                                    /
                                </span>
                            </li>
                        ))}
                    </ul>

                    <ul
                        aria-hidden="true"
                        className="marquee-clone m-0 flex shrink-0 list-none flex-nowrap items-baseline gap-x-6 p-0 pr-6 sm:gap-x-10 sm:pr-10"
                    >
                        {TOOL_NAMES.map((tool) => (
                            <li
                                key={`dup-${tool}`}
                                className="inline-flex shrink-0 items-baseline gap-6 sm:gap-10"
                            >
                                <span className="font-display text-[clamp(1.75rem,3.85vw,3.25rem)] uppercase leading-[0.95] tracking-[-0.02em] text-fg whitespace-nowrap">
                                    {tool}
                                </span>
                                <span className="font-mono text-[13px] text-muted">
                                    /
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
