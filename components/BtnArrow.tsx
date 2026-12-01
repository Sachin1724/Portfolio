interface BtnArrowProps {
    dir?: "left" | "right";
    className?: string;
}

/**
 * Dual-arrow sprite for .btn and .btn-link hover swap animation.
 */
export default function BtnArrow({
    dir = "right",
    className = "",
}: BtnArrowProps) {
    return (
        <span
            aria-hidden="true"
            style={dir === "left" ? { transform: "scale(-1, 1)" } : undefined}
            className={`btn-arrow ${className}`.trim()}
        >
            <svg
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="w-full h-full"
            >
                <path d="M2 7h10M8 3l4 4-4 4" />
            </svg>
            <svg
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="w-full h-full"
            >
                <path d="M2 7h10M8 3l4 4-4 4" />
            </svg>
        </span>
    );
}
