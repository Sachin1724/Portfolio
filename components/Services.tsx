"use client";

import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { pressSpark, prefersReducedMotion, registerSwissMotion, revealOnScroll } from "@/lib/motion";
import type { PackageItem } from "@/types";
import { useContent } from "./ContentProvider";
import { Plus } from "lucide-react";
import Button from "./Button";
import SectorArt, { type SectorKind } from "./SectorArt";
import SectionTitle from "./SectionTitle";

registerSwissMotion();
gsap.registerPlugin(Flip);

/** The one tier set on dark, like Stripe's featured plan. */
const FEATURED = "webdev";

/** The three main offers, in display order (featured in the middle). The rest show as a single "also" row. */
const MAIN = ["shopify", "webdev", "ai"];

/** Per-sector colour, read by SectorArt through CSS variables. ink = darker shade for the + icon (3:1 on white). */
const TONES: Record<string, React.CSSProperties> = {
    red: { "--tone": "#FF2D55", "--tone-mid": "#FF8FA6", "--tone-soft": "#FFE1E8", "--tone-ink": "#D1103A" } as React.CSSProperties,
    orange: { "--tone": "#FF7A00", "--tone-mid": "#FFB366", "--tone-soft": "#FFE9D4", "--tone-ink": "#B85400" } as React.CSSProperties,
    green: { "--tone": "#00C46A", "--tone-mid": "#6FE3A8", "--tone-soft": "#D7F8E6", "--tone-ink": "#007A42" } as React.CSSProperties,
    blue: { "--tone": "#304B8E", "--tone-mid": "#83D7EA", "--tone-soft": "#CFEAF2", "--tone-ink": "#304B8E" } as React.CSSProperties,
};

/** Sector tiles: icon + short line; tapping one opens its workflow. */
const SECTORS = [
    {
        name: "Healthcare and medical",
        sub: "Clinic sites and booking",
        work: "Clinic and hospital sites, appointment booking, patient enquiry forms.",
        art: "health" as SectorKind,
        tone: "red",
        flow: [
            { t: "Patient finds you", d: "Fast clinic or hospital site" },
            { t: "Picks a slot", d: "Appointment booking" },
            { t: "Sends details", d: "Patient enquiry form" },
            { t: "You confirm", d: "Request lands with you" },
        ],
        gives: ["Clinic or hospital site", "Appointment booking", "Patient enquiry forms", "Works on any phone"],
    },
    {
        name: "AI models",
        sub: "Custom and fine-tuned models",
        work: "Custom model development, fine-tuning on your own data, AI features inside your product.",
        art: "ai" as SectorKind,
        tone: "blue",
        points: ["Fine-tuning open models on your data", "Custom models for one job, done well", "Chat, search and automation inside your app", "Runs on your server or the cloud"],
        flow: [
            { t: "Your data", d: "Documents, records, examples" },
            { t: "Fine-tune", d: "Open model trained on it" },
            { t: "One job, done well", d: "A custom model" },
            { t: "Inside your app", d: "Chat, search, automation" },
        ],
        gives: ["Fine-tuning on your data", "Custom models", "Chat, search and automation", "Your server or the cloud"],
    },
    {
        name: "Real estate",
        sub: "Listings and lead capture",
        work: "Project landing pages, property listings and lead capture that reaches your phone.",
        art: "realestate" as SectorKind,
        tone: "orange",
        flow: [
            { t: "Buyer clicks", d: "Ad, search or a shared link" },
            { t: "Project page", d: "Plans, photos, location" },
            { t: "Leaves details", d: "Lead capture form" },
            { t: "Your phone rings", d: "Lead reaches you at once" },
        ],
        gives: ["Project landing pages", "Property listings", "Lead capture", "Leads on your phone"],
    },
    {
        name: "E-commerce and Shopify",
        sub: "Stores with checkout",
        work: "Stores with checkout, billing and inventory kept in step. Built Skyrostore and Dristy.",
        art: "shop" as SectorKind,
        tone: "green",
        flow: [
            { t: "Browse", d: "Product catalogue" },
            { t: "Checkout", d: "Online payment" },
            { t: "Bill", d: "Invoice on every order" },
            { t: "Stock updates", d: "Inventory kept in step" },
        ],
        gives: ["Store with checkout", "Billing and invoices", "Inventory in step", "Shopify or custom"],
    },
    {
        name: "Landing pages",
        sub: "One page per campaign",
        work: "One fast page for a launch or a campaign, built to turn visits into enquiries.",
        art: "landing" as SectorKind,
        tone: "red",
        flow: [
            { t: "Campaign", d: "Launch, ad or post" },
            { t: "One fast page", d: "Loads in a blink" },
            { t: "Clear action", d: "One button, one form" },
            { t: "Enquiry", d: "Lands in your inbox" },
        ],
        gives: ["One focused page", "Built for speed", "Enquiry form", "Ready for your campaign"],
    },
    {
        name: "Web apps",
        sub: "Dashboards and admin",
        work: "Dashboards, logins, APIs and an admin panel your team can edit.",
        art: "webapp" as SectorKind,
        tone: "blue",
        flow: [
            { t: "Sign in", d: "Logins for your team" },
            { t: "Dashboard", d: "The numbers that matter" },
            { t: "API", d: "Talks to your other tools" },
            { t: "Admin panel", d: "Your team edits content" },
        ],
        gives: ["Logins", "Dashboards", "APIs", "Admin panel"],
    },
];

/** Section 02 (id "packages"): number-left header, sectors grid, then three Stripe-style tier cards plus an "also" row: no prices, each card books a call, one dark featured tier. */
export default function Services() {
    const { packages } = useContent();
    const lenis = useLenis();
    const root = useRef<HTMLElement>(null);
    const list = useRef<HTMLUListElement>(null);
    const [open, setOpen] = useState<number | null>(null);

    // The tapped row morphs into a wide panel (GSAP Flip): grid cells reflow, the drawing grows, then the diagram plays in.
    const toggle = (i: number) => {
        const next = open === i ? null : i;
        if (!list.current || prefersReducedMotion()) {
            setOpen(next);
            return;
        }
        const state = Flip.getState(list.current.querySelectorAll("[data-flip], .sector-art"));
        flushSync(() => setOpen(next));
        Flip.from(state, { duration: 0.6, ease: "power3.inOut", nested: true });
        const panel = list.current.querySelector("[data-panel]");
        if (panel) gsap.fromTo(panel, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, delay: 0.25, ease: "power3.out", clearProps: "transform,opacity" });
    };

    const toContact = (e: React.MouseEvent<HTMLElement>) => {
        const target = document.getElementById("contact");
        if (!target) return;
        e.preventDefault();
        if (lenis && !prefersReducedMotion()) lenis.scrollTo(target, { force: true, offset: -8 });
        else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 8 });
    };

    useGSAP(() => root.current && revealOnScroll(root.current), { scope: root });

    // Falls back to every package if an admin edit renamed the main ids.
    const picked = MAIN.map((id) => packages.find((p) => p.id === id)).filter((p): p is PackageItem => Boolean(p));
    const main = picked.length ? picked : packages;
    const others = packages.filter((p) => !main.includes(p));

    // Phase 2 listens for "select-package" (detail = package id); Contact already pre-selects the matching chip.
    const selectPackage = (pkg: PackageItem) => {
        const target = document.getElementById("contact");
        window.dispatchEvent(new CustomEvent("select-package", { detail: pkg.id }));
        if (!target) return;
        if (lenis && !prefersReducedMotion()) lenis.scrollTo(target, { force: true, offset: -8 });
        else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 8 });
    };

    return (
        <section id="packages" ref={root} aria-labelledby="packages-heading" className="py-16 sm:py-24 lg:py-32">
            <div className="mx-auto w-full max-w-[2400px] px-5 sm:px-6 lg:px-10">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-4 lg:grid-cols-12 lg:gap-8">
                    <span aria-hidden="true" className="font-index text-[clamp(3.5rem,16vw,13rem)] leading-[0.8] text-fg tabular-nums lg:col-span-4">
                        02
                    </span>
                    <div className="min-w-0 lg:col-span-8 lg:pb-2">
                        <SectionTitle id="packages-heading" text="Packages" />
                    </div>
                </div>

                {/* Sectors */}
                <div className="mt-12 lg:mt-16">
                    <h3 className="m-0 font-display text-h3 font-semibold text-fg">Sectors I build for</h3>
                    <ul ref={list} className="m-0 mt-6 grid list-none grid-flow-row-dense grid-cols-2 gap-3 p-0 lg:grid-cols-3">
                        {SECTORS.map((s, i) => {
                            const isOpen = open === i;
                            return (
                                <li
                                    key={s.name}
                                    data-reveal
                                    data-flip
                                    style={TONES[s.tone]}
                                    className={`group/tile relative flex min-w-0 flex-col overflow-hidden rounded-[16px] border border-hair ${
                                        isOpen ? "col-span-2 bg-panel shadow-[0_12px_40px_rgba(22,36,74,0.10)] lg:col-span-3" : "bg-surface"
                                    }`}
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={`sector-panel-${i}`}
                                        aria-label={`${s.name}: ${isOpen ? "close workflow" : "show how it works"}`}
                                        onClick={() => toggle(i)}
                                        className={`relative w-full p-4 text-left sm:p-6 ${isOpen ? "sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,320px)] sm:items-center sm:gap-6" : ""}`}
                                    >
                                        <Plus
                                            aria-hidden="true"
                                            size={18}
                                            strokeWidth={2.25}
                                            className={`absolute right-3 top-3 text-[var(--tone-ink)] transition-transform duration-300 sm:right-4 sm:top-4 ${isOpen ? "rotate-45" : ""}`}
                                        />
                                        <SectorArt
                                            kind={s.art}
                                            className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-active/tile:scale-[1.06] fine:group-hover/tile:scale-[1.04] ${
                                                isOpen ? "mx-auto mb-4 h-32 w-full max-w-[320px] sm:order-last sm:mb-0 sm:h-44" : "h-16 w-auto origin-bottom-left sm:h-20"
                                            }`}
                                        />
                                        <span className="block min-w-0">
                                            <span className={`mt-3 block pr-6 font-display font-semibold leading-tight tracking-[-0.01em] text-fg ${isOpen ? "text-[1.25rem] sm:text-[clamp(1.5rem,2.4vw,2rem)]" : "text-[1rem] sm:text-[1.25rem]"}`}>{s.name}</span>
                                            <span className="mt-1 block font-sans text-[13px] leading-snug text-muted sm:text-[15px]">{isOpen ? s.work : s.sub}</span>
                                        </span>
                                    </button>

                                    {isOpen ? (
                                        <div id={`sector-panel-${i}`} data-panel className="px-4 pb-5 sm:px-6 sm:pb-7">
                                            {"points" in s && s.points ? (
                                                <ul className="m-0 mb-6 flex list-none flex-col gap-2 p-0">
                                                    {s.points.map((pt) => (
                                                        <li key={pt} className="flex gap-3 font-sans text-[15px] leading-[1.45] text-fg">
                                                            <span aria-hidden="true" className="font-mono text-[var(--tone-ink)]">+</span>
                                                            {pt}
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : null}
                                            <p className="m-0 font-sans text-[15px] font-semibold text-fg">How it works</p>
                                            <ol className="flow mt-3">
                                                {s.flow.map((f, n) => (
                                                    <li key={f.t} className="flow-node" style={{ ["--i" as string]: n }}>
                                                        <span className="flow-key" aria-hidden="true">
                                                            {n + 1}
                                                        </span>
                                                        <span className="min-w-0">
                                                            <span className="block font-sans text-[15px] font-semibold leading-tight text-fg">{f.t}</span>
                                                            <span className="mt-1 block font-sans text-[13px] leading-snug text-muted">{f.d}</span>
                                                        </span>
                                                        {n < s.flow.length - 1 ? <span className="flow-wire" aria-hidden="true" /> : null}
                                                    </li>
                                                ))}
                                            </ol>
                                            <p className="m-0 mt-6 font-sans text-[15px] font-semibold text-fg">What you get</p>
                                            <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
                                                {s.gives.map((g, n) => (
                                                    <li key={g} className="flow-chip" style={{ ["--i" as string]: n + s.flow.length }}>
                                                        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0 text-[var(--tone-ink)]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M3 8.5l3 3 7-7" />
                                                        </svg>
                                                        {g}
                                                    </li>
                                                ))}
                                            </ul>
                                            <Button href="#contact" className="mt-6" onClick={toContact}>
                                                Book a call
                                            </Button>
                                        </div>
                                    ) : null}
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Service cards */}
                {packages.length === 0 ? (
                    <p className="mt-10 rounded-[20px] border border-dashed border-hair p-8 font-sans text-[15px] text-muted">
                        Packages are being updated. Send a brief from the contact form and I will quote it directly.
                    </p>
                ) : (
                    <>
                    <h3 className="mb-0 mt-12 font-display text-h3 font-semibold text-fg lg:mt-20">Main packages</h3>
                    <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                        {main.map((pkg) => {
                            const hero = pkg.id === FEATURED;
                            return (
                                <li key={pkg.id} data-reveal className="min-w-0">
                                    <article
                                        data-ground={hero ? "ink" : undefined}
                                        className={`flex h-full flex-col rounded-[16px] border p-5 sm:p-8 ${hero ? "moving-border text-snow" : "border-hair bg-surface text-fg"}`}
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            {pkg.category ? (
                                                <p className={`m-0 font-sans text-[11px] font-medium uppercase tracking-[0.08em] ${hero ? "text-snow/70" : "text-muted"}`}>
                                                    {pkg.category}
                                                </p>
                                            ) : null}
                                            {hero ? (
                                                <span className="rounded-full bg-lime px-2.5 py-1 font-sans text-[11px] font-semibold text-ink">Recommended</span>
                                            ) : null}
                                        </div>
                                        <h3 className="mb-0 mt-4 font-display text-[1.375rem] font-medium leading-[1.15] tracking-[-0.01em]">{pkg.name}</h3>
                                        <p className={`mb-0 mt-3 font-sans text-[15px] leading-[1.55] ${hero ? "text-snow/75" : "text-muted"}`}>{pkg.description}</p>


                                        <Button
                                            variant={hero ? "accent" : "secondary"}
                                            icon="arrow"
                                            full
                                            className="mt-6 justify-between sm:mt-8"
                                            ariaLabel={`Book a call about ${pkg.name}`}
                                            onClick={(e) => {
                                                pressSpark(e);
                                                selectPackage(pkg);
                                            }}
                                        >
                                            Book a call
                                        </Button>

                                        <ul className={`m-0 mt-6 flex list-none flex-col gap-3 border-t p-0 pt-5 sm:mt-8 sm:pt-6 ${hero ? "border-snow/15" : "border-hair"}`}>
                                            {pkg.features.slice(0, 3).map((f) => (
                                                <li key={f} className="flex gap-3 font-sans text-[15px] leading-[1.45]">
                                                    <svg aria-hidden="true" viewBox="0 0 16 16" className={`mt-[3px] size-4 shrink-0 ${hero ? "text-lime" : "text-accent"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M3 8.5l3 3 7-7" />
                                                    </svg>
                                                    {f}
                                                </li>
                                            ))}
                                        </ul>

                                    </article>
                                </li>
                            );
                        })}
                    </ul>

                    {others.length ? (
                        <div className="mt-6 flex flex-wrap items-center gap-2">
                            <span className="mr-1 font-sans text-[15px] text-muted">Also built to order:</span>
                            {others.map((pkg) => (
                                <Button key={pkg.id} variant="secondary" size="sm" onClick={() => selectPackage(pkg)}>
                                    {pkg.name}
                                </Button>
                            ))}
                        </div>
                    ) : null}
                    <p className="mb-0 mt-8 font-sans text-[15px] text-muted">
                        Every build is quoted after a short call. Work starts within 24 hours of the 50% advance.
                    </p>
                    </>
                )}
            </div>
        </section>
    );
}
