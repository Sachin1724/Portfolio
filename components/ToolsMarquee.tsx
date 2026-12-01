"use client";

import { useEffect, useState } from "react";
import { useContent } from "./ContentProvider";
import SectionRule from "./SectionRule";


/**
 * Ink-ground tools marquee sourced from SKILL_CATEGORIES with keyboard-accessible
 * pause/play control and a static wrapped fallback under prefers-reduced-motion.
 */
export default function ToolsMarquee() {
    const { skills } = useContent();
    const TOOL_NAMES: string[] = skills.flatMap((category) => category.skills.map((skill) => skill.name));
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

    return (
        <section
            data-ground="ink"
            aria-label="Tools and stack"
            className="relative bg-[var(--bg)] text-[var(--fg)] overflow-hidden"
        >
            <div className="swiss-container py-4 flex items-center justify-between gap-4">
                <p className="font-body text-[14px] font-medium text-[var(--muted)] tabular-nums">
                    Stack and tools
                    <span className="font-mono text-[12px] text-[var(--fg)] ml-2">
                        {TOOL_NAMES.length}
                    </span>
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
                            className={`inline-block w-1.5 h-1.5 ${
                                isPaused ? "border border-current" : "bg-current"
                            }`}
                        />
                        <span>Pause marquee</span>
                    </button>
                ) : null}
            </div>

            <div className="overflow-hidden border-t border-[var(--border)] py-5 sm:py-7">
                <div
                    className="marquee-track"
                    style={{
                        animationPlayState: stopped ? "paused" : "running",
                    }}
                >
                    <ul className="flex flex-nowrap motion-reduce:flex-wrap items-baseline gap-x-6 gap-y-2 sm:gap-x-10 pr-6 sm:pr-10 motion-reduce:px-[clamp(16px,3vw,48px)] m-0 p-0 list-none shrink-0">
                        {TOOL_NAMES.map((tool) => (
                            <li
                                key={tool}
                                className="inline-flex items-baseline gap-6 sm:gap-10 shrink-0"
                            >
                                <span className="font-display uppercase text-[clamp(1.75rem,3.85vw,3.25rem)] leading-[0.95] tracking-[0.005em] text-paper whitespace-nowrap">
                                    {tool}
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="font-body text-[14px] text-[var(--muted)]"
                                >
                                    /
                                </span>
                            </li>
                        ))}
                    </ul>

                    <ul
                        aria-hidden="true"
                        className="marquee-clone flex flex-nowrap items-baseline gap-x-6 sm:gap-x-10 pr-6 sm:pr-10 m-0 p-0 list-none shrink-0"
                    >
                        {TOOL_NAMES.map((tool) => (
                            <li
                                key={`dup-${tool}`}
                                className="inline-flex items-baseline gap-6 sm:gap-10 shrink-0"
                            >
                                <span className="font-display uppercase text-[clamp(1.75rem,3.85vw,3.25rem)] leading-[0.95] tracking-[0.005em] text-paper whitespace-nowrap">
                                    {tool}
                                </span>
                                <span className="font-body text-[14px] text-[var(--muted)]">
                                    /
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="swiss-container">
                <SectionRule ground="ink" />
            </div>
        </section>
    );
}
