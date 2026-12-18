import Database from 'better-sqlite3';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

interface ViewRow {
	count: number;
}

interface ViewsRow {
	slug: string;
	count: number;
}

interface TokenRow {
	token: string;
}

const dbPath = process.env.DB_PATH || path.join(process.cwd(), 'data', 'views.db');
const dbDir = path.dirname(dbPath);

if (!fs.existsSync(dbDir)) {
	fs.mkdirSync(dbDir, { recursive: true });
}

// back up the existing database before migrations
if (fs.existsSync(dbPath)) {
	const stamp = new Date().toISOString().replace(/[:.]/g, '-');
	const backupDir = path.join(dbDir, 'backups');
	if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });
	const backupPath = path.join(backupDir, `views-${stamp}.db`);
	try {
		// copy wal/shm sidecars too so the backup captures uncheckpointed data
		for (const ext of ['-wal', '-shm']) {
			if (fs.existsSync(dbPath + ext)) fs.copyFileSync(dbPath + ext, backupPath + ext);
		}
		fs.copyFileSync(dbPath, backupPath);
		// prune old backups, keep the newest 10
		const backups = fs
			.readdirSync(backupDir)
			.filter((f) => f.startsWith('views-') && f.endsWith('.db'))
			.sort()
			.reverse();
		for (const old of backups.slice(10)) {
			fs.rmSync(path.join(backupDir, old), { force: true });
			fs.rmSync(path.join(backupDir, old + '-wal'), { force: true });
			fs.rmSync(path.join(backupDir, old + '-shm'), { force: true });
		}
	} catch (err) {
		console.error('error backing up database before migration:', err);
	}
}

const db = new Database(dbPath);
db.pragma('busy_timeout = 5000');
db.pragma('journal_mode = WAL');

const createTables = db.transaction(() => {
	db.exec(`
        CREATE TABLE IF NOT EXISTS views (
            slug TEXT PRIMARY KEY,
            count INTEGER NOT NULL DEFAULT 0,
            updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
    `);
	db.exec(`
        CREATE TABLE IF NOT EXISTS view_tokens (
            token TEXT PRIMARY KEY,
            slug TEXT NOT NULL,
            created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
    `);
	db.exec('CREATE INDEX IF NOT EXISTS idx_view_tokens_created_at ON view_tokens (created_at)');
});
createTables();

// clean old tokens on startup (older than 1 hour)
db.prepare("DELETE FROM view_tokens WHERE created_at < datetime('now', '-1 hour')").run();

function generateToken(slug: string, clientId: string): string {
	const now = new Date();
	const dateHour = `${now.toISOString().split('T')[0]}-${now.getUTCHours().toString().padStart(2, '0')}`; // YYYY-MM-DD-HH
	const hash = crypto.createHash('sha256').update(`${slug}:${clientId}:${dateHour}`).digest('hex');
	return hash;
}

export async function incrementView(slug: string, clientId: string): Promise<number> {
	const token = generateToken(slug, clientId);

	const increment = db.transaction(() => {
		const existing = db.prepare('SELECT token FROM view_tokens WHERE token = ?').get(token) as TokenRow | undefined;

		if (existing) return;

		db.prepare(
			'INSERT INTO views (slug, count) VALUES (?, 1) ON CONFLICT(slug) DO UPDATE SET count = count + 1, updated_at = CURRENT_TIMESTAMP'
		).run(slug);
		db.prepare('INSERT INTO view_tokens (token, slug) VALUES (?, ?)').run(token, slug);
	});

	increment();

	const row = db.prepare('SELECT count FROM views WHERE slug = ?').get(slug) as ViewRow | undefined;
	return row?.count ?? 0;
}

export async function getView(slug: string): Promise<number> {
	const row = db.prepare('SELECT count FROM views WHERE slug = ?').get(slug) as ViewRow | undefined;
	return row?.count ?? 0;
}

export async function getViews(slugs: string[]): Promise<Record<string, number>> {
	if (slugs.length === 0) return {};
	const limited = slugs.slice(0, 999);
	const placeholders = Array.from({ length: limited.length }, () => '?').join(',');

	const rows = db
		.prepare(`SELECT slug, count FROM views WHERE slug IN (${placeholders})`)
		.all(...limited) as ViewsRow[];

	const map: Record<string, number> = {};
	for (const slug of limited) map[slug] = 0;
	for (const row of rows) map[row.slug] = row.count;
	return map;
}
