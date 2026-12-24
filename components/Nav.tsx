"use client";

import { useLenis } from "lenis/react";
import type { MouseEvent } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { SwapIcon } from "./Button";
import CardNav, { type CardNavItem, type CardNavLink } from "./CardNav";

const ITEMS: CardNavItem[] = [
    {
        label: "Work",
        description: "Systems, stores and sites that run real businesses.",
        links: [
            { label: "Shipped builds", href: "#work" },
            { label: "Worked with", href: "#clients" },
        ],
    },
    {
        label: "Packages",
        description: "What I build, by sector. Each one starts with a call.",
        bgColor: "var(--accent)",
        textColor: "var(--on-accent)",
        links: [
            { label: "See the packages", href: "#packages" },
            { label: "Book a call", href: "#contact" },
        ],
    },
    {
        label: "About",
        description: "Developer and video editor from Odisha.",
        links: [
            { label: "Experience", href: "#experience" },
            { label: "Stack and gear", href: "#stack" },
            { label: "Resume (PDF)", href: "/assets/Resume_New.pdf" },
        ],
    },
    {
        label: "Contact",
        description: "Email or DM. I read every brief myself.",
        links: [
            { label: "Email", href: "mailto:sachinmallickff.19@gmail.com" },
            { label: "Instagram DM", href: "https://ig.me/m/iamsachindada" },
            { label: "Search the site", action: "search" },
        ],
    },
];

const Logo = (
    <span className="inline-flex items-center gap-2 font-display text-[15px] font-bold uppercase tracking-[0.04em]">
        <span className="status-dot" aria-hidden="true" />
        Sachin Dada
        <span lang="or" className="hidden font-odia text-[14px] font-semibold normal-case tracking-normal opacity-70 min-[420px]:inline">
            ସଚିନ ଦାଦା
        </span>
    </span>
);

/** Floating CardNav (React Bits) over the page: section cards, one accent CTA, search as a menu action. */
export default function Nav() {
    const lenis = useLenis();

    const scrollTo = (hash: string) => {
        const target = document.querySelector<HTMLElement>(hash);
        if (!target) return;
        if (lenis && !prefersReducedMotion()) lenis.scrollTo(target, { force: true, offset: -8 });
        else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 8 });
    };

    const onLinkClick = (link: CardNavLink, _item: CardNavItem, event: MouseEvent<HTMLElement>) => {
        if (link.action === "search") window.dispatchEvent(new Event("command-menu:open"));
        else if (link.href?.startsWith("#")) {
            event.preventDefault();
            scrollTo(link.href);
        }
    };

    return (
        <header className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-40 px-3 sm:px-4">
            <CardNav
                logo={Logo}
                logoAlt="Sachin Dada, back to the top"
                logoHref="#hero"
                items={ITEMS}
                cta={{
                    label: (
                        <>
                            <span>Book a call</span>
                            <SwapIcon icon="arrow" />
                        </>
                    ),
                    href: "#contact",
                    onClick: (event) => {
                        event.preventDefault();
                        scrollTo("#contact");
                    },
                }}
                ariaLabel="Main"
                cardEffect="rise"
                openOn="click"
                maxWidth={1040}
                cardHeight={168}
                onLinkClick={onLinkClick}
            />
        </header>
    );
}
