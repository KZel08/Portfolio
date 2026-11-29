import Database from 'better-sqlite3';
import path from 'node:path';
import { mkdirSync } from 'node:fs';
import bcrypt from 'bcryptjs';

const dbPath =
  process.env.DATABASE_PATH ||
  path.join(process.cwd(), 'data', 'kunal_os.db');

// Ensure the database directory exists
mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new Database(dbPath);

// Enable WAL mode for high concurrency & performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sticky_notes (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      destination TEXT NOT NULL,
      color TEXT NOT NULL,
      published INTEGER DEFAULT 1,
      display_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      tagline TEXT NOT NULL,
      status TEXT NOT NULL,
      description TEXT NOT NULL,
      technologies TEXT NOT NULL, -- JSON array of strings
      highlights TEXT NOT NULL,   -- JSON array of strings
      github_url TEXT,
      demo_url TEXT,
      featured INTEGER DEFAULT 1,
      display_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      read INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed default admin if none exists
  const checkAdmin = db.prepare('SELECT id FROM users WHERE username = ?').get('Zelcian');
  if (!checkAdmin) {
    const passwordHash = bcrypt.hashSync(process.env.ADMIN_DEFAULT_PASSWORD || 'BloodKin#08.', 12);
    db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)').run('Zelcian', passwordHash);
  }

  // Seed initial sticky notes if empty
  const countNotes = (db.prepare('SELECT COUNT(*) as count FROM sticky_notes').get() as { count: number }).count;
  if (countNotes === 0) {
    const initialNotes = [
      {
        id: 'about',
        title: 'ABOUT ME',
        description: 'Engineering journey & background',
        destination: '/about',
        color: '#FCE6B7', // the-bay
        published: 1,
        display_order: 1
      },
      {
        id: 'grapix',
        title: 'GRAPIX',
        description: 'AI image restoration studio',
        destination: '/projects/grapix',
        color: '#D8EBF9', // something-blue
        published: 1,
        display_order: 2
      },
      {
        id: 'flick-feeder',
        title: 'FLICK FEEDER',
        description: 'Retro arcade browser game',
        destination: '/projects/flick-feeder',
        color: '#F4F1E2', // lucky-dice
        published: 1,
        display_order: 3
      },
      {
        id: 'helpers',
        title: 'HELPERS',
        description: 'Local services marketplace concept',
        destination: '/projects/helpers',
        color: '#D7D4B1', // walking-vinnie
        published: 1,
        display_order: 4
      },
      {
        id: 'skills',
        title: 'SKILLS',
        description: 'Technologies & competencies',
        destination: '/skills',
        color: '#FCE6B7', // the-bay
        published: 1,
        display_order: 5
      },
      {
        id: 'experience',
        title: 'EXPERIENCE',
        description: 'Freelance & engineering work',
        destination: '/experience',
        color: '#D8EBF9', // something-blue
        published: 1,
        display_order: 6
      },
      {
        id: 'contact',
        title: 'CONTACT',
        description: 'Get in touch & socials',
        destination: '/contact',
        color: '#F4F1E2', // lucky-dice
        published: 1,
        display_order: 7
      },
      {
        id: 'resume',
        title: 'RESUME',
        description: 'CV & Credentials summary',
        destination: '/resume',
        color: '#D7D4B1', // walking-vinnie
        published: 1,
        display_order: 8
      }
    ];

    const insertNote = db.prepare(`
      INSERT INTO sticky_notes (id, title, description, destination, color, published, display_order)
      VALUES (@id, @title, @description, @destination, @color, @published, @display_order)
    `);

    for (const note of initialNotes) {
      insertNote.run(note);
    }
  }

  // Seed initial projects if empty
  const countProjects = (db.prepare('SELECT COUNT(*) as count FROM projects').get() as { count: number }).count;
  if (countProjects === 0) {
    const initialProjects = [
      {
        id: 'grapix',
        title: 'GraPix',
        tagline: 'AI-Powered Image Restoration Studio',
        status: 'Completed',
        description: 'A Python-based deep learning and image processing application providing multiple restoration pipelines: denoising, deblurring, inpainting, dead-pixel correction, super-resolution, and scratch restoration.',
        technologies: JSON.stringify(['Python', 'OpenCV', 'Gradio', 'NumPy', 'Pillow', 'PyTorch']),
        highlights: JSON.stringify([
          'Architected 6 specialized restoration modules covering pixel repair to super-resolution',
          'Integrated quantitative benchmarking using Peak Signal-to-Noise Ratio (PSNR) and Structural Similarity Index (SSIM)',
          'Optimized memory consumption and inference execution for high-resolution images',
          'Modular processing graph design enabling chainable transformation filters'
        ]),
        github_url: 'https://github.com/KZel08/grapix',
        demo_url: '#demo-grapix',
        featured: 1,
        display_order: 1
      },
      {
        id: 'flick-feeder',
        title: 'Flick Feeder',
        tagline: 'Browser-Based Retro Arcade Game',
        status: 'In Development',
        description: 'A responsive pixel-art timing game featuring directional flick physics, target trajectory calculation, interactive collision logic, and progressive difficulty multipliers.',
        technologies: JSON.stringify(['HTML5 Canvas', 'TypeScript', 'Web Audio API', 'CSS Animations']),
        highlights: JSON.stringify([
          'Continuous 60FPS physics loop with vector-based velocity and restitution damping',
          'Touch swipe flick gestures mapped to parabolic toss trajectory with auto-aim assistance',
          'Adaptive difficulty curve with randomized wind vectors and dynamic target spawns',
          'Unified input engine supporting mouse click drag and mobile touch interfaces'
        ]),
        github_url: 'https://github.com/KZel08/flick-feeder',
        demo_url: '#demo-flick-feeder',
        featured: 1,
        display_order: 2
      },
      {
        id: 'helpers',
        title: 'Helpers',
        tagline: 'Local On-Demand Services Marketplace Concept',
        status: 'Concept / Architecture',
        description: 'A hyper-local service discovery and booking platform tailored for Lucknow and tier-2 regions, connecting households with vetted service technicians and artisans.',
        technologies: JSON.stringify(['System Architecture', 'PostgreSQL', 'Node.js', 'REST API', 'Figma']),
        highlights: JSON.stringify([
          'End-to-end service workflow: request broadcast, algorithmic matching, quote locking, and milestone escrow',
          'Two-sided reputation engine with verification tiers for unorganized local workforce',
          'Low-bandwidth mobile web UX optimized for intermittent regional connectivity',
          'Data models structured for high read concurrency and spatial geolocation proximity indexing'
        ]),
        github_url: 'https://github.com/KZel08/helpers-spec',
        demo_url: '',
        featured: 1,
        display_order: 3
      }
    ];

    const insertProject = db.prepare(`
      INSERT INTO projects (id, title, tagline, status, description, technologies, highlights, github_url, demo_url, featured, display_order)
      VALUES (@id, @title, @tagline, @status, @description, @technologies, @highlights, @github_url, @demo_url, @featured, @display_order)
    `);

    for (const project of initialProjects) {
      insertProject.run(project);
    }
  }
}
