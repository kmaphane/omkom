export type Category = 'web' | 'business' | 'civic' | 'community';
export type Project = {
    kind: string;
    name: string;
    url: string | null;
    domain: string | null;
    status: string;
    summary: string;
    points: string[];
    tags: string[];
    disclosure: string;
    category: Category;
    sector: string;
};
export const categories = {
    web: {
        title: 'Client websites',
        intro: 'Websites we’ve designed and built for businesses. All four are live on their own domains.',
        note: 'Home pages captured from the live sites on 1 December 2026. Photography and content belong to each client.',
    },
    business: {
        title: 'Business software',
        intro: 'Our own software for selling, stock, staff and everyday business operations.',
        note: 'OMKOM’s own product. Shown: the TillKom landing page, whose figures are sample data.',
    },
    civic: {
        title: 'Civic & geospatial',
        intro: 'Map-based tools that make public information easier to explore.',
        note: 'OMKOM’s own products. Screens from the Botswana Civics site and a PowerPau development build.',
    },
    community: {
        title: 'Community platforms',
        intro: 'Private digital spaces for families, connections and shared stories.',
        note: 'OMKOM’s own product. Shown: the Sikalame sign-in page, for now.',
    },
};
export const projects = {
    kwena: {
        kind: 'Client website',
        name: 'Kwena Safaris',
        url: 'https://kwenasafaris.com/',
        status: 'Live · ongoing enhancements',
        summary:
            'Refined mobile safaris through Botswana’s wilderness areas, run from Maun. The site presents two journeys, Okavango Explorer and The Bush Classic, through full-bleed photography.',
        points: [
            'Responsive photo art direction, with desktop, tablet and mobile crops',
            '“Moments in Time” gallery of 58 photographs',
            'Interactive Camp Comfort photo swap',
            'Footer showing the client’s tourism memberships',
            'Ongoing updates requested by the client',
        ],
        tags: ['Laravel', 'React', 'Inertia', 'Tailwind CSS'],
        disclosure:
            'Home page captured from the live site on 1 December 2026. Content and photography belong to the client.',
        category: 'web',
        sector: 'Botswana mobile safaris',
        domain: 'kwenasafaris.com',
    },
    leafgold: {
        kind: 'Client website',
        name: 'Leafgold Travel',
        url: 'https://leafgoldtravel.com/',
        status: 'Live',
        summary:
            'A Botswana-based travel company arranging journeys to the Okavango Delta, Moremi, Chobe and Makgadikgadi, from camps to scenic flights and transfers.',
        points: [
            'Server-rendered pages for fast loading and search previews',
            'Places and experiences told through large photography',
            'Direct email and WhatsApp enquiries',
            'Build upgrades for clean, warning-free deployments',
        ],
        tags: ['Laravel', 'Inertia SSR', 'React', 'Vite'],
        disclosure:
            'Home page captured from the live site on 1 December 2026. Content and photography belong to the client.',
        category: 'web',
        sector: 'Personally arranged Botswana travel',
        domain: 'leafgoldtravel.com',
    },
    roroil: {
        kind: 'Client website',
        name: 'ROR Oil Solutions',
        url: 'https://roroil.com/',
        status: 'Live',
        summary:
            'A wholly citizen-owned Botswana company offering used cooking oil collection, recycling and waste management for the retail, hospitality and informal sectors.',
        points: [
            'Home page introducing the company and its credentials',
            'Sections for services, recent work and the company’s pillars',
            '“Get a Quote” and “Request Collection” calls to action',
        ],
        tags: [],
        disclosure:
            'Home page captured from the live site on 1 December 2026. Content and photography belong to the client.',
        category: 'web',
        sector: 'Used cooking oil collection & recycling',
        domain: 'roroil.com',
    },
    trekbond: {
        kind: 'Client website',
        name: 'Trek-Bond',
        url: 'https://trekbondbw.com/',
        status: 'Live',
        summary:
            'A creative media company in Maun offering photography, videography, drone work and visual storytelling.',
        points: [
            'Editorial home page with a black-and-white crew hero',
            'Draggable photo strip with full-screen lightbox',
            '“Stories in motion”: 10 client videos with muted previews',
            'Video loaded from cloud storage only when played',
        ],
        tags: ['Laravel', 'Inertia', 'React', 'Motion'],
        disclosure:
            'Home page captured from the live site on 1 December 2026. Content and photography belong to the client.',
        category: 'web',
        sector: 'Creative media studio, Maun',
        domain: 'trekbondbw.com',
    },
    tillkom: {
        kind: 'OMKOM product',
        name: 'TillKom',
        status: 'OMKOM product',
        summary:
            'A commerce and business-operations platform that brings selling, stock, staff, cash and payments into one system. Automated wallet integrations are planned, not live.',
        points: [
            'Sales and checkout',
            'Stock and inventory',
            'Staff, cash and payments in one view',
        ],
        tags: ['Commerce', 'Inventory', 'Business operations'],
        disclosure:
            'The TillKom landing page, designed by OMKOM. Figures on the page are illustrative sample data, and wallet cash-in and cash-out are planned. No public launch or measured results are implied.',
        category: 'business',
        sector: 'Commerce & business operations',
        url: null,
        domain: null,
    },
    civics: {
        kind: 'OMKOM product',
        name: 'Botswana Civics',
        status: 'Built and managed by OMKOM',
        summary:
            'A civic platform connecting public information with geography, places and institutions.',
        points: [
            'Public information linked to places',
            'Map-based exploration of Botswana',
            'Institutions and civic context in one place',
        ],
        tags: ['Civic technology', 'Geospatial', 'Web application'],
        disclosure:
            'Home page captured from the Botswana Civics site on 26 December 2026. Area boundaries on the site are approximate. No public launch or measured results are implied.',
        category: 'civic',
        sector: 'Civic information & geography',
        url: null,
        domain: null,
    },
    powerpau: {
        kind: 'OMKOM product',
        name: 'PowerPau',
        status: 'OMKOM product',
        summary:
            'A map-based project for power outages, reports and notices, giving clearer local information while protecting individual reporters.',
        points: [
            'Map of power outages',
            'Reports and notices in one place',
            'Protects the people who report',
        ],
        tags: ['Public information', 'Maps', 'Power outages'],
        disclosure:
            'Screen captured from a PowerPau development build. PowerPau is independent and not affiliated with the utility. No public launch or measured results are implied.',
        category: 'civic',
        sector: 'Outage reports & local information',
        url: null,
        domain: null,
    },
    sikalame: {
        kind: 'OMKOM product',
        name: 'Sikalame',
        status: 'Invitation only',
        summary:
            'An invitation-only platform for family trees and stories, connecting people, memories and shared histories in a private space.',
        points: [
            'Family trees',
            'Shared stories and memories',
            'Invitation-only access',
        ],
        tags: ['Family connections', 'Shared stories', 'Private platform'],
        disclosure:
            'Sign-in page captured from the Sikalame site on 26 December 2026. Sign-up is by invitation only. No public launch or measured results are implied.',
        category: 'community',
        sector: 'Private family connections & stories',
        url: null,
        domain: null,
    },
} satisfies Record<string, Project>;
export type ProjectKey = keyof typeof projects;
export const projectKeys = Object.keys(projects) as ProjectKey[];
export const pad = (value: number) => String(value).padStart(2, '0');

export const enquiryEmail = `mailto:kenna@omkom.co.bw?subject=${encodeURIComponent('OMKOM project enquiry')}`;
