import { test, describe, before, after } from 'node:test';
import assert from 'node:assert';
import { db, initDatabase } from './db.js';

describe('Kunal Portfolio Senior Backend Suite', () => {
  before(() => {
    initDatabase();
  });

  test('Database initialized with WAL mode and tables', () => {
    const journalMode = db.pragma('journal_mode', { simple: true });
    assert.strictEqual(journalMode, 'wal');

    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((t: any) => t.name);
    assert.ok(tables.includes('users'));
    assert.ok(tables.includes('sticky_notes'));
    assert.ok(tables.includes('projects'));
    assert.ok(tables.includes('contact_messages'));
  });

  test('Sticky notes have seeded items matching portfolio sections', () => {
    const notes = db.prepare('SELECT * FROM sticky_notes').all() as any[];
    assert.ok(notes.length >= 7);
    const ids = notes.map((n) => n.id);
    assert.ok(ids.includes('about'));
    assert.ok(ids.includes('grapix'));
    assert.ok(ids.includes('flick-feeder'));
    assert.ok(ids.includes('helpers'));
    assert.ok(ids.includes('skills'));
  });

  test('Projects table has valid JSON fields and data', () => {
    const projects = db.prepare('SELECT * FROM projects').all() as any[];
    assert.ok(projects.length >= 3);
    const grapix = projects.find((p) => p.id === 'grapix');
    assert.ok(grapix);
    const techs = JSON.parse(grapix.technologies);
    assert.ok(Array.isArray(techs));
    assert.ok(techs.includes('Python'));
    assert.ok(techs.includes('OpenCV'));
  });

  test('Contact message submission inserts valid record', () => {
    const stmt = db.prepare(`
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES (?, ?, ?, ?)
    `);
    const info = stmt.run('Recruiter Test', 'recruiter@tech.corp', 'Senior Interview', 'We are impressed with your portfolio desk.');
    assert.ok(info.lastInsertRowid > 0);

    const row = db.prepare('SELECT * FROM contact_messages WHERE id = ?').get(info.lastInsertRowid) as any;
    assert.strictEqual(row.name, 'Recruiter Test');
    assert.strictEqual(row.email, 'recruiter@tech.corp');
  });
});
