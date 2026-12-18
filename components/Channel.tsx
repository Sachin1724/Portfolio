"use client";

import { BtnLabel } from "./Btn";
import { useContent } from "./ContentProvider";
import SectionTitle from "./SectionTitle";

/**
 * Odia web-dev teaching channel. Big headline, one proof line, then reels as a ruled list (no card grid).
 * Reels are plain link rows (no iframes on load).
 */
export default function Channel() {
    const { reels: CHANNEL_REELS, social: SOCIAL_LINKS } = useContent();

    const instagramUrl = SOCIAL_LINKS.find((s) => s.name.toLowerCase() === "instagram")?.url ?? "https://www.instagram.com/iamsachindada";
    const youtubeUrl = SOCIAL_LINKS.find((s) => s.name.toLowerCase() === "youtube")?.url ?? "https://www.youtube.com/@sachindadaorginals";

    return (
        <section id="channel" aria-labelledby="channel-heading" className="bg-bg py-16 text-fg sm:py-20 lg:py-24">
            <div className="mx-auto grid w-full max-w-[2400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
                <div className="min-w-0 lg:col-span-5">
                    <SectionTitle id="channel-heading" text="Making tech simple in Odia" className="!text-[clamp(2.5rem,6vw,5rem)] leading-[0.95]" />
                    <p className="mb-0 mt-6 max-w-[40ch] font-sans text-[17px] leading-[1.6] text-muted">Builds, AI tools and setups, explained in Odia on Instagram.</p>
                    <p className="m-0 mt-5 font-mono text-[13px] tracking-[0.02em] text-fg tabular-nums">200K+ views across Instagram, 3.7K followers</p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full sm:w-auto">
                            <BtnLabel>Instagram @iamsachindada</BtnLabel>
                            <span aria-hidden="true" className="ext-arrow">↗</span>
                        </a>
                        <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full sm:w-auto">
                            <BtnLabel>YouTube @sachindadaorginals</BtnLabel>
                            <span aria-hidden="true" className="ext-arrow">↗</span>
                        </a>
                    </div>
                </div>

                <ul className="m-0 min-w-0 list-none divide-y divide-rule border-y border-rule p-0 lg:col-span-7">
                    {CHANNEL_REELS.map((reel, index) => (
                        <li key={reel.code}>
                            <a
                                href={`https://www.instagram.com/reel/${reel.code}/`}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${reel.title}, watch on Instagram`}
                                className="tile group grid min-h-[88px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-5 text-fg no-underline sm:gap-6 sm:py-6"
                            >
                                <span aria-hidden="true" className="font-index text-[2.5rem] leading-none text-muted tabular-nums sm:text-[3.5rem]">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="font-display text-[1.125rem] font-semibold leading-[1.25] [overflow-wrap:anywhere] sm:text-[1.5rem]">{reel.title}</span>
                                <span aria-hidden="true" className="nudge-arrow text-[1.5rem] text-mark">
                                    ↗
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
