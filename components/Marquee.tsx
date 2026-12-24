"use client";

import { useState } from "react";

const ITEMS = ["Websites", "Shopify stores", "AI models", "Fine-tuning", "Web apps", "Landing pages", "Android apps"];

/** Service ticker under the hero. CSS-only motion (transform), paused by the button or by reduced motion. */
export default function Marquee() {
    const [paused, setPaused] = useState(false);
    const row = (hidden: boolean) => (
        <ul aria-hidden={hidden || undefined} className="m-0 flex shrink-0 list-none items-center gap-8 p-0 pr-8">
            {ITEMS.map((t) => (
                <li key={t} className="flex items-center gap-8 whitespace-nowrap font-display text-[clamp(1.5rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-fg">
                    {t}
                    <span aria-hidden="true" className="size-2 rotate-45 bg-accent" />
                </li>
            ))}
        </ul>
    );

    return (
        <div className="relative mx-auto flex w-full max-w-[2400px] items-center gap-4 px-5 py-6 sm:px-6 sm:py-10 lg:px-10 lg:py-14">
            <div className="marquee min-w-0 flex-1 overflow-hidden" data-paused={paused || undefined}>
                <div className="marquee-track flex w-max">
                    {row(false)}
                    {row(true)}
                </div>
            </div>
            <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-pressed={paused}
                aria-label={paused ? "Play the services ticker" : "Pause the services ticker"}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-hair text-fg transition-colors duration-200 fine:hover:border-fg"
            >
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                    {paused ? <path d="M2 1v10l9-5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
                </svg>
            </button>
        </div>
    );
}
