"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface GroundWipeProps {
    fromGround: "ink" | "paper";
    toGround: "ink" | "paper";
    children: React.ReactNode;
    className?: string;
}

/**
 * Hairline-edged clip-path inset wipe at ink/paper ground transitions.
 * No clip-path is applied in CSS so content stays visible if JS fails or under reduced motion.
 */
export default function GroundWipe({
    fromGround,
    toGround,
    children,
    className = "",
}: GroundWipeProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const wipeRef = useRef<HTMLDivElement>(null);
    const edgeRef = useRef<HTMLDivElement>(null);

    const hasGroundChange = fromGround !== toGround;

    useGSAP(
        () => {
            if (!hasGroundChange) return;
            const container = containerRef.current;
            const wipe = wipeRef.current;
            const edge = edgeRef.current;
            if (!container || !wipe || !edge) return;

            const mm = gsap.matchMedia();

            const runWipe = (fromClip: string) => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: container,
                        start: "top 88%",
                        once: true,
                    },
                    onStart: () => {
                        if (fromGround === "ink" && toGround === "paper") {
                            window.dispatchEvent(
                                new CustomEvent("cinema:light-leak")
                            );
                        }
                    },
                });

                tl.fromTo(
                    wipe,
                    { clipPath: fromClip },
                    {
                        clipPath: "inset(0% 0% 0% 0% round 0px)",
                        duration: 0.65,
                        ease: "power4.out",
                        clearProps: "clipPath",
                    },
                    0
                ).fromTo(
                    edge,
                    { scaleX: 0, opacity: 1 },
                    {
                        scaleX: 1,
                        opacity: 0,
                        duration: 0.65,
                        ease: "power4.out",
                        clearProps: "transform,opacity",
                    },
                    0
                );
            };

            mm.add(
                "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
                () => {
                    runWipe("inset(6% 3% 0% 3% round 20px)");
                }
            );

            mm.add(
                "(prefers-reduced-motion: no-preference) and (max-width: 1023px)",
                () => {
                    runWipe("inset(0% 2% 0% 2% round 0px)");
                }
            );
        },
        { scope: containerRef, dependencies: [hasGroundChange] }
    );

    if (!hasGroundChange) {
        return <>{children}</>;
    }

    const backdropClass = fromGround === "ink" ? "bg-ink" : "bg-paper";
    const edgeColorClass = toGround === "ink" ? "bg-paper" : "bg-ink";

    return (
        <div
            ref={containerRef}
            className={`relative ${backdropClass} ${className}`}
        >
            <div ref={wipeRef} className="relative">
                <div
                    ref={edgeRef}
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 inset-x-0 h-px ${edgeColorClass} opacity-0 origin-left z-30`}
                />
                {children}
            </div>
        </div>
    );
}
