import SplitText from "./SplitText";

/** Section h2 with a masked line-by-line rise. The wrapper carries the id for aria-labelledby. */
export default function SectionTitle({ id, text, className = "" }: { id: string; text: string; className?: string }) {
    return (
        <div id={id} className="min-w-0">
            <SplitText
                tag="h2"
                text={text}
                textAlign="left"
                splitType="lines"
                mask
                from={{ yPercent: 105 }}
                to={{ yPercent: 0 }}
                duration={0.8}
                delay={80}
                ease="swissOut"
                threshold={0.15}
                rootMargin="-30px"
                className={`m-0 block w-full font-display text-h2 font-bold ${className}`.trim()}
            />
        </div>
    );
}
