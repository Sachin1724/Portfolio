/** Decorative six-spoke asterisk. Turns 90 degrees when its button or link is hovered or focused (see .btn-ast in globals.css). */
export default function Asterisk({ className = "" }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className={`btn-ast ${className}`.trim()}
        >
            <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
        </svg>
    );
}
