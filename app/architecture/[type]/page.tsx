import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArchDiagram from "@/components/ArchDiagram";
import ThemeToggle from "@/components/ThemeToggle";
import Toaster from "@/components/Toaster";
import { ARCHITECTURES, diagramSource, getArchitecture } from "@/lib/architecture";

export function generateStaticParams() {
    return ARCHITECTURES.map((a) => ({ type: a.id }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ type: string }>;
}): Promise<Metadata> {
    const { type } = await params;
    const arch = getArchitecture(type);
    return arch
        ? { title: `${arch.title}: architecture | Sachin Dada`, description: arch.summary }
        : {};
}

export default async function ArchitecturePage({
    params,
}: {
    params: Promise<{ type: string }>;
}) {
    const { type } = await params;
    const arch = getArchitecture(type);
    if (!arch) notFound();

    return (
        <>
        <main id="main" className="min-h-dvh bg-bg text-fg">
            <header className="border-b border-rule">
                <div className="swiss-container flex h-16 items-center justify-between">
                    <Link
                        href="/"
                        className="inline-flex min-h-[44px] items-center font-display text-[1.125rem] text-fg no-underline"
                    >
                        Sachin Dada
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link href="/#services" className="btn-link">
                            <span className="link-underline">Back to services</span>
                        </Link>
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            <div className="swiss-container py-14 sm:py-20">
                <p className="m-0 font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.02em] text-muted">
                    Architecture
                </p>
                <h1 className="m-0 mt-4 max-w-[20ch] font-display text-h2 text-fg">{arch.title}</h1>
                <p className="lede">{arch.summary}</p>

                <div className="mt-12">
                    <ArchDiagram lr={diagramSource(arch, "LR")} tb={diagramSource(arch, "TB")} />
                </div>

                <div className="mt-12 grid gap-10 md:grid-cols-2">
                    {arch.lanes.map((lane) => (
                        <section key={lane.name} aria-label={lane.name}>
                            <h2 className="m-0 border-b border-rule pb-3 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                {lane.name}
                            </h2>
                            <ol className="m-0 mt-4 list-none space-y-4 p-0">
                                {lane.nodes.map((node, i) => (
                                    <li key={node.label} className="grid grid-cols-[2.5rem_1fr] gap-x-2">
                                        <span className="font-mono text-[12px] tabular-nums text-muted">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span>
                                            <span className="block font-display text-[1.125rem] leading-[1.2] text-fg">
                                                {node.label}
                                            </span>
                                            <span className="mt-1 block text-[14px] leading-[1.5] text-muted">
                                                {node.note}
                                            </span>
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        </section>
                    ))}
                </div>

                <div className="mt-14 flex flex-col gap-3 sm:flex-row">
                    <Link href={`/#contact?type=${arch.id}`} className="btn btn-primary w-full justify-center sm:w-auto">
                        Scope this build
                    </Link>
                    <Link href="/#services" className="btn btn-secondary w-full justify-center sm:w-auto">
                        All services
                    </Link>
                </div>
            </div>
        </main>
        <Toaster />
        </>
    );
}
