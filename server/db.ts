import pg from 'pg';
import bcrypt from 'bcryptjs';

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not configured');
}

export const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000
});

export async function initDatabase() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id BIGSERIAL PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sticky_notes (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      destination TEXT NOT NULL,
      color TEXT NOT NULL,
      published BOOLEAN DEFAULT TRUE,
      display_order INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      tagline TEXT NOT NULL,
      status TEXT NOT NULL,
      description TEXT NOT NULL,
      technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
      highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
      github_url TEXT,
      demo_url TEXT,
      featured BOOLEAN DEFAULT TRUE,
      display_order INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id BIGSERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      read BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed default admin if none exists
  const admin = await db.query(
    'SELECT id FROM users WHERE username = $1',
    ['Zelcian']
  );

  if (admin.rowCount === 0) {
    const passwordHash = await bcrypt.hash(
      process.env.ADMIN_DEFAULT_PASSWORD || 'BloodKin#08.',
      12
    );

    await db.query(
      'INSERT INTO users (username, password_hash) VALUES ($1, $2)',
      ['Zelcian', passwordHash]
    );
  }

  // Seed initial sticky notes
  const notes = [
    ['about', 'ABOUT ME', 'Engineering journey & background', '/about', '#FCE6B7', 1],
    ['grapix', 'GRAPIX', 'AI image restoration studio', '/projects/grapix', '#D8EBF9', 2],
    ['flick-feeder', 'FLICK FEEDER', 'Retro arcade browser game', '/projects/flick-feeder', '#F4F1E2', 3],
    ['helpers', 'HELPERS', 'Local services marketplace concept', '/projects/helpers', '#D7D4B1', 4],
    ['skills', 'SKILLS', 'Technologies & competencies', '/skills', '#FCE6B7', 5],
    ['experience', 'EXPERIENCE', 'Freelance & engineering work', '/experience', '#D8EBF9', 6],
    ['contact', 'CONTACT', 'Get in touch & socials', '/contact', '#F4F1E2', 7],
    ['resume', 'RESUME', 'CV & Credentials summary', '/resume', '#D7D4B1', 8]
  ];

  for (const [id, title, description, destination, color, order] of notes) {
    await db.query(`
      INSERT INTO sticky_notes
        (id, title, description, destination, color, display_order)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (id) DO NOTHING
    `, [id, title, description, destination, color, order]);
  }

  // Seed initial projects
  const projects = [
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
      display_order: 3
    }
  ];

  for (const project of projects) {
    await db.query(`
      INSERT INTO projects (
        id, title, tagline, status, description,
        technologies, highlights, github_url, demo_url, display_order
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      ON CONFLICT (id) DO NOTHING
    `, [
      project.id,
      project.title,
      project.tagline,
      project.status,
      project.description,
      JSON.stringify(project.technologies),
      JSON.stringify(project.highlights),
      project.github_url,
      project.demo_url,
      project.display_order
    ]);
  }

  console.log('PostgreSQL database initialized successfully.');
}
