"use client";

import { useLenis } from "lenis/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CONTACT_EMAIL, openCallRequest } from "@/lib/booking";
import { toggleTheme } from "@/lib/theme";
import { showToast } from "@/lib/toast";
import Kbd from "./Kbd";

interface CommandItem {
    id: string;
    label: string;
    category: string;
    keywords: string;
    external?: boolean;
    run: () => void;
}

/**
 * Native <dialog> command menu opened via Cmd/Ctrl+K or "command-menu:open".
 * Provides keyboard listbox navigation (ArrowUp/Down/Home/End/Enter),
 * Esc and backdrop close, and focus restoration to the opener.
 */
export default function CommandMenu() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const openerRef = useRef<HTMLElement | null>(null);
    const optionRefs = useRef<Record<string, HTMLLIElement | null>>({});
    const skipReturnFocusRef = useRef(false);
    const closeTimerRef = useRef<number | null>(null);

    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const [statusMessage, setStatusMessage] = useState("");

    const lenis = useLenis();

    const clearCloseTimer = useCallback(() => {
        if (closeTimerRef.current !== null) {
            window.clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
        }
    }, []);

    const closeMenu = useCallback(() => {
        clearCloseTimer();
        const dialog = dialogRef.current;
        if (dialog?.open) {
            dialog.close();
        }
    }, [clearCloseTimer]);

    const openMenu = useCallback(() => {
        const dialog = dialogRef.current;
        if (!dialog || dialog.open) return;

        clearCloseTimer();
        openerRef.current =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;
        skipReturnFocusRef.current = false;
        setQuery("");
        setActiveIndex(0);
        setStatusMessage("");
        setIsOpen(true);
        dialog.showModal();
        window.dispatchEvent(
            new CustomEvent("command-menu:state", { detail: { open: true } })
        );
        lenis?.stop();

        window.requestAnimationFrame(() => {
            inputRef.current?.focus();
            if (dialog.open) {
                lenis?.stop();
            }
        });
    }, [clearCloseTimer, lenis]);

    const handleDialogClose = useCallback(() => {
        clearCloseTimer();
        setIsOpen(false);
        setQuery("");
        setActiveIndex(0);
        setStatusMessage("");
        lenis?.start();
        window.dispatchEvent(
            new CustomEvent("command-menu:state", { detail: { open: false } })
        );

        if (!skipReturnFocusRef.current) {
            const opener = openerRef.current;
            if (opener && opener.isConnected && opener.getClientRects().length > 0) {
                opener.focus();
            }
        }
        skipReturnFocusRef.current = false;
    }, [clearCloseTimer, lenis]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (
                (e.metaKey || e.ctrlKey) &&
                !e.shiftKey &&
                !e.altKey &&
                e.key.toLowerCase() === "k"
            ) {
                e.preventDefault();
                if (dialogRef.current?.open) {
                    closeMenu();
                } else {
                    openMenu();
                }
            }
        };

        const onCustomOpen = () => {
            openMenu();
        };

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("command-menu:open", onCustomOpen);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("command-menu:open", onCustomOpen);
        };
    }, [closeMenu, openMenu]);

    useEffect(() => {
        return () => {
            clearCloseTimer();
        };
    }, [clearCloseTimer]);

    const goToSection = useCallback(
        (sectionId: string) => {
            skipReturnFocusRef.current = true;
            closeMenu();
            const targetEl = document.getElementById(sectionId);
            if (!targetEl) return;

            const focusTarget =
                (targetEl.querySelector("h1, h2") as HTMLElement | null) ??
                targetEl;
            if (!focusTarget.hasAttribute("tabindex")) {
                focusTarget.setAttribute("tabindex", "-1");
            }

            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            if (lenis && !reduceMotion) {
                lenis.start();
                lenis.scrollTo(targetEl, {
                    onComplete: () => {
                        focusTarget.focus({ preventScroll: true });
                    },
                });
            } else {
                const top =
                    targetEl.getBoundingClientRect().top + window.scrollY - 76;
                window.scrollTo({ top, behavior: "auto" });
                focusTarget.focus({ preventScroll: true });
            }
        },
        [closeMenu, lenis]
    );

    const commands = useMemo<CommandItem[]>(
        () => [
            {
                id: "go-work",
                label: "Go to Work",
                category: "Section",
                keywords: "work projects builds video archive",
                run: () => goToSection("work"),
            },
            {
                id: "go-clients",
                label: "Go to Clients",
                category: "Section",
                keywords: "clients brands logos people built for",
                run: () => goToSection("clients"),
            },
            {
                id: "go-services",
                label: "Go to Services",
                category: "Section",
                keywords: "services packages scope landing commerce",
                run: () => goToSection("services"),
            },
            {
                id: "go-about",
                label: "Go to About",
                category: "Section",
                keywords: "about bio resume github linkedin",
                run: () => goToSection("about"),
            },
            {
                id: "go-experience",
                label: "Go to Experience",
                category: "Section",
                keywords: "experience education hackathons clients",
                run: () => goToSection("experience"),
            },
            {
                id: "go-stack",
                label: "Go to Stack",
                category: "Section",
                keywords: "stack kit skills tools camera",
                run: () => goToSection("stats"),
            },
            {
                id: "go-contact",
                label: "Go to Contact",
                category: "Section",
                keywords: "contact scope brief email call",
                run: () => goToSection("contact"),
            },
            {
                id: "open-odia",
                label: "Open odia.iamsoubh.com",
                category: "Link",
                keywords: "odia iamsoubh website ecommerce",
                external: true,
                run: () => {
                    window.open(
                        "https://odia.iamsoubh.com",
                        "_blank",
                        "noopener,noreferrer"
                    );
                    closeMenu();
                },
            },
            {
                id: "open-dristy",
                label: "Open Dristy Marketplace",
                category: "Link",
                keywords: "dristy marketplace b2b quick commerce",
                external: true,
                run: () => {
                    window.open(
                        "https://dristymarketplace.com/",
                        "_blank",
                        "noopener,noreferrer"
                    );
                    closeMenu();
                },
            },
            {
                id: "copy-email",
                label: "Copy email",
                category: "Action",
                keywords: "copy email address sachinmallickff.19@gmail.com",
                run: async () => {
                    try {
                        if (!navigator.clipboard) {
                            throw new Error("Clipboard unavailable");
                        }
                        await navigator.clipboard.writeText(CONTACT_EMAIL);
                        setStatusMessage(`Copied ${CONTACT_EMAIL}`);
                        showToast("Email copied");
                        clearCloseTimer();
                        closeTimerRef.current = window.setTimeout(() => {
                            closeMenu();
                        }, 600);
                    } catch {
                        setStatusMessage(`Email: ${CONTACT_EMAIL}`);
                    }
                },
            },
            {
                id: "download-resume",
                label: "Download resume",
                category: "Action",
                keywords: "download resume cv pdf",
                run: () => {
                    const link = document.createElement("a");
                    link.href = "/assets/Resume_New.pdf";
                    link.download = "Resume_New.pdf";
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    closeMenu();
                },
            },
            {
                id: "toggle-theme",
                label: "Toggle theme",
                category: "Action",
                keywords: "toggle theme dark light mode",
                run: () => {
                    toggleTheme();
                    closeMenu();
                },
            },
            {
                id: "request-call",
                label: "Request a call",
                category: "Action",
                keywords: "request call schedule meeting booking",
                run: () => {
                    openCallRequest();
                    closeMenu();
                },
            },
        ],
        [clearCloseTimer, closeMenu, goToSection]
    );

    const filteredCommands = useMemo(() => {
        const term = query.trim().toLowerCase();
        if (!term) return commands;
        return commands.filter(
            (cmd) =>
                cmd.label.toLowerCase().includes(term) ||
                cmd.category.toLowerCase().includes(term) ||
                cmd.keywords.toLowerCase().includes(term)
        );
    }, [commands, query]);

    useEffect(() => {
        setActiveIndex(0);
    }, [query]);

    const boundedIndex =
        filteredCommands.length > 0
            ? Math.min(activeIndex, filteredCommands.length - 1)
            : -1;
    const activeCommand =
        boundedIndex >= 0 ? filteredCommands[boundedIndex] : undefined;

    useEffect(() => {
        if (!isOpen || !activeCommand) return;
        optionRefs.current[activeCommand.id]?.scrollIntoView({
            block: "nearest",
        });
    }, [activeCommand, isOpen]);

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (filteredCommands.length === 0) return;

        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex(
                (prev) =>
                    (prev - 1 + filteredCommands.length) %
                    filteredCommands.length
            );
        } else if (e.key === "Home") {
            e.preventDefault();
            setActiveIndex(0);
        } else if (e.key === "End") {
            e.preventDefault();
            setActiveIndex(filteredCommands.length - 1);
        } else if (e.key === "Enter") {
            e.preventDefault();
            activeCommand?.run();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            aria-label="Command menu"
            onClose={handleDialogClose}
            onClick={(e) => {
                if (e.target === dialogRef.current) {
                    closeMenu();
                }
            }}
            className="command-dialog"
        >
            <div className="flex max-h-[80dvh] flex-col bg-surface text-fg">
                <div className="flex items-end justify-between gap-3 border-b border-rule p-4">
                    <div className="min-w-0 flex-1">
                        <label
                            htmlFor="command-menu-input"
                            className="mb-1.5 block font-mono text-[12px] uppercase tracking-[0.02em] text-muted"
                        >
                            Jump to
                        </label>
                        <input
                            ref={inputRef}
                            id="command-menu-input"
                            type="text"
                            role="combobox"
                            aria-expanded={isOpen}
                            aria-controls="command-menu-list"
                            aria-autocomplete="list"
                            aria-activedescendant={
                                activeCommand
                                    ? `command-option-${activeCommand.id}`
                                    : undefined
                            }
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={handleInputKeyDown}
                            placeholder="Type a section or action..."
                            autoComplete="off"
                            spellCheck={false}
                            className="block w-full min-h-[44px] rounded-[10px] border border-hair bg-bg px-3 py-2 font-sans text-[15px] text-fg placeholder:text-muted focus:border-rule"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={closeMenu}
                        aria-label="Close command menu"
                        className="inline-flex h-11 shrink-0 items-center justify-center rounded-[10px] border border-hair bg-bg px-3 font-mono text-[12px] uppercase tracking-[0.02em] text-muted hover:border-rule hover:text-fg"
                    >
                        Esc
                    </button>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                    {filteredCommands.length === 0 ? (
                        <p
                            role="status"
                            className="m-0 px-4 py-8 text-center font-mono text-[13px] tracking-[0.02em] text-muted"
                        >
                            No match
                        </p>
                    ) : (
                        <ul
                            id="command-menu-list"
                            role="listbox"
                            aria-label="Commands"
                            className="m-0 list-none divide-y divide-hair p-0"
                        >
                            {filteredCommands.map((cmd, index) => {
                                const isActive = index === boundedIndex;
                                return (
                                    <li
                                        key={cmd.id}
                                        ref={(el) => {
                                            optionRefs.current[cmd.id] = el;
                                        }}
                                        id={`command-option-${cmd.id}`}
                                        role="option"
                                        aria-selected={isActive}
                                        onMouseEnter={() =>
                                            setActiveIndex(index)
                                        }
                                        onClick={() => cmd.run()}
                                        className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-100 ${
                                            isActive
                                                ? "bg-surface-2 text-fg"
                                                : "bg-surface text-fg hover:bg-surface-2"
                                        }`}
                                    >
                                        <span className="flex min-w-0 items-center gap-2.5">
                                            <span
                                                aria-hidden="true"
                                                className={`inline-block h-2 w-2 shrink-0 ${
                                                    isActive
                                                        ? "bg-accent"
                                                        : "bg-transparent"
                                                }`}
                                            />
                                            <span className="font-sans text-[15px] font-medium text-fg [overflow-wrap:anywhere]">
                                                {cmd.label}
                                                {cmd.external ? (
                                                    <span
                                                        aria-hidden="true"
                                                        className="ml-1.5"
                                                    >
                                                        ↗
                                                    </span>
                                                ) : null}
                                            </span>
                                        </span>
                                        <span className="shrink-0 font-mono text-[12px] uppercase tracking-[0.02em] text-muted">
                                            {cmd.category}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>

                <div
                    aria-live="polite"
                    className="flex items-center justify-between gap-3 border-t border-hair bg-bg px-4 py-2.5 font-mono text-[12px] tracking-[0.02em] text-muted"
                >
                    <span>
                        {statusMessage || (
                            <span className="sm:hidden">Arrows to move, Enter to run</span>
                        )}
                    </span>
                    <span className="hidden items-center gap-3 whitespace-nowrap sm:flex">
                        <span className="inline-flex items-center gap-1.5">
                            <Kbd>↑</Kbd>
                            <Kbd>↓</Kbd> to move
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Kbd>Enter</Kbd> to open
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Kbd>Esc</Kbd> to close
                        </span>
                    </span>
                </div>
            </div>
        </dialog>
    );
}
