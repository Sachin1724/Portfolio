"use client";

import { useState } from "react";

interface ToolIconProps {
    name: string;
    className?: string;
}

/**
 * Converts a tool name into a deterministic SVG filename slug.
 * Example: "HTML & CSS" -> "html-css", "Next.js" -> "next-js".
 */
export function toToolSlug(name: string): string {
    return name
        .toLowerCase()
        .replace(/&/g, " ")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

/**
 * Derives up to 2 uppercase initials from a tool name for the fallback box.
 */
function getInitials(name: string): string {
    const words = name
        .replace(/&/g, " ")
        .split(/[\s/.-]+/)
        .filter(Boolean);

    if (words.length === 0) return "?";
    if (words.length === 1) {
        return words[0].slice(0, 2).toUpperCase();
    }
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

/**
 * Renders a tool SVG from /icons/<slug>.svg and falls back to a labelled
 * square initials box if the icon asset is missing.
 */
export default function ToolIcon({ name, className = "" }: ToolIconProps) {
    const [failed, setFailed] = useState(false);
    const slug = toToolSlug(name);
    const initials = getInitials(name);

    if (failed) {
        return (
            <span
                role="img"
                aria-label={`${name} icon`}
                title={name}
                className={`inline-flex items-center justify-center w-6 h-6 shrink-0 border border-ink/50 bg-paper font-mono text-[10px] leading-none tracking-[0.04em] uppercase text-ink select-none ${className}`}
            >
                {initials}
            </span>
        );
    }

    return (
        <span
            className={`inline-flex items-center justify-center w-6 h-6 shrink-0 border border-ink/20 bg-paper ${className}`}
        >
            <img
                src={`/icons/${slug}.svg`}
                alt=""
                aria-hidden="true"
                width={16}
                height={16}
                className="w-4 h-4 object-contain"
                onError={() => setFailed(true)}
            />
        </span>
    );
}
