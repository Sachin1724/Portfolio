"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";
import { prefersReducedMotion, registerSwissMotion } from "@/lib/motion";
import ScrambleText from "./ScrambleText";

registerSwissMotion();

interface SectionRailProps {
    /** Two-digit section index, e.g. "01" */
    index: string;
    /** Section label, e.g. "Work" (rendered as "01 / WORK") */
    label: string;
    /** Heading slot rendered in columns 4-12 on desktop, stacked below on mobile */
    children?: ReactNode;
    className?: string;
    /** Render on the always-dark client band */
    dark?: boolean;
}

/**
 * Shared Swiss section header: full-width 1px --rule line draws from left,
 * "01 / WORK" mono label types/fades in, followed by the heading SplitText reveal.
 */
export default function SectionRail({
    index,
    label,
    children,
    className = "",
    dark = false,
}: SectionRailProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const ruleRef = useRef<HTMLDivElement>(null);

    const fullLabel = `${index} / ${label}`;

    useGSAP(
        () => {
            const el = containerRef.current;
            const rule = ruleRef.current;
            if (!el || !rule || prefersReducedMotion()) return;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    once: true,
                },
            });

            tl.fromTo(
                rule,
                { scaleX: 0, willChange: "transform" },
                {
                    scaleX: 1,
                    duration: 0.9,
                    ease: "swissInOut",
                    clearProps: "willChange",
                },
                0
            );

            return () => {
                ScrollTrigger.getAll().forEach((st) => {
                    if (st.trigger === el) st.kill();
                });
            };
        },
        { dependencies: [fullLabel], scope: containerRef, revertOnUpdate: true }
    );

    return (
        <div ref={containerRef} className={`w-full ${className}`.trim()}>
            <div
                ref={ruleRef}
                aria-hidden="true"
                className={`h-px w-full origin-left ${dark ? "bg-[#F2F1EC]" : "bg-rule"}`}
            />
            <div className="swiss-grid items-start pt-6">
                <div className="swiss-rail">
                    <p className={`m-0 font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.02em] tabular-nums ${dark ? "text-[#8E8E88]" : "text-muted"}`}>
                        <ScrambleText text={fullLabel.toUpperCase()} delay={300} />
                    </p>
                </div>
                {children ? (
                    <div className="swiss-content min-w-0">
                        {children}
                    </div>
                ) : null}
            </div>
        </div>
    );
}
