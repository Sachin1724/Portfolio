"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

/** Slots are in India time; the label says so. */
const SLOTS = ["10:00", "10:30", "11:00", "11:30", "12:00", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"];
const WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const HORIZON_DAYS = 60;

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** "2026-12-30T11:30" -> "Wed, 30 Dec, 11:30 IST" */
export function formatCall(value: string): string {
    if (!value) return "";
    const [date, time] = value.split("T");
    const [y, m, d] = date.split("-").map(Number);
    const day = new Date(y, m - 1, d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
    return `${day}, ${time} IST`;
}

/**
 * Apple Calendar-style picker: a month grid, then the free times for the chosen day.
 * Sundays, today and anything past 60 days are off. Emits "YYYY-MM-DDTHH:MM" or "".
 */
export default function CallPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
    const today = useMemo(() => startOfDay(new Date()), []);
    const last = useMemo(() => new Date(today.getFullYear(), today.getMonth(), today.getDate() + HORIZON_DAYS), [today]);
    const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
    const [date, time] = value ? value.split("T") : ["", ""];

    const cells = useMemo(() => {
        const lead = (month.getDay() + 6) % 7; // Monday first
        const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
        return [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))] as (Date | null)[];
    }, [month]);

    const open = (d: Date) => d > today && d <= last && d.getDay() !== 0;
    const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1);
    const canNext = new Date(month.getFullYear(), month.getMonth() + 1, 1) <= last;
    const shift = (n: number) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));

    return (
        <div className="call-picker grid gap-6 rounded-[22px] border border-hair bg-panel p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_200px]">
            <div className="min-w-0">
                <div className="flex items-center justify-between">
                    <p className="m-0 font-display text-[1.125rem] font-semibold text-fg" aria-live="polite">
                        {month.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
                    </p>
                    <div className="flex gap-1">
                        <button type="button" className="call-nav" onClick={() => shift(-1)} disabled={!canPrev} aria-label="Previous month">
                            <ChevronLeft size={18} />
                        </button>
                        <button type="button" className="call-nav" onClick={() => shift(1)} disabled={!canNext} aria-label="Next month">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
                <div className="mt-4 grid grid-cols-7 gap-y-1 text-center" role="group" aria-label="Pick a day">
                    {WEEK.map((w) => (
                        <span key={w} aria-hidden="true" className="pb-2 font-sans text-[12px] font-medium text-muted">
                            {w}
                        </span>
                    ))}
                    {cells.map((d, i) =>
                        d ? (
                            <button
                                key={ymd(d)}
                                type="button"
                                disabled={!open(d)}
                                aria-pressed={date === ymd(d)}
                                aria-label={d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
                                onClick={() => onChange(`${ymd(d)}T${time}`)}
                                className="call-day"
                                data-today={ymd(d) === ymd(today) || undefined}
                            >
                                {d.getDate()}
                            </button>
                        ) : (
                            <span key={`x${i}`} />
                        )
                    )}
                </div>
            </div>

            <div className="min-w-0 border-t border-hair pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                {date ? (
                    <div key={date} className="call-slots-in">
                        <p className="m-0 font-sans text-[14px] font-semibold text-fg">
                            {new Date(`${date}T00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" })}
                        </p>
                        <p className="m-0 mt-0.5 font-sans text-[12px] text-muted">30-minute call, India time (IST)</p>
                        <div className="mt-4 grid max-h-[300px] grid-cols-3 gap-2 overflow-y-auto pr-1 md:grid-cols-1" role="group" aria-label="Pick a time">
                            {SLOTS.map((s) => (
                                <button key={s} type="button" aria-pressed={time === s} onClick={() => onChange(`${date}T${s}`)} className="call-slot">
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="m-0 font-sans text-[14px] leading-[1.5] text-muted">Pick a day to see the free times.</p>
                )}
            </div>
        </div>
    );
}
