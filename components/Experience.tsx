"use client";

import Asterisk from "./Asterisk";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { registerSwissMotion, revealOnScroll } from "@/lib/motion";
import { useContent } from "./ContentProvider";
import Magnetic from "./Magnetic";
import ScrollFillText from "./ScrollFillText";
import SectionTitle from "./SectionTitle";
import Stack from "./Stack";

registerSwissMotion();

const HACKATHONS = [
    { result: "3rd position", event: "BPUT Hackathon" },
    { result: "Selected", event: "Trident Hackathon" },
    { result: "4th position", event: "PMEC IEEE Edge AI National Level Hackathon" },
];

const ROW = "grid grid-cols-1 gap-2 py-7 md:grid-cols-[150px_minmax(0,1fr)] md:gap-6";
const DATE = "font-mono text-[12px] uppercase tracking-[0.08em] text-muted tabular-nums";

/**
 * Section 03 (id "experience"): sticky left column, hairline ledger on the right, then the Stack panel (id "stack").
 */
export default function Experience() {
    const { experience, education } = useContent();
    const root = useRef<HTMLElement>(null);

    useGSAP(() => root.current && revealOnScroll(root.current), { scope: root });

    return (
        <section id="experience" ref={root} aria-labelledby="experience-heading" className="py-16 sm:py-20 lg:py-28">
            <div className="mx-auto w-full max-w-[2400px] px-4 sm:px-6 lg:px-10">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="min-w-0 lg:col-span-4">
                        <div className="lg:sticky lg:top-24">
                            <p aria-hidden="true" className="m-0 font-index text-index leading-[0.9] text-fg tabular-nums">
                                03
                            </p>
                            <div className="mt-4">
                                <SectionTitle id="experience-heading" text="Builder & Editor" />
                            </div>
                            <div className="mt-8">
                                <Magnetic>
                                    <a
                                        href="/assets/Resume_New.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary min-h-[52px] px-7"
                                    >
                                        Download Resume (PDF) <Asterisk />
                                    </a>
                                </Magnetic>
                            </div>
                        </div>
                    </div>

                    <div className="min-w-0 lg:col-span-8">
                        <ScrollFillText
                            text="I write the code and cut the video. Editing taught me pacing, and pacing shows in how a page loads, reveals and responds."
                            className="m-0 mb-12 max-w-[26ch] font-display text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-fg sm:mb-16"
                        />
                        <ol data-reveal className="m-0 list-none divide-y divide-hair border-y border-hair p-0">
                            <li className={`${ROW} rounded-xl px-0 transition-colors duration-200 fine:hover:bg-surface md:px-3`}>
                                <p className={`m-0 ${DATE}`}>2023 - Present</p>
                                <div className="min-w-0">
                                    <h3 className="m-0 font-display text-h3 font-semibold text-fg">Full-Stack Web &amp; Desktop Developer</h3>
                                    <p className="m-0 mt-1 font-sans text-[15px] text-muted">Freelance</p>
                                    <p className="mb-0 mt-3 font-sans text-[15px] leading-[1.6] text-fg">
                                        Skyro Private Limited (e-commerce site and billing), odia.iamsoubh.com (site and e-commerce pages), Dristy Marketplace (B2B
                                        quick-commerce) and Solaris (solar panel management system).
                                    </p>
                                </div>
                            </li>

                            {experience.length === 0 ? (
                                <li className="py-7 font-sans text-[15px] text-muted">No other roles listed yet.</li>
                            ) : (
                                experience.map((item) => (
                                    <li key={`${item.role}-${item.organization}`} className={`${ROW} rounded-xl px-0 transition-colors duration-200 fine:hover:bg-surface md:px-3`}>
                                        <p className={`m-0 ${DATE}`}>{item.duration}</p>
                                        <div className="min-w-0">
                                            <h3 className="m-0 font-display text-h3 font-semibold text-fg [overflow-wrap:anywhere]">{item.role}</h3>
                                            <p className="m-0 mt-1 font-sans text-[15px] text-muted">{item.organization}</p>
                                            <ul className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0">
                                                {item.responsibilities.map((line) => (
                                                    <li key={line} className="flex gap-3 font-sans text-[15px] leading-[1.6] text-muted">
                                                        <span aria-hidden="true" className="font-mono">
                                                            +
                                                        </span>
                                                        <span className="[overflow-wrap:anywhere]">{line}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </li>
                                ))
                            )}

                            {education.map((edu) => (
                                <li key={edu.degree} className={`${ROW} rounded-xl px-0 transition-colors duration-200 fine:hover:bg-surface md:px-3`}>
                                    <p className={`m-0 ${DATE}`}>{edu.duration}</p>
                                    <div className="min-w-0">
                                        <h3 className="m-0 font-display text-h3 font-semibold text-fg [overflow-wrap:anywhere]">{edu.degree}</h3>
                                        <p className="m-0 mt-1 font-sans text-[15px] text-muted">{edu.institute}</p>
                                    </div>
                                </li>
                            ))}

                            <li className={`${ROW} rounded-xl px-0 md:px-3`}>
                                <p className={`m-0 ${DATE}`}>Hackathons</p>
                                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                                    {HACKATHONS.map((h) => (
                                        <li key={h.event} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                            <span className="rounded-full bg-lime px-3 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.04em] text-ink">
                                                {h.result}
                                            </span>
                                            <span className="font-sans text-[16px] font-medium text-fg [overflow-wrap:anywhere]">{h.event}</span>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        </ol>
                    </div>
                </div>

                <div className="mt-16 lg:mt-24">
                    <Stack />
                </div>
            </div>
        </section>
    );
}
