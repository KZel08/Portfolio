import { StickyNote, Project } from '../types';

export const THEME_PALETTE = {
  motherEarth: '#513229',
  luckyDice: '#F4F1E2',
  somethingBlue: '#D8EBF9',
  theBay: '#FCE6B7',
  walkingVinnie: '#D7D4B1',
};

export const INITIAL_NOTES: StickyNote[] = [
  {
    id: 'about',
    title: 'ABOUT ME',
    description: 'Engineering journey & background',
    destination: '/about',
    color: '#FCE6B7', // the-bay
    published: true,
    display_order: 1
  },
  {
    id: 'grapix',
    title: 'GRAPIX',
    description: 'AI image restoration studio',
    destination: '/projects/grapix',
    color: '#D8EBF9', // something-blue
    published: true,
    display_order: 2
  },
  {
    id: 'flick-feeder',
    title: 'FLICK FEEDER',
    description: 'Retro arcade browser game',
    destination: '/projects/flick-feeder',
    color: '#F4F1E2', // lucky-dice
    published: true,
    display_order: 3
  },
  {
    id: 'helpers',
    title: 'HELPERS',
    description: 'Local services marketplace concept',
    destination: '/projects/helpers',
    color: '#D7D4B1', // walking-vinnie
    published: true,
    display_order: 4
  },
  {
    id: 'skills',
    title: 'SKILLS',
    description: 'Technologies & competencies',
    destination: '/skills',
    color: '#FCE6B7', // the-bay
    published: true,
    display_order: 5
  },
  {
    id: 'experience',
    title: 'EXPERIENCE',
    description: 'Freelance & engineering work',
    destination: '/experience',
    color: '#D8EBF9', // something-blue
    published: true,
    display_order: 6
  },
  {
    id: 'contact',
    title: 'CONTACT',
    description: 'Get in touch & socials',
    destination: '/contact',
    color: '#F4F1E2', // lucky-dice
    published: true,
    display_order: 7
  },
  {
    id: 'resume',
    title: 'RESUME',
    description: 'CV & Credentials summary',
    destination: '/resume',
    color: '#D7D4B1', // walking-vinnie
    published: true,
    display_order: 8
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'grapix',
    title: 'GraPix',
    tagline: 'AI-Powered Image Restoration Studio',
    status: 'Completed',
    description: 'A Python-based deep learning and image processing application providing multiple restoration pipelines: denoising, deblurring, inpainting, dead-pixel correction, super-resolution, and scratch restoration.',
    technologies: ['Python', 'OpenCV', 'Gradio', 'NumPy', 'Pillow', 'PyTorch'],
    highlights: [
      'Architected 6 specialized restoration modules covering pixel repair to super-resolution',
      'Integrated quantitative benchmarking using Peak Signal-to-Noise Ratio (PSNR) and Structural Similarity Index (SSIM)',
      'Optimized memory consumption and inference execution for high-resolution images',
      'Modular processing graph design enabling chainable transformation filters'
    ],
    github_url: 'https://github.com/KZel08/grapix',
    demo_url: '#demo-grapix',
    featured: true,
    display_order: 1
  },
  {
    id: 'flick-feeder',
    title: 'Flick Feeder',
    tagline: 'Browser-Based Retro Arcade Game',
    status: 'In Development',
    description: 'A responsive pixel-art timing game featuring directional flick physics, target trajectory calculation, interactive collision logic, and progressive difficulty multipliers.',
    technologies: ['HTML5 Canvas', 'TypeScript', 'Web Audio API', 'CSS Animations'],
    highlights: [
      'Continuous 60FPS physics loop with vector-based velocity and restitution damping',
      'Touch swipe flick gestures mapped to parabolic toss trajectory with auto-aim assistance',
      'Adaptive difficulty curve with randomized wind vectors and dynamic target spawns',
      'Unified input engine supporting mouse click drag and mobile touch interfaces'
    ],
    github_url: 'https://github.com/KZel08/flick-feeder',
    demo_url: '#demo-flick-feeder',
    featured: true,
    display_order: 2
  },
  {
    id: 'helpers',
    title: 'Helpers',
    tagline: 'Local On-Demand Services Marketplace Concept',
    status: 'Concept / Architecture',
    description: 'A hyper-local service discovery and booking platform tailored for Lucknow and tier-2 regions, connecting households with vetted service technicians and artisans.',
    technologies: ['System Architecture', 'PostgreSQL', 'Node.js', 'REST API', 'Figma'],
    highlights: [
      'End-to-end service workflow: request broadcast, algorithmic matching, quote locking, and milestone escrow',
      'Two-sided reputation engine with verification tiers for unorganized local workforce',
      'Low-bandwidth mobile web UX optimized for intermittent regional connectivity',
      'Data models structured for high read concurrency and spatial geolocation proximity indexing'
    ],
    github_url: 'https://github.com/KZel08/helpers-spec',
    demo_url: '',
    featured: true,
    display_order: 3
  }
];

export const SKILLS_DATA = [
  { category: 'Programming', skill: 'Java, Python', level: 'Working knowledge', badge: 'bg-amber-500/10 text-amber-300 border-amber-500/30' },
  { category: 'Web Development', skill: 'JavaScript, TypeScript, React', level: 'Practical project experience', badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' },
  { category: 'Backend', skill: 'Spring Boot, Node.js / Express', level: 'Basic to Intermediate', badge: 'bg-blue-500/10 text-blue-300 border-blue-500/30' },
  { category: 'Databases', skill: 'SQL, PostgreSQL, SQLite', level: 'Intermediate', badge: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30' },
  { category: 'Computer Vision / AI', skill: 'OpenCV, PyTorch, PIL, NumPy', level: 'Practical project experience', badge: 'bg-purple-500/10 text-purple-300 border-purple-500/30' },
  { category: 'Cloud & Infrastructure', skill: 'AWS, GCP, Docker', level: 'Independent implementation experience', badge: 'bg-teal-500/10 text-teal-300 border-teal-500/30' },
  { category: 'Tools & Workflow', skill: 'Git, Linux CLI, Bash', level: 'Daily practical usage', badge: 'bg-zinc-500/10 text-zinc-300 border-zinc-500/30' }
];

export const CERTIFICATIONS_DATA = [
  { title: 'Google Cloud Generative AI', issuer: 'Google Cloud', year: '2025' },
  { title: 'Machine Learning', issuer: 'Duke University', year: '2024' },
  { title: 'SQL Fundamentals & Relational Design', issuer: 'University of Colorado Boulder', year: '2024' },
  { title: 'IBM Linux & Shell Scripting', issuer: 'IBM', year: '2024' },
  { title: 'Google UX Design Specialization', issuer: 'Google', year: '2023' }
];
