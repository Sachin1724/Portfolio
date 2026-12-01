import type {
    ChannelReel,
    ClientItem,
    EducationItem,
    EquipmentItem,
    ExperienceItem,
    PackageItem,
    ProcessStep,
    Project,
    SkillCategory,
    SocialLink,
} from "@/types";
import {
    CLIENTS,
    CHANNEL_REELS,
    DEV_PROJECTS,
    EDUCATION,
    EQUIPMENT,
    EXPERIENCE,
    MEDIA_PROJECTS,
    PACKAGES,
    PROCESS_STEPS,
    SKILL_CATEGORIES,
    SOCIAL_LINKS,
} from "@/lib/constants";

/** Everything the admin board can edit. Defaults come from lib/constants.ts, so an empty store renders the site as-is. */
export interface Content {
    projects: { MEDIA_PROJECTS: Project[]; DEV_PROJECTS: Project[] };
    clients: ClientItem[];
    reels: ChannelReel[];
    packages: PackageItem[];
    experience: ExperienceItem[];
    education: EducationItem[];
    skills: SkillCategory[];
    equipment: EquipmentItem[];
    process: ProcessStep[];
    social: SocialLink[];
}

export type ContentKey = keyof Content;

export const CONTENT_KEYS = [
    "projects",
    "clients",
    "reels",
    "packages",
    "experience",
    "education",
    "skills",
    "equipment",
    "process",
    "social",
] as const satisfies readonly ContentKey[];

export const DEFAULTS: Content = {
    projects: { MEDIA_PROJECTS, DEV_PROJECTS },
    clients: CLIENTS,
    reels: CHANNEL_REELS,
    packages: PACKAGES,
    experience: EXPERIENCE,
    education: EDUCATION,
    skills: SKILL_CATEGORIES,
    equipment: EQUIPMENT,
    process: PROCESS_STEPS,
    social: SOCIAL_LINKS,
};
