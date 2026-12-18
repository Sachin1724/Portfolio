import type { Content, ContentKey } from "./content-defaults";

export type FieldType = "text" | "area" | "url" | "select" | "lines" | "names";

export interface Field {
    k: string;
    label: string;
    t: FieldType;
    options?: string[];
    hint?: string;
}

/** One editable list. `get` pulls its items out of the content, `set` returns the value to store under `key`. */
export interface Collection {
    id: string;
    key: ContentKey;
    label: string;
    title: (item: any) => string;
    fields: Field[];
    blank: () => any;
    get: (c: Content) => any[];
    set: (c: Content, items: any[]) => Content[ContentKey];
}

const projectFields: Field[] = [
    { k: "id", label: "ID", t: "text", hint: "Any unique text, for example 5" },
    { k: "title", label: "Title", t: "text" },
    { k: "type", label: "Type", t: "text", hint: "For example E-commerce site and billing system" },
    { k: "description", label: "Description", t: "area" },
    { k: "link", label: "Video / project link", t: "url", hint: "YouTube or Instagram plays on the page; any other link opens in a new tab" },
    { k: "video_url", label: "Extra video link", t: "url" },
    { k: "live_url", label: "Live site", t: "url" },
    { k: "github_url", label: "GitHub", t: "url" },
    { k: "image", label: "Image URL", t: "url", hint: "Paste an image address; leave empty to use a poster card" },
    { k: "thumbnail", label: "Thumbnail URL", t: "url" },
    { k: "tags", label: "Tags", t: "lines", hint: "One per line, for example Short-form" },
    { k: "tech_stack", label: "Tech stack", t: "lines", hint: "One per line" },
    { k: "aspect_ratio", label: "Card shape", t: "select", options: ["16/9", "9/16", "1/1", "4/5"] },
];

export const COLLECTIONS: Collection[] = [
    {
        id: "media",
        key: "projects",
        label: "Work: edits and videos",
        title: (i) => i.title || "Untitled",
        fields: projectFields,
        blank: () => ({ id: String(Date.now()), title: "New project", description: "", category: "media", aspect_ratio: "16/9", tags: [] }),
        get: (c) => c.projects.MEDIA_PROJECTS,
        set: (c, items) => ({ ...c.projects, MEDIA_PROJECTS: items }),
    },
    {
        id: "dev",
        key: "projects",
        label: "Work: web builds",
        title: (i) => i.title || "Untitled",
        fields: projectFields,
        blank: () => ({ id: String(Date.now()), title: "New build", description: "", category: "dev", tech_stack: [] }),
        get: (c) => c.projects.DEV_PROJECTS,
        set: (c, items) => ({ ...c.projects, DEV_PROJECTS: items }),
    },
    {
        id: "clients",
        key: "clients",
        label: "Credits: brands",
        title: (i) => i.name || "Untitled",
        fields: [
            { k: "name", label: "Name", t: "text" },
            { k: "status", label: "Status", t: "select", options: ["now", "past"], hint: "now = currently working together" },
            { k: "credit", label: "Credit line", t: "text", hint: "For example VIDEO EDITS FOR" },
            { k: "scope", label: "Scope", t: "area", hint: "Fill this for a big title card; leave empty for the scrolling logo row" },
            { k: "url", label: "Site link", t: "url" },
            { k: "wordmark", label: "Wordmark style", t: "select", options: ["heavy", "light", "stacked", "serif", "wide", "mono", "tight"], hint: "How the name is set on the client wall" },
            { k: "logoMono", label: "Wall logo (transparent PNG or SVG)", t: "url", hint: "Optional. Replaces the wordmark and is shown in grey" },
            { k: "logo", label: "Logo URL", t: "url", hint: "Path such as /assets/images/clients/client-1.png or a full address" },
        ],
        blank: () => ({ name: "New client", status: "past" }),
        get: (c) => c.clients,
        set: (_c, items) => items as Content["clients"],
    },
    {
        id: "reels",
        key: "reels",
        label: "Channel: Instagram reels",
        title: (i) => i.title || i.code || "Untitled",
        fields: [
            { k: "code", label: "Instagram code", t: "text", hint: "The part after /reel/ or /p/ in the link" },
            { k: "title", label: "Name", t: "text" },
            { k: "media", label: "Video shape", t: "select", options: ["4/5", "16/9"] },
        ],
        blank: () => ({ code: "", title: "Instagram reel", media: "4/5" }),
        get: (c) => c.reels,
        set: (_c, items) => items as Content["reels"],
    },
    {
        id: "packages",
        key: "packages",
        label: "Services",
        title: (i) => i.name || "Untitled",
        fields: [
            { k: "id", label: "ID", t: "text" },
            { k: "badge", label: "Badge", t: "text" },
            { k: "category", label: "Kicker", t: "text", hint: "e.g. WEB DESIGN" },
            { k: "name", label: "Name", t: "text" },
            { k: "startingPrice", label: "Starting price", t: "text", hint: "e.g. ₹12,000" },
            { k: "description", label: "Description", t: "area" },
            { k: "features", label: "Features", t: "lines", hint: "One per line" },
            { k: "ctaText", label: "Button text", t: "text" },
            { k: "emailSubject", label: "Email subject", t: "text" },
        ],
        blank: () => ({ id: String(Date.now()), badge: "New", category: "", startingPrice: "", name: "New service", description: "", features: [], ctaText: "Ask for a quote", emailSubject: "Quote request" }),
        get: (c) => c.packages,
        set: (_c, items) => items as Content["packages"],
    },
    {
        id: "experience",
        key: "experience",
        label: "Experience",
        title: (i) => `${i.role || "Role"} / ${i.organization || ""}`,
        fields: [
            { k: "role", label: "Role", t: "text" },
            { k: "organization", label: "Organisation", t: "text" },
            { k: "duration", label: "Dates", t: "text", hint: "For example 2022 - Present. Newest first." },
            { k: "responsibilities", label: "What I did", t: "lines", hint: "One per line" },
        ],
        blank: () => ({ role: "New role", organization: "", duration: "", responsibilities: [] }),
        get: (c) => c.experience,
        set: (_c, items) => items as Content["experience"],
    },
    {
        id: "education",
        key: "education",
        label: "Education",
        title: (i) => i.degree || "Untitled",
        fields: [
            { k: "degree", label: "Degree", t: "text" },
            { k: "institute", label: "Institute", t: "text" },
            { k: "duration", label: "Dates", t: "text" },
            { k: "description", label: "Note", t: "area" },
        ],
        blank: () => ({ degree: "New degree", institute: "", duration: "", description: "" }),
        get: (c) => c.education,
        set: (_c, items) => items as Content["education"],
    },
    {
        id: "skills",
        key: "skills",
        label: "Skills and tools",
        title: (i) => i.title || "Untitled",
        fields: [
            { k: "title", label: "Group", t: "text" },
            { k: "skills", label: "Tools", t: "names", hint: "One per line" },
        ],
        blank: () => ({ title: "New group", skills: [] }),
        get: (c) => c.skills,
        set: (_c, items) => items as Content["skills"],
    },
    {
        id: "equipment",
        key: "equipment",
        label: "Kit and gear",
        title: (i) => `${i.type || "Item"}: ${i.model || ""}`,
        fields: [
            { k: "icon", label: "Icon", t: "text", hint: "For example camera" },
            { k: "type", label: "Type", t: "text" },
            { k: "model", label: "Model", t: "text" },
            { k: "usage", label: "Used for", t: "area" },
            { k: "image", label: "Image URL", t: "url" },
            { k: "specs", label: "Specs", t: "lines", hint: "One per line" },
        ],
        blank: () => ({ icon: "camera", type: "New item", model: "", usage: "", specs: [] }),
        get: (c) => c.equipment,
        set: (_c, items) => items as Content["equipment"],
    },
    {
        id: "process",
        key: "process",
        label: "Process steps",
        title: (i) => `${i.num || ""} ${i.title || "Untitled"}`,
        fields: [
            { k: "num", label: "Number", t: "text", hint: "01, 02, ..." },
            { k: "title", label: "Title", t: "text" },
            { k: "description", label: "Description", t: "area" },
        ],
        blank: () => ({ num: "", title: "New step", description: "" }),
        get: (c) => c.process,
        set: (_c, items) => items as Content["process"],
    },
    {
        id: "social",
        key: "social",
        label: "Social links",
        title: (i) => i.name || "Untitled",
        fields: [
            { k: "name", label: "Name", t: "text", hint: "GitHub, LinkedIn, Instagram, YouTube" },
            { k: "url", label: "Link", t: "url" },
            { k: "icon", label: "Icon", t: "text", hint: "github, linkedin, instagram, youtube" },
        ],
        blank: () => ({ name: "New link", url: "", icon: "" }),
        get: (c) => c.social,
        set: (_c, items) => items as Content["social"],
    },
];
