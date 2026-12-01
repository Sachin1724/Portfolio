"use client";

import { useEffect, useState } from "react";

/** Round sun/moon switch. The theme itself is set before paint by the inline script in app/layout.tsx. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
    const [light, setLight] = useState(false);

    useEffect(() => {
        const sync = () => setLight(document.documentElement.dataset.theme === "light");
        sync();
        const mo = new MutationObserver(sync);
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
        return () => mo.disconnect();
    }, []);

    const toggle = () => {
        const next = light ? "dark" : "light";
        document.documentElement.dataset.theme = next;
        try {
            localStorage.setItem("theme", next);
        } catch {
            /* private mode: the choice just won't persist */
        }
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-pressed={light}
            aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center text-paper ${className}`}
        >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {light ? (
                    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                ) : (
                    <>
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                    </>
                )}
            </svg>
        </button>
    );
}
