"use client";

import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { useRef } from "react";
import { pressSpark, prefersReducedMotion, registerSwissMotion, revealOnScroll } from "@/lib/motion";
import type { PackageItem } from "@/types";
import { useContent } from "./ContentProvider";
import Button from "./Button";
import SectorArt, { type SectorKind } from "./SectorArt";
import SectionTitle from "./SectionTitle";

registerSwissMotion();

/** The one tier set on dark, like Stripe's featured plan. */
const FEATURED = "webdev";

/** The three main offers, in display order (featured in the middle). The rest show as a single "also" row. */
const MAIN = ["shopify", "webdev", "ai"];

/** Bento order: two large cells (span) carry the strongest sectors. */
const SECTORS = [
    { name: "Healthcare and medical", work: "Clinic and hospital sites, appointment booking, patient enquiry forms.", span: "lg:col-span-2", art: "health" as SectorKind },
    { name: "AI models", work: "Custom model development, fine-tuning on your own data, AI features inside your product.", span: "lg:row-span-2", art: "ai" as SectorKind, points: ["Fine-tuning open models on your data", "Custom models for one job, done well", "Chat, search and automation inside your app", "Runs on your server or the cloud"] },
    { name: "Real estate", work: "Project landing pages, property listings and lead capture that reaches your phone.", span: "", art: "realestate" as SectorKind },
    { name: "E-commerce and Shopify", work: "Stores with checkout, billing and inventory kept in step. Built Skyrostore and Dristy.", span: "", art: "shop" as SectorKind },
    { name: "Landing pages", work: "One fast page for a launch or a campaign, built to turn visits into enquiries.", span: "", art: "landing" as SectorKind },
    { name: "Web apps", work: "Dashboards, logins, APIs and an admin panel your team can edit.", span: "lg:col-span-2", art: "webapp" as SectorKind },
];

/** SpotlightCard (React Bits, CSS version): the hover glow follows the pointer via two CSS variables. */
const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/** Section 02 (id "packages"): number-left header, sectors grid, then three Stripe-style tier cards plus an "also" row: no prices, each card books a call, one dark featured tier. */
export default function Services() {
    const { packages } = useContent();
    const lenis = useLenis();
    const root = useRef<HTMLElement>(null);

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
            <div className="mx-auto w-full max-w-[2400px] px-4 sm:px-6 lg:px-10">
                <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-12 lg:gap-8">
                    <span aria-hidden="true" className="font-index text-[clamp(5rem,16vw,13rem)] leading-[0.8] text-fg tabular-nums lg:col-span-4">
                        02
                    </span>
                    <div className="min-w-0 lg:col-span-8 lg:pb-2">
                        <SectionTitle id="packages-heading" text="Packages" />
                    </div>
                </div>

                {/* Sectors */}
                <div className="mt-12 lg:mt-16">
                    <h3 className="m-0 font-display text-h3 font-semibold text-fg">Sectors I build for</h3>
                    <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                        {SECTORS.map((s, i) => (
                            <li
                                key={s.name}
                                data-reveal
                                onPointerMove={spot}
                                className={`group/spot relative isolate flex min-w-0 flex-col overflow-hidden rounded-[16px] border border-hair bg-surface p-6 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(360px_circle_at_var(--mx,50%)_var(--my,50%),rgba(131,215,234,0.35),transparent_65%)] before:opacity-0 before:transition-opacity before:duration-300 fine:hover:before:opacity-100 sm:p-7 ${s.span}`}
                            >
                                <p aria-hidden="true" className="m-0 font-mono text-[12px] text-muted tabular-nums">
                                    {String(i + 1).padStart(2, "0")}
                                </p>
                                <p className={`mb-0 mt-3 font-display font-semibold leading-tight tracking-[-0.01em] text-fg ${s.span ? "text-[clamp(1.5rem,2.4vw,2rem)]" : "text-[1.25rem]"}`}>{s.name}</p>
                                <p className="mb-0 mt-2 max-w-[44ch] font-sans text-[15px] leading-[1.55] text-muted">{s.work}</p>
                                <SectorArt
                                    kind={s.art}
                                    className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] fine:group-hover/spot:scale-[1.04] ${
                                        s.art === "ai"
                                            ? "mx-auto my-6 h-36 w-full max-w-[300px]"
                                            : s.span
                                              ? "ml-auto mt-4 h-28 origin-bottom-right sm:h-32 lg:absolute lg:bottom-3 lg:right-6 lg:mt-0 lg:h-[170px]"
                                              : "ml-auto mt-4 h-24 origin-bottom-right sm:h-28"
                                    }`}
                                />
                                {"points" in s && s.points ? (
                                    <ul className="m-0 mt-auto flex list-none flex-col gap-2.5 border-t border-hair p-0 pt-5 lg:mt-8">
                                        {s.points.map((pt) => (
                                            <li key={pt} className="flex gap-3 font-sans text-[15px] leading-[1.45] text-fg">
                                                <span aria-hidden="true" className="font-mono text-accent">+</span>
                                                {pt}
                                            </li>
                                        ))}
                                    </ul>
                                ) : null}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Service cards */}
                {packages.length === 0 ? (
                    <p className="mt-10 rounded-[20px] border border-dashed border-hair p-8 font-sans text-[15px] text-muted">
                        Packages are being updated. Send a brief from the contact form and I will quote it directly.
                    </p>
                ) : (
                    <>
                    <h3 className="mb-0 mt-16 font-display text-h3 font-semibold text-fg lg:mt-20">Main packages</h3>
                    <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                        {main.map((pkg) => {
                            const hero = pkg.id === FEATURED;
                            return (
                                <li key={pkg.id} data-reveal className="min-w-0">
                                    <article
                                        data-ground={hero ? "ink" : undefined}
                                        className={`flex h-full flex-col rounded-[16px] border p-8 ${hero ? "moving-border text-snow" : "border-hair bg-surface text-fg"}`}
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
                                            className="mt-8 justify-between"
                                            ariaLabel={`Book a call about ${pkg.name}`}
                                            onClick={(e) => {
                                                pressSpark(e);
                                                selectPackage(pkg);
                                            }}
                                        >
                                            Book a call
                                        </Button>

                                        <ul className={`m-0 mt-8 flex list-none flex-col gap-3 border-t p-0 pt-6 ${hero ? "border-snow/15" : "border-hair"}`}>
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
