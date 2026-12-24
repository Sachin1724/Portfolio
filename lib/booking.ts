export const CONTACT_EMAIL = "sachinmallickff.19@gmail.com";

/** Set to a Cal.com or Google Calendar URL later to open booking in a new tab instead of mailto. */
export const BOOKING_URL: string | null = null;

export function buildCallRequestMailto(scope?: string): string {
    const cleanScope = scope?.trim();
    const subject = cleanScope ? `Call request: ${cleanScope}` : "Call request: New project";
    const lines = [
        "Hi Sachin,",
        "",
        cleanScope
            ? `I would like to schedule a call about: ${cleanScope}.`
            : "I would like to schedule a call about a project.",
        "",
        "Two time slots that work for me (IST):",
        "1. ",
        "2. ",
        "",
    ];
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

/** Opens BOOKING_URL in a new tab when configured, otherwise opens a prefilled call-request mailto. */
export function openCallRequest(scope?: string): void {
    if (typeof window === "undefined") return;
    if (BOOKING_URL) {
        window.open(BOOKING_URL, "_blank", "noopener,noreferrer");
        return;
    }
    window.location.href = buildCallRequestMailto(scope);
}

export interface Brief {
    packageName: string;
    tier: string;
    addons: string[];
    name: string;
    email: string;
    phone: string;
    timeline: string;
    callTime?: string;
    requirements: string;
}

/** Prefilled mailto with the whole brief, used when the onboarding API is unavailable. */
export function buildBriefMailto(b: Brief): string {
    const lines = [
        "Hi Sachin,",
        "",
        `Package: ${b.packageName || "Not chosen"}`,
        `Tier: ${b.tier || "Not chosen"}`,
        `Add-ons: ${b.addons.join(", ") || "None"}`,
        `Timeline: ${b.timeline || "Not chosen"}`,
        `Preferred call time: ${b.callTime || "Any"}`,
        "",
        `Name: ${b.name || "-"}`,
        `Email: ${b.email || "-"}`,
        `Phone: ${b.phone || "-"}`,
        "",
        "Requirements:",
        b.requirements || "-",
    ];
    const subject = `New brief: ${b.packageName || "New project"}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
