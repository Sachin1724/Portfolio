"use client";

import { useLenis } from "lenis/react";
import Button from "./Button";
import { useContent } from "./ContentProvider";
import FooterWordmark from "./FooterWordmark";

/** Last card on the page: social links, copyright, back to top, the big wordmark. */
export default function Footer() {
    const { social } = useContent();
    const lenis = useLenis();

    const backToTop = (e: React.MouseEvent<HTMLElement>) => {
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

    return (
        <footer className="mx-auto w-full max-w-[2400px] px-4 pb-8 pt-10 sm:px-6 lg:px-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="m-0 mb-2 font-sans text-[13px] font-semibold text-muted">Elsewhere</p>
                    <ul className="m-0 flex list-none flex-wrap items-center gap-x-2 gap-y-1 p-0">
                        {social.map((s) => (
                            <li key={s.name}>
                                <Button href={s.url} target="_blank" variant="ghost" size="sm" icon="external">
                                    {s.name}
                                </Button>
                            </li>
                        ))}
                    </ul>
                </div>
                <Button href="#main" variant="secondary" size="sm" icon="none" className="w-fit" onClick={backToTop}>
                    Back to top
                </Button>
            </div>
            <p className="m-0 mt-8 border-t border-hair pt-6 font-sans text-[13px] text-muted">© 2026 Sachidananda Mallick</p>
            <FooterWordmark />
        </footer>
    );
}
