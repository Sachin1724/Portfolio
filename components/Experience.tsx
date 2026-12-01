"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useContent } from "./ContentProvider";
import type { EducationItem, ExperienceItem } from "@/types";
import SectionRail from "./SectionRail";
import SectionRule from "./SectionRule";
import SplitText from "./SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// TODO owner confirm: 10th and 12th dates and marks are unconfirmed. Data stays in
// constants; the page shows only the plain title and institute for entries carrying marks.
const isPending = (degree: string) => degree.includes("%");

interface LogRow {
    seq: string;
    title: string;
    org: string;
    date?: string;
    lines: string[];
}

// EXPERIENCE is stored newest-first for display; 01 = earliest.
const buildWork = (EXPERIENCE: ExperienceItem[]): LogRow[] => EXPERIENCE.map((e, i) => ({
    seq: String(EXPERIENCE.length - i).padStart(2, "0"),
    title: e.role,
    org: e.organization,
    date: e.duration,
    lines: e.responsibilities,
}));

const buildEdu = (EDUCATION: EducationItem[]): LogRow[] => EDUCATION.map((e, i) => {
    const pending = isPending(e.degree);
    return {
        seq: `E${EDUCATION.length - i}`,
        title: pending ? e.degree.split(",")[0] : e.degree,
        org: e.institute,
        date: pending ? undefined : e.duration,
        lines: [e.description],
    };
});

function Row({ row, branch }: { row: LogRow; branch?: boolean }) {
    return (
        <li className="exp-row relative grid grid-cols-[40px_minmax(0,1fr)] lg:grid-cols-[48px_minmax(0,1fr)_auto] gap-x-2 gap-y-1 pb-10 last:pb-0 min-w-0">
            <span
                aria-hidden="true"
                className="relative block font-mono text-[12px] leading-[1.4] text-graphite tabular-nums pl-5 pt-[0.35rem]"
            >
                <span
                    className={`exp-node absolute left-0 top-[0.7rem] block w-[10px] h-[10px] rounded-full border-2 border-ink ${
                        branch ? "bg-paper" : "bg-lime"
                    }`}
                />
                {row.seq}
            </span>
            <div className="min-w-0">
                <h3 className="font-display text-[1.375rem] lg:text-[1.75rem] leading-[1.0] uppercase tracking-[0.005em] text-ink m-0 [overflow-wrap:anywhere]">
                    {row.title}
                </h3>
                <p className="font-body text-[15px] font-medium text-ink mt-1.5 mb-0 [overflow-wrap:anywhere]">
                    {row.org}
                </p>
                {row.date ? (
                    <p className="lg:hidden font-mono text-[12px] text-graphite tabular-nums mt-1 mb-0">
                        <time>{row.date}</time>
                    </p>
                ) : null}
                <ul className="m-0 mt-3 p-0 list-none space-y-1.5">
                    {row.lines.map((line) => (
                        <li
                            key={line}
                            className="relative pl-6 font-body text-[15px] leading-[1.5] text-graphite [overflow-wrap:anywhere]"
                        >
                            <span
                                aria-hidden="true"
                                className="absolute left-0 top-[0.2rem] inline-flex w-4 h-4 items-center justify-center bg-ink text-lime-ink font-mono text-[12px] leading-none"
                            >
                                +
                            </span>
                            {line}
                        </li>
                    ))}
                </ul>
            </div>
            {row.date ? (
                <p className="hidden lg:block font-mono text-[12px] text-graphite tabular-nums text-right m-0 pt-[0.5rem]">
                    <time>{row.date}</time>
                </p>
            ) : null}
        </li>
    );
}

/**
 * SC 05 git-log style Experience + Education graph. Lane lines draw on scroll (no pin).
 */
export default function Experience() {
    const { experience, education } = useContent();
    const WORK = buildWork(experience);
    const EDU = buildEdu(education);
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                if (document.documentElement.getAttribute("data-motion") === "off") return;
                const root = sectionRef.current;
                if (!root) return;
                gsap.utils.toArray<HTMLElement>(".exp-lane", root).forEach((lane) => {
                    gsap.fromTo(
                        lane,
                        { scaleY: 0 },
                        {
                            scaleY: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: lane.parentElement,
                                start: "top 70%",
                                end: "bottom 60%",
                                scrub: 0.6,
                            },
                        }
                    );
                });
                gsap.utils.toArray<HTMLElement>(".exp-row", root).forEach((row) => {
                    const node = row.querySelector(".exp-node");
                    const body = row.querySelector(":scope > div");
                    const tl = gsap.timeline({
                        scrollTrigger: { trigger: row, start: "top 78%", once: true },
                    });
                    if (node) {
                        tl.fromTo(node, { scale: 0.4 }, { scale: 1, duration: 0.3, ease: "steps(3)" }, 0);
                    }
                    if (body) {
                        tl.fromTo(
                            body,
                            { x: -12, autoAlpha: 0 },
                            { x: 0, autoAlpha: 1, duration: 0.6, ease: "power4.out" },
                            0
                        );
                    }
                });
            });
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            id="experience"
            data-ground="paper"
            aria-labelledby="experience-heading"
            className="bg-[var(--bg)] text-[var(--fg)]"
        >
            <div className="swiss-container py-24 lg:py-36">
                <div className="swiss-grid items-start">
                    <SectionRail index="05" label="Experience" />

                    <div className="swiss-content min-w-0">
                        <div id="experience-heading" tabIndex={-1}>
                            <SplitText
                                tag="h2"
                                text="FILMOGRAPHY"
                                textAlign="left"
                                splitType="chars"
                                effect="rise"
                                mask
                                duration={0.9}
                                delay={22}
                                threshold={0.2}
                                rootMargin="-40px"
                                className="display-mask font-display text-d1 uppercase text-ink tracking-[0.01em] block pb-[0.14em]"
                            />
                        </div>
                        <p className="lede">Roles I have held, and where I study.</p>
                        <p className="font-mono text-[13px] uppercase tracking-[0.02em] m-0 -mt-6 mb-10">
                            Serving 15+ clients in web development and marketing services
                        </p>

                        <p
                            aria-hidden="true"
                            className="font-mono text-[12px] text-graphite mt-10 mb-6"
                        >
                            $ git log --graph --all
                        </p>

                        <div className="exp-log min-w-0">
                            <p
                                aria-hidden="true"
                                className="inline-block font-mono text-[12px] text-ink border border-ink px-2 py-1 mb-6"
                            >
                                main / work
                            </p>
                            <div className="relative">
                                <div
                                    aria-hidden="true"
                                    className="exp-lane absolute left-[4px] top-3 bottom-3 w-[2px] bg-ink origin-top"
                                />
                                <ol aria-label="Work history" className="m-0 p-0 list-none relative">
                                    {WORK.map((row) => (
                                        <Row key={row.seq} row={row} />
                                    ))}
                                </ol>
                            </div>

                            <div className="mt-12 mb-6" aria-hidden="true">
                                <p className="inline-block font-mono text-[12px] text-ink border border-ink border-dashed px-2 py-1 m-0">
                                    branch / education
                                </p>
                            </div>
                            <div className="relative">
                                <div
                                    aria-hidden="true"
                                    className="exp-lane absolute left-[4px] top-3 bottom-3 w-[2px] bg-ink/40 origin-top"
                                />
                                <ol aria-label="Education" className="m-0 p-0 list-none relative">
                                    {EDU.map((row) => (
                                        <Row key={row.seq} row={row} branch />
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="swiss-container">
                <SectionRule ground="paper" />
            </div>
        </section>
    );
}
