/**
 * ============================================================
 *  PORTFOLIO CONTENT — edit this file to make the site yours.
 *  Name, links, projects, achievements, skills, door signs and
 *  About-room text all come from here.
 *  Images live in /public/textures — see PERSONALIZE.md.
 * ============================================================
 */

// ---------- You ----------
export const PROFILE = {
    firstName: 'LOHITHA',                 // big scribble name in the corridor (keep it short: 3–9 letters works best)
    displayName: 'LOHITHA DAMISETTI',     // name shown in the About room intro
    fullName: 'Damisetti Shamya Lohitha',
    role: 'Full Stack Developer',
    tagline: ['<', 'full stack', 'developer', '/>'], // 4 parts shown under your name in the corridor
    roleTag: '(full stack developer)',    // small line under the name in the About room
    motto: ['"Turning ideas into apps', 'people actually use"'],
    location: 'Kakinada, Andhra Pradesh, India',
    summary:
        'Full stack developer and B.Tech Data Science student (CGPA 9.07) building AI-powered apps with React, Node.js and modern backends.',
};

// ---------- Links ----------
export const LINKS = {
    email: 'damisettilohitha@gmail.com',
    github: 'https://github.com/lohithadamisetti123',
    linkedin: 'https://www.linkedin.com/in/lohitha-damisetti-2bb36829a',
    // Coding profiles — paste profile URLs to make the phone screens clickable
    leetcode: '',
    codechef: '',
    gfg: '',
    hackerrank: '',
};

// ---------- Corridor doors, map menu and page titles ----------
// The room ids (gallery / studio / about / contact) are fixed; only the text changes.
export const ROOM_NAMES = {
    gallery: { sign: 'PROJECTS', menu: 'Projects', subtitle: 'Explore my projects' },
    studio: { sign: 'ACHIEVEMENTS', menu: 'Achievements', subtitle: 'Certifications, wins & coding stats' },
    about: { sign: 'ABOUT', menu: 'About' },
    contact: { sign: 'CONTACT', menu: 'Contact' },
};

// ---------- Projects room (cards on the clothesline) ----------
const g = (name) => `/textures/gallery/${name}.webp`;

export const PROJECTS = [
    {
        id: 'policyguard',
        title: 'POLICYGUARD',
        front: g('policyguardprzod'),           // pencil-sketch card image
        painted: g('policyguardprzod_painted'), // coloured card image (shown on hover)
        url: '',                                // optional link for the "OPEN PROJECT" button
        description:
            'An AI-powered platform that analyzes privacy policies and legal contracts across web, desktop and mobile. It detects risky clauses, raises privacy alerts and generates an AI risk score. Built with React, React Native, Electron, Node.js, Express, MongoDB Atlas and the OpenAI API.',
        techStack: [g('reactlogo'), g('nodelogo'), g('mongodblogo'), g('openailogo')], // exactly 4 logos
    },
    {
        id: 'heatmap',
        title: 'RISK HEATMAP',
        front: g('heatmapprzod'),
        painted: g('heatmapprzod_painted'),
        url: '',
        description:
            'A full-stack ML platform that uses a Random Forest model to classify software releases by risk level, with an interactive heatmap dashboard for real-time risk monitoring across teams and modules. React, TypeScript, Node.js, Python, FastAPI, scikit-learn and PostgreSQL.',
        techStack: [g('typescriptlogo'), g('pythonlogo'), g('postgresqllogo'), g('tailwindlogo')],
    },
    {
        id: 'starcloset',
        title: 'STARCLOSET',
        front: g('starclosetprzod'),
        painted: g('starclosetprzod_painted'),
        url: '',
        description:
            'Myntra Bharat AI — an AI fashion stylist that builds personalised head-to-toe outfits from your preferences, occasion and budget, with conversational stylist personas and a scalable recommendation engine. Top 100 team at Myntra WeForShe HackerRamp 2026.',
        techStack: [g('reactlogo'), g('gologo'), g('redislogo'), g('postgresqllogo')],
    },
];

// Every logo used above must be listed here (file names in /public/textures/gallery, without .webp)
export const TECH_LOGOS = [
    'reactlogo', 'nodelogo', 'mongodblogo', 'openailogo', 'typescriptlogo', 'pythonlogo',
    'postgresqllogo', 'tailwindlogo', 'gologo', 'redislogo',
];

// ---------- About room ----------
const a = (name) => `/textures/about/${name}.webp`;

export const ABOUT_SECTIONS = {
    intro: { title: PROFILE.firstName, subtitle: '< full stack developer />' },
    awards: { title: 'ACHIEVEMENTS', subtitle: '8 certifications • Department Topper', heading: 'HIGHLIGHTS' },
    journey: { title: 'JOURNEY', subtitle: 'B.Tech Data Science @ ACET', heading: 'JOURNEY' },
    skills: { title: 'SKILLS', subtitle: 'React • Node.js • Python • Java • SQL', heading: 'SKILLS' },
};

// Three floating award cards. cardLabel = big word on the card, items = what opens on click.
export const AWARDS = {
    certs: {
        id: 'award-certs',
        cardLabel: 'CERTS',
        layout: 'certificate_grid',
        title: 'Certifications',
        items: [
            { label: 'MongoDB Associate Developer', date: 'MongoDB', image: a('a4_cert0') },
            { label: 'Java Foundations', date: 'Oracle', image: a('a4_cert1') },
            { label: 'GitHub Foundations', date: 'Microsoft', image: a('a4_cert2') },
            { label: 'Career Launchpad', date: 'Google Cloud · Data Analytics', image: a('a4_cert3') },
            { label: 'JavaScript Essentials 1 & 2', date: 'Cisco Networking Academy', image: a('a4_cert4') },
            { label: 'Python & Data Science', date: 'Cisco Networking Academy', image: a('a4_cert5') },
            { label: 'HTML & CSS', date: 'Certiport · Pearson', image: a('a4_cert6') },
            { label: 'C/C++ Essentials (CLA)', date: 'C++ Institute', image: a('a4_cert7') },
        ].map((i) => ({ ...i, url: LINKS.linkedin })),
        platformConfig: { label: 'CERTIFIED', color: '#1a1a1a', icon: '🎓' },
    },
    wins: {
        id: 'award-wins',
        cardLabel: 'WINS',
        layout: 'certificate_grid',
        title: 'Achievements',
        items: [
            { label: 'Department Topper', date: 'Data Science Department', image: a('a4_win0'), url: LINKS.linkedin },
            { label: 'Top 100 Team', date: 'Myntra WeForShe HackerRamp 2026', image: a('a4_win1'), url: LINKS.linkedin },
        ],
        platformConfig: { label: 'AWARD', color: '#1a1a1a', icon: '🏆' },
    },
    code: {
        id: 'award-code',
        cardLabel: 'CODE',
        layout: 'certificate_grid',
        title: 'Problem Solving',
        items: [
            { label: 'LeetCode', date: '450+ problems solved', image: a('a4_prof0'), url: LINKS.leetcode },
            { label: 'CodeChef', date: '500+ problems solved', image: a('a4_prof1'), url: LINKS.codechef },
            { label: 'GeeksforGeeks', date: '280+ problems solved', image: a('a4_prof2'), url: LINKS.gfg },
            { label: 'HackerRank', date: '20+ stars earned', image: a('a4_prof3'), url: LINKS.hackerrank },
        ],
        platformConfig: { label: 'PRACTICE', color: '#1a1a1a', icon: '💻' },
    },
};

// Two floating islands. The big 3D letters are part of the island images (uowyspa / freelancewyspa).
export const JOURNEY = {
    subtitle: 'B.Tech Data Science @ ACET · CGPA 9.07',
    leftIsland: { texture: a('uowyspa'), plaque: '2023-NOW' },
    rightIsland: { texture: a('freelancewyspa'), plaque: '2026' },
};

export const SKILLS_SUBTITLE = 'React • Node.js • Python • Java • SQL';

// Skill balloons (size must be 'large', 'medium' or 'small' to match the balloon image shape)
export const SKILL_BALLOONS = [
    // Large
    { texture: a('reactduzybalon'), paintedTexture: a('reactduzybalon_painted'), label: 'React', size: 'large', x: -2.5, y: 2, z: 0.3, phase: 0 },
    { texture: a('nodeduzybalon'), paintedTexture: a('nodeduzybalon_painted'), label: 'Node.js', size: 'large', x: 2.5, y: 2.5, z: 0.2, phase: 1.5 },
    { texture: a('pythonduzybalon'), paintedTexture: a('pythonduzybalon_painted'), label: 'Python', size: 'large', x: 0, y: 3, z: 0.5, phase: 3 },
    // Medium
    { texture: a('JSSREDNIBALON'), paintedTexture: a('JSSREDNIBALON_painted'), label: 'JavaScript', size: 'medium', x: -4, y: 1, z: -0.3, phase: 0.8 },
    { texture: a('csssrednibalon'), paintedTexture: a('csssrednibalon_painted'), label: 'CSS', size: 'medium', x: 4, y: 1.5, z: -0.2, phase: 2.2 },
    { texture: a('javasrednibalon'), paintedTexture: a('javasrednibalon_painted'), label: 'Java', size: 'medium', x: 0, y: 0.5, z: -0.4, phase: 4 },
    // Small
    { texture: a('htmlmalybalon'), paintedTexture: a('htmlmalybalon_painted'), label: 'HTML', size: 'small', x: -5.5, y: 2.5, z: -0.8, phase: 1.2 },
    { texture: a('gitmalybalon'), paintedTexture: a('gitmalybalon_painted'), label: 'Git', size: 'small', x: 5.5, y: 3, z: -0.7, phase: 2.8 },
    { texture: a('mongomalybalon'), paintedTexture: a('mongomalybalon_painted'), label: 'MongoDB', size: 'small', x: -3, y: 4.5, z: -0.5, phase: 3.5 },
    { texture: a('sqlmalybalon'), paintedTexture: a('sqlmalybalon_painted'), label: 'SQL', size: 'small', x: 3.5, y: 4, z: -0.6, phase: 4.5 },
];

// ---------- Contact room barrels (up to 4; empty URLs are hidden) ----------
export const CONTACT_BARRELS = [
    { label: 'LINKEDIN', url: LINKS.linkedin },
    { label: 'GITHUB', url: LINKS.github },
    { label: 'LEETCODE', url: LINKS.leetcode },
    { label: 'CODECHEF', url: LINKS.codechef },
].filter((b) => b.url);
