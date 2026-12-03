"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { prefersReducedMotion, registerSwissMotion } from "@/lib/motion";
import type { ClientItem } from "@/types";
import { useContent } from "./ContentProvider";
import SectionRail from "./SectionRail";
import SplitText from "./SplitText";

registerSwissMotion();

type Style = NonNullable<ClientItem["wordmark"]>;

/** Each wordmark style is a different typographic voice so the wall reads like a set of logos. */
function Wordmark({ client }: { client: ClientItem }) {
    const style: Style = client.wordmark ?? "heavy";
    const name = client.name;
    if (style === "stacked") {
        const [first, ...rest] = name.split(" ");
        return (
            <span className="wm wm-stacked">
                <span className="wm-top">{first}</span>
                {rest.length ? <span className="wm-sub">{rest.join(" ")}</span> : null}
            </span>
        );
    }
    return <span className={`wm wm-${style}`}>{name}</span>;
}

function Cell({ client }: { client: ClientItem }) {
    const inner = (
        <span className="wall-mask">
            <span className="wall-rise">
                {client.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={client.logo}
                        alt=""
                        width={72}
                        height={72}
                        loading="lazy"
                        className="wall-avatar"
                    />
                ) : null}
                {client.logoMono ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={client.logoMono}
                        alt={client.name}
                        loading="lazy"
                        className="wall-logo"
                    />
                ) : client.logo ? (
                    <span className="wall-name">{client.name}</span>
                ) : (
                    <Wordmark client={client} />
                )}
                {client.credit ? <span className="wall-credit">{client.credit}</span> : null}
            </span>
        </span>
    );
    return (
        <li className="wall-cell">
            {client.url ? (
                <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wall-link"
                    aria-label={`${client.name} (opens in a new tab)`}
                >
                    {inner}
                    <span aria-hidden="true" className="wall-arrow">
                        ↗
                    </span>
                </a>
            ) : (
                <div className="wall-link wall-static">{inner}</div>
            )}
        </li>
    );
}

/** 02 / CLIENTS: the page's one always-dark band with a wordmark wall. */
export default function ClientWall() {
    const { clients } = useContent();
    const gridRef = useRef<HTMLUListElement>(null);

    useGSAP(
        () => {
            const grid = gridRef.current;
            if (!grid || prefersReducedMotion()) return;
            const rises = grid.querySelectorAll(".wall-rise");
            if (!rises.length) return;
            gsap.fromTo(
                rises,
                { yPercent: 110, willChange: "transform" },
                {
                    yPercent: 0,
                    duration: 0.7,
                    stagger: 0.04,
                    ease: "swissOut",
                    clearProps: "transform,willChange",
                    scrollTrigger: { trigger: grid, start: "top 88%", once: true },
                }
            );
            return () => {
                ScrollTrigger.getAll().forEach((st) => {
                    if (st.trigger === grid) st.kill();
                });
            };
        },
        { scope: gridRef, dependencies: [clients.length], revertOnUpdate: true }
    );

    return (
        <section
            id="clients"
            aria-labelledby="clients-heading"
            className="wall-band"
        >
            <div className="swiss-container py-14 sm:py-20 lg:py-28">
                <SectionRail index="02" label="Clients" dark>
                    <div id="clients-heading">
                        <SplitText
                            tag="h2"
                            text="People I've *built* for"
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
                            className="font-display text-h2 tracking-[-0.02em] leading-[0.92] text-[#F2F1EC] block w-full"
                        />
                    </div>
                    <p className="lede" style={{ color: "#8E8E88" }}>
                        Websites, stores and video work for brands across Odisha and beyond.
                    </p>
                </SectionRail>

                <div className="wall-frame mt-10 sm:mt-14">
                <ul ref={gridRef} className="wall-grid m-0 list-none p-0">
                    {clients.map((client) => (
                        <Cell key={client.name} client={client} />
                    ))}
                </ul>
                </div>
            </div>
        </section>
    );
}
