import {Hono} from 'hono';
import {cors} from 'hono/cors';
import {z} from 'zod';
import {neon} from '@neondatabase/serverless';

export type Env = {DATABASE_URL: string; ALLOWED_ORIGINS?: string; ADMIN_KEY?: string};

const SEATS_PER_SLOT = 64;
const TIME_SLOTS = Array.from({length: 21}, (_, i) => {
  const mins = 13 * 60 + i * 30;
  return `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
});
const todayISO = () => new Date().toISOString().slice(0, 10);

const bookingSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().regex(/^[+\d][\d\s()-]{6,19}$/),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((d) => d >= todayISO()),
  time: z.string().refine((t) => TIME_SLOTS.includes(t)),
  guests: z.coerce.number().int().min(1).max(12),
  notes: z.string().trim().max(500).optional().default(''),
  locale: z.enum(['en', 'ar']).default('en')
});

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS dz_bookings (
     id text PRIMARY KEY,
     workspace_id uuid NOT NULL,
     reference text NOT NULL,
     name text NOT NULL, email text NOT NULL, phone text NOT NULL,
     date date NOT NULL, time text NOT NULL, guests int NOT NULL, notes text NOT NULL DEFAULT '',
     locale text NOT NULL DEFAULT 'en',
     status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','cancelled')),
     created_at timestamptz NOT NULL DEFAULT now()
   )`,
  `CREATE INDEX IF NOT EXISTS dz_bookings_ws ON dz_bookings(workspace_id)`,
  `CREATE INDEX IF NOT EXISTS dz_bookings_slot ON dz_bookings(date, time)`
];

const rid = () => crypto.randomUUID().replace(/-/g, '').slice(0, 12);
const ref = () => 'DZ-' + crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();

export function createApp() {
  const app = new Hono<{Bindings: Env; Variables: {sql: any; ws: string}}>();

  app.use('*', async (c, next) => {
    const allowed = (c.env.ALLOWED_ORIGINS ?? '*').split(',').map((s) => s.trim());
    return cors({
      origin: (o) => (allowed.includes('*') || allowed.includes(o) ? o : ''),
      allowHeaders: ['Content-Type', 'X-Workspace', 'X-Admin'],
      allowMethods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
      maxAge: 86400
    })(c, next);
  });

  app.get('/api/health', async (c) => {
    const r = await (neon(c.env.DATABASE_URL) as any)`SELECT 1 AS ok`;
    return c.json({ok: r[0].ok === 1, service: 'dar-zeitoun-api'});
  });

  app.post('/api/migrate', async (c) => {
    if (!c.env.ADMIN_KEY || c.req.header('X-Admin') !== c.env.ADMIN_KEY) return c.json({error: 'forbidden'}, 403);
    const sql = neon(c.env.DATABASE_URL) as any;
    for (const q of SCHEMA) await sql.query(q);
    return c.json({ok: true});
  });

  app.use('/api/bookings*', async (c, next) => {
    const p = z.string().uuid().safeParse(c.req.header('X-Workspace'));
    if (!p.success) return c.json({error: 'missing-workspace'}, 400);
    c.set('sql', neon(c.env.DATABASE_URL));
    c.set('ws', p.data);
    return next();
  });

  // Remaining seats per time slot for a date (all visitors share the restaurant's capacity).
  app.get('/api/availability', async (c) => {
    const d = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).safeParse(c.req.query('date'));
    if (!d.success) return c.json({error: 'validation'}, 422);
    const sql = neon(c.env.DATABASE_URL) as any;
    const rows = await sql`SELECT time, COALESCE(SUM(guests),0)::int AS taken FROM dz_bookings WHERE date=${d.data} AND status='pending' GROUP BY time`;
    const taken = new Map<string, number>(rows.map((r: any) => [r.time, r.taken]));
    return c.json({slots: TIME_SLOTS.map((t) => ({time: t, left: Math.max(0, SEATS_PER_SLOT - (taken.get(t) ?? 0))}))});
  });

  app.get('/api/bookings', async (c) => {
    const rows = await c.get('sql')`SELECT id, reference, date::text AS date, time, guests, status FROM dz_bookings WHERE workspace_id=${c.get('ws')} ORDER BY created_at DESC LIMIT 20`;
    return c.json({bookings: rows});
  });

  app.post('/api/bookings', async (c) => {
    const p = bookingSchema.safeParse(await c.req.json().catch(() => null));
    if (!p.success) return c.json({error: 'validation'}, 422);
    const v = p.data, sql = c.get('sql'), ws = c.get('ws');
    const mine = await sql`SELECT count(*)::int AS n FROM dz_bookings WHERE workspace_id=${ws} AND status='pending'`;
    if (mine[0].n >= 10) return c.json({error: 'limit'}, 429);
    const id = rid(), reference = ref();
    // Capacity check and insert in one statement so concurrent requests cannot oversell a slot.
    const r = await sql`INSERT INTO dz_bookings (id, workspace_id, reference, name, email, phone, date, time, guests, notes, locale)
      SELECT ${id}, ${ws}, ${reference}, ${v.name}, ${v.email}, ${v.phone}, ${v.date}, ${v.time}, ${v.guests}, ${v.notes}, ${v.locale}
      WHERE COALESCE((SELECT SUM(guests) FROM dz_bookings WHERE date=${v.date} AND time=${v.time} AND status='pending'), 0) + ${v.guests} <= ${SEATS_PER_SLOT}
      RETURNING id`;
    if (!r.length) return c.json({error: 'full'}, 409);
    return c.json({id, reference}, 201);
  });

  app.delete('/api/bookings/:id', async (c) => {
    await c.get('sql')`UPDATE dz_bookings SET status='cancelled' WHERE id=${c.req.param('id')} AND workspace_id=${c.get('ws')}`;
    return c.json({ok: true});
  });

  app.onError((err, c) => { console.error(err); return c.json({error: 'server'}, 500); });
  return app;
}
