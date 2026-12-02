import 'dotenv/config';
import { test, describe, before, after } from 'node:test';
import assert from 'node:assert';
import { db, initDatabase } from './db.js';

describe('Kunal Portfolio Senior Backend Suite', () => {
  before(async () => {
    await initDatabase();
  });

  after(async () => {
    await db.end();
  });

  test('Database initialized with PostgreSQL tables', async () => {
    const { rows } = await db.query(
      "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'"
    );
    const tables = rows.map((t: any) => t.table_name);
    assert.ok(tables.includes('users'));
    assert.ok(tables.includes('sticky_notes'));
    assert.ok(tables.includes('projects'));
    assert.ok(tables.includes('contact_messages'));
  });

  test('Sticky notes have seeded items matching portfolio sections', async () => {
    const { rows: notes } = await db.query('SELECT * FROM sticky_notes ORDER BY display_order ASC');
    assert.ok(notes.length >= 7);
    const ids = notes.map((n: any) => n.id);
    assert.ok(ids.includes('about'));
    assert.ok(ids.includes('grapix'));
    assert.ok(ids.includes('flick-feeder'));
    assert.ok(ids.includes('helpers'));
    assert.ok(ids.includes('skills'));
  });

  test('Projects table has valid JSONB fields and data', async () => {
    const { rows: projects } = await db.query('SELECT * FROM projects ORDER BY display_order ASC');
    assert.ok(projects.length >= 3);
    const grapix = projects.find((p: any) => p.id === 'grapix');
    assert.ok(grapix);
    assert.ok(Array.isArray(grapix.technologies));
    assert.ok(grapix.technologies.includes('Python'));
    assert.ok(grapix.technologies.includes('OpenCV'));
  });

  test('Contact message submission inserts and cleans up test record', async () => {
    const insertRes = await db.query(
      `INSERT INTO contact_messages (name, email, subject, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email`,
      ['Recruiter Test', 'recruiter@tech.corp', 'Senior Interview', 'We are impressed with your portfolio desk.']
    );
    const row = insertRes.rows[0];
    assert.ok(row && Number(row.id) > 0);
    assert.strictEqual(row.name, 'Recruiter Test');
    assert.strictEqual(row.email, 'recruiter@tech.corp');

    await db.query('DELETE FROM contact_messages WHERE id = $1', [row.id]);
  });
});
