"use client";

import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { useContent } from "./ContentProvider";
import Kbd from "./Kbd";
import ThemeToggle from "./ThemeToggle";

interface NavItem {
    id: string;
    label: string;
}

/** Every id here exists on the page (Hero, Work, Services, Experience, Stack inside Experience, Contact). */
const NAV_ITEMS: NavItem[] = [
    { id: "work", label: "Work" },
    { id: "packages", label: "Packages" },
    { id: "experience", label: "Experience" },
    { id: "stack", label: "Stack" },
];

const FOCUSABLE = "a[href], button:not([disabled])";

/**
 * Floating capsule nav. Desktop: wordmark + availability, four section links, Cmd+K, theme, Onboard pill.
 * Below lg: a menu button opens a full-screen sheet (focus trapped, Esc closes, body scroll locked).
 */
export default function Nav() {
    const { social } = useContent();
    const lenis = useLenis();
    const menuBtnRef = useRef<HTMLButtonElement>(null);
    const sheetRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const [activeId, setActiveId] = useState("");
    const [shortcut, setShortcut] = useState("Ctrl");

    useEffect(() => {
        if (/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)) setShortcut("⌘");
    }, []);

    // Active link follows the section nearest the upper third of the viewport.
    useEffect(() => {
        const ids = [...NAV_ITEMS.map((i) => i.id), "contact"];
        const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
        const heights = new Map<string, number>();
        const io = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (e.isIntersecting) heights.set(e.target.id, e.intersectionRect.height);
                    else heights.delete(e.target.id);
                }
                let best = "";
                let bestH = 0;
                for (const [id, h] of heights) {
                    if (h > bestH) {
                        bestH = h;
                        best = id;
                    }
                }
                setActiveId(heights.has("stack") ? "stack" : best);
            },
            { rootMargin: "-20% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    // Close the sheet if the viewport grows to desktop.
    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px)");
        const onChange = () => mq.matches && setOpen(false);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);

    // Open sheet: lock scroll, trap Tab, Esc closes, focus returns to the button.
    useEffect(() => {
        if (!open) return;
        lenis?.stop();
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const sheet = sheetRef.current;
        const btn = menuBtnRef.current;
        sheet?.querySelector<HTMLElement>("a[href]")?.focus();

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setOpen(false);
                return;
            }
            if (e.key !== "Tab" || !sheet || !btn) return;
            const els = [btn, ...Array.from(sheet.querySelectorAll<HTMLElement>(FOCUSABLE))].filter((el) => el.getClientRects().length > 0);
            const first = els[0];
            const last = els[els.length - 1];
            const a = document.activeElement as HTMLElement | null;
            if (!a || !els.includes(a)) {
                e.preventDefault();
                (e.shiftKey ? last : first).focus();
            } else if (e.shiftKey && a === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && a === last) {
                e.preventDefault();
                first.focus();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
            lenis?.start();
            btn?.focus();
        };
    }, [open, lenis]);

    const goTo = useCallback(
        (e: React.MouseEvent<HTMLAnchorElement>, id: string, closeSheet = false) => {
            const target = document.getElementById(id);
            if (!target) return;
            e.preventDefault();
            const heading = (target.querySelector("h1, h2") as HTMLElement | null) ?? target;
            if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
            const run = () => {
                document.body.style.overflow = "";
                lenis?.start();
                if (lenis && !prefersReducedMotion()) {
                    lenis.scrollTo(target, { force: true, offset: -8, onComplete: () => heading.focus({ preventScroll: true }) });
                } else {
                    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 8, behavior: "auto" });
                    heading.focus({ preventScroll: true });
                }
            };
            if (closeSheet) {
                setOpen(false);
                window.requestAnimationFrame(run);
            } else run();
        },
        [lenis]
    );

    const openCommandMenu = () => {
        if (open) setOpen(false);
        window.dispatchEvent(new CustomEvent("command-menu:open"));
    };

    const pill =
        "inline-flex min-h-[44px] items-center rounded-full px-4 font-sans text-[14px] font-medium no-underline transition-colors duration-200";

    return (
        <header className="sticky top-3 z-40 h-0 px-3 sm:px-4">
            <nav
                aria-label="Primary"
                className="nav-capsule relative z-[60] mx-auto flex h-14 w-full max-w-[2400px] items-center justify-between gap-2 rounded-full pl-4 pr-1.5 sm:pl-5"
            >
                <div className="flex min-w-0 items-center gap-3">
                    <a
                        href="#main"
                        onClick={(e) => {
                            e.preventDefault();
                            setOpen(false);
                            if (lenis && !prefersReducedMotion()) lenis.scrollTo(0, { force: true });
                            else window.scrollTo({ top: 0 });
                        }}
                        className="inline-flex min-h-[44px] items-center whitespace-nowrap font-display text-[15px] font-bold uppercase tracking-[0.04em] text-fg no-underline"
                    >
                        Sachin Dada
                        <span lang="or" className="ml-2 hidden min-[420px]:inline font-odia text-[14px] font-semibold normal-case tracking-normal text-muted">ସଚିନ ଦାଦା</span>
                    </a>
                    <span className="hidden items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-muted sm:inline-flex">
                        <span className="status-dot" aria-hidden="true" />
                        Available
                    </span>
                </div>

                <ul className="m-0 hidden list-none items-center gap-1 p-0 lg:flex">
                    {NAV_ITEMS.map((item) => {
                        const active = activeId === item.id;
                        return (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    onClick={(e) => goTo(e, item.id)}
                                    aria-current={active ? "location" : undefined}
                                    className={`${pill} ${active ? "bg-surface-2 text-fg" : "text-muted fine:hover:text-fg"}`}
                                >
                                    {item.label}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={openCommandMenu}
                        aria-label={`Open command menu (${shortcut} K)`}
                        className="hidden h-11 items-center gap-1 rounded-full border border-hair px-3 font-mono text-[12px] text-muted transition-colors duration-200 fine:hover:border-rule fine:hover:text-fg md:inline-flex"
                    >
                        <span className="inline-flex items-center gap-1" aria-hidden="true">
                            <Kbd>{shortcut}</Kbd>
                            <Kbd>K</Kbd>
                        </span>
                    </button>
                    <ThemeToggle className="max-sm:!hidden !rounded-full" />
                    <a
                        href="#contact"
                        onClick={(e) => goTo(e, "contact")}
                        className="hidden min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full bg-fg px-5 font-sans text-[14px] font-semibold text-bg no-underline transition-colors duration-200 active:scale-[0.98] fine:hover:bg-lime fine:hover:text-ink sm:inline-flex"
                    >
                        Onboard / Hire <span aria-hidden="true">↗</span>
                    </a>
                    <button
                        ref={menuBtnRef}
                        type="button"
                        aria-expanded={open}
                        aria-controls="nav-sheet"
                        onClick={() => setOpen((v) => !v)}
                        className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-full border border-hair px-4 font-mono text-[12px] uppercase tracking-[0.08em] text-fg lg:hidden"
                    >
                        {open ? "Close" : "Menu"}
                    </button>
                </div>
            </nav>

            <div
                id="nav-sheet"
                ref={sheetRef}
                role="dialog"
                aria-modal="true"
                aria-label="Site menu"
                data-open={open ? "true" : "false"}
                data-lenis-prevent
                className="nav-sheet fixed inset-0 z-50 overflow-y-auto bg-bg px-4 pb-8 pt-24 lg:hidden"
            >
                <ul className="m-0 list-none p-0">
                    {NAV_ITEMS.map((item, i) => (
                        <li key={item.id} className="border-b border-hair">
                            <a
                                href={`#${item.id}`}
                                onClick={(e) => goTo(e, item.id, true)}
                                className="flex min-h-[64px] items-baseline gap-4 py-3 font-display text-[2.25rem] font-semibold leading-none text-fg no-underline"
                            >
                                <span className="font-mono text-[12px] font-normal tabular-nums text-muted">0{i + 1}</span>
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="mt-6 flex flex-col gap-3">
                    <a
                        href="#contact"
                        onClick={(e) => goTo(e, "contact", true)}
                        className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-fg px-6 font-sans text-[16px] font-semibold text-bg no-underline active:scale-[0.98]"
                    >
                        Onboard / Hire <span aria-hidden="true">↗</span>
                    </a>
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={openCommandMenu}
                            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-hair font-mono text-[12px] uppercase tracking-[0.08em] text-fg"
                        >
                            Jump anywhere
                        </button>
                        <ThemeToggle className="!h-12 !w-12 !rounded-full" />
                    </div>
                </div>
                <ul className="m-0 mt-8 flex list-none flex-wrap gap-x-6 gap-y-1 p-0">
                    {social.map((s) => (
                        <li key={s.name}>
                            <a
                                href={s.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[12px] uppercase tracking-[0.08em] text-muted no-underline"
                            >
                                {s.name} <span aria-hidden="true">↗</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    );
}
