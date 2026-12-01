import {
    SkillCategory,
    EquipmentItem,
    ExperienceItem,
    EducationItem,
    PackageItem,
    ClientItem,
    ChannelReel,
    ProcessStep,
    Project,
} from "@/types";

export const SOCIAL_LINKS = [
    { name: "GitHub", url: "https://github.com/Sachin1724", icon: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/sachidananda-mallick/", icon: "linkedin" },
    { name: "Instagram", url: "https://www.instagram.com/iamsachindada", icon: "instagram" },
    { name: "YouTube", url: "https://www.youtube.com/@sachindadaorginals", icon: "youtube" },
];

// ─── Skills Ticker ────────────────────────────────────────
export const TICKER_SKILLS = [
    "Video Editing",
    "Web Development",
    "Motion Graphics",
    "Frontend Design",
    "Cinematography",
    "Photography",
    "Reels Editing",
    "Odia Content",
];

// ─── Clients ──────────────────────────────────────────────
export const CLIENTS: ClientItem[] = [
    { name: "Skyro Private Limited", status: "now", credit: "BUILT FOR", scope: "E-commerce website and billing system." },
    { name: "odia.iamsoubh.com", status: "now", credit: "BUILT AND MANAGED FOR", scope: "I build and manage the website and its e-commerce pages.", url: "https://odia.iamsoubh.com" },
    { name: "Dristy Marketplace", status: "past", credit: "BUILT FOR", scope: "Quick-commerce B2B system for fast wholesale delivery from factory to retailers.", url: "https://dristymarketplace.com/" },
    { name: "Viral Vir", status: "past", credit: "VIDEO EDITS FOR", logo: "/assets/images/clients/client-1.png" },
    { name: "Cubiktech", status: "past", credit: "WITH", logo: "/assets/images/clients/client-2.png" },
    { name: "Dear Sir Bari Sir", status: "past", credit: "WITH", logo: "/assets/images/clients/client-3.png" },
    { name: "BPUT Odisha", status: "past", credit: "EVENT CONTENT FOR, 2024", logo: "/assets/images/clients/client-4.png" },
    { name: "MO Nimapada", status: "past", credit: "WITH", logo: "/assets/images/clients/client-5.png" },
    { name: "GDG Ranchi", status: "past", credit: "MEDIA PARTNER, DEVFEST 2025", logo: "/assets/images/clients/client-6.png" },
    { name: "Master Chef Rourkela", status: "past", credit: "WITH", logo: "/assets/images/clients/client-7-mark.png" },
];

// ─── About / Skills Tags ─────────────────────────────────
export const ABOUT_SKILLS = [
    "React / HTML / CSS / JS",
    "Reels & Video Editing",
    "Motion Graphics",
    "Photography",
    "Cinematography",
    "Frontend Design",
    "Odia Content Creation",
    "Landing Page Development",
];

// ─── Packages (Freelance Services) ───────────────────────
export const PACKAGES: PackageItem[] = [
    {
        id: "reels",
        badge: "Reels",
        name: "Reel Retainer",
        description: "For creators and small brands who want consistent, high-quality reels every week.",
        features: [
            "4 edited reels per month",
            "Captions + subtitles included",
            "2 revision rounds each",
            "Delivered in 3 days",
            "Trending audio suggestions",
        ],
        ctaText: "Ask for a quote",
        emailSubject: "Quote request: Reel Retainer",
    },
    {
        id: "brand",
        badge: "Brand",
        name: "Brand Starter",
        description: "Includes a mobile-responsive 1-page landing website, 3 motion graphics or banners, and a logo animation.",
        features: [
            "1-page landing website",
            "3 motion graphics / banners",
            "Logo animation",
            "Mobile responsive design",
        ],
        ctaText: "Ask for a quote",
        emailSubject: "Quote request: Brand Starter",
    },
    {
        id: "video",
        badge: "Video",
        name: "Full Video Starter",
        description: "High-quality editing for long-form / full-size videos up to 30 mins (Podcast, Comedy, Gaming, Story).",
        features: [
            "Up to 30 mins video editing",
            "Premium sound designing",
            "Custom motion graphics",
            "2 revision rounds included",
            "Thumbnail design on request",
        ],
        ctaText: "Ask for a quote",
        emailSubject: "Quote request: Full Video Starter",
    },
    {
        id: "webdev",
        badge: "Web Dev",
        name: "Landing Page",
        description: "Fast, clean, conversion-ready landing page for your product, startup, or portfolio.",
        features: [
            "Custom HTML/CSS/JS or React",
            "Fully mobile responsive",
            "Contact form integration",
            "Basic SEO setup",
            "Delivered in 5 to 7 days",
        ],
        ctaText: "Ask for a quote",
        emailSubject: "Quote request: Landing Page",
    },
];

// ─── Channel (reel cards) ────────────────────────────────
// Owner: set `thumb` (e.g. "/assets/channel/reel-01.webp") and `href` (real reel URL) per card.
export const CHANNEL_REELS: ChannelReel[] = [
    { code: "DPwqsY-EiEp", title: "Instagram reel 1 by @iamsachindada" },
    { code: "DRupYfzjlrq", title: "Instagram reel 2 by @iamsachindada" },
    { code: "DLqAI4YtgJd", title: "Instagram reel 3 by @iamsachindada", media: "16/9" },
];

// ─── Contact Process Steps ───────────────────────────────
export const PROCESS_STEPS: ProcessStep[] = [
    {
        num: "01",
        title: "You message me",
        description: "Email me or send a DM on Instagram with the package name you want.",
    },
    {
        num: "02",
        title: "I send you a brief form",
        description: "Quick Google form to understand your requirements. Takes 5 minutes.",
    },
    {
        num: "03",
        title: "50% advance, work starts",
        description: "UPI payment, work begins within 24 hours.",
    },
    {
        num: "04",
        title: "Delivery + final payment",
        description: "Files delivered, revisions done, remaining 50% cleared.",
    },
];

// ─── Projects (migrated from Supabase & Local JSON) ───────────
import projectsData from "../data/projects.json";

export const MEDIA_PROJECTS = projectsData.MEDIA_PROJECTS as Project[];
export const DEV_PROJECTS = projectsData.DEV_PROJECTS as Project[];

// ─── Skills (kept for admin/resume) ──────────────────────
export const SKILL_CATEGORIES: SkillCategory[] = [
    {
        title: "Editing & Content",
        skills: [
            { name: "Video Editing" },
            { name: "Motion Graphics" },
            { name: "Color Grading" },
            { name: "Audio Mixing" },
            { name: "Scriptwriting" },
            { name: "Audacity" },
        ],
    },
    {
        title: "Frontend Development",
        skills: [
            { name: "HTML & CSS" },
            { name: "JavaScript" },
            { name: "TypeScript" },
            { name: "React" },
            { name: "Next.js" },
            { name: "Tailwind CSS" },
        ],
    },
    {
        title: "Backend / Tools",
        skills: [
            { name: "Node.js" },
            { name: "Express" },
            { name: "MongoDB" },
            { name: "PostgreSQL" },
            { name: "Git & GitHub" },
            { name: "REST APIs" },
        ],
    },
    {
        title: "Other",
        skills: [
            { name: "UI/UX Design" },
            { name: "Figma" },
            { name: "Adobe Premiere Pro" },
            { name: "After Effects" },
            { name: "DaVinci Resolve" },
        ],
    },
];

// ─── Equipment ───────────────────────────────────────────
export const EQUIPMENT: EquipmentItem[] = [
    {
        icon: "camera",
        type: "Primary Camera",
        model: "Sony A6700",
        image: "/assets/images/gadgets/sony-a6700.png",
        usage: "Used for shooting production photos and high-resolution videos",
        specs: [
            "Type: Mirrorless",
            "Sensor: APS-C, 26 MP BSI CMOS",
            "Autofocus: Real-time tracking AF",
            "Max Video: 4K up to 120fps",
        ],
    },
    {
        icon: "laptop",
        type: "Laptop",
        model: "ASUS TUF A15 RTX 4050",
        image: "/assets/images/asus-laptop.jpg",
        usage: "Main machine for video editing, coding, and development work",
        specs: [
            "Processor: AMD Ryzen 7 7735HS",
            "GPU: NVIDIA RTX 4050 (6GB GDDR6)",
            "RAM: 16GB DDR5 (expandable to 32GB)",
            "Storage: 512GB NVMe SSD",
            'Display: 15.6\" FHD, 144Hz',
            "Battery: 90Wh | Ports: USB-C, HDMI 2.1",
        ],
    },
    {
        icon: "smartphone",
        type: "Smartphone",
        model: "Samsung S23",
        image: "/assets/images/samsung-phone.jpg",
        usage: "Mobile content creation, quick edits, and social media management",
        specs: [
            'Display: 6.1\" Dynamic AMOLED 2X, 120Hz',
            "Processor: Snapdragon 8 Gen 2",
            "RAM: 8GB | Storage: 128/256GB",
            "Camera: 50MP main, 12MP ultrawide",
            "Video: Up to 8K 30fps / 4K 60fps",
            "Battery: 3900mAh",
        ],
    },
    {
        icon: "microphone",
        type: "Microphone",
        model: "Ulanzi A100 Wireless",
        image: "/assets/images/microphone.jpg",
        usage: "Professional audio recording for voiceovers and on-location shoots",
        specs: [
            "System: 2.4GHz wireless",
            "Range: ~100m",
            "Battery: Up to 9–12 hours",
            "Output: USB-C / TRRS / TRS",
            "Features: Noise reduction, dual-channel",
        ],
    },
    {
        icon: "headphones",
        type: "IEM",
        model: "FiiO JD1",
        image: "/assets/images/iem.jpg",
        usage: "Audio monitoring and precision mixing during editing sessions",
        specs: [
            "Driver: 10mm dynamic driver",
            "Frequency Response: 20Hz–20kHz",
            "Impedance: 16Ω",
            "Cable: Detachable (0.78mm 2-pin)",
        ],
    },
    {
        icon: "light",
        type: "Gimbal",
        model: "DJI OSMO 7P",
        image: "/assets/images/gimbal.jpg",
        usage: "Mobile gimbal for smooth shots and on-location production shoots",
        specs: [
            "Type: Smartphone gimbal, 3-axis",
            "Battery Life: ~8 hours",
            "Charging: USB-C Fast Charge",
            "Features: ActiveTrack, Gesture control",
            "Modes: Panorama / Timelapse",
        ],
    },
];

// ─── Experience ──────────────────────────────────────────

export const EXPERIENCE: ExperienceItem[] = [
    {
        role: "Freelance Video Editor / Cinematographer",
        organization: "Self-Employed",
        duration: "2022 - Present",
        responsibilities: [
            "Edited short-form and long-form video content for various clients and brands",
            "Created motion graphics and visual effects for promotional materials",
            "Managed end-to-end video production from concept to final delivery",
            "For The Viral Vir, The Lazy IITAN",
        ],
    },
    {
        role: "Media Partner",
        organization: "Google Developer Groups (Ranchi)",
        duration: "2025",
        responsibilities: [
            "Capturing Every Moment for the official Devfest 2025 Ranchi.",
            "Creating, Capturing and creating short form content.",
        ],
    },
    {
        role: "Cultural Coordinator",
        organization: "BPUT",
        duration: "2024",
        responsibilities: [
            "Produced video content for college events and social media channels",
            "Designed promotional materials and digital assets",
            "Coordinated with team members for content planning and execution",
        ],
    },
];

// ─── Education ───────────────────────────────────────────
export const EDUCATION: EducationItem[] = [
    {
        degree: "B.Tech in Computer Science & Engineering",
        institute: "BPUT, Odisha",
        duration: "2024 - 2028",
        description:
            "Focused on software development, problem solving, and modern web technologies. Participated in multiple hackathons and technical events.",
    },
    {
        degree: "Higher Secondary (12th), 2023 (72.4%)",
        institute: "Chandrasekhar Academy",
        duration: "2021 - 2023",
        description: "Focus on Learning.",
    },
    {
        degree: "Secondary (10th), 2021 (92.4%)",
        institute: "Chandrasekhar Academy",
        duration: "2021 - 2022",
        description: "Focus on Learning.",
    },
];
