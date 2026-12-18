"use client";

import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { buildBriefMailto, CONTACT_EMAIL } from "@/lib/booking";
import Asterisk from "./Asterisk";
import { BtnLabel } from "./Btn";
import { useContent } from "./ContentProvider";
import Magnetic from "./Magnetic";
import FooterWordmark from "./FooterWordmark";
import SectionTitle from "./SectionTitle";

const TIERS = ["Starter", "Growth", "Proprietary Custom"] as const;
const ADDONS = ["Admin CMS", "Launch Promo Reels", "Monthly Care"] as const;
const TIMELINES = ["1 to 2 weeks", "2 to 4 weeks", "Flexible"] as const;
const INSTAGRAM_DM = "https://ig.me/m/iamsachindada";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"package" | "tier" | "name" | "email" | "phone" | "timeline" | "requirements", string>>;

const LABEL = "mb-2 block font-mono text-[12px] uppercase tracking-[0.04em] text-muted";
const INPUT =
    "block min-h-[44px] w-full rounded-[10px] border border-hair bg-surface px-3.5 py-2.5 font-sans text-[16px] leading-[1.5] text-fg placeholder:text-muted focus:border-rule";
const CHIP =
    "chip-control inline-flex min-h-[44px] max-w-full cursor-pointer items-center gap-2 rounded-[10px] border border-hair bg-surface px-3.5 py-2 text-left font-sans text-[15px] font-medium leading-[1.3] text-fg hover:border-rule hover:bg-surface-2 peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring [overflow-wrap:anywhere]";

function validate(v: {
    pkg: string;
    tier: string;
    name: string;
    email: string;
    phone: string;
    timeline: string;
    requirements: string;
}): Errors {
    const e: Errors = {};
    if (!v.pkg) e.package = "Pick a package.";
    if (!v.tier) e.tier = "Pick a tier.";
    if (v.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address.";
    if (v.phone.trim() && !/^\+?[0-9 ()-]{7,20}$/.test(v.phone.trim())) e.phone = "Enter a valid phone number or leave it empty.";
    if (!v.timeline) e.timeline = "Pick a timeline.";
    if (v.requirements.trim().length < 10) e.requirements = "Describe the project in at least 10 characters.";
    return e;
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
    return (
        <p id={id} className="m-0 mt-1.5 min-h-[18px] font-sans text-[14px] leading-[1.4] text-fg">
            {msg ? (
                <span className="inline-flex items-start gap-2">
                    <span aria-hidden="true" className="mt-[7px] inline-block h-2 w-2 shrink-0 bg-mark" />
                    <span>{msg}</span>
                </span>
            ) : null}
        </p>
    );
}

/** Section 04: three-step onboarding form (left) with a live brief summary (right). */
export default function Contact() {
    const { packages: PACKAGES, social: SOCIAL_LINKS } = useContent();
    const lenis = useLenis();

    const [pkg, setPkg] = useState("");
    const [tier, setTier] = useState("");
    const [addons, setAddons] = useState<string[]>([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [timeline, setTimeline] = useState("");
    const [requirements, setRequirements] = useState("");
    const [website, setWebsite] = useState(""); // honeypot
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [serverErrors, setServerErrors] = useState<Errors>({});
    const [status, setStatus] = useState<Status>("idle");
    const [errorMsg, setErrorMsg] = useState("");
    const formRef = useRef<HTMLFormElement>(null);
    const successRef = useRef<HTMLDivElement>(null);
    const errorRef = useRef<HTMLDivElement>(null);

    const selected = PACKAGES.find((p) => p.id === pkg);
    const values = { pkg, tier, name, email, phone, timeline, requirements };
    const live = validate(values);
    const errors: Errors = { ...serverErrors };
    (Object.keys(live) as (keyof Errors)[]).forEach((k) => {
        if (touched[k]) errors[k] = live[k];
        else if (!live[k]) delete errors[k];
    });

    const touch = (k: string) => setTouched((t) => ({ ...t, [k]: true }));

    const choosePackage = useCallback((id: string) => {
        setPkg(id);
        setServerErrors((s) => ({ ...s, package: undefined }));
    }, []);

    // Services dispatches "select-package" (detail = package id); the URL may also carry ?type=<id>.
    useEffect(() => {
        const ids = PACKAGES.map((p) => p.id);
        const fromUrl = new URLSearchParams(window.location.search).get("type")?.toLowerCase();
        if (fromUrl && ids.includes(fromUrl)) choosePackage(fromUrl);
        const onSelect = (e: Event) => {
            const id = String((e as CustomEvent<string>).detail ?? "").toLowerCase();
            if (ids.includes(id)) choosePackage(id);
        };
        window.addEventListener("select-package", onSelect);
        window.addEventListener("scope:select", onSelect);
        return () => {
            window.removeEventListener("select-package", onSelect);
            window.removeEventListener("scope:select", onSelect);
        };
    }, [PACKAGES, choosePackage]);

    useEffect(() => {
        if (status === "success") successRef.current?.focus();
        if (status === "error") errorRef.current?.focus();
    }, [status]);

    const brief = {
        packageName: selected?.name ?? "",
        price: selected?.startingPrice,
        tier,
        addons,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        timeline,
        requirements: requirements.trim(),
    };
    const mailto = buildBriefMailto(brief);

    const submit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (status === "submitting") return;
        const found = validate(values);
        if (Object.keys(found).length) {
            setTouched({ package: true, tier: true, name: true, email: true, phone: true, timeline: true, requirements: true });
            const order = ["package", "tier", "name", "email", "phone", "timeline", "requirements"] as const;
            const first = order.find((k) => found[k]);
            if (first) {
                const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
                el?.focus();
            }
            return;
        }
        setStatus("submitting");
        setErrorMsg("");
        const ctl = new AbortController();
        const timer = window.setTimeout(() => ctl.abort(), 15000);
        try {
            const res = await fetch("/api/onboard", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                signal: ctl.signal,
                body: JSON.stringify({
                    package: pkg,
                    packageName: selected?.name,
                    tier,
                    addons,
                    name,
                    email,
                    phone,
                    timeline,
                    requirements,
                    website,
                }),
            });
            const data = (await res.json().catch(() => ({}))) as { error?: string; errors?: Errors };
            if (res.ok) {
                setStatus("success");
                return;
            }
            if (res.status === 400 && data.errors) {
                setServerErrors(data.errors);
                setStatus("idle");
                return;
            }
            setErrorMsg(data.error || "The brief could not be sent.");
            setStatus("error");
        } catch {
            setErrorMsg("The connection failed or timed out.");
            setStatus("error");
        } finally {
            window.clearTimeout(timer);
        }
    };

    const reset = () => {
        setPkg("");
        setTier("");
        setAddons([]);
        setName("");
        setEmail("");
        setPhone("");
        setTimeline("");
        setRequirements("");
        setTouched({});
        setServerErrors({});
        setStatus("idle");
    };

    const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const mainEl = document.getElementById("main");
        if (!mainEl) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (lenis && !reduce) {
            lenis.scrollTo(0, { onComplete: () => mainEl.focus({ preventScroll: true }) });
        } else {
            window.scrollTo({ top: 0, behavior: "auto" });
            mainEl.focus({ preventScroll: true });
        }
    };

    const instagram = SOCIAL_LINKS.find((s) => s.icon === "instagram");
    const summaryRows: [string, string][] = [
        ["Package", selected?.name ?? "Not chosen yet"],
        ["Starting price", selected?.startingPrice ? `From ${selected.startingPrice}` : "Pick a package"],
        ["Tier", tier || "Not chosen yet"],
        ["Add-ons", addons.length ? addons.join(", ") : "None"],
        ["Timeline", timeline || "Not chosen yet"],
        ["Payment", "50% advance, 50% on delivery"],
    ];

    return (
        <section id="contact" aria-labelledby="contact-heading" className="bg-bg text-fg">
            <div className="mx-auto w-full max-w-[2400px] px-4 pb-12 pt-16 sm:px-6 sm:pt-20 lg:px-10 lg:pb-16 lg:pt-28">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div className="min-w-0">
                        <SectionTitle id="contact-heading" text="Send the brief for your project" />
                        <p className="m-0 mt-5 max-w-[60ch] font-sans text-[16px] leading-[1.6] text-muted">
                            Pick a package, a tier and a timeline, then tell me what you need. I read every brief myself.
                        </p>
                    </div>
                    <span aria-hidden="true" className="font-index text-index leading-[0.9] text-fg tabular-nums">
                        04
                    </span>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                    <div className="min-w-0 lg:col-span-7">
                        {status === "success" ? (
                            <div
                                ref={successRef}
                                tabIndex={-1}
                                role="status"
                                className="rounded-[20px] border border-rule bg-surface p-6 outline-none focus-visible:outline-2 focus-visible:outline-ring sm:p-8"
                            >
                                <h3 className="m-0 font-display text-[1.5rem] font-bold leading-tight text-fg">Brief received</h3>
                                <p className="m-0 mt-3 font-sans text-[16px] leading-[1.6] text-fg">
                                    Your brief for {selected?.name ?? "your project"} is in my inbox. I will reply to {email.trim()}.
                                </p>
                                <button type="button" onClick={reset} className="btn btn-secondary mt-6 cursor-pointer">
                                    <BtnLabel>Send another brief</BtnLabel>
                                </button>
                            </div>
                        ) : (
                            <form ref={formRef} noValidate onSubmit={submit} className="space-y-8" aria-busy={status === "submitting"}>
                                {/* Step 1 */}
                                <fieldset className="m-0 min-w-0 border-0 p-0" disabled={status === "submitting"}>
                                    <legend className={`${LABEL} float-left w-full`}>Step 1 of 3: Package</legend>
                                    <div className="clear-left flex flex-wrap gap-2.5" role="radiogroup" aria-describedby="err-package">
                                        {PACKAGES.map((p, i) => (
                                            <label key={p.id} className="inline-flex max-w-full">
                                                <input
                                                    type="radio"
                                                    name="package"
                                                    value={p.id}
                                                    checked={pkg === p.id}
                                                    data-field={i === 0 || pkg === p.id ? "package" : undefined}
                                                    onChange={() => choosePackage(p.id)}
                                                    onBlur={() => touch("package")}
                                                    className="peer sr-only"
                                                />
                                                <span className={CHIP}>{p.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                    <FieldError id="err-package" msg={errors.package} />
                                </fieldset>

                                {/* Step 2 */}
                                <fieldset className="m-0 min-w-0 border-0 p-0" disabled={status === "submitting"}>
                                    <legend className={`${LABEL} float-left w-full`}>Step 2 of 3: Tier and add-ons</legend>
                                    <div className="clear-left flex flex-wrap gap-2.5" role="radiogroup" aria-label="Tier" aria-describedby="err-tier">
                                        {TIERS.map((t, i) => (
                                            <label key={t} className="inline-flex max-w-full">
                                                <input
                                                    type="radio"
                                                    name="tier"
                                                    value={t}
                                                    checked={tier === t}
                                                    data-field={i === 0 ? "tier" : undefined}
                                                    onChange={() => setTier(t)}
                                                    onBlur={() => touch("tier")}
                                                    className="peer sr-only"
                                                />
                                                <span className={CHIP}>{t}</span>
                                            </label>
                                        ))}
                                    </div>
                                    <FieldError id="err-tier" msg={errors.tier} />
                                    <p className="m-0 mb-2 mt-3 font-mono text-[12px] uppercase tracking-[0.04em] text-muted">Optional add-ons</p>
                                    <div className="flex flex-wrap gap-2.5">
                                        {ADDONS.map((a) => (
                                            <label key={a} className="inline-flex max-w-full">
                                                <input
                                                    type="checkbox"
                                                    name="addons"
                                                    value={a}
                                                    checked={addons.includes(a)}
                                                    onChange={(e) =>
                                                        setAddons((cur) => (e.target.checked ? [...cur, a] : cur.filter((x) => x !== a)))
                                                    }
                                                    className="peer sr-only"
                                                />
                                                <span className={CHIP}>
                                                    <span aria-hidden="true">+</span> {a}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </fieldset>

                                {/* Step 3 */}
                                <fieldset className="m-0 min-w-0 border-0 p-0" disabled={status === "submitting"}>
                                    <legend className={`${LABEL} float-left w-full`}>Step 3 of 3: Your details</legend>
                                    <div className="clear-left grid grid-cols-1 gap-x-5 gap-y-1 sm:grid-cols-2">
                                        <div className="min-w-0">
                                            <label htmlFor="ob-name" className={LABEL}>Name or company</label>
                                            <input
                                                id="ob-name"
                                                data-field="name"
                                                autoComplete="name"
                                                value={name}
                                                maxLength={100}
                                                onChange={(e) => setName(e.target.value)}
                                                onBlur={() => touch("name")}
                                                aria-invalid={!!errors.name}
                                                aria-describedby="err-name"
                                                className={INPUT}
                                            />
                                            <FieldError id="err-name" msg={errors.name} />
                                        </div>
                                        <div className="min-w-0">
                                            <label htmlFor="ob-email" className={LABEL}>Email</label>
                                            <input
                                                id="ob-email"
                                                data-field="email"
                                                type="email"
                                                autoComplete="email"
                                                value={email}
                                                maxLength={200}
                                                onChange={(e) => setEmail(e.target.value)}
                                                onBlur={() => touch("email")}
                                                aria-invalid={!!errors.email}
                                                aria-describedby="err-email"
                                                className={INPUT}
                                            />
                                            <FieldError id="err-email" msg={errors.email} />
                                        </div>
                                        <div className="min-w-0">
                                            <label htmlFor="ob-phone" className={LABEL}>WhatsApp or phone (optional)</label>
                                            <input
                                                id="ob-phone"
                                                data-field="phone"
                                                type="tel"
                                                autoComplete="tel"
                                                value={phone}
                                                maxLength={30}
                                                onChange={(e) => setPhone(e.target.value)}
                                                onBlur={() => touch("phone")}
                                                aria-invalid={!!errors.phone}
                                                aria-describedby="err-phone"
                                                className={INPUT}
                                            />
                                            <FieldError id="err-phone" msg={errors.phone} />
                                        </div>
                                        <div className="min-w-0">
                                            <label htmlFor="ob-timeline" className={LABEL}>Timeline</label>
                                            <select
                                                id="ob-timeline"
                                                data-field="timeline"
                                                value={timeline}
                                                onChange={(e) => setTimeline(e.target.value)}
                                                onBlur={() => touch("timeline")}
                                                aria-invalid={!!errors.timeline}
                                                aria-describedby="err-timeline"
                                                className={`${INPUT} cursor-pointer`}
                                            >
                                                <option value="">Choose a timeline</option>
                                                {TIMELINES.map((t) => (
                                                    <option key={t} value={t}>{t}</option>
                                                ))}
                                            </select>
                                            <FieldError id="err-timeline" msg={errors.timeline} />
                                        </div>
                                        <div className="min-w-0 sm:col-span-2">
                                            <label htmlFor="ob-req" className={LABEL}>Requirements</label>
                                            <textarea
                                                id="ob-req"
                                                data-field="requirements"
                                                rows={5}
                                                value={requirements}
                                                maxLength={2000}
                                                onChange={(e) => setRequirements(e.target.value)}
                                                onBlur={() => touch("requirements")}
                                                aria-invalid={!!errors.requirements}
                                                aria-describedby="err-req"
                                                placeholder="What should it do, who is it for, any links or references?"
                                                className={INPUT}
                                            />
                                            <FieldError id="err-req" msg={errors.requirements} />
                                        </div>
                                        {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
                                        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                                            <label>
                                                Website
                                                <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                                            </label>
                                        </div>
                                    </div>
                                </fieldset>

                                {status === "error" ? (
                                    <div
                                        ref={errorRef}
                                        tabIndex={-1}
                                        role="alert"
                                        className="rounded-[14px] border border-rule bg-surface p-4 outline-none focus-visible:outline-2 focus-visible:outline-ring"
                                    >
                                        <p className="m-0 font-sans text-[15px] leading-[1.5] text-fg">
                                            {errorMsg} Your answers are still here. Send the same brief from your email app.
                                        </p>
                                        <a href={mailto} className="btn btn-primary mt-3 cursor-pointer">
                                            <BtnLabel>Email this brief now</BtnLabel>
                                            <Asterisk />
                                        </a>
                                    </div>
                                ) : null}

                                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                                    <Magnetic className="!block w-full sm:!inline-block sm:w-auto">
                                    <button type="submit" disabled={status === "submitting"} className="btn btn-primary w-full cursor-pointer sm:w-auto">
                                        {status === "submitting" ? (
                                            <span className="label-blur-in">Sending your brief…</span>
                                        ) : (
                                            <>
                                                <BtnLabel>Send this brief</BtnLabel>
                                                <Asterisk />
                                            </>
                                        )}
                                    </button>
                                    </Magnetic>
                                    <a href={mailto} className="btn btn-secondary w-full cursor-pointer sm:w-auto">
                                        <BtnLabel>Email it instead</BtnLabel>
                                        <Asterisk />
                                    </a>
                                </div>
                            </form>
                        )}
                    </div>

                    <aside aria-label="Brief summary" className="min-w-0 lg:col-span-5">
                        <div className="rounded-[20px] border border-hair bg-surface p-6 sm:p-8 lg:sticky lg:top-24">
                            <h3 className="m-0 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">Brief summary</h3>
                            <dl className="m-0 mt-5 space-y-4" aria-live="polite">
                                {summaryRows.map(([k, v]) => (
                                    <div key={k} className="flex flex-col gap-1 border-b border-hair pb-4 last:border-b-0 last:pb-0">
                                        <dt className="font-mono text-[12px] uppercase tracking-[0.04em] text-muted">{k}</dt>
                                        <dd className="m-0 font-display text-[1.125rem] font-semibold leading-snug text-fg [overflow-wrap:anywhere]">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="m-0 mt-5 font-sans text-[14px] leading-[1.5] text-muted">
                                The price is a starting point. The final quote follows after I read your brief. Add-ons are quoted separately.
                            </p>
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                <a href={instagram ? INSTAGRAM_DM : "#"} target="_blank" rel="noopener noreferrer" className="btn btn-secondary cursor-pointer">
                                    <BtnLabel>DM @iamsachindada</BtnLabel>
                                    <Asterisk />
                                </a>
                                <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-secondary cursor-pointer [overflow-wrap:anywhere]">
                                    <BtnLabel>Email me directly</BtnLabel>
                                    <Asterisk />
                                </a>
                            </div>
                        </div>
                    </aside>
                </div>

                <div className="mt-12 border-t border-hair pt-6">
                    <p className="m-0 mb-3 font-mono text-[12px] uppercase tracking-[0.04em] text-muted">Elsewhere</p>
                    <ul className="m-0 flex list-none flex-wrap items-center gap-x-2 gap-y-1 p-0">
                        {SOCIAL_LINKS.map((social) => (
                            <li key={social.name}>
                                <a
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-link inline-flex min-h-[44px] cursor-pointer items-center px-2 font-mono text-[13px]"
                                >
                                    <span className="link-underline">{social.name}</span>
                                    <Asterisk />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <footer className="mt-8 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="m-0 font-mono text-[13px] tracking-[0.02em] text-muted">© 2026 Sachidananda Mallick</p>
                    <a
                        href="#main"
                        onClick={handleBackToTop}
                        className="btn-link inline-flex min-h-[44px] w-fit cursor-pointer items-center font-mono text-[13px]"
                    >
                        <span className="link-underline">Back to top</span>
                    </a>
                </footer>
                <FooterWordmark />
            </div>
        </section>
    );
}
