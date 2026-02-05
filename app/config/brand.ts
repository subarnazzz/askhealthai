export const brandConfig = {
    name: "AskHealthAI",
    logo: "/logo.png",
    description: "A personal health assistant to simplify your care. Understand and navigate your care with a complete picture of your health journey.",
    colors: {
        primary: "#0F172A", // Deep Tech Blue
        accent: "#06B6D4", // Vibrant Cyan
    },
    navigation: [
        { name: "About", href: "#aboutus" },
        { name: "Patients", href: "#patients", style: "arrow", color: "purple" },
        { name: "Research", href: "#research", style: "arrow", color: "cyan" },
        { name: "Technology", href: "#tech" },
        { name: "Blogs", href: "#blogs" },
    ],
    actions: {
        access: { text: "Request Access", href: "#waitlist" },
        demo: { text: "Connect for Demo", href: "#demo" },
        waitlist: { text: "Join the Waitlist", href: "#waitlist" },
    },
    features: [
        {
            title: "Unified Patient Record",
            description: "Connect real experiences to real insights. Discover how our enhanced app empowers patients and advances research.",
            icon: "Database", // Lucide icon name
        },
        {
            title: "Simplified Care",
            description: "Understand and navigate your care with a complete picture of your health journey.",
            icon: "Activity",
        },
        {
            title: "Research Simplified",
            description: "Non-interventional research, simplified for life sciences.",
            icon: "Beaker",
        }
    ],
    stats: [
        { label: "Cheaper than a traditional site-based model", value: "30-50%" },
        { label: "From study launch to first-patient-in", value: "4 days" },
        { label: "Patient retention year-over-year", value: "98%" },
        { label: "Patient retention year-over-year", value: "98%" },
    ],
    hero: {
        cards: [
            {
                title: "For Patients",
                subtitle: "Simplified care, powered by your Unified Medical Record",
                linkText: "Learn how we can simplify your care",
                href: "#patients",
                color: "purple", // Light purple bg
            },
            {
                title: "For Life Sciences",
                subtitle: "Non-interventional research, simplified",
                linkText: "Learn how we can simplify your research",
                href: "#research",
                color: "cyan", // Light cyan bg
            }
        ],
        newRelease: {
            badge: "New Release",
            title: "Explore the latest evolution of our patient app.",
            description: "Connecting real experiences to real insights. Discover how our enhanced app empowers patients and advances research.",
            image: "/hero_lifestyle.png",
            ctaPrimary: { text: "Explore the app", href: "#waitlist" },
            ctaSecondary: { text: "One pager", href: "#demo" },
            decorative: [
                { date: "Sep 19", label: "New", title: "Version 2.0 Launched" },
                { date: "Aug 15", label: "Archive", title: "Internal Beta" }
            ]
        }
    },
    unifiedRecord: {
        title: "Unified Patient Record",
        subtitle: "Healthcare Simplified With the Unified Patient Record",
        image: "/heroimg.jpg"
    },
    services: [
        {
            id: "patients",
            badge: "For Patients",
            title: "A personal health assistant to simplify your care",
            description: "Understand and navigate your care with a complete picture of your health journey. From managing chronic conditions to tracking recovery.",
            imageSrc: "/Services.png",
            linkText: "Explore our products",
            themeColor: "purple"
        },
        {
            id: "research",
            badge: "For Life Sciences",
            title: "A modern approach for better results",
            description: "Accelerate your research with real-world data and patient-centric insights that drive clinical excellence.",
            imageSrc: "/Services.png",
            reverse: true,
            linkText: "Research Simplified",
            stats: [
                { value: "30-50%", label: "cheaper than a traditional site-based model" },
                { value: "4 days", label: "from study launch to first-patient-in" },
                { value: "98%", label: "patient retention year-over-year" }
            ],
            themeColor: "cyan"
        }
    ],
    accuracy: {
        badge: "Our Technology",
        mainTitle: "Unmatched Precision",
        mainSubtitle: "Our proprietary models outperform standard LLMs in medical entity extraction and record synthesis.",
        statsTitle: "4.2X Faster",
        statsSubtitle: "than manual processing while maintaining clinical-grade verification levels.",
        chart: [
            { name: "BrandAI", value: 98, isPrimary: true },
            { name: "BioMind-v2", value: 72 },
            { name: "MedPulse 4", value: 68 },
            { name: "CareLogic", value: 45 },
        ],
        cta: { text: "Join the waitlist", href: "#waitlist" }
    }
};
