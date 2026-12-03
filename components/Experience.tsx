"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useContent } from "./ContentProvider";
import SectionRail from "./SectionRail";
import SplitText from "./SplitText";

gsap.registerPlugin(CustomEase);
CustomEase.create("swissOut", "0.23,1,0.32,1");

const HACKATHONS = [
    { event: "BPUT Hackathon", result: "3rd position" },
    {
        event: "PMEC IEEE Edge AI National Level Hackathon",
        result: "4th position",
    },
    { event: "Trident Hackathon", result: "Selected" },
];

/**
 * 04 / EXPERIENCE: Ledger of freelance web development, existing experience entries
 * (with monochrome client logos inside the video-editor entry), Education, and Hackathons.
 */
export default function Experience() {
    const { experience, education } = useContent();

    return (
        <section
            id="experience"
            aria-labelledby="experience-heading"
            className="bg-bg text-fg"
        >
            <div className="swiss-container py-14 sm:py-20 lg:py-28">
                <SectionRail index="05" label="Experience">
                    <div id="experience-heading">
                        <SplitText
                            tag="h2"
                            text="Where I've *worked*"
                            textAlign="left"
                            splitType="lines"
                            mask
                            from={{ yPercent: 105 }}
                            to={{ yPercent: 0 }}
                            duration={0.6}
                            delay={60}
                            ease="swissOut"
                            threshold={0.2}
                            rootMargin="-40px"
                            className="font-display text-h2 tracking-[-0.02em] leading-[0.92] text-fg block w-full"
                        />
                    </div>
                    <p className="lede">
                        Work history, client roles, education and hackathon results.
                    </p>
                </SectionRail>

                <div className="swiss-grid mt-10 sm:mt-12">
                    <div className="swiss-content min-w-0 space-y-12 sm:space-y-14">
                        {/* WORK LEDGER */}
                        <div>
                            <h3 className="m-0 border-b border-rule pb-3 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                Work
                            </h3>
                            <ol className="m-0 list-none divide-y divide-hair border-b border-hair p-0">
                                <li className="ledger-row -mx-3 grid grid-cols-1 gap-2 px-3 py-6 md:grid-cols-[140px_minmax(0,1fr)] md:gap-6">
                                    <div className="font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-muted tabular-nums">
                                        <span aria-hidden="true">-</span>
                                    </div>
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                            <h4 className="m-0 font-display text-h3 tracking-[-0.02em] text-fg [overflow-wrap:anywhere]">
                                                Web developer
                                            </h4>
                                            <span className="font-sans text-[15px] text-muted">
                                                Freelance
                                            </span>
                                        </div>
                                        <p className="m-0 mt-2 font-sans text-[15px] leading-[1.55] text-fg [overflow-wrap:anywhere]">
                                            Skyro Private Limited, odia.iamsoubh.com, Dristy Marketplace.
                                        </p>
                                    </div>
                                </li>

                                {experience.map((item) => {

                                    return (
                                        <li
                                            key={`${item.role}-${item.organization}-${item.duration}`}
                                            className="ledger-row -mx-3 grid grid-cols-1 gap-2 px-3 py-6 md:grid-cols-[140px_minmax(0,1fr)] md:gap-6"
                                        >
                                            <div className="font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-muted tabular-nums">
                                                <time>{item.duration}</time>
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                                    <h4 className="m-0 font-display text-h3 tracking-[-0.02em] text-fg [overflow-wrap:anywhere]">
                                                        {item.role}
                                                    </h4>
                                                    <span className="font-sans text-[15px] text-muted [overflow-wrap:anywhere]">
                                                        {item.organization}
                                                    </span>
                                                </div>

                                                <ul className="m-0 mt-2.5 list-none space-y-1.5 p-0">
                                                    {item.responsibilities.map((line) => (
                                                        <li
                                                            key={line}
                                                            className="relative pl-4 font-sans text-[15px] leading-[1.55] text-muted [overflow-wrap:anywhere]"
                                                        >
                                                            <span
                                                                aria-hidden="true"
                                                                className="absolute left-0 top-0 font-mono text-muted"
                                                            >
                                                                +
                                                            </span>
                                                            {line}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ol>
                        </div>

                        {/* EDUCATION SUB-LEDGER */}
                        <div>
                            <h3 className="m-0 border-b border-rule pb-3 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                Education
                            </h3>
                            <ol className="m-0 list-none divide-y divide-hair border-b border-hair p-0">
                                {education.map((edu) => (
                                    <li
                                        key={`${edu.degree}-${edu.institute}`}
                                        className="ledger-row -mx-3 grid grid-cols-1 gap-2 px-3 py-5 md:grid-cols-[140px_minmax(0,1fr)] md:gap-6"
                                    >
                                        <div className="font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-muted tabular-nums">
                                            <time>{edu.duration}</time>
                                        </div>
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                                <h4 className="m-0 font-display text-h3 tracking-[-0.02em] text-fg [overflow-wrap:anywhere]">
                                                    {edu.degree}
                                                </h4>
                                                <span className="font-sans text-[15px] text-muted [overflow-wrap:anywhere]">
                                                    {edu.institute}
                                                </span>
                                            </div>
                                            <p className="m-0 mt-1.5 font-sans text-[15px] leading-[1.55] text-muted [overflow-wrap:anywhere]">
                                                {edu.description}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        {/* HACKATHONS SUB-LEDGER */}
                        <div>
                            <h3 className="m-0 border-b border-rule pb-3 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                Hackathons
                            </h3>
                            <ol className="m-0 list-none divide-y divide-hair border-b border-hair p-0">
                                {HACKATHONS.map((hack) => (
                                    <li
                                        key={hack.event}
                                        className="ledger-row -mx-3 grid grid-cols-1 gap-2 px-3 py-4 md:grid-cols-[140px_minmax(0,1fr)] md:gap-6"
                                    >
                                        <div className="font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-muted tabular-nums">
                                            {hack.result}
                                        </div>
                                        <div className="min-w-0">
                                            <span className="font-sans text-[16px] font-medium text-fg [overflow-wrap:anywhere]">
                                                {hack.event}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
