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
    { name: "Skyro Private Limited", wordmark: "stacked", logoMono: "/assets/images/clients/skyro-logo.png", status: "now", credit: "BUILT FOR", scope: "E-commerce website and billing system.", url: "https://skyrostore.in" },
    { name: "odia.iamsoubh.com", wordmark: "mono", logo: "/assets/images/clients/iamsoubh-face.jpg", logoMono: "/assets/images/clients/iamsoubh-logo.png", status: "now", credit: "BUILT AND MANAGED FOR", scope: "I build and manage the website and its e-commerce pages.", url: "https://odia.iamsoubh.com" },
    { name: "Dristy Marketplace", wordmark: "serif", status: "past", credit: "BUILT FOR", scope: "Quick-commerce B2B system for fast wholesale delivery from factory to retailers.", url: "https://dristymarketplace.com/" },
    { name: "Viral Vir", wordmark: "heavy", status: "past", credit: "VIDEO EDITS FOR", logo: "/assets/images/clients/client-1.png" },
    { name: "Cubiktech", wordmark: "tight", status: "past", credit: "WITH", logo: "/assets/images/clients/client-2.png" },
    { name: "Dear Sir Bari Sir", wordmark: "light", status: "past", credit: "WITH", logo: "/assets/images/clients/client-3.png" },
    { name: "BPUT Odisha", wordmark: "wide", status: "past", credit: "EVENT CONTENT FOR, 2024", logo: "/assets/images/clients/client-4.png" },
    { name: "MO Nimapada", wordmark: "heavy", status: "past", credit: "WITH", logo: "/assets/images/clients/client-5.png" },
    { name: "GDG Ranchi", wordmark: "stacked", status: "past", credit: "MEDIA PARTNER, DEVFEST 2025", logo: "/assets/images/clients/client-6.png" },
    { name: "Master Chef Rourkela", wordmark: "serif", status: "past", credit: "WITH", logo: "/assets/images/clients/client-7-mark.png" },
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

// ─── Packages (owner-confirmed starting prices, INR) ─────
export const PACKAGES: PackageItem[] = [
    {
        id: "landing",
        badge: "01",
        category: "WEB DESIGN",
        name: "Landing Pages",
        startingPrice: "₹12,000",
        description: "One fast page for a launch, a product or a personal brand that turns visitors into enquiries.",
        features: ["Custom Next.js build", "Responsive layout", "SEO and analytics"],
        ctaText: "Select & Onboard",
        emailSubject: "landing",
    },
    {
        id: "webdesign",
        badge: "02",
        category: "UI-UX",
        name: "Web Designing (Figma + System)",
        startingPrice: "₹10,000",
        description: "Screens and a reusable design system in Figma, ready for a developer to build from.",
        features: ["Figma screens for every page", "Reusable components and tokens", "Mobile and desktop layouts"],
        ctaText: "Select & Onboard",
        emailSubject: "webdesign",
    },
    {
        id: "webdev",
        badge: "03",
        category: "FULL-STACK",
        name: "Web Development & CMS",
        startingPrice: "₹25,000",
        description: "Multi-page sites and web apps with logins, APIs and an admin panel your team can edit.",
        features: ["Next.js, Node.js and a database", "Your own /admin editor", "Cloud deploy"],
        ctaText: "Select & Onboard",
        emailSubject: "webdev",
    },
    {
        id: "shopify",
        badge: "04",
        category: "COMMERCE",
        name: "E-Commerce & Shopify Stores",
        startingPrice: "₹20,000",
        description: "Online stores that take orders and keep billing and inventory in step.",
        features: ["Product catalogue and checkout", "Invoices and billing flow", "Order tracking"],
        ctaText: "Select & Onboard",
        emailSubject: "shopify",
    },
    {
        id: "ai",
        badge: "05",
        category: "AI",
        name: "Custom AI Models & Fine-Tuning",
        description: "Models trained or fine-tuned on your own data, wired into your site or app.",
        features: ["Fine-tuning on your data", "Custom model development", "API hookup into your product"],
        ctaText: "Select & Onboard",
        emailSubject: "ai",
    },
    {
        id: "android",
        badge: "06",
        category: "MOBILE",
        name: "Android App Development",
        startingPrice: "₹30,000",
        description: "Android apps for customers or staff, connected to your own backend.",
        features: ["Android app build", "Login and API hookup", "Tested on real devices"],
        ctaText: "Select & Onboard",
        emailSubject: "android",
    },
    {
        id: "windows",
        badge: "07",
        category: "PROPRIETARY",
        name: "Custom Windows Desktop Apps",
        startingPrice: "₹35,000",
        description: "Company software that runs on your Windows PCs, built around how your team already works.",
        features: ["Installable desktop app", "Local data or your own database", "Built to your workflow"],
        ctaText: "Select & Onboard",
        emailSubject: "windows",
    },
];

// ─── Channel (reel cards) ────────────────────────────────
// Owner: set `thumb` (e.g. "/assets/channel/reel-01.webp") and `href` (real reel URL) per card.
export const CHANNEL_REELS: ChannelReel[] = [
    { code: "DfI-y5Oh8Sq", title: "The story behind the Odia Viral Calendar 2027 website" },
    { code: "DfHWzrLND80", title: "OpenFlow: an offline AI voice-to-text app I built for Windows" },
    { code: "DgWOnfchLnk", title: "Free Odia subtitles, generated locally (Vaani TTS project)" },
    { code: "DfmXCrhiwxw", title: "PMEC IEEE Edge AI Hackathon" },
    { code: "DdVKd2AhGbH", title: "How do you make a drone autonomous?" },
    { code: "Ddv0-WfBHb-", title: "ESP32 as a Bluetooth speaker" },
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
        image: "/assets/images/gadgets/asus-tuf-a15.png",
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
        image: "/assets/images/gadgets/samsung-s23.png",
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
        image: "/assets/images/gadgets/ulanzi-mic.png",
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
        image: "/assets/images/gadgets/fiio-jd1.png",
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
        image: "/assets/images/gadgets/dji-osmo7p.png",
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
