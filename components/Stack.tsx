"use client";

import Button from "./Button";
import Image from "next/image";
import { Braces } from "lucide-react";
import { siCss, siExpress, siFigma, siGit, siHtml5, siJavascript, siMongodb, siNextdotjs, siNodedotjs, siPostgresql, siReact, siTailwindcss, siTypescript, type SimpleIcon } from "simple-icons";
import { useContent } from "./ContentProvider";

/** Logos for tools that have one in /assets/images; any other skill shows as a chip. */
const LOGOS: Array<[RegExp, string]> = [
    [/premiere/i, "/assets/images/adobe-premiere-pro.png"],
    [/after effects/i, "/assets/images/adobe-after-effects.png"],
    [/davinci/i, "/assets/images/Davinci-Resolve.png"],
    [/photoshop/i, "/assets/images/adobe-photoshop.png"],
    [/illustrator/i, "/assets/images/adobe-Illustrator.png"],
    [/blender/i, "/assets/images/blender.png"],
    [/obs/i, "/assets/images/OBS.png"],
];
const logoFor = (name: string) => LOGOS.find(([re]) => re.test(name))?.[1];

/** Brand marks for coding skills (simple-icons, CC0). First match wins. */
const CODE_ICONS: Array<[RegExp, SimpleIcon]> = [
    [/html/i, siHtml5],
    [/^css/i, siCss],
    [/typescript/i, siTypescript],
    [/javascript/i, siJavascript],
    [/next/i, siNextdotjs],
    [/react/i, siReact],
    [/tailwind/i, siTailwindcss],
    [/node/i, siNodedotjs],
    [/express/i, siExpress],
    [/mongo/i, siMongodb],
    [/postgres/i, siPostgresql],
    [/git/i, siGit],
    [/figma/i, siFigma],
];

/** Brand-colour square with the mark on top; black marks (Next.js, Express) follow the theme instead. JavaScript keeps its official black-on-yellow. */
function SkillIcon({ name }: { name: string }) {
    const icon = CODE_ICONS.find(([re]) => re.test(name))?.[1];
    const dark = !icon || icon.hex === "000000";
    const style = dark ? undefined : { background: `#${icon.hex}`, color: icon.hex === "F7DF1E" ? "#000" : "#fff" };
    return (
        <span aria-hidden="true" style={style} className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${dark ? "bg-fg text-bg" : ""}`}>
            {icon ? (
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
                    <path d={icon.path} />
                </svg>
            ) : (
                <Braces size={20} strokeWidth={2} />
            )}
        </span>
    );
}

const TILE = "min-w-0 rounded-[20px] border border-hair bg-surface p-5";
const LABEL = "m-0 font-sans text-[13px] font-semibold text-muted";
const CHIP = "rounded-full border border-hair bg-bg px-3 py-1.5 font-sans text-[13px] font-medium text-fg";

/** Stack bento (id "stack"), rendered inside the Experience section: logos and photos first, words only as labels. */
export default function Stack() {
    const { skills, reels, packages } = useContent();

    const windowsReel = reels.find((r) => /windows/i.test(r.title));
    const android = packages.find((p) => p.id === "android");
    const web = skills.slice(0, 2).flatMap((c) => c.skills);
    const media = skills.slice(2).flatMap((c) => c.skills);
    const mediaLogos = media.filter((s) => logoFor(s.name));
    const mediaChips = media.filter((s) => !logoFor(s.name));

    return (
        <div id="stack" className="mt-20 border-t border-hair pt-12 sm:mt-24 lg:mt-28">
            <h3 className="m-0 font-display text-h2 font-bold text-fg">Stack</h3>

            {skills.length === 0 ? (
                <p className="m-0 mt-8 font-sans text-[15px] text-muted">Nothing listed here yet.</p>
            ) : (
                <ul className="m-0 mt-8 grid list-none grid-flow-row-dense grid-cols-2 gap-3 p-0 lg:grid-cols-4">
                    {web.length ? (
                        <li className={`${TILE} col-span-2 lg:row-span-2`}>
                            <p className={LABEL}>Web and backend</p>
                            <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-x-3 gap-y-3 p-0 sm:grid-cols-3">
                                {web.map((s) => (
                                    <li key={s.name} className="flex min-w-0 items-center gap-2.5 font-sans text-[13px] font-medium leading-tight text-fg">
                                        <SkillIcon name={s.name} />
                                        <span className="min-w-0 [overflow-wrap:anywhere]">{s.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ) : null}

                    {media.length ? (
                        <li className={`${TILE} col-span-2`}>
                            <p className={LABEL}>Video and design</p>
                            {mediaLogos.length ? (
                                <ul className="m-0 mt-4 flex list-none flex-wrap gap-3 p-0">
                                    {mediaLogos.map((s) => (
                                        <li key={s.name} title={s.name} className="relative size-12 sm:size-14">
                                            <Image src={logoFor(s.name)!} alt={s.name} fill sizes="56px" className="object-contain" />
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                            <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
                                {mediaChips.map((s) => (
                                    <li key={s.name} className={CHIP}>
                                        {s.name}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ) : null}

                    <li data-ground="paper" className="min-w-0 rounded-[20px] bg-sage p-5 text-ink">
                        <p className="m-0 font-sans text-[13px] font-semibold">Windows apps</p>
                        {windowsReel ? (
                            <Button href={`https://www.instagram.com/reel/${windowsReel.code}/`} target="_blank" size="sm" icon="external" className="mt-4 !bg-ink !text-snow">
                                Watch reel
                            </Button>
                        ) : (
                            <p className="mb-0 mt-3 font-sans text-[14px]">Scoped per brief.</p>
                        )}
                    </li>
                    <li className={TILE}>
                        <p className={LABEL}>Android apps</p>
                        <a
                            href="#packages"
                            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rule px-4 font-sans text-[14px] font-semibold text-fg no-underline transition-colors duration-200 active:scale-[0.98] fine:hover:bg-surface-2"
                        >
                            {android ? "Packages" : "Scoped on a call"} <span aria-hidden="true">↑</span>
                        </a>
                    </li>

                </ul>
            )}
        </div>
    );
}
