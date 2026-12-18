"use client";

import Image from "next/image";
import { useContent } from "./ContentProvider";

/**
 * "Worked with" wall: every real client logo at low opacity and greyscale on a flat tile.
 * Hovering one lifts it to full colour and dims the rest so the pointer always has a clear target.
 */
export default function Brands() {
    const { clients } = useContent();
    if (!clients.length) return null;

    return (
        <section id="clients" aria-labelledby="clients-heading" className="mx-auto w-full max-w-[2400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <h2
                id="clients-heading"
                className="m-0 max-w-[14ch] font-display text-[clamp(2.25rem,6vw,5.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-fg"
            >
                Worked with
            </h2>

            <ul className="group/wall m-0 mt-10 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:mt-14 lg:grid-cols-5 lg:gap-4">
                {clients.map((c) => {
                    const src = c.logoMono ?? c.logo;
                    const inner = (
                        <>
                            {src ? (
                                <Image
                                    src={src}
                                    alt=""
                                    width={160}
                                    height={80}
                                    className="max-h-[76px] w-auto max-w-[75%] object-contain opacity-60 grayscale transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/tile:opacity-100 group-hover/tile:grayscale-0 group-focus-visible/tile:opacity-100 group-focus-visible/tile:grayscale-0"
                                />
                            ) : (
                                <span className="px-3 text-center font-display text-[1.125rem] font-bold leading-tight text-snow/60 transition-colors duration-300 group-hover/tile:text-snow">
                                    {c.name}
                                </span>
                            )}
                            <span className="sr-only">{c.name}</span>
                        </>
                    );
                    const cls =
                        "group/tile flex aspect-[3/2] items-center justify-center rounded-[20px] border border-white/10 bg-ink no-underline transition-[opacity,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] fine:group-hover/wall:opacity-45 fine:hover:!opacity-100 hover:border-snow/60 focus-visible:border-snow/60";
                    return (
                        <li key={c.name} className="min-w-0">
                            {c.url ? (
                                <a href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} (opens in a new tab)`} className={`${cls} h-full w-full`}>
                                    {inner}
                                </a>
                            ) : (
                                <div className={`${cls} h-full w-full`}>{inner}</div>
                            )}
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
