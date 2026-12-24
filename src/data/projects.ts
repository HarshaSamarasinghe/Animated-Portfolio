import flmsImage from '../images/FLMS.png';
import sportZagaImage from '../images/SportZaga.png';
import scholaHubImage from '../images/ScholaHub.png';

export type BackdropMotif =
  | 'grid'
  | 'kinetic'
  | 'nodes'
  | 'constellation'
  | 'rings'
  | 'orbital';

export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  titleLines: [string, string];
  shortTitle: string;
  description: string;
  tech: string[];
  repoUrl: string;
  ctaLabel: string;
  image?: string;
  backdrop: string;
  accentGlow: string;
  motif: BackdropMotif;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'flms',
    index: '01',
    category: "Prime Minister's Office · Web Platform",
    titleLines: ['FOREIGN LEAVE', 'MANAGEMENT'],
    shortTitle: 'FLMS Portal',
    description:
      'Enterprise government workflow platform with public officer & parliament application forms, PDF letter generation, role-based dashboards, and RESTful API integration.',
    tech: ['Laravel', 'React.js', 'PHP', 'MySQL', 'Framer Motion'],
    repoUrl: 'https://github.com/HarshaSamarasinghe',
    ctaLabel: 'Explore Project',
    image: flmsImage,
    backdrop:
      'radial-gradient(circle at 72% 28%, rgba(255, 85, 26, 0.34), transparent 52%), radial-gradient(circle at 18% 82%, rgba(255, 138, 76, 0.2), transparent 50%), linear-gradient(135deg, #0b0b10 0%, #1d100c 52%, #09090d 100%)',
    accentGlow: 'rgba(255, 85, 26, 0.42)',
    motif: 'grid',
  },
  {
    id: 'sportszaga',
    index: '02',
    category: 'MERN Stack · E-Commerce & Rental',
    titleLines: ['SPORTSZAGA', 'EQUIPMENT HUB'],
    shortTitle: 'SportsZaga',
    description:
      'Full-stack sports gear marketplace supporting equipment rentals, verified reviews, repair scheduling, custom order requests, JWT auth, and an admin control center.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind'],
    repoUrl: 'https://github.com/HarshaSamarasinghe',
    ctaLabel: 'Explore Project',
    image: sportZagaImage,
    backdrop:
      'radial-gradient(circle at 74% 24%, rgba(38, 132, 255, 0.36), transparent 50%), radial-gradient(circle at 22% 84%, rgba(255, 85, 26, 0.16), transparent 48%), linear-gradient(135deg, #070b14 0%, #0d1d33 52%, #070a10 100%)',
    accentGlow: 'rgba(56, 152, 255, 0.4)',
    motif: 'kinetic',
  },
  {
    id: 'scholahub',
    index: '03',
    category: 'Java Enterprise · School Management',
    titleLines: ['SCHOLAHUB', 'CAMPUS SIMS'],
    shortTitle: 'ScholaHub',
    description:
      'Secure Java-based school information management system featuring role-based portals for students, teachers, and admins alongside PDF exports and notice boards.',
    tech: ['Java', 'Servlets / JSP', 'Tomcat', 'MySQL'],
    repoUrl: 'https://github.com/HarshaSamarasinghe',
    ctaLabel: 'Explore Project',
    image: scholaHubImage,
    backdrop:
      'radial-gradient(circle at 70% 26%, rgba(16, 185, 129, 0.32), transparent 50%), radial-gradient(circle at 18% 80%, rgba(255, 85, 26, 0.14), transparent 48%), linear-gradient(135deg, #07100e 0%, #0d241f 52%, #060b0a 100%)',
    accentGlow: 'rgba(16, 185, 129, 0.38)',
    motif: 'nodes',
  },
  {
    id: 'skillup',
    index: '04',
    category: 'React Native · AI Career Mobile App',
    titleLines: ['SKILLUP', 'AI CAREER APP'],
    shortTitle: 'SkillUp',
    description:
      'Cross-platform mobile app combining Gemini AI CV analysis, skill sharing, interactive Maps-based job discovery, Google sign-in, and QR-verified digital certificates.',
    tech: ['React Native', 'Convex', 'Clerk Auth', 'Gemini API'],
    repoUrl: 'https://github.com/HarshaSamarasinghe',
    ctaLabel: 'Explore Project',
    backdrop:
      'radial-gradient(circle at 74% 28%, rgba(139, 92, 246, 0.36), transparent 50%), radial-gradient(circle at 20% 80%, rgba(255, 85, 26, 0.22), transparent 50%), linear-gradient(135deg, #0b0816 0%, #1c1238 52%, #08070f 100%)',
    accentGlow: 'rgba(139, 92, 246, 0.42)',
    motif: 'constellation',
  },
  {
    id: 'artisan',
    index: '05',
    category: 'TypeScript MERN · Craft Marketplace',
    titleLines: ['ARTISAN', 'CRAFT MARKET'],
    shortTitle: 'ARTISAN',
    description:
      'Full-stack handmade goods store engineered in TypeScript with Stripe checkout, bespoke custom orders, real-time Socket.io chat, reviews, and role-based access.',
    tech: ['TypeScript', 'MongoDB', 'Node.js', 'Stripe', 'Socket.io'],
    repoUrl: 'https://github.com/HarshaSamarasinghe',
    ctaLabel: 'Explore Project',
    backdrop:
      'radial-gradient(circle at 72% 24%, rgba(245, 158, 11, 0.32), transparent 50%), radial-gradient(circle at 18% 82%, rgba(255, 85, 26, 0.24), transparent 50%), linear-gradient(135deg, #110c07 0%, #2b1a0c 52%, #0b0907 100%)',
    accentGlow: 'rgba(245, 158, 11, 0.38)',
    motif: 'rings',
  },
  {
    id: 'animated-portfolio',
    index: '06',
    category: 'Creative Engineering · Interactive Web',
    titleLines: ['ANIMATED', 'PORTFOLIO'],
    shortTitle: 'Animated Portfolio',
    description:
      'High-framerate canvas scroll-sequence portfolio built with React, TypeScript, and hardware-accelerated glassmorphic motion choreography.',
    tech: ['React 19', 'TypeScript', 'HTML Canvas', 'Vite'],
    repoUrl: 'https://github.com/HarshaSamarasinghe',
    ctaLabel: 'Explore Project',
    backdrop:
      'radial-gradient(circle at 74% 30%, rgba(255, 85, 26, 0.4), transparent 48%), radial-gradient(circle at 24% 76%, rgba(220, 38, 38, 0.2), transparent 50%), linear-gradient(135deg, #09090d 0%, #240f0a 54%, #08080b 100%)',
    accentGlow: 'rgba(255, 85, 26, 0.45)',
    motif: 'orbital',
  },
];
