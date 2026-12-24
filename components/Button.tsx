import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";
import Magnetic from "./Magnetic";

type Variant = "primary" | "accent" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";
type Icon = "arrow" | "external" | "download" | "none";

export interface ButtonProps {
    children: ReactNode;
    variant?: Variant;
    size?: Size;
    icon?: Icon;
    /** Leans toward the pointer. Defaults to on for large primary buttons only. */
    magnetic?: boolean;
    full?: boolean;
    loading?: boolean;
    href?: string;
    target?: string;
    rel?: string;
    download?: boolean;
    type?: "button" | "submit";
    disabled?: boolean;
    tabIndex?: number;
    ariaLabel?: string;
    className?: string;
    onClick?: (e: MouseEvent<HTMLElement>) => void;
}

const ICONS = { arrow: ArrowRight, external: ArrowUpRight, download: Download };

/** Two stacked copies of the icon: on hover the first slides out and the second slides in. */
export function SwapIcon({ icon }: { icon: Exclude<Icon, "none"> }) {
    const I = ICONS[icon];
    return (
        <span className="button-icon" data-dir={icon === "external" ? "up" : icon === "download" ? "down" : "right"} aria-hidden="true">
            <I size={16} strokeWidth={2} />
            <I size={16} strokeWidth={2} />
        </span>
    );
}

/**
 * The one button for the site: <a> when given href, else <button>.
 * Styles live in globals.css (.button, .button-*): fill wipe on hover, arrow swap, press scale, loading bar.
 */
export default function Button({
    children,
    variant = "primary",
    size = "md",
    icon,
    magnetic,
    full = false,
    loading = false,
    href,
    target,
    rel,
    download,
    type = "button",
    disabled,
    tabIndex,
    ariaLabel,
    className = "",
    onClick,
}: ButtonProps) {
    const ic: Icon = icon ?? (variant === "primary" || variant === "accent" ? "arrow" : "none");
    const cls = ["button", `button-${variant}`, `button-${size}`, full ? "w-full" : "", className].filter(Boolean).join(" ");
    const body = (
        <>
            <span>{children}</span>
            {ic !== "none" ? <SwapIcon icon={ic} /> : null}
        </>
    );

    const el =
        href !== undefined ? (
            <a
                href={href}
                target={target}
                rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
                download={download}
                tabIndex={tabIndex}
                aria-label={ariaLabel}
                onClick={onClick}
                className={cls}
            >
                {body}
            </a>
        ) : (
            <button
                type={type}
                disabled={disabled || loading}
                tabIndex={tabIndex}
                aria-label={ariaLabel}
                aria-busy={loading || undefined}
                data-loading={loading || undefined}
                onClick={onClick}
                className={cls}
            >
                {body}
            </button>
        );

    const pull = magnetic ?? (size === "lg" && variant === "primary");
    return pull && !disabled ? <Magnetic className={full ? "!block w-full" : ""}>{el}</Magnetic> : el;
}

/** Non-clickable label (sectors, tech). Deliberately looks unlike a button. */
export function Tag({ children, className = "" }: { children: ReactNode; className?: string }) {
    return <span className={`inline-flex items-center rounded-md bg-surface-2 px-2.5 py-1 font-sans text-[12px] font-medium text-muted ${className}`}>{children}</span>;
}
