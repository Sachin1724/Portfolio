import type { ReactNode } from "react";
import Magnetic from "./Magnetic";

/**
 * Renders a button label twice (second copy aria-hidden) inside .btn-roll
 * for the vertical hover text-roll animation while keeping accessible names unchanged.
 */
export function BtnLabel({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <span className={`btn-roll ${className}`.trim()}>
            <span className="btn-roll-track">
                <span className="btn-roll-text">{children}</span>
                <span className="btn-roll-text" aria-hidden="true">
                    {children}
                </span>
            </span>
        </span>
    );
}

export interface BtnProps {
    children: ReactNode;
    variant?: "primary" | "secondary";
    size?: "md" | "sm";
    href?: string;
    type?: "button" | "submit" | "reset";
    className?: string;
    ariaLabel?: string;
    target?: string;
    rel?: string;
    download?: boolean;
    disabled?: boolean;
    tabIndex?: number;
    onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

/**
 * Plain Swiss button / anchor using the shared .btn CSS primitives (2px radius, 1px --rule border, 44px target).
 */
export function Btn({
    children,
    variant = "primary",
    size = "md",
    href,
    type = "button",
    className = "",
    ariaLabel,
    target,
    rel,
    download,
    disabled,
    tabIndex,
    onClick,
}: BtnProps) {
    const classes = `btn ${
        variant === "primary" ? "btn-primary" : "btn-secondary"
    } ${size === "sm" ? "btn-sm" : ""} ${className}`.trim();

    const content = <BtnLabel>{children}</BtnLabel>;

    if (href !== undefined) {
        const anchor = (
            <a
                href={href}
                aria-label={ariaLabel}
                target={target}
                rel={rel}
                download={download}
                tabIndex={tabIndex}
                onClick={onClick}
                className={classes}
            >
                {content}
            </a>
        );
        return variant === "primary" ? <Magnetic>{anchor}</Magnetic> : anchor;
    }

    const button = (
        <button
            type={type}
            aria-label={ariaLabel}
            disabled={disabled}
            tabIndex={tabIndex}
            onClick={onClick}
            className={classes}
        >
            {content}
        </button>
    );
    return variant === "primary" && !disabled ? (
        <Magnetic>{button}</Magnetic>
    ) : (
        button
    );
}

export interface BtnRecProps {
    href: string;
    children: ReactNode;
    compact?: boolean;
    ground?: "ink" | "paper";
    className?: string;
    ariaLabel?: string;
    target?: string;
    rel?: string;
    tabIndex?: number;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Primary CTA link styled with plain .btn-primary classes.
 */
export function BtnRec({
    href,
    children,
    compact = false,
    className = "",
    ariaLabel,
    target,
    rel,
    tabIndex,
    onClick,
}: BtnRecProps) {
    return (
        <Magnetic>
            <a
                href={href}
                aria-label={ariaLabel}
                target={target}
                rel={rel}
                tabIndex={tabIndex}
                onClick={onClick}
                className={`btn btn-primary ${compact ? "btn-sm" : ""} ${className}`.trim()}
            >
                <BtnLabel>{children}</BtnLabel>
            </a>
        </Magnetic>
    );
}

export interface BtnGhostProps {
    href: string;
    children: ReactNode;
    ground?: "ink" | "paper";
    className?: string;
    ariaLabel?: string;
    target?: string;
    rel?: string;
    tabIndex?: number;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Secondary CTA link styled with plain .btn-secondary classes.
 */
export function BtnGhost({
    href,
    children,
    className = "",
    ariaLabel,
    target,
    rel,
    tabIndex,
    onClick,
}: BtnGhostProps) {
    return (
        <a
            href={href}
            aria-label={ariaLabel}
            target={target}
            rel={rel}
            tabIndex={tabIndex}
            onClick={onClick}
            className={`btn btn-secondary ${className}`.trim()}
        >
            <BtnLabel>{children}</BtnLabel>
        </a>
    );
}

export interface BtnCmdBaseProps {
    children: ReactNode;
    ground?: "ink" | "paper";
    className?: string;
    ariaLabel?: string;
}

export interface BtnCmdLinkProps extends BtnCmdBaseProps {
    href: string;
    target?: string;
    rel?: string;
    tabIndex?: number;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    onCopy?: never;
    doneLabel?: never;
}

export interface BtnCmdCopyProps extends BtnCmdBaseProps {
    onCopy: () => void;
    doneLabel?: string;
    href?: never;
    target?: never;
    rel?: never;
    tabIndex?: number;
    onClick?: never;
}

export type BtnCmdProps = BtnCmdLinkProps | BtnCmdCopyProps;

/**
 * Secondary link or action button styled with plain .btn-secondary classes.
 */
export function BtnCmd(props: BtnCmdProps) {
    const { children, className = "", ariaLabel } = props;

    if ("href" in props && props.href) {
        return (
            <a
                href={props.href}
                aria-label={ariaLabel}
                target={props.target}
                rel={props.rel}
                tabIndex={props.tabIndex}
                onClick={props.onClick}
                className={`btn btn-secondary ${className}`.trim()}
            >
                <BtnLabel>{children}</BtnLabel>
            </a>
        );
    }

    const { onCopy, tabIndex } = props as BtnCmdCopyProps;

    return (
        <button
            type="button"
            aria-label={ariaLabel}
            tabIndex={tabIndex}
            onClick={onCopy}
            className={`btn btn-secondary btn-sm ${className}`.trim()}
        >
            <BtnLabel>{children}</BtnLabel>
        </button>
    );
}
