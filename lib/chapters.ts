/** One data source for the slate strip, the explorer tree and the Timeline clips. Real files and section ids only. */
export interface Chapter {
    sc: string;
    id: string;
    label: string;
    file: string;
}

export const CHAPTERS: Chapter[] = [
    { sc: "01", id: "hero", label: "Hero", file: "components/Hero.tsx" },
    { sc: "02", id: "brands", label: "Credits", file: "components/Brands.tsx" },
    { sc: "03", id: "work", label: "Work", file: "components/Work.tsx" },
    { sc: "04", id: "about", label: "About", file: "components/About.tsx" },
    { sc: "05", id: "experience", label: "Experience", file: "components/Experience.tsx" },
    { sc: "06", id: "channel", label: "Channel", file: "components/Channel.tsx" },
    { sc: "07", id: "stats", label: "Index", file: "components/StatIndex.tsx" },
    { sc: "08", id: "services", label: "Services", file: "components/Services.tsx" },
    { sc: "09", id: "process", label: "Process", file: "components/Process.tsx" },
    { sc: "10", id: "contact", label: "Contact", file: "components/Contact.tsx" },
];

export const baseName = (file: string) => file.split("/").pop() ?? file;
