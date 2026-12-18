"use client";

import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { useRef } from "react";
import { pressSpark, prefersReducedMotion, registerSwissMotion, revealOnScroll } from "@/lib/motion";
import type { PackageItem } from "@/types";
import { useContent } from "./ContentProvider";
import Magnetic from "./Magnetic";
import SectionTitle from "./SectionTitle";

registerSwissMotion();

const PAIN = [
    "Slow, generic sites that do not convert",
    "Billing and stock kept in Excel sheets",
    "Shopify not connected to inventory",
    "Agencies that stop replying after payment",
];

const BUILD = ["Fast Next.js sites and web apps", "Custom Shopify stores", "Android apps", "Proprietary Windows desktop software"];

/** Section 02 (id "packages"): number-left header, a ruled three-column ledger, then six priced cards with the price set large. */
export default function Services() {
    const { packages } = useContent();
    const lenis = useLenis();
    const root = useRef<HTMLElement>(null);

    useGSAP(() => root.current && revealOnScroll(root.current), { scope: root });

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
                        <SectionTitle id="packages-heading" text="Packages with a starting price" />
                    </div>
                </div>

                {/* Ruled ledger instead of three boxes */}
                <div data-reveal className="mt-12 grid grid-cols-1 divide-y divide-rule border-y border-rule md:grid-cols-3 md:divide-x md:divide-y-0">
                    <div className="min-w-0 py-7 md:pr-8">
                        <h3 className="m-0 font-display text-h3 font-semibold text-fg">Client pain points</h3>
                        <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">
                            {PAIN.map((t) => (
                                <li key={t} className="flex gap-3 font-sans text-[15px] leading-[1.5] text-muted">
                                    <span aria-hidden="true" className="font-mono">
                                        −
                                    </span>
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="min-w-0 py-7 md:px-8">
                        <h3 className="m-0 font-display text-h3 font-semibold text-fg">What I build</h3>
                        <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">
                            {BUILD.map((t) => (
                                <li key={t} className="flex gap-3 font-sans text-[15px] font-medium leading-[1.5] text-fg">
                                    <span aria-hidden="true" className="font-mono">
                                        +
                                    </span>
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="min-w-0 py-7 md:pl-8">
                        <h3 className="m-0 font-display text-h3 font-semibold text-fg">Kickoff</h3>
                        <p className="mb-0 mt-3 font-index text-[3.5rem] leading-none text-mark tabular-nums">24H</p>
                        <p className="mb-0 mt-3 font-sans text-[15px] leading-[1.55] text-muted">Send a short brief. Work starts within 24 hours of the 50% advance.</p>
                    </div>
                </div>

                {/* Service cards */}
                {packages.length === 0 ? (
                    <p className="mt-10 rounded-[20px] border border-dashed border-hair p-8 font-sans text-[15px] text-muted">
                        Packages are being updated. Send a brief from the contact form and I will quote it directly.
                    </p>
                ) : (
                    <ul className="m-0 mt-14 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-5">
                        {packages.map((pkg, i) => (
                            <li key={pkg.id} data-reveal className={`min-w-0 ${i % 3 === 1 ? "lg:mt-12" : ""}`}>
                                <article className="tile tile-hover flex h-full flex-col rounded-[24px] border border-hair bg-surface p-6 sm:p-7">
                                    <div className="flex items-start justify-between gap-3">
                                        <p aria-hidden="true" className="m-0 font-index text-[1.25rem] leading-none text-muted tabular-nums">
                                            {pkg.badge}
                                        </p>
                                    </div>
                                    {pkg.startingPrice ? (
                                        <p className="mb-0 mt-8 font-index text-[clamp(2.75rem,5vw,4.25rem)] leading-[0.9] text-fg tabular-nums">
                                            <span className="mr-2 align-top font-sans text-[13px] font-semibold tracking-normal text-muted">From</span>
                                            {pkg.startingPrice}
                                        </p>
                                    ) : null}
                                    <h3 className="mb-0 mt-5 font-display text-[1.375rem] font-semibold leading-tight text-fg">{pkg.name}</h3>
                                    <p className="mb-0 mt-3 font-sans text-[15px] leading-[1.6] text-muted">{pkg.description}</p>
                                    <ul className="m-0 mt-5 flex list-none flex-col gap-2 p-0">
                                        {pkg.features.slice(0, 3).map((f) => (
                                            <li key={f} className="flex gap-3 font-sans text-[15px] leading-[1.5] text-fg">
                                                <span aria-hidden="true" className="font-mono text-muted">
                                                    +
                                                </span>
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-auto pt-8">
                                        <Magnetic className="!block w-full">
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    pressSpark(e);
                                                    selectPackage(pkg);
                                                }}
                                                aria-label={`Select ${pkg.name} and onboard`}
                                                className="btn btn-primary relative w-full justify-between overflow-hidden px-6"
                                            >
                                                <span>{pkg.ctaText || "Select & Onboard"}</span>
                                                <span aria-hidden="true" className="nudge-arrow">
                                                    →
                                                </span>
                                            </button>
                                        </Magnetic>
                                    </div>
                                </article>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}
