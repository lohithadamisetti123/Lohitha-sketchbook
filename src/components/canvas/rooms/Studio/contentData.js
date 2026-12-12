/**
 * Studio Content Data — Lohitha's screens in the monitor tower.
 *
 * Device shapes: 'tv' (wide CRT), 'monitor' (thin desktop), 'phone' (vertical).
 * TVs show projects, monitors show certifications, phones show coding profiles.
 */
import { LINKS } from '../../../../config/portfolio';

export const PLATFORM_CONFIG = {
    project: { color: '#0EA5E9', accentColor: '#0369a1', icon: '▶', label: 'Project', shape: 'tv' },
    internship: { color: '#6366F1', accentColor: '#4338ca', icon: '💼', label: 'Internship', shape: 'tv' },
    cert: { color: '#16A34A', accentColor: '#15803d', icon: '🎓', label: 'Certification', shape: 'monitor' },
    profile: { color: '#F59E0B', accentColor: '#b45309', icon: '💻', label: 'Coding Profile', shape: 'phone' },
};

const S = (name) => `/textures/studio/${name}.webp`;
const tv = (n) => ({ frontTexture: S(`tvfront_${n}`), paintedFrontTexture: S(`tvfront_${n}_painted`) });
const mon = (n) => ({ frontTexture: S(`monitorfront_cert${n}`), paintedFrontTexture: S(`monitorfront_cert${n}_painted`) });
const ph = (n) => ({ frontTexture: S(`phonefront_prof${n}`), paintedFrontTexture: S(`phonefront_prof${n}_painted`) });

const RAW_CONTENT_DATA = [
    // ============ Projects (TVs) ============
    { id: 'pr-1', platform: 'project', title: 'PolicyGuard AI', date: '2026-06-01', ...tv('policyguard'),
      description: 'AI-powered analysis of privacy policies and legal contracts across web, desktop and mobile — risk detection, privacy alerts and an AI-generated risk score. React · React Native · Electron · Node.js · MongoDB Atlas · OpenAI API.',
      url: '' },
    { id: 'pr-2', platform: 'project', title: 'Software Release Risk Heatmap', date: '2026-05-01', ...tv('heatmap'),
      description: 'A full-stack ML platform that classifies software releases by risk with a Random Forest model, plus an interactive heatmap dashboard for real-time monitoring across teams and modules. React · TypeScript · FastAPI · scikit-learn · PostgreSQL.',
      url: '' },
    { id: 'pr-3', platform: 'project', title: 'StarCloset — Myntra Bharat AI', date: '2026-07-01', ...tv('starcloset'),
      description: 'An AI fashion stylist that builds head-to-toe outfits from preferences, occasion and budget, with conversational stylist personas and a Go recommendation engine. Top 100 team at Myntra WeForShe HackerRamp 2026.',
      url: '' },
    { id: 'in-1', platform: 'internship', title: 'Full Stack Development Intern', date: '2026-06-30', ...tv('internship'),
      description: 'Technical Hub Pvt Ltd (May – June 2026). Trained in full stack development with React Native and built web and mobile applications.',
      url: LINKS.linkedin },

    // ============ Certifications (monitors) ============
    ...[
        ['MongoDB Certified Associate Developer', 'Issued by MongoDB.'],
        ['Java Foundations', 'Oracle Certified Foundations Associate.'],
        ['GitHub Foundations', 'Issued by Microsoft.'],
        ['Google Cloud Career Launchpad', 'Data Analytics Track.'],
        ['JavaScript Essentials 1 & 2', 'Cisco Networking Academy.'],
        ['Python & Introduction to Data Science', 'Cisco Networking Academy.'],
        ['HTML & CSS', 'Certiport · Pearson IT certification.'],
        ['CLA: Programming Essentials in C/C++', 'C++ Institute.'],
    ].map(([title, description], i) => ({ id: `cert-${i}`, platform: 'cert', title, description, date: '2026', ...mon(i), url: LINKS.linkedin })),

    // ============ Coding profiles (phones) ============
    { id: 'cp-0', platform: 'profile', title: 'LeetCode — 450+ solved', description: 'Solved 450+ problems on LeetCode — data structures, algorithms and a daily problem-solving habit.', date: '2026', ...ph(0), url: LINKS.leetcode },
    { id: 'cp-1', platform: 'profile', title: 'CodeChef — 500+ solved', description: 'Solved 500+ problems on CodeChef.', date: '2026', ...ph(1), url: LINKS.codechef },
    { id: 'cp-2', platform: 'profile', title: 'GeeksforGeeks — 280+ solved', description: 'Solved 280+ problems on GeeksforGeeks.', date: '2026', ...ph(2), url: LINKS.gfg },
    { id: 'cp-3', platform: 'profile', title: 'HackerRank — 20+ stars', description: 'Earned 20+ stars across HackerRank skill tracks.', date: '2026', ...ph(3), url: LINKS.hackerrank },
];

export const CONTENT_DATA = RAW_CONTENT_DATA;

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
