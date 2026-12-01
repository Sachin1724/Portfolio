import { baseName, CHAPTERS } from "@/lib/chapters";

interface SectionRailProps {
    /** Two-digit section index, e.g. "02" */
    index: string;
    /** Sentence-case section label, e.g. "Brands" or "Work" */
    label: string;
    /** Use paper-on-ink colors for inverted dark sections */
    inverted?: boolean;
    className?: string;
}

/**
 * Shared Swiss structural rail block (columns 1-3 on desktop, single line on mobile).
 */
export default function SectionRail({
    index,
    label,
    inverted = false,
    className = "",
}: SectionRailProps) {
    const borderColor = inverted ? "border-paper/30" : "border-ink";
    const indexColor = inverted ? "text-graphite-ink" : "text-graphite";
    const labelColor = inverted ? "text-paper" : "text-ink";
    const chapter = CHAPTERS.find((c) => c.sc === index);

    return (
        <aside
            className={`swiss-rail flex flex-wrap items-baseline gap-x-3 gap-y-2 border-b ${borderColor} pb-3 lg:border-b-0 lg:pb-0 ${className}`.trim()}
        >
            <span
                className={`font-mono text-[12px] leading-none tabular-nums ${indexColor}`}
            >
                {index}
            </span>
            <span
                className={`font-body text-[15px] leading-none font-medium ${labelColor}`}
            >
                {label}
            </span>
            {chapter ? (
                <>
                    <p
                        className={`basis-full m-0 font-mono text-[12px] leading-snug tabular-nums ${indexColor}`}
                    >
                        SC {index} {label.toUpperCase()} TAKE 1
                        <br />
                        {chapter.file}
                    </p>
                    <ul
                        aria-hidden="true"
                        className={`hidden lg:block basis-full m-0 mt-4 p-0 list-none font-mono text-[12px] leading-[1.7] ${indexColor}`}
                    >
                        <li>app/page.tsx</li>
                        {CHAPTERS.map((c, i) => (
                            <li key={c.id}>
                                {i === CHAPTERS.length - 1 ? "└─ " : "├─ "}
                                <span
                                    className={
                                        c.sc === index
                                            ? "bg-lime text-[#111111] px-1"
                                            : ""
                                    }
                                >
                                    {c.sc === index ? "> " : ""}
                                    {baseName(c.file)}
                                </span>
                            </li>
                        ))}
                    </ul>
                </>
            ) : null}
        </aside>
    );
}
