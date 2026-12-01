"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
    return (
        <main data-ground="ink" className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-6 text-center text-[var(--fg)]">
            <p className="m-0 mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--muted)]">Something broke</p>
            <h1 className="m-0 font-serif text-[clamp(3rem,9vw,7rem)] leading-[0.95] tracking-[-0.02em]">
                The reel <span className="italic">jammed.</span>
            </h1>
            <p className="mb-8 mt-5 max-w-[40ch] text-[var(--muted)]">Try again. If it keeps happening, email me and I will fix it.</p>
            <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-[48px] items-center rounded-xl bg-lime px-6 font-body text-[15px] font-medium text-[#111111]"
            >
                Try again
            </button>
        </main>
    );
}
