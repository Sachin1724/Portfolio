/** Eight-ray sun, a nod to the Konark wheel: one flat accent glyph, decorative. */
export default function HeroShape({ className = "", ...rest }: React.SVGProps<SVGSVGElement>) {
    return (
        <svg aria-hidden="true" focusable="false" viewBox="0 0 48 48" className={className} {...rest}>
            <g stroke="#304B8E" strokeWidth="3" strokeLinecap="round">
                {Array.from({ length: 8 }, (_, i) => (
                    <path key={i} d="M24 3v13" transform={`rotate(${i * 45} 24 24)`} />
                ))}
            </g>
        </svg>
    );
}
