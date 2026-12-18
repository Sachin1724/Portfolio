export interface Project {
    id: string;
    title: string;
    type?: string;
    description: string;
    image?: string;
    thumbnail?: string;
    tags?: string[];
    tech_stack?: string[];
    github_url?: string;
    live_url?: string;
    link?: string;
    video_url?: string;
    aspect_ratio?: "16/9" | "9/16" | "1/1" | "4/5";  // Controls card display size
    category: "media" | "dev";
}

export interface Skill {
    name: string;
    level?: number;
}

export interface SkillCategory {
    title: string;
    skills: Skill[];
}

export interface EquipmentItem {
    icon: string;
    type: string;
    model: string;
    image?: string;
    usage: string;
    specs?: string[];
}

export interface ExperienceItem {
    role: string;
    organization: string;
    duration: string;
    responsibilities: string[];
}

export interface EducationItem {
    degree: string;
    institute: string;
    duration: string;
    description: string;
}

export interface PackageItem {
    id: string;
    badge: string;
    name: string;
    description: string;
    features: string[];
    ctaText: string;
    emailSubject: string;
    /** Mono kicker next to the index, e.g. "WEB DESIGN" */
    category?: string;
    /** Display price, e.g. "₹12,000" */
    startingPrice?: string;
}

export interface ClientItem {
    name: string;
    logo?: string;
    status: "now" | "past";
    credit?: string;
    scope?: string;
    url?: string;
    /** Wordmark treatment on the client wall */
    wordmark?: "heavy" | "light" | "stacked" | "serif" | "wide" | "mono" | "tight" | "outline";
    /** Transparent PNG or SVG; replaces the wordmark and is shown in grey */
    logoMono?: string;
}

export interface ChannelReel {
    /** Instagram shortcode, e.g. DPwqsY-EiEp from instagram.com/reel/<code>/ */
    code: string;
    /** accessible name for the embed frame */
    title: string;
    /** media aspect inside the Instagram embed; 4/5 (default) or 16/9 for landscape reels */
    media?: "4/5" | "16/9";
}

export interface ProcessStep {
    num: string;
    title: string;
    description: string;
}

export interface SocialLink {
    name: string;
    url: string;
    icon: string;
}
