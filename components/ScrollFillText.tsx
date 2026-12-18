"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { prefersReducedMotion, registerSwissMotion } from "@/lib/motion";

registerSwissMotion();

/** Words fill from faint to full as the block scrolls through the viewport (scrubbed). Final state is fully readable. */
export default function ScrollFillText({ text, className = "" }: { text: string; className?: string }) {
    const ref = useRef<HTMLParagraphElement>(null);

    useGSAP(
        () => {
            const el = ref.current;
            if (!el || prefersReducedMotion()) return;
            gsap.fromTo(
                gsap.utils.toArray<HTMLElement>("[data-w]", el),
                { opacity: 0.2 },
                {
                    opacity: 1,
                    ease: "none",
                    stagger: 0.1,
                    scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: true },
                }
            );
        },
        { scope: ref }
    );

    return (
        <p ref={ref} className={className}>
            {text.split(" ").map((w, i) => (
                <span key={i}>
                    <span data-w className="inline-block">
                        {w}
                    </span>{" "}
                </span>
            ))}
        </p>
    );
}
