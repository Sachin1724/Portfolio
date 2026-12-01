"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, useGSAP);

interface SectionRuleProps {
    ground?: "ink" | "paper";
    className?: string;
}

/**
 * DrawSVG section hairline that draws itself left-to-right on scroll-in
 * and remains static under prefers-reduced-motion.
 */
export default function SectionRule({
    ground,
    className = "",
}: SectionRuleProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<SVGLineElement>(null);

    useGSAP(
        () => {
            const container = containerRef.current;
            const line = lineRef.current;
            if (!container || !line) return;

            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.fromTo(
                    line,
                    { drawSVG: "0% 0%" },
                    {
                        drawSVG: "0% 100%",
                        duration: 0.5,
                        ease: "power4.out",
                        scrollTrigger: {
                            trigger: container,
                            start: "top 85%",
                            once: true,
                        },
                    }
                );
            });
        },
        { scope: containerRef }
    );

    const colorClass =
        ground === "ink"
            ? "text-paper/25"
            : ground === "paper"
              ? "text-ink"
              : "text-[var(--border)]";

    return (
        <div
            ref={containerRef}
            aria-hidden="true"
            className={`w-full overflow-hidden ${colorClass} ${className}`}
        >
            <svg
                viewBox="0 0 1000 1"
                preserveAspectRatio="none"
                className="block w-full h-px overflow-visible"
            >
                <line
                    ref={lineRef}
                    x1="0"
                    y1="0.5"
                    x2="1000"
                    y2="0.5"
                    stroke="currentColor"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>
        </div>
    );
}
