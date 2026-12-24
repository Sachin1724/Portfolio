import Button from "@/components/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
    return (
        <main data-ground="ink" className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-6 text-center text-[var(--fg)]">
            <p className="m-0 mb-4 font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--muted)]">Error 404</p>
            <h1 className="m-0 font-serif text-[clamp(3rem,9vw,7rem)] leading-[0.95] tracking-[-0.02em]">
                That cut is <span className="italic">missing.</span>
            </h1>
            <p className="mb-8 mt-5 max-w-[40ch] text-[var(--muted)]">The page you asked for is not here. The rest of the film is.</p>
            <Button href="/" variant="accent">Back to the start</Button>
        </main>
    );
}
