"use client";

import Button from "./Button";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { registerSwissMotion, revealOnScroll } from "@/lib/motion";
import { useContent } from "./ContentProvider";
import ScrollFillText from "./ScrollFillText";
import SectionTitle from "./SectionTitle";
import Stack from "./Stack";

registerSwissMotion();

/** Hackathon results: the rank is the visual, the event name is the caption. */
const HACKATHONS = [
    { rank: "3rd", event: "BPUT Hackathon 2025" },
    { rank: "4th", event: "PMEC IEEE Edge AI National Level Hackathon" },
    { rank: "Finalist", event: "Trithon" },
    { rank: "Joined", event: "IIT Bhubaneswar Hackathon" },
];

/** Freelance clients, logos from /assets/images/clients where one is visible on a light tile. */
const CLIENTS = [
    { name: "Skyro", logo: "/assets/images/clients/skyro-logo.png" },
    { name: "odia.iamsoubh.com", logo: "/assets/images/clients/iamsoubh-face.jpg" },
    { name: "Dristy Marketplace", logo: "" },
];

const TILE = "min-w-0 rounded-[20px] border border-hair bg-surface p-5";
const DATE = "m-0 font-sans text-[12px] font-medium text-muted tabular-nums";

/**
 * Section 03 (id "experience"): sticky left column, bento of roles, education and hackathons on the right, then the Stack panel (id "stack").
 */
export default function Experience() {
    const { experience, education } = useContent();
    const root = useRef<HTMLElement>(null);

    useGSAP(() => root.current && revealOnScroll(root.current), { scope: root });

    return (
        <section id="experience" ref={root} aria-labelledby="experience-heading" className="py-16 sm:py-20 lg:py-28">
            <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-6 lg:px-10">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="min-w-0 lg:col-span-4">
                        <div className="lg:sticky lg:top-24">
                            <p aria-hidden="true" className="m-0 font-index text-[3.5rem] leading-[0.9] sm:text-index text-fg tabular-nums">
                                03
                            </p>
                            <div className="mt-3 sm:mt-4">
                                <SectionTitle id="experience-heading" text="Developer journey" />
                            </div>
                            <div className="mt-6 sm:mt-8">
                                <Button href="/assets/Resume_New.pdf" target="_blank" variant="secondary" icon="download">
                                    Download resume (PDF)
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="min-w-0 lg:col-span-8">
                        <ScrollFillText
                            text="I write the code and cut the video. Editing taught me pacing, and pacing shows in how a page loads, reveals and responds."
                            className="m-0 mb-10 max-w-[26ch] font-display text-[clamp(1.5rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-fg sm:mb-16"
                        />
                        <ul data-reveal className="m-0 grid list-none grid-flow-row-dense grid-cols-2 gap-3 p-0 lg:grid-cols-3">
                            <li className={`${TILE} col-span-2`}>
                                <p className={DATE}>2023 to now · Freelance</p>
                                <h3 className="m-0 mt-2 font-display text-h3 font-semibold text-fg">Full-stack web and desktop developer</h3>
                                <ul className="m-0 mt-5 flex list-none flex-wrap items-center gap-2 p-0">
                                    {CLIENTS.map((c) => (
                                        <li key={c.name} className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-hair bg-bg px-3 font-sans text-[13px] font-medium text-fg">
                                            {c.logo ? <Image src={c.logo} alt="" width={22} height={22} className="size-[22px] rounded-full object-contain" /> : null}
                                            {c.name}
                                        </li>
                                    ))}
                                </ul>
                            </li>

                            {experience.map((item) => (
                                <li key={`${item.role}-${item.organization}`} className={TILE}>
                                    <p className={DATE}>{item.duration}</p>
                                    <h3 className="m-0 mt-2 font-display text-[1.125rem] font-semibold leading-tight text-fg [overflow-wrap:anywhere]">{item.role}</h3>
                                    <p className="m-0 mt-1 font-sans text-[13px] text-muted">{item.organization}</p>
                                    {item.responsibilities.length ? (
                                        <details className="group mt-3">
                                            <summary className="cursor-pointer list-none font-sans text-[13px] font-semibold text-accent [&::-webkit-details-marker]:hidden">
                                                <span className="group-open:hidden">More</span>
                                                <span className="hidden group-open:inline">Less</span>
                                            </summary>
                                            <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 p-0">
                                                {item.responsibilities.map((line) => (
                                                    <li key={line} className="font-sans text-[13px] leading-[1.5] text-muted [overflow-wrap:anywhere]">
                                                        {line}
                                                    </li>
                                                ))}
                                            </ul>
                                        </details>
                                    ) : null}
                                </li>
                            ))}

                            {education.map((edu) => (
                                <li key={edu.degree} className={`${TILE} flex items-center gap-4`}>
                                    {/bput|biju patnaik/i.test(edu.institute) ? (
                                        <Image src="/assets/images/clients/client-4.png" alt="" width={48} height={48} className="size-12 shrink-0 object-contain" />
                                    ) : null}
                                    <div className="min-w-0">
                                        <p className={DATE}>{edu.duration}</p>
                                        <h3 className="m-0 mt-1 font-display text-[1.125rem] font-semibold leading-tight text-fg [overflow-wrap:anywhere]">{edu.degree}</h3>
                                        <p className="m-0 mt-1 font-sans text-[13px] text-muted">{edu.institute}</p>
                                    </div>
                                </li>
                            ))}

                            {HACKATHONS.map((h) => (
                                <li key={h.event} className={`${TILE} flex flex-col`}>
                                    <p className="m-0 font-index text-[2.5rem] leading-none text-fg tabular-nums">{h.rank}</p>
                                    <p className="m-0 mt-auto pt-4 font-sans text-[13px] font-medium leading-snug text-fg [overflow-wrap:anywhere]">{h.event}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-16 lg:mt-24">
                    <Stack />
                </div>
            </div>
        </section>
    );
}
