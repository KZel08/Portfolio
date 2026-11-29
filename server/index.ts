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

// Initialize database schema and seeds
initDatabase();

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
  } catch (err) {
    return res.status(403).json({ error: 'Invalid or expired authentication session' });
  }
}

// ---------------- API ENDPOINTS ---------------- //

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Auth Routes
const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1)
});

app.post('/api/auth/login', authLimiter, (req, res) => {
  const parseResult = loginSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ error: 'Invalid input fields' });
  }

  const { username, password } = parseResult.data;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username) as any;

  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  return res.json({
    success: true,
    user: { id: user.id, username: user.username },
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

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ success: true });
});

// Sticky Notes Routes
app.get('/api/notes', (req, res) => {
  const notes = db.prepare('SELECT * FROM sticky_notes ORDER BY display_order ASC').all();
  res.json(notes.map((n: any) => ({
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

app.post('/api/notes', requireAuth, (req, res) => {
  const result = noteSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.format() });
  }

  const data = result.data;
  try {
    db.prepare(`
      INSERT INTO sticky_notes (id, title, description, destination, color, published, display_order, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    `).run(data.id, data.title, data.description, data.destination, data.color, data.published ? 1 : 0, data.display_order);

    res.status(201).json({ success: true, note: data });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to create note' });
  }
});

app.put('/api/notes/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const result = noteSchema.partial().safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.format() });
  }

  const existing = db.prepare('SELECT * FROM sticky_notes WHERE id = ?').get(id) as any;
  if (!existing) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const updated = {
    title: req.body.title ?? existing.title,
    description: req.body.description ?? existing.description,
    destination: req.body.destination ?? existing.destination,
    color: req.body.color ?? existing.color,
    published: req.body.published !== undefined ? (req.body.published ? 1 : 0) : existing.published,
    display_order: req.body.display_order ?? existing.display_order
  };

  db.prepare(`
    UPDATE sticky_notes
    SET title = ?, description = ?, destination = ?, color = ?, published = ?, display_order = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(updated.title, updated.description, updated.destination, updated.color, updated.published, updated.display_order, id);

  res.json({ success: true, note: { id, ...updated, published: Boolean(updated.published) } });
});

app.delete('/api/notes/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM sticky_notes WHERE id = ?').run(id);
  res.json({ success: true });
});

// Projects Routes
app.get('/api/projects', (req, res) => {
  const projects = db.prepare('SELECT * FROM projects ORDER BY display_order ASC').all();
  res.json(projects.map((p: any) => ({
    ...p,
    featured: Boolean(p.featured),
    technologies: JSON.parse(p.technologies || '[]'),
    highlights: JSON.parse(p.highlights || '[]')
  })));
});

app.get('/api/projects/:id', (req, res) => {
  const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id) as any;
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json({
    ...project,
    featured: Boolean(project.featured),
    technologies: JSON.parse(project.technologies || '[]'),
    highlights: JSON.parse(project.highlights || '[]')
  });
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

app.post('/api/projects', requireAuth, (req, res) => {
  const result = projectSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.format() });
  }
  const data = result.data;
  try {
    db.prepare(`
      INSERT INTO projects (id, title, tagline, status, description, technologies, highlights, github_url, demo_url, featured, display_order, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    `).run(
      data.id,
      data.title,
      data.tagline,
      data.status,
      data.description,
      JSON.stringify(data.technologies),
      JSON.stringify(data.highlights),
      data.github_url || '',
      data.demo_url || '',
      data.featured ? 1 : 0,
      data.display_order
    );
    res.status(201).json({ success: true, project: data });
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Failed to save project' });
  }
});

app.put('/api/projects/:id', requireAuth, (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(id) as any;
  if (!existing) {
    return res.status(404).json({ error: 'Project not found' });
  }

  const title = req.body.title ?? existing.title;
  const tagline = req.body.tagline ?? existing.tagline;
  const status = req.body.status ?? existing.status;
  const description = req.body.description ?? existing.description;
  const technologies = req.body.technologies ? JSON.stringify(req.body.technologies) : existing.technologies;
  const highlights = req.body.highlights ? JSON.stringify(req.body.highlights) : existing.highlights;
  const github_url = req.body.github_url ?? existing.github_url;
  const demo_url = req.body.demo_url ?? existing.demo_url;
  const featured = req.body.featured !== undefined ? (req.body.featured ? 1 : 0) : existing.featured;
  const display_order = req.body.display_order ?? existing.display_order;

  db.prepare(`
    UPDATE projects
    SET title = ?, tagline = ?, status = ?, description = ?, technologies = ?, highlights = ?, github_url = ?, demo_url = ?, featured = ?, display_order = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(title, tagline, status, description, technologies, highlights, github_url, demo_url, featured, display_order, id);

  res.json({ success: true });
});

app.delete('/api/projects/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// Contact Form Endpoint
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters')
});

app.post('/api/contact', contactLimiter, (req, res) => {
  const result = contactSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues?.[0]?.message || 'Validation failed' });
  }
  const { name, email, subject, message } = result.data;
  db.prepare(`
    INSERT INTO contact_messages (name, email, subject, message)
    VALUES (?, ?, ?, ?)
  `).run(name, email, subject, message);

  res.status(201).json({ success: true, message: 'Message recorded successfully. Kunal will be in touch!' });
});

app.get('/api/contact/messages', requireAuth, (req, res) => {
  const messages = db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all();
  res.json(messages);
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
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('[API Error]:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} on http://localhost:${PORT}`);
});
