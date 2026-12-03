"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { prefersReducedMotion, registerSwissMotion } from "@/lib/motion";

registerSwissMotion();

const NODES = ["Browser", "Next.js", "API", "Database", "Cloud deploy"];

// horizontal: 5 boxes 128 wide, 40 gap. vertical: 5 boxes 44 tall, 30 gap.
const H = { w: 800, h: 72, box: 128, gap: 40, bh: 48 };
const V = { w: 200, h: 340, bw: 200, bh: 44, gap: 74 };

function Diagram({ vertical }: { vertical: boolean }) {
    const svgRef = useRef<SVGSVGElement>(null);
    const dotRef = useRef<SVGCircleElement>(null);

    const startX = vertical ? V.w / 2 : H.box / 2;
    const startY = vertical ? V.bh / 2 : H.h / 2;
    const travel = vertical ? 4 * V.gap : 4 * (H.box + H.gap);

    useGSAP(
        () => {
            const svg = svgRef.current;
            const dot = dotRef.current;
            if (!svg || !dot || prefersReducedMotion()) return;
            const axis = vertical ? "y" : "x";
            const tl = gsap.timeline({ repeat: -1, paused: true });
            tl.fromTo(dot, { [axis]: 0 }, { [axis]: travel, duration: 2.8, ease: "none" }, 0)
                .fromTo(dot, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, 0)
                .to(dot, { opacity: 0, duration: 0.2, ease: "none" }, 2.6);
            const st = ScrollTrigger.create({
                trigger: svg,
                start: "top bottom",
                end: "bottom top",
                onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
            });
            const hold = () => tl.pause();
            const resume = () => st.isActive && tl.play();
            svg.addEventListener("pointerenter", hold);
            svg.addEventListener("pointerleave", resume);
            return () => {
                svg.removeEventListener("pointerenter", hold);
                svg.removeEventListener("pointerleave", resume);
                st.kill();
                tl.kill();
            };
        },
        { scope: svgRef, dependencies: [vertical], revertOnUpdate: true }
    );

    const nodes = NODES.map((label, i) => {
        const x = vertical ? 0 : i * (H.box + H.gap);
        const y = vertical ? i * V.gap : (H.h - H.bh) / 2;
        const w = vertical ? V.bw : H.box;
        const h = vertical ? V.bh : H.bh;
        return { label, x, y, w, h };
    });

    return (
        <svg
            ref={svgRef}
            viewBox={`0 0 ${vertical ? V.w : H.w} ${vertical ? V.h : H.h}`}
            className={vertical ? "block h-auto w-full max-w-[220px] lg:hidden" : "hidden h-auto w-full lg:block"}
            aria-hidden="true"
            data-stack-diagram={vertical ? "vertical" : "horizontal"}
        >
            {nodes.slice(0, -1).map((n, i) => {
                const next = nodes[i + 1];
                return vertical ? (
                    <line
                        key={n.label}
                        x1={V.w / 2}
                        y1={n.y + n.h}
                        x2={V.w / 2}
                        y2={next.y}
                        stroke="currentColor"
                        strokeOpacity="0.5"
                        strokeWidth="1"
                    />
                ) : (
                    <line
                        key={n.label}
                        x1={n.x + n.w}
                        y1={H.h / 2}
                        x2={next.x}
                        y2={H.h / 2}
                        stroke="currentColor"
                        strokeOpacity="0.5"
                        strokeWidth="1"
                    />
                );
            })}
            <circle ref={dotRef} cx={startX} cy={startY} r="4.5" fill="var(--accent)" />
            {nodes.map((n) => (
                <g key={n.label}>
                    <rect
                        x={n.x + 0.5}
                        y={n.y + 0.5}
                        width={n.w - 1}
                        height={n.h - 1}
                        className="stack-box"
                        stroke="currentColor"
                        strokeOpacity="0.5"
                        strokeWidth="1"
                    />
                    <text
                        x={n.x + n.w / 2}
                        y={n.y + n.h / 2}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="13"
                        fill="currentColor"
                        style={{ fontFamily: "var(--font-mono), monospace" }}
                    >
                        {n.label}
                    </text>
                </g>
            ))}
        </svg>
    );
}

/** Browser to deploy path for the custom web apps row. One orange dot travels the line. */
export default function StackDiagram() {
    return (
        <div className="service-fg text-fg" role="img" aria-label="Stack: Browser, Next.js, API, Database, Cloud deploy">
            <Diagram vertical />
            <Diagram vertical={false} />
        </div>
    );
}
