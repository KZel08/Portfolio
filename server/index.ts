import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import path from 'node:path';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { db, initDatabase } from './db.js';

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-2026';

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "blob:"],
      connectSrc: ["'self'"],
      frameAncestors: ["'none'"] // Prevent clickjacking & framing
    }
  },
  crossOriginEmbedderPolicy: false,
  crossOriginOpenerPolicy: { policy: "same-origin" },
  crossOriginResourcePolicy: { policy: "same-origin" },
  dnsPrefetchControl: { allow: false },
  frameguard: { action: "deny" },
  hidePoweredBy: true,
  noSniff: true,
  referrerPolicy: { policy: "no-referrer" }
}));

app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

// Rate limiters
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { error: 'Too many requests, please try again later.' }
});

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,
  message: { error: 'Too many messages sent. Please wait an hour.' }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Too many login attempts. Please try again later.' }
});

app.use('/api/', apiLimiter);

// Helpers
function parseJsonArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function formatProject(p: any) {
  return {
    ...p,
    featured: Boolean(p.featured),
    technologies: parseJsonArray(p.technologies),
    highlights: parseJsonArray(p.highlights)
  };
}

// Auth Middleware
export interface AuthenticatedRequest extends Request {
  user?: { id: number; username: string };
}

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: number; username: string };
    req.user = decoded;
    next();
  } catch {
    return res.status(403).json({ error: 'Invalid or expired authentication session' });
  }
}

// ---------------- API ENDPOINTS ---------------- //

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ status: 'ok', database: 'postgresql', time: new Date().toISOString() });
  } catch (err) {
    console.error('[Health Check Error]:', err);
    res.status(503).json({ status: 'error', database: 'unreachable' });
  }
});

// Auth Routes
const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1)
});

app.post('/api/auth/login', authLimiter, async (req, res) => {
  const parseResult = loginSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ error: 'Invalid input fields' });
  }

  const { username, password } = parseResult.data;
  const { rows } = await db.query('SELECT * FROM users WHERE username = $1', [username]);
  const user = rows[0];

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }

  const userId = Number(user.id);
  const token = jwt.sign({ id: userId, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  return res.json({
    success: true,
    user: { id: userId, username: user.username },
    token
  });
});

app.get('/api/auth/me', (req: AuthenticatedRequest, res) => {
  const token = req.cookies?.token || req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.json({ authenticated: false, user: null });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: number; username: string };
    return res.json({ authenticated: true, user: decoded });
  } catch {
    return res.json({ authenticated: false, user: null });
  }
});

app.post('/api/auth/logout', (_req, res) => {
  res.clearCookie('token');
  res.json({ success: true });
});

// Sticky Notes Routes
app.get('/api/notes', async (_req, res) => {
  const { rows } = await db.query('SELECT * FROM sticky_notes ORDER BY display_order ASC');
  res.json(rows.map((n: any) => ({
    ...n,
    published: Boolean(n.published)
  })));
});

const noteSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
  destination: z.string().min(1),
  color: z.string().min(4),
  published: z.boolean().default(true),
  display_order: z.number().default(0)
});

app.post('/api/notes', requireAuth, async (req, res) => {
  const result = noteSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.format() });
  }

  const data = result.data;
  try {
    await db.query(
      `INSERT INTO sticky_notes (id, title, description, destination, color, published, display_order, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, CURRENT_TIMESTAMP)`,
      [data.id, data.title, data.description, data.destination, data.color, data.published, data.display_order]
    );

    res.status(201).json({ success: true, note: data });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to create note' });
  }
});

app.put('/api/notes/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  const result = noteSchema.partial().safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.format() });
  }

  const { rows } = await db.query('SELECT * FROM sticky_notes WHERE id = $1', [id]);
  const existing = rows[0];
  if (!existing) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const payload = result.data;
  const updated = {
    title: payload.title ?? existing.title,
    description: payload.description ?? existing.description,
    destination: payload.destination ?? existing.destination,
    color: payload.color ?? existing.color,
    published: payload.published !== undefined ? payload.published : Boolean(existing.published),
    display_order: payload.display_order ?? existing.display_order
  };

  await db.query(
    `UPDATE sticky_notes
     SET title = $1, description = $2, destination = $3, color = $4, published = $5, display_order = $6, updated_at = CURRENT_TIMESTAMP
     WHERE id = $7`,
    [updated.title, updated.description, updated.destination, updated.color, updated.published, updated.display_order, id]
  );

  res.json({ success: true, note: { id, ...updated } });
});

app.delete('/api/notes/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  await db.query('DELETE FROM sticky_notes WHERE id = $1', [id]);
  res.json({ success: true });
});

// Projects Routes
app.get('/api/projects', async (_req, res) => {
  const { rows } = await db.query('SELECT * FROM projects ORDER BY display_order ASC');
  res.json(rows.map(formatProject));
});

app.get('/api/projects/:id', async (req, res) => {
  const { rows } = await db.query('SELECT * FROM projects WHERE id = $1', [req.params.id]);
  const project = rows[0];
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json(formatProject(project));
});

const projectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  tagline: z.string().min(1),
  status: z.string().min(1),
  description: z.string().min(1),
  technologies: z.array(z.string()),
  highlights: z.array(z.string()),
  github_url: z.string().optional(),
  demo_url: z.string().optional(),
  featured: z.boolean().default(true),
  display_order: z.number().default(0)
});

app.post('/api/projects', requireAuth, async (req, res) => {
  const result = projectSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.format() });
  }
  const data = result.data;
  try {
    await db.query(
      `INSERT INTO projects (id, title, tagline, status, description, technologies, highlights, github_url, demo_url, featured, display_order, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, CURRENT_TIMESTAMP)`,
      [
        data.id,
        data.title,
        data.tagline,
        data.status,
        data.description,
        JSON.stringify(data.technologies),
        JSON.stringify(data.highlights),
        data.github_url || '',
        data.demo_url || '',
        data.featured,
        data.display_order
      ]
    );
    res.status(201).json({ success: true, project: data });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to save project' });
  }
});

app.put('/api/projects/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  const result = projectSchema.partial().safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.format() });
  }

  const { rows } = await db.query('SELECT * FROM projects WHERE id = $1', [id]);
  const existing = rows[0];
  if (!existing) {
    return res.status(404).json({ error: 'Project not found' });
  }

  const payload = result.data;
  const title = payload.title ?? existing.title;
  const tagline = payload.tagline ?? existing.tagline;
  const status = payload.status ?? existing.status;
  const description = payload.description ?? existing.description;
  const technologies = JSON.stringify(payload.technologies ?? parseJsonArray(existing.technologies));
  const highlights = JSON.stringify(payload.highlights ?? parseJsonArray(existing.highlights));
  const github_url = payload.github_url ?? existing.github_url;
  const demo_url = payload.demo_url ?? existing.demo_url;
  const featured = payload.featured !== undefined ? payload.featured : Boolean(existing.featured);
  const display_order = payload.display_order ?? existing.display_order;

  await db.query(
    `UPDATE projects
     SET title = $1, tagline = $2, status = $3, description = $4, technologies = $5, highlights = $6, github_url = $7, demo_url = $8, featured = $9, display_order = $10, updated_at = CURRENT_TIMESTAMP
     WHERE id = $11`,
    [title, tagline, status, description, technologies, highlights, github_url, demo_url, featured, display_order, id]
  );

  res.json({ success: true });
});

app.delete('/api/projects/:id', requireAuth, async (req, res) => {
  await db.query('DELETE FROM projects WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

// Contact Form Endpoint
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters')
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  const result = contactSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues?.[0]?.message || 'Validation failed' });
  }
  const { name, email, subject, message } = result.data;
  await db.query(
    `INSERT INTO contact_messages (name, email, subject, message)
     VALUES ($1, $2, $3, $4)`,
    [name, email, subject, message]
  );

  res.status(201).json({ success: true, message: 'Message recorded successfully. Kunal will be in touch!' });
});

app.get('/api/contact/messages', requireAuth, async (_req, res) => {
  const { rows } = await db.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
  res.json(rows);
});

// Serve the production frontend
const distPath = path.resolve(process.cwd(), 'dist');

app.use(express.static(distPath));

// React Router fallback — serve index.html for frontend routes
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api/')) {
    return next();
  }

  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next(err);
  });
});

// Centralized error handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[API Error]:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

async function startServer() {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
