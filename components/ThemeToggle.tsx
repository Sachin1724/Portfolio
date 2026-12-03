"use client";

import { useEffect, useState } from "react";
import { isDarkTheme, toggleThemeAnimated } from "@/lib/theme";

/** Square sun/moon theme toggle. Initial theme is set before paint in app/layout.tsx. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        const sync = () => {
            setDark(isDarkTheme());
        };
        sync();
        const mo = new MutationObserver(sync);
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
        return () => mo.disconnect();
    }, []);

    return (
        <button
            type="button"
            onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                toggleThemeAnimated(r.left + r.width / 2, r.top + r.height / 2);
            }}
            aria-pressed={dark}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-hair bg-bg text-fg transition-colors duration-150 hover:border-rule hover:bg-surface-2 ${className}`.trim()}
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                {dark ? (
                    <>
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                    </>
                ) : (
                    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                )}
            </svg>
        </button>
    );
}
