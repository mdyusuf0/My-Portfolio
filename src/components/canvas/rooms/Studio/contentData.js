/**
 * Studio Content Data
 * 
 * Custom content for Md Yusuf's monitor towers.
 * Showcases projects, social media, and achievements.
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'Tech Video',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#eab308',
        accentColor: '#ca8a04',
        icon: '📝',
        label: 'Case Study',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#E1306C',
        accentColor: '#C13584',
        icon: '📷',
        label: 'Instagram',
        shape: 'phone', // Vertical phone
    },
    linkedin: {
        color: '#0077B5',
        accentColor: '#005E93',
        icon: 'in',
        label: 'Milestone',
        shape: 'monitor',
    },
    codrops: {
        color: '#171515',
        accentColor: '#333333',
        icon: '⚡',
        label: 'GitHub',
        shape: 'monitor',
    },
};

const RAW_CONTENT_DATA = [
    // ============ Projects / Case Studies ============
    {
        id: 'studio-karigar',
        platform: 'blog',
        title: 'Karigar: Voice-First Service Marketplace',
        description: 'Built a MERN-stack marketplace connecting local skilled workers with employers using voice navigation, multi-lingual UI, and Web Speech API integration.',
        frontTexture: '/textures/studio/monitorfront_postnafbdoublewinner.webp',
        paintedFrontTexture: '/textures/studio/monitorfront_postnafbdoublewinner_painted.webp',
        thumbnail: null,
        url: 'https://karigar-frontend.onrender.com',
        date: '2026-03-24',
        readTime: '6 min',
    },
    {
        id: 'studio-omniserve',
        platform: 'blog',
        title: 'OmniServe: Full-Stack Food Ordering Platform',
        description: 'Designed a production-ready MERN food ordering app with Stripe payment integration, JWT auth, MongoDB indexing, and responsive React UI.',
        frontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp',
        thumbnail: null,
        url: 'https://github.com/ersamirsingh/UrbanPiper',
        date: '2026-02-15',
        readTime: '8 min',
    },
    {
        id: 'studio-sentiment',
        platform: 'blog',
        title: 'AI Sentiment Intelligence System',
        description: 'Engineered automated n8n pipelines to ingest citizen feedback from government portals, run NLP sentiment scoring, and render interactive React analytics dashboards.',
        frontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec.webp',
        paintedFrontTexture: '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp',
        thumbnail: null,
        url: 'https://github.com/mdyusuf0',
        date: '2026-01-10',
        readTime: '10 min',
    },

    // ============ Social Media & Milestones ============
    {
        id: 'studio-linkedin',
        platform: 'linkedin',
        title: 'LinkedIn: Md Yusuf — Software Engineer',
        description: 'Connect with me on LinkedIn for insights on full-stack development, Java & Spring Boot architecture, MERN projects, and open-source contributions.',
        thumbnail: null,
        url: 'https://linkedin.com/in/mdyusuf0',
        date: '2026-03-01',
        readTime: 'Profile',
    },
    {
        id: 'studio-github',
        platform: 'codrops',
        title: 'GitHub: @mdyusuf0 — Open Source',
        description: 'Browse my repositories: Karigar, OmniServe, AI Sentiment Analysis, freelance client portfolios, and more. Java, MERN, Python, and Docker projects.',
        thumbnail: null,
        url: 'https://github.com/mdyusuf0',
        date: '2026-03-20',
        readTime: 'Repos',
    },
    {
        id: 'studio-instagram',
        platform: 'tiktok',
        title: 'Instagram: @heyyusuffff',
        description: 'Follow me on Instagram for behind-the-scenes dev life, project demos, hackathon highlights, and coding journey updates.',
        frontTexture: '/textures/studio/phonefront_followmeontiktok.webp',
        paintedFrontTexture: '/textures/studio/phonefront_followmeontiktok_painted.webp',
        thumbnail: null,
        url: 'https://instagram.com/heyyusuffff',
        date: '2026-03-15',
        views: '1.2K',
        likes: '340',
    },
    {
        id: 'studio-resume',
        platform: 'blog',
        title: 'Resume: B.Tech CSE | 8.5 CGPA | IES College',
        description: 'View my full resume: Java, Spring Boot, React.js, MERN stack, Python, FastAPI, MongoDB, Redis, Docker, Git. Netlink internship & IIT Roorkee Bootcamp certified.',
        thumbnail: null,
        url: 'https://drive.google.com/file/d/1ObdGWtVSx8SsfR4AcbCySSd9LFXcAs9f/view?usp=sharing',
        date: '2025-12-18',
        readTime: '2 min',
    },
];

const ytTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego.webp', '/textures/studio/tvfront_filmikedytowaniezdjec.webp'];
const ytPaintedTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp', '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp'];
const blogTextures = ['/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const blogPaintedTextures = ['/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];
const ttTextures = ['/textures/studio/phonefront_followmeontiktok.webp'];
const ttPaintedTextures = ['/textures/studio/phonefront_followmeontiktok_painted.webp'];

let ytIdx = 0, blogIdx = 0, ttIdx = 0;
let ytPIdx = 0, blogPIdx = 0, ttPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'youtube' ? ytTextures[ytIdx++ % ytTextures.length] :
                item.platform === 'blog' ? blogTextures[blogIdx++ % blogTextures.length] :
                    ttTextures[ttIdx++ % ttTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'youtube' ? ytPaintedTextures[ytPIdx++ % ytPaintedTextures.length] :
                item.platform === 'blog' ? blogPaintedTextures[blogPIdx++ % blogPaintedTextures.length] :
                    ttPaintedTextures[ttPIdx++ % ttPaintedTextures.length]
        )
    };
});

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
