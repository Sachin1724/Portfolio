"use client";

import Image from "next/image";
import { useState } from "react";
import type { ClientItem } from "@/types";
import { useContent } from "./ContentProvider";

/**
 * "Worked with" strip: every real client mark in one row that scrolls on its own, edge to edge.
 * Marks rest greyscale and low opacity, a hovered or focused one lifts to full colour. A pause button stops the scroll.
 */
function Mark({ c, hidden }: { c: ClientItem; hidden: boolean }) {
    const mono = Boolean(c.logoMono);
    const src = c.logoMono ?? c.logo;
    const body = src ? (
        <Image
            src={src}
            alt=""
            width={mono ? 160 : 72}
            height={72}
            className={
                mono
                    ? "h-10 w-auto max-w-[150px] object-contain brightness-0 dark:invert"
                    : "size-[72px] rounded-full object-cover grayscale transition-[filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/mark:grayscale-0 group-focus-visible/mark:grayscale-0"
            }
        />
    ) : (
        <span className="whitespace-nowrap font-display text-[1.5rem] font-bold tracking-[-0.03em]">{c.name}</span>
    );
    const cls =
        "group/mark flex h-[88px] shrink-0 items-center px-8 text-fg no-underline opacity-55 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] fine:hover:opacity-100 focus-visible:opacity-100";
    return (
        <li className="shrink-0">
            {c.url ? (
                <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${c.name} (opens in a new tab)`}
                    tabIndex={hidden ? -1 : undefined}
                    className={cls}
                >
                    {body}
                </a>
            ) : (
                <div className={cls}>
                    {body}
                    {hidden ? null : <span className="sr-only">{c.name}</span>}
                </div>
            )}
        </li>
    );
}

export default function Brands() {
    const { clients } = useContent();
    const [paused, setPaused] = useState(false);
    if (!clients.length) return null;

    const row = (hidden: boolean) => (
        <ul aria-hidden={hidden || undefined} className="m-0 flex shrink-0 list-none items-center p-0">
            {clients.map((c) => (
                <Mark key={c.name} c={c} hidden={hidden} />
            ))}
        </ul>
    );

    return (
        <section id="clients" aria-labelledby="clients-heading" className="w-full py-16 lg:py-24">
            <div className="mx-auto flex w-full max-w-[2400px] items-end justify-between gap-4 px-4 sm:px-6 lg:px-10">
                <h2
                    id="clients-heading"
                    className="m-0 font-display text-[clamp(2.25rem,6vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-fg"
                >
                    Worked with
                </h2>
                <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-pressed={paused}
                    aria-label={paused ? "Play the client strip" : "Pause the client strip"}
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-hair text-fg transition-colors duration-200 fine:hover:border-fg"
                >
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                        {paused ? <path d="M2 1v10l9-5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
                    </svg>
                </button>
            </div>

            <div className="marquee marquee-slow mt-10 w-full overflow-hidden lg:mt-14" data-paused={paused || undefined}>
                <div className="marquee-track flex w-max">
                    {row(false)}
                    {row(true)}
                </div>
            </div>
        </section>
    );
}
