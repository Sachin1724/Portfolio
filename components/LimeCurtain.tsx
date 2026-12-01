"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * One-shot lime band wipe that plays once when Contact enters the viewport,
 * then removes itself. Hidden at rest and under prefers-reduced-motion.
 */
export default function LimeCurtain() {
    const triggerRef = useRef<HTMLDivElement>(null);
    const curtainRef = useRef<HTMLDivElement>(null);
    const [reducedMotion, setReducedMotion] = useState(false);
    const [completed, setCompleted] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () => setReducedMotion(mq.matches);
        sync();
        mq.addEventListener("change", sync);
        return () => mq.removeEventListener("change", sync);
    }, []);

    useGSAP(
        () => {
            if (reducedMotion || completed) return;
            const trigger = triggerRef.current;
            const curtain = curtainRef.current;
            if (!trigger || !curtain) return;

            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.set(curtain, { visibility: "hidden", opacity: 0, yPercent: 100 });

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger,
                        start: "top 85%",
                        once: true,
                    },
                    onStart: () => {
                        gsap.set(curtain, { visibility: "visible", opacity: 1 });
                    },
                    onComplete: () => {
                        gsap.set(curtain, { visibility: "hidden", opacity: 0 });
                        setCompleted(true);
                    },
                });

                tl.fromTo(
                    curtain,
                    { yPercent: 100 },
                    { yPercent: -100, ease: "power3.inOut", duration: 0.6 }
                );
            });
        },
        { scope: triggerRef, dependencies: [reducedMotion, completed] }
    );

    if (reducedMotion || completed) {
        return null;
    }

    return (
        <>
            <div
                ref={triggerRef}
                aria-hidden="true"
                className="relative h-px w-full pointer-events-none"
            />
            <div
                ref={curtainRef}
                aria-hidden="true"
                className="fixed inset-0 z-40 bg-lime pointer-events-none invisible opacity-0 will-change-transform"
            />
        </>
    );
}
