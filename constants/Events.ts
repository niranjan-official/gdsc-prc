export interface AgendaItem {
    time: string;
    title: string;
    speaker?: string;
    description?: string[];
    prerequisites?: string[];
    type: 'talk session' | 'workshop' | 'break' | 'networking' | 'inauguration';
}

export interface Event {
    id: string;
    slug: string;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    images: {
        landscape: string;
        portrait: string;
    };
    details: string[]; // "What You'll Learn"
    registration: {
        status: 'open' | 'closed' | 'full' | 'upcoming';
        method: 'internal' | 'external' | 'none' | 'embedded';
        externalUrl?: string; // For Google Forms, MakeMyPass, etc.
        embeddedUrl?: string; // For iFrame widgets (MakeMyPass)
        maxSeats?: number;
        platformName?: string; // e.g., "MakeMyPass", "Google Forms"
    };
    category?: 'web3' | 'ai' | 'career' | 'workshop' | 'other';
    agenda?: AgendaItem[];
    regfees?: number;
}

export const EVENTS: Event[] = [
    {
        id: 'algorand-builders-2025-08-21',
        slug: 'algorand',
        title: 'ALGORAND BUILDERS',
        description: 'Join us for an exciting Algorand workshop and networking event. Discover the future of blockchain technology and connect with like-minded developers.',
        date: '21 August 2025',
        time: '01:30 PM, Thursday',
        location: 'Providence College of Engineering',
        images: {
            landscape: '/images/posters/algorand/landscape.jpg',
            portrait: '/images/posters/algorand/portrait.jpg',
        },
        details: [
            "Learn about Algorand's innovative blockchain technology",
            "Hands-on workshop with real-world applications",
            "Limited seats available - Register early!"
        ],
        category: 'web3',
        registration: {
            status: 'closed',
            method: 'internal',
            maxSeats: 100
        }
    },
    {
        id: 'googlify-2026-02-07',
        slug: "googlify",
        title: "GOOGLIFY",
        description: "GDGoC PRC Flagship Event",
        date: "07 February 2026",
        time: "9:30 AM, Saturday",
        location: "Providence College of Engineering",
        images: {
            landscape: '/images/posters/googlify/landscape.png',
            portrait: '/images/posters/googlify/portrait.png',
        },
        category: 'ai',
        registration: {
            status: 'open',
            method: 'external',
            maxSeats: 60,
            externalUrl: 'https://forms.gle/5XrQpJjzqFLBpNme7',
            platformName: 'Google Forms'
        },
        details: [
            "Learn applications of AI in real world",
            "Hands-on workshop with real-world applications",
            "Limited seats available - Register early!"
        ],
        agenda: [

            {
                time: "9:30 AM",
                title: "Ascend with AI",
                speaker: "Josel Xavier",
                description: [
                    "Career roadmap and learning path in AI",
                    "Department wise applications of AI",
                    "Tools, resources and industry trends",
                ],
                type: "talk session"
            },
            {
                time: "1:30 PM",
                title: "Git with Gemini",
                speaker: "Maheshwar Anup",
                description: [
                    "Basic introduction to Git and Git commands",
                    "Using antigravity mcp servers",
                    "Building an innovative project using Git and Gemini"
                ],
                prerequisites: [
                    "Github account",
                    "Laptop with preinstalled git cli and antigravity",
                    "Mobile hotspot and nodejs ( For mcp server access )"
                ],
                type: "workshop"
            }
        ],
        regfees: 200.0
    },
    {
        id: 'tech-winter-break-2024',
        slug: 'tech-winter-break',
        title: 'Tech Winter Break',
        description: 'A workshop on how to use Google Tech to find solutions.',
        date: 'Winter 2024',
        time: 'Full Day',
        location: 'Providence College of Engineering',
        images: {
            landscape: '/images/posters/tech-winter.jpg',
            portrait: '/images/posters/tech-winter.jpg', // Placeholder
        },
        category: 'workshop',
        registration: {
            status: 'closed',
            method: 'none',
        },
        details: [
            "Introduction to Google Developer Technologies",
            "Problem-solving workshops",
            "Collaboration with peer developers"
        ]
    },
    {
        id: 'build-with-ai-2024',
        slug: 'build-with-ai',
        title: 'Build With AI',
        description: 'A session on introduction to Gen-AI Study Jam.',
        date: 'Late 2024',
        time: 'Flexible',
        location: 'Providence College of Engineering',
        images: {
            landscape: '/images/posters/buildai.jpg',
            portrait: '/images/posters/buildai.jpg', // Placeholder
        },
        category: 'ai',
        registration: {
            status: 'closed',
            method: 'none',
        },
        details: [
            "Gen-AI Study Jam orientation",
            "Cloud computing basics",
            "Getting started with LLMs"
        ]
    },
    {
        id: 'arbitrum-web3-2024',
        slug: 'arbitrum',
        title: 'Arbitrum - Web3 Workshop',
        description: 'A workshop on how to get started with Web3.',
        date: '2024',
        time: 'Afternoon',
        location: 'Online/Hybrid',
        images: {
            landscape: '/images/posters/arbitrum.jpg',
            portrait: '/images/posters/arbitrum.jpg', // Placeholder
        },
        category: 'web3',
        registration: {
            status: 'closed',
            method: 'none',
        },
        details: [
            "Introduction to Layer 2 solutions",
            "Smart contract deployment on Arbitrum",
            "Web3 ecosystem overview"
        ]
    },
    {
        id: 'resume-revamp-2024',
        slug: 'resume-revamp',
        title: 'Resume Revamp',
        description: 'A workshop on how to revamp your resume.',
        date: '2024',
        time: 'Evening',
        location: 'Providence College of Engineering',
        images: {
            landscape: '/images/posters/resume-revamp.jpg',
            portrait: '/images/posters/resume-revamp.jpg', // Placeholder
        },
        category: 'career',
        registration: {
            status: 'closed',
            method: 'none',
        },
        details: [
            "ATS-friendly resume templates",
            "How to highlight technical skills",
            "LinkedIn profile optimization"
        ]
    }
];
