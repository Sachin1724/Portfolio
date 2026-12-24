"use client";

import { ArrowLeft } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { buildBriefMailto, CONTACT_EMAIL } from "@/lib/booking";
import Button from "./Button";
import CallPicker, { formatCall } from "./CallPicker";
import { useContent } from "./ContentProvider";
import SectionTitle from "./SectionTitle";

const SECTORS = ["Healthcare", "Real estate", "E-commerce", "AI product", "Other"] as const;
/** First question keeps to four short answers; every other package still arrives from its own "Book a call" button. */
const QUICK = [
    { id: "webdev", label: "Website or web app" },
    { id: "landing", label: "Landing page" },
    { id: "shopify", label: "Online store" },
    { id: "ai", label: "AI model" },
] as const;
const TIMELINES = ["1 to 2 weeks", "2 to 4 weeks", "Flexible"] as const;
const INSTAGRAM_DM = "https://ig.me/m/iamsachindada";
const STEPS = ["What are we building?", "Who is it for?", "Tell me about it", "Pick a call time", "Where do I reach you?"] as const;

type Status = "idle" | "submitting" | "success" | "error";
type Field = "name" | "email" | "phone" | "requirements";
type Errors = Partial<Record<Field | "package" | "timeline" | "callTime", string>>;

const INPUT =
    "block min-h-[52px] w-full rounded-[14px] border border-hair bg-panel px-4 py-3 font-sans text-[17px] leading-[1.5] text-fg placeholder:text-muted focus:border-fg focus:outline-none";
const LABEL = "mb-2 block font-sans text-[14px] font-medium text-muted";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9 ()-]{7,20}$/;

/** Which step owns each field, so a server error can send the visitor straight back to it. */
const STEP_OF: Record<string, number> = { package: 0, requirements: 2, timeline: 2, callTime: 3, name: 4, email: 4, phone: 4 };

/** Big tappable answer card; number key hint like a game menu. */
function Choice({ n, label, hint, on, onPick, wide }: { n: number; label: string; hint?: string; on: boolean; onPick: () => void; wide?: boolean }) {
    return (
        <button type="button" role="radio" aria-checked={on} onClick={onPick} className={`quest-choice ${wide ? "sm:col-span-2" : ""}`}>
            <span className="quest-key" aria-hidden="true">
                {n}
            </span>
            <span className="min-w-0 flex-1 text-left">
                <span className="block font-sans text-[16px] font-semibold leading-tight text-fg">{label}</span>
                {hint ? <span className="mt-1 block font-sans text-[13px] leading-snug text-muted">{hint}</span> : null}
            </span>
        </button>
    );
}

/** Section 04: a five-step booking quest (one question per screen) with a live brief summary on the right. */
export default function Contact() {
    const { packages: PACKAGES, social: SOCIAL_LINKS } = useContent();

    const [step, setStep] = useState(0);
    const [dir, setDir] = useState<1 | -1>(1);
    const [pkg, setPkg] = useState("");
    const [sector, setSector] = useState("");
    const [requirements, setRequirements] = useState("");
    const [timeline, setTimeline] = useState("");
    const [callTime, setCallTime] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [website, setWebsite] = useState(""); // honeypot
    const [errors, setErrors] = useState<Errors>({});
    const [status, setStatus] = useState<Status>("idle");
    const [errorMsg, setErrorMsg] = useState("");
    const headRef = useRef<HTMLHeadingElement>(null);
    const successRef = useRef<HTMLDivElement>(null);
    const errorRef = useRef<HTMLDivElement>(null);
    const advanceTimer = useRef<number | undefined>(undefined);
    const mounted = useRef(false);

    // Only a full "date + time" pick counts; a day alone is still choosing.
    const call = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(callTime) ? callTime : "";
    const selected = PACKAGES.find((p) => p.id === pkg);

    const go = useCallback((to: number) => {
        window.clearTimeout(advanceTimer.current);
        setDir(to > step ? 1 : -1);
        setStep(Math.max(0, Math.min(STEPS.length - 1, to)));
    }, [step]);

    /** Picking an answer moves on by itself after a beat, so the choice can be seen landing. */
    const pickThenNext = (fn: () => void) => {
        fn();
        window.clearTimeout(advanceTimer.current);
        advanceTimer.current = window.setTimeout(() => {
            setDir(1);
            setStep((s) => Math.min(STEPS.length - 1, s + 1));
        }, 320);
    };

    // Focus the new question after each move (skip the first render so the page does not jump).
    useEffect(() => {
        if (!mounted.current) {
            mounted.current = true;
            return;
        }
        // Text steps land in their first box; choice steps land on the question so the answers are read next.
        const box = headRef.current?.parentElement?.querySelector<HTMLElement>("textarea, input:not([tabindex='-1'])");
        (box ?? headRef.current)?.focus({ preventScroll: true });
    }, [step]);

    useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

    // Services dispatches "select-package" (detail = package id); the URL may also carry ?type=<id>.
    useEffect(() => {
        const ids = PACKAGES.map((p) => p.id);
        const choose = (id: string) => {
            setPkg(id);
            setDir(1);
            setStep((s) => (s === 0 ? 1 : s));
        };
        const fromUrl = new URLSearchParams(window.location.search).get("type")?.toLowerCase();
        if (fromUrl && ids.includes(fromUrl)) choose(fromUrl);
        const onSelect = (e: Event) => {
            const id = String((e as CustomEvent<string>).detail ?? "").toLowerCase();
            if (ids.includes(id)) choose(id);
        };
        window.addEventListener("select-package", onSelect);
        window.addEventListener("scope:select", onSelect);
        return () => {
            window.removeEventListener("select-package", onSelect);
            window.removeEventListener("scope:select", onSelect);
        };
    }, [PACKAGES]);

    useEffect(() => {
        if (status === "success") successRef.current?.focus();
        if (status === "error") errorRef.current?.focus();
    }, [status]);

    const aboutOk = requirements.trim().length >= 10;
    const youErrors = (): Errors => {
        const e: Errors = {};
        if (name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
        if (!EMAIL_RE.test(email.trim())) e.email = "Enter a valid email address.";
        if (phone.trim() && !PHONE_RE.test(phone.trim())) e.phone = "Enter a valid phone number or leave it empty.";
        return e;
    };

    const brief = {
        packageName: selected?.name ?? "",
        tier: "",
        addons: [] as string[],
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        timeline,
        callTime: call ? formatCall(call) : "",
        requirements: `${sector ? `Sector: ${sector}\n\n` : ""}${requirements.trim()}`,
    };
    const mailto = buildBriefMailto(brief);

    const submit = async () => {
        if (status === "submitting") return;
        const found = youErrors();
        if (!aboutOk) found.requirements = "Describe the project in at least 10 characters.";
        setErrors(found);
        if (Object.keys(found).length) {
            if (found.requirements) go(2);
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
                    sector,
                    name,
                    email,
                    phone,
                    timeline,
                    callTime: call,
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
                setErrors(data.errors);
                const first = Object.keys(data.errors).map((k) => STEP_OF[k] ?? 4).sort()[0];
                go(first ?? 4);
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

    const next = () => {
        if (step === 2 && !aboutOk) {
            setErrors((e) => ({ ...e, requirements: "Describe the project in at least 10 characters." }));
            return;
        }
        if (step === STEPS.length - 1) {
            void submit();
            return;
        }
        go(step + 1);
    };

    const reset = () => {
        setPkg("");
        setSector("");
        setRequirements("");
        setTimeline("");
        setCallTime("");
        setName("");
        setEmail("");
        setPhone("");
        setErrors({});
        setStatus("idle");
        setDir(-1);
        setStep(0);
    };

    // Number keys pick an answer on the choice steps; Enter moves on (Ctrl/Cmd+Enter inside the text box).
    const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
        const t = e.target as HTMLElement;
        const typing = t.tagName === "INPUT" || t.tagName === "TEXTAREA";
        if (!typing && /^[1-9]$/.test(e.key)) {
            const i = Number(e.key) - 1;
            if (step === 0 && i <= QUICK.length) {
                e.preventDefault();
                pickThenNext(() => setPkg(i === QUICK.length ? "" : QUICK[i].id));
            } else if (step === 1 && i < SECTORS.length) {
                e.preventDefault();
                pickThenNext(() => setSector(SECTORS[i]));
            }
            return;
        }
        if (e.key === "Enter" && (t.tagName !== "TEXTAREA" || e.metaKey || e.ctrlKey) && t.tagName !== "BUTTON") {
            e.preventDefault();
            next();
        }
    };

    const instagram = SOCIAL_LINKS.find((s) => s.icon === "instagram");
    const summaryRows: [string, string][] = [
        ["Building", selected?.name ?? (step > 0 ? "Not sure yet" : "Not chosen yet")],
        ["For", sector || "Not chosen yet"],
        ["Timeline", timeline || "Flexible"],
        ["Call", call ? formatCall(call) : "No time picked"],
        ["Payment", "50% advance, 50% on delivery"],
    ];

    const fieldErr = (k: Field) =>
        errors[k] ? (
            <p id={`err-${k}`} className="m-0 mt-2 font-sans text-[14px] text-[#b4232c]">
                {errors[k]}
            </p>
        ) : null;

    return (
        <section id="contact" aria-labelledby="contact-heading" className="text-fg">
            <div className="mx-auto w-full max-w-[2400px] px-5 pb-12 pt-16 sm:px-6 sm:pt-20 lg:px-10 lg:pb-20 lg:pt-28">
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-6">
                    <div className="min-w-0">
                        <SectionTitle id="contact-heading" text="Book a call about your project" />
                        <p className="m-0 mt-5 max-w-[60ch] font-sans text-[16px] leading-[1.6] text-muted">
                            Five quick questions, about a minute. Only your name, email and a line about the project are required.
                        </p>
                    </div>
                    <span aria-hidden="true" className="font-index text-[3.5rem] leading-[0.9] text-fg tabular-nums sm:text-index">
                        04
                    </span>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12 lg:gap-10">
                    <div className="min-w-0 lg:col-span-7">
                        {status === "success" ? (
                            <div
                                ref={successRef}
                                tabIndex={-1}
                                role="status"
                                className="confirm flex flex-col items-center rounded-[28px] border border-hair bg-surface px-6 py-12 text-center outline-none focus-visible:outline-2 focus-visible:outline-ring sm:px-10 sm:py-16"
                            >
                                <svg className="confirm-mark" viewBox="0 0 72 72" width="72" height="72" aria-hidden="true">
                                    <circle className="confirm-ring" cx="36" cy="36" r="32" />
                                    <path className="confirm-tick" d="M22 37.5l9.5 9.5L51 27" />
                                </svg>
                                <h3 className="confirm-line m-0 mt-6 font-display text-[clamp(1.75rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-fg" style={{ ["--d" as string]: "560ms" }}>
                                    {call ? "Your call is requested" : "Brief received"}
                                </h3>
                                {call ? (
                                    <p className="confirm-line m-0 mt-4 inline-flex items-center gap-2 rounded-full bg-surface-2 px-4 py-2 font-sans text-[15px] font-semibold text-fg tabular-nums" style={{ ["--d" as string]: "660ms" }}>
                                        {formatCall(call)}
                                    </p>
                                ) : null}
                                <p className="confirm-line m-0 mt-4 max-w-[42ch] font-sans text-[16px] leading-[1.6] text-muted" style={{ ["--d" as string]: "760ms" }}>
                                    {call
                                        ? `I will confirm the time by email at ${email.trim()}. Your brief came with it.`
                                        : `Your brief is in my inbox. I will reply to ${email.trim()}.`}
                                </p>
                                <div className="confirm-line mt-8" style={{ ["--d" as string]: "860ms" }}>
                                    <Button variant="secondary" icon="none" onClick={reset}>
                                        Send another brief
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="quest rounded-[28px] border border-hair bg-surface p-5 sm:p-8" onKeyDown={onKey} aria-busy={status === "submitting"}>
                                {/* Progress: one segment per question, filled as you go. */}
                                <div className="flex items-center justify-between gap-4">
                                    <p className="m-0 font-sans text-[13px] font-semibold text-muted tabular-nums">
                                        Step {step + 1} of {STEPS.length}
                                    </p>
                                    {step > 0 ? (
                                        <button type="button" onClick={() => go(step - 1)} className="quest-back">
                                            <ArrowLeft size={16} aria-hidden="true" /> Back
                                        </button>
                                    ) : null}
                                </div>
                                <div
                                    className="mt-3 grid gap-1.5"
                                    style={{ gridTemplateColumns: `repeat(${STEPS.length}, 1fr)` }}
                                    role="progressbar"
                                    aria-valuemin={1}
                                    aria-valuemax={STEPS.length}
                                    aria-valuenow={step + 1}
                                    aria-label="Booking progress"
                                >
                                    {STEPS.map((s, i) => (
                                        <span key={s} className="quest-seg" data-on={i <= step || undefined} />
                                    ))}
                                </div>

                                <div key={step} className={dir === 1 ? "quest-in-next" : "quest-in-back"}>
                                    <h3 ref={headRef} tabIndex={-1} className="m-0 mt-6 font-display text-[clamp(1.5rem,3vw,2.25rem)] sm:mt-8 font-semibold leading-[1.1] tracking-[-0.02em] text-fg outline-none">
                                        {STEPS[step]}
                                    </h3>

                                    {step === 0 ? (
                                        <div role="radiogroup" aria-label="What are we building" className="mt-5 grid grid-cols-1 gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-2.5">
                                            {QUICK.map((q, i) => (
                                                <Choice key={q.id} n={i + 1} label={q.label} on={pkg === q.id} onPick={() => pickThenNext(() => setPkg(q.id))} />
                                            ))}
                                            <Choice n={QUICK.length + 1} label="Not sure yet" on={false} onPick={() => pickThenNext(() => setPkg(""))} wide />
                                        </div>
                                    ) : null}

                                    {step === 1 ? (
                                        <div role="radiogroup" aria-label="Who is it for" className="mt-5 grid grid-cols-1 gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-2.5">
                                            {SECTORS.map((s, i) => (
                                                <Choice key={s} n={i + 1} label={s} on={sector === s} onPick={() => pickThenNext(() => setSector(s))} wide={i === SECTORS.length - 1} />
                                            ))}
                                        </div>
                                    ) : null}

                                    {step === 2 ? (
                                        <div className="mt-6">
                                            <label htmlFor="ob-req" className={LABEL}>
                                                What should it do, who is it for? Links help.
                                            </label>
                                            <textarea
                                                id="ob-req"
                                                rows={5}
                                                value={requirements}
                                                maxLength={2000}
                                                onChange={(e) => {
                                                    setRequirements(e.target.value);
                                                    if (errors.requirements) setErrors((x) => ({ ...x, requirements: undefined }));
                                                }}
                                                aria-invalid={!!errors.requirements}
                                                aria-describedby={errors.requirements ? "err-requirements" : undefined}
                                                placeholder="A booking site for my clinic with online appointments..."
                                                className={INPUT}
                                            />
                                            <div className="mt-2 flex items-center justify-between font-sans text-[13px] text-muted tabular-nums">
                                                <span>{aboutOk ? "Good to go" : `${Math.max(0, 10 - requirements.trim().length)} more characters`}</span>
                                                <span>{requirements.length}/2000</span>
                                            </div>
                                            {fieldErr("requirements")}
                                            <p className={`${LABEL} mt-6`}>When do you need it?</p>
                                            <div role="radiogroup" aria-label="Timeline" className="flex flex-wrap gap-2">
                                                {TIMELINES.map((t) => (
                                                    <button key={t} type="button" role="radio" aria-checked={timeline === t} onClick={() => setTimeline(timeline === t ? "" : t)} className="quest-pill">
                                                        {t}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    ) : null}

                                    {step === 3 ? (
                                        <div className="mt-6">
                                            <CallPicker value={callTime} onChange={setCallTime} />
                                        </div>
                                    ) : null}

                                    {step === 4 ? (
                                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                            <div className="min-w-0 sm:col-span-2">
                                                <label htmlFor="ob-name" className={LABEL}>Name or company</label>
                                                <input id="ob-name" autoComplete="name" value={name} maxLength={100} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} className={INPUT} />
                                                {fieldErr("name")}
                                            </div>
                                            <div className="min-w-0">
                                                <label htmlFor="ob-email" className={LABEL}>Email</label>
                                                <input id="ob-email" type="email" autoComplete="email" value={email} maxLength={200} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} className={INPUT} />
                                                {fieldErr("email")}
                                            </div>
                                            <div className="min-w-0">
                                                <label htmlFor="ob-phone" className={LABEL}>WhatsApp or phone (optional)</label>
                                                <input id="ob-phone" type="tel" autoComplete="tel" value={phone} maxLength={30} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "err-phone" : undefined} className={INPUT} />
                                                {fieldErr("phone")}
                                            </div>
                                            {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
                                            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                                                <label>
                                                    Website
                                                    <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                                                </label>
                                            </div>
                                        </div>
                                    ) : null}
                                </div>

                                {status === "error" ? (
                                    <div ref={errorRef} tabIndex={-1} role="alert" className="mt-6 rounded-[14px] border border-rule bg-panel p-4 outline-none focus-visible:outline-2 focus-visible:outline-ring">
                                        <p className="m-0 font-sans text-[15px] leading-[1.5] text-fg">{errorMsg} Your answers are still here. Send the same brief from your email app.</p>
                                        <Button href={mailto} icon="external" className="mt-3">
                                            Email this brief now
                                        </Button>
                                    </div>
                                ) : null}

                                {/* Choice steps move on by themselves; the others need a button. */}
                                <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8">
                                    {step >= 2 ? (
                                        <Button size="lg" magnetic={step === STEPS.length - 1} loading={status === "submitting"} onClick={next} className="w-full sm:w-auto">
                                            {step === STEPS.length - 1 ? (status === "submitting" ? "Sending…" : call ? "Book the call" : "Send the brief") : step === 3 && !call ? "Skip for now" : "Continue"}
                                        </Button>
                                    ) : (
                                        <Button variant="ghost" icon="none" onClick={() => go(step + 1)} className="!px-0">
                                            Skip this question
                                        </Button>
                                    )}
                                    <span className="hidden font-sans text-[13px] text-muted fine:inline">
                                        {step < 2 ? "Tip: press a number to answer" : "Press Enter to continue"}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>

                    <aside aria-label="Brief summary" className="min-w-0 lg:col-span-5">
                        <div className="sm:rounded-[20px] sm:border sm:border-hair sm:bg-surface sm:p-8 lg:sticky lg:top-24">
                            <h3 className="m-0 hidden font-sans text-[13px] font-semibold text-muted sm:block">Your brief so far</h3>
                            <dl className="m-0 mt-5 hidden space-y-4 sm:block" aria-live="polite">
                                {summaryRows.map(([k, v]) => (
                                    <div key={k} className="flex flex-col gap-1 border-b border-hair pb-4 last:border-b-0 last:pb-0">
                                        <dt className="font-sans text-[13px] text-muted">{k}</dt>
                                        <dd className="m-0 font-display text-[1.125rem] font-semibold leading-snug text-fg [overflow-wrap:anywhere]">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="m-0 font-sans text-[14px] leading-[1.5] text-muted sm:mt-5">
                                Every build is quoted after a short call. Pick a time and I will confirm it by email.
                            </p>
                            <div className="mt-4 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
                                <Button href={instagram ? INSTAGRAM_DM : "#"} target="_blank" variant="secondary" icon="external">
                                    DM @iamsachindada
                                </Button>
                                <Button href={`mailto:${CONTACT_EMAIL}`} variant="secondary">
                                    Email me directly
                                </Button>
                            </div>
                        </div>
                    </aside>
                </div>

            </div>
        </section>
    );
}
