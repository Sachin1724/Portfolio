"use client";

import { useEffect, useState, type ReactNode } from "react";
import BtnArrow from "./BtnArrow";
import GlareHover from "./GlareHover";
import HoldButton from "./HoldButton";
import Magnet from "./Magnet";
import StarBorder from "./StarBorder";

interface MotionCaps {
    canHover: boolean;
    reducedMotion: boolean;
}

function useMotionCaps(): MotionCaps {
    const [caps, setCaps] = useState<MotionCaps>({
        canHover: false,
        reducedMotion: false,
    });

    useEffect(() => {
        const pointerQuery = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );
        const reduceQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const sync = () => {
            const motionOff =
                document.documentElement.getAttribute("data-motion") === "off";
            setCaps({
                canHover: pointerQuery.matches,
                reducedMotion: reduceQuery.matches || motionOff,
            });
        };

        sync();
        pointerQuery.addEventListener("change", sync);
        reduceQuery.addEventListener("change", sync);

        const observer = new MutationObserver(sync);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["data-motion"],
        });

        return () => {
            pointerQuery.removeEventListener("change", sync);
            reduceQuery.removeEventListener("change", sync);
            observer.disconnect();
        };
    }, []);

    return caps;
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
 * Primary lime CTA with red REC tally dot and BtnArrow.
 * Desktop fine-pointer uses Magnet + hover-only StarBorder; compact (Nav) and
 * touch/reduced-motion render a static 48px-tall link.
 */
export function BtnRec({
    href,
    children,
    compact = false,
    ground = "ink",
    className = "",
    ariaLabel,
    target,
    rel,
    tabIndex,
    onClick,
}: BtnRecProps) {
    const { canHover, reducedMotion } = useMotionCaps();
    const borderClass = ground === "paper" ? "border-ink" : "border-lime";

    const content = (
        <>
            <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-rec shrink-0 rec-dot"
            />
            <span>{children}</span>
            <BtnArrow />
        </>
    );

    if (compact) {
        return (
            <a
                href={href}
                aria-label={ariaLabel}
                target={target}
                rel={rel}
                tabIndex={tabIndex}
                onClick={onClick}
                className={`btn-cinema btn-cinema-arrow inline-flex items-center justify-between gap-2 min-h-[48px] px-2.5 sm:px-3.5 bg-lime text-[#111111] border-[1.5px] ${borderClass} rounded-xl font-body text-[13px] sm:text-[14px] font-medium leading-none whitespace-nowrap no-underline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)] ${className}`.trim()}
            >
                {content}
            </a>
        );
    }

    if (!canHover || reducedMotion) {
        return (
            <a
                href={href}
                aria-label={ariaLabel}
                target={target}
                rel={rel}
                tabIndex={tabIndex}
                onClick={onClick}
                className={`btn-cinema btn-cinema-arrow inline-flex items-center justify-between gap-3 min-h-[48px] px-5 bg-lime text-[#111111] border-[1.5px] ${borderClass} rounded-xl font-body text-[15px] font-medium leading-none no-underline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)] ${className}`.trim()}
            >
                {content}
            </a>
        );
    }

    const isFullWidth = className.includes("w-full");

    return (
        <Magnet
            magnetStrength={6}
            maxOffset={6}
            padding={48}
            wrapperClassName={isFullWidth ? "w-full sm:w-auto" : undefined}
            innerClassName={isFullWidth ? "w-full sm:w-auto" : undefined}
        >
            <StarBorder
                as="a"
                href={href}
                aria-label={ariaLabel}
                target={target}
                rel={rel}
                tabIndex={tabIndex}
                onClick={onClick}
                hover="reveal"
                backgroundColor="#CCFF33"
                textColor="#111111"
                color="#111111"
                trailColor="rgba(17, 17, 17, 0.4)"
                borderColor={ground === "paper" ? "#111111" : "#CCFF33"}
                thickness={1.5}
                radius={12}
                stars={1}
                glow={0}
                sparkle={false}
                duration={3.2}
                className={`btn-cinema btn-cinema-arrow cursor-pointer !inline-flex !items-center !justify-between !gap-3 min-h-[48px] !px-5 !py-0 font-body text-[15px] font-medium !leading-none no-underline focus-visible:!outline-2 focus-visible:!outline-offset-[3px] focus-visible:!outline-[var(--focus)] ${className}`.trim()}
            >
                {content}
            </StarBorder>
        </Magnet>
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
 * Secondary ghost CTA with amber GlareHover leak sweep (hover on desktop, tap on mobile)
 * and 1px border (paper/40 on ink, ink on paper).
 */
export function BtnGhost({
    href,
    children,
    ground = "ink",
    className = "",
    ariaLabel,
    target,
    rel,
    tabIndex,
    onClick,
}: BtnGhostProps) {
    const { canHover, reducedMotion } = useMotionCaps();
    const borderColor =
        ground === "paper" ? "#111111" : "rgb(var(--c-paper) / 0.4)";
    const textClass = ground === "paper" ? "text-ink" : "text-paper";
    const staticBorderClass =
        ground === "paper" ? "border-ink" : "border-paper/40";

    const innerLinkClass = `btn-cinema btn-cinema-arrow inline-flex items-center justify-between gap-3 w-full min-h-[48px] px-5 bg-transparent ${textClass} font-body text-[15px] font-medium leading-none no-underline`;

    if (reducedMotion) {
        return (
            <a
                href={href}
                aria-label={ariaLabel}
                target={target}
                rel={rel}
                tabIndex={tabIndex}
                onClick={onClick}
                className={`${innerLinkClass} border ${staticBorderClass} rounded-xl focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)] ${className}`.trim()}
            >
                <span>{children}</span>
                <BtnArrow />
            </a>
        );
    }

    return (
        <GlareHover
            glareColor="#FFB23F"
            glareOpacity={0.35}
            glareAngle={-30}
            playOnce
            mode={canHover ? "hover" : "click"}
            borderRadius="12px"
            background="transparent"
            borderColor={borderColor}
            width=""
            height=""
            className={`[&:has(:focus-visible)]:outline [&:has(:focus-visible)]:outline-2 [&:has(:focus-visible)]:outline-offset-[3px] [&:has(:focus-visible)]:outline-[var(--focus)] ${className}`.trim()}
        >
            <a
                href={href}
                aria-label={ariaLabel}
                target={target}
                rel={rel}
                tabIndex={tabIndex}
                onClick={onClick}
                className={`${innerLinkClass} focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--focus)]`}
            >
                <span>{children}</span>
                <BtnArrow />
            </a>
        </GlareHover>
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
 * Terminal-style monospace CTA with "$ " prefix, 1px border, and caret.
 * Supports either an anchor link or a tap/hold HoldButton copy trigger.
 */
export function BtnCmd(props: BtnCmdProps) {
    const {
        children,
        ground = "ink",
        className = "",
        ariaLabel,
    } = props;
    const borderClass = ground === "paper" ? "border-ink" : "border-paper/40";
    const textClass = ground === "paper" ? "text-ink" : "text-paper";

    if ("href" in props && props.href) {
        return (
            <a
                href={props.href}
                aria-label={ariaLabel}
                target={props.target}
                rel={props.rel}
                tabIndex={props.tabIndex}
                onClick={props.onClick}
                className={`btn-cinema btn-cinema-arrow btn-cmd inline-flex items-center justify-between gap-3 min-h-[48px] px-5 bg-transparent ${textClass} border ${borderClass} rounded-xl font-mono text-[14px] leading-none tracking-[0.02em] tabular-nums no-underline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)] ${className}`.trim()}
            >
                <span className="inline-flex items-center gap-2 min-w-0">
                    <span
                        aria-hidden="true"
                        className="btn-cmd-prefix text-[var(--muted)] shrink-0"
                    >
                        $
                    </span>
                    <span className="truncate">{children}</span>
                    <span
                        aria-hidden="true"
                        className="btn-cmd-caret inline-block w-[0.45em] h-[1.05em] bg-current opacity-65 shrink-0"
                    />
                </span>
                <BtnArrow />
            </a>
        );
    }

    const { onCopy, doneLabel = "copied" } = props as BtnCmdCopyProps;

    return (
        <HoldButton
            onTap={onCopy}
            onHold={onCopy}
            holdTime={600}
            fillColor="#CCFF33"
            fillTextColor="#111111"
            backgroundColor={ground === "paper" ? "rgb(var(--c-paper))" : "rgb(var(--c-ink))"}
            textColor={ground === "paper" ? "rgb(var(--c-ink))" : "rgb(var(--c-paper))"}
            doneLabel={
                <span className="inline-flex items-center gap-2 font-mono text-[14px] tracking-[0.02em] tabular-nums">
                    <span aria-hidden="true">$</span>
                    <span>{doneLabel}</span>
                </span>
            }
            resetAfter={1800}
            radius={12}
            wave={false}
            glow={false}
            className={`btn-cmd !h-auto min-h-[48px] !px-5 font-mono text-[14px] tracking-[0.02em] tabular-nums border border-solid ${borderClass} rounded-xl focus-visible:!outline-2 focus-visible:!outline-offset-[3px] focus-visible:!outline-[var(--focus)] ${className}`.trim()}
        >
            <span className="inline-flex items-center gap-2">
                <span
                    aria-hidden="true"
                    className="btn-cmd-prefix text-current opacity-70"
                >
                    $
                </span>
                <span>{children}</span>
                <span
                    aria-hidden="true"
                    className="btn-cmd-caret inline-block w-[0.45em] h-[1.05em] bg-current opacity-65"
                />
            </span>
        </HoldButton>
    );
}
