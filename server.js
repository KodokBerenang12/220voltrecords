/**
 * Two-Twenty Volt Records • Official Label Website, CMS & Artist Distribution Portal
 * Zero-dependency Node.js server (Node 18+). Run: node server.js
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = process.env.VERCEL ? '/tmp/220v-data' : path.join(ROOT, 'data');
const UPLOAD_DIR = process.env.VERCEL ? '/tmp/220v-uploads' : path.join(ROOT, 'uploads');
const CATALOG_UPLOAD_DIR = path.join(UPLOAD_DIR, 'catalog');
const MAX_DEMO_BYTES = 80 * 1024 * 1024;       // 80 MB
const MAX_RELEASE_BYTES = 500 * 1024 * 1024;   // 500 MB total per release submission
const MAX_CMS_BYTES = 120 * 1024 * 1024;       // 120 MB per admin catalog upload
const SESSION_TTL = 1000 * 60 * 60 * 24 * 7;   // 7 days

for (const d of [DATA_DIR, UPLOAD_DIR, path.join(UPLOAD_DIR, 'demos'), path.join(UPLOAD_DIR, 'releases'), CATALOG_UPLOAD_DIR]) {
  fs.mkdirSync(d, { recursive: true });
}

const DEFAULT_SITE = {
  releases: [
    {
      id: 'rel1', cat: 'TTVR-001', type: 'SINGLE', division: 'Two-Twenty Volt Records',
      artistId: 'art1', artist: 'KAZE', title: 'OVERLOAD', date: '2026', featured: true,
      producerCredit: 'Prod. VORTEX • Out Now on All Digital Platforms',
      cover: '/assets/img/cover1.jpg', audioUrl: '', bpm: 142, rootHz: 55.0,
      desc: 'Anthem Hip-Hop dan Trap berenergi tinggi dengan bassline 808 agresif serta rima tajam tentang ambisi skena bawah tanah.',
      spotify: 'https://open.spotify.com', appleMusic: 'https://music.apple.com', youtube: 'https://music.youtube.com', downloadUrl: '',
    },
    {
      id: 'rel2', cat: 'TTVR-002', type: 'EP', division: 'Haze Division',
      artistId: 'art2', artist: 'NYX', title: 'VELVET SHADOWS EP', date: '2026', featured: false,
      producerCredit: 'Haze Division • 4-Track Nocturnal R&B EP',
      cover: '/assets/img/cover2.jpg', audioUrl: '', bpm: 96, rootHz: 65.41,
      desc: '4-track Alternative R&B EP bernuansa nocturnal dari Haze Division dengan vokal berlapis dan produksi minimalis yang intim.',
      spotify: 'https://open.spotify.com', appleMusic: 'https://music.apple.com', youtube: 'https://music.youtube.com', downloadUrl: '',
    },
    {
      id: 'rel3', cat: 'TTVR-003', type: 'ALBUM', division: 'Haze Division',
      artistId: 'art3', artist: 'VORTEX', title: 'CONCRETE ANALOG', date: '2026', featured: false,
      producerCredit: 'Haze Division • Experimental Club LP',
      cover: '/assets/img/cover3.jpg', audioUrl: '', bpm: 126, rootHz: 49.0,
      desc: 'Album produser eksperimental yang memadukan tekstur vinyl analog, UK Garage, dan desain frekuensi bass klub malam.',
      spotify: 'https://open.spotify.com', appleMusic: 'https://music.apple.com', youtube: 'https://music.youtube.com', downloadUrl: '',
    },
    {
      id: 'rel4', cat: 'TTVR-004', type: 'SINGLE', division: 'Two-Twenty Volt Records',
      artistId: 'art4', artist: 'RAKA & ZED', title: 'ROOFTOP CYPHER', date: '2026', featured: false,
      producerCredit: 'Two-Twenty Volt Records • Boom-Bap Single',
      cover: '/assets/img/cover4.jpg', audioUrl: '', bpm: 92, rootHz: 58.27,
      desc: 'Single kolaborasi duo rapper dengan ketukan boom-bap modern, bar bergantian tanpa jeda, dan atmosfer jalanan malam.',
      spotify: 'https://open.spotify.com', appleMusic: 'https://music.apple.com', youtube: 'https://music.youtube.com', downloadUrl: '',
    },
  ],
  artists: [
    {
      id: 'art1', name: 'KAZE', division: 'Two-Twenty Volt Records', role: 'Rapper / Songwriter',
      photo: '/assets/img/artist1.jpg', ig: '@kaze.official', spotify: 'https://open.spotify.com', audioUrl: '',
      bio: 'Lahir dari skena klab bawah tanah, KAZE dikenal lewat flow presisi tinggi, diksi bilingual yang lugas, serta produksi trap tajam yang menjadi identitas utama Two-Twenty Volt Records.',
      tracks: ['OVERLOAD', 'BLACKOUT MODE', 'NORTHSIDE SIGNAL'],
    },
    {
      id: 'art2', name: 'NYX', division: 'Haze Division', role: 'R&B Vocalist / Producer',
      photo: '/assets/img/artist2.jpg', ig: '@nyx.official', spotify: 'https://open.spotify.com', audioUrl: '',
      bio: 'Vokalis dan penulis lagu R&B kontemporer di bawah naungan Haze Division dengan karakter suara smoky dan aransemen neo-soul gelap yang menjembatani musik elektronik malam.',
      tracks: ['VELVET SHADOWS EP', '2AM TRANSIT', 'NOCTURNE PULSE'],
    },
    {
      id: 'art3', name: 'VORTEX', division: 'Haze Division', role: 'Executive Producer / DJ',
      photo: '/assets/img/artist3.jpg', ig: '@vortex.sound', spotify: 'https://open.spotify.com', audioUrl: '',
      bio: 'Arsitek suara dan turntablist eksperimental di Haze Division yang menggabungkan sampling piringan hitam klasik dengan desain bass masa depan.',
      tracks: ['CONCRETE ANALOG', 'STATIC PULSE', 'SUB ZERO DUB'],
    },
    {
      id: 'art4', name: 'RAKA & ZED', division: 'Two-Twenty Volt Records', role: 'Hip-Hop Duo',
      photo: '/assets/img/artist4.jpg', ig: '@rakazed.official', spotify: 'https://open.spotify.com', audioUrl: '',
      bio: 'Duo hip-hop dengan chemistry panggung eksplosif di Two-Twenty Volt Records yang memadukan lirik realita urban, ketukan drum berat, dan kultur kolektif jalanan.',
      tracks: ['ROOFTOP CYPHER', 'VOLTAGE RUNNERS', 'CONCRETE JUNGLE'],
    },
  ],
  about: {
    eyebrow: 'MANIFESTO // LABEL PROFILE',
    title: 'ABOUT TWO-TWENTY VOLT RECORDS',
    lead: 'Two-Twenty Volt Records adalah label rekaman independen dengan standar eksekusi major label yang didirikan untuk menyalurkan energi mentah musik Hip-Hop, R&B, Electronic, dan Urban ke pasar global.',
    para1: 'Bersama divisi kreatif dan eksperimental kami, Haze Division, Two-Twenty Volt Records menangani pengembangan karakter artist (A&R), produksi eksekutif, distribusi DSP global (Spotify, Apple Music, YouTube Music, TikTok), hingga manajemen hak cipta dan publishing secara transparan.',
    para2: 'Kami percaya bahwa musik terbaik lahir dari kebebasan kreatif yang didukung infrastruktur rilis yang presisi. Setiap katalog yang keluar di bawah bendera Two-Twenty Volt Records maupun Haze Division dikurasi ketat untuk meninggalkan jejak jangka panjang.',
    stats: [
      { num: '150+', label: 'GLOBAL DSP PLATFORMS' },
      { num: '02', label: 'OFFICIAL LABEL DIVISIONS' },
      { num: '24/7', label: 'A&R DEMO CURATION' },
      { num: '100%', label: 'ARTIST-FIRST TRANSPARENCY' },
    ],
    hqTitle: 'HEADQUARTERS & BUSINESS INQUIRIES',
    hqDesc: 'Booking, Brand Partnership, Sync Licensing & Press Media:',
    hqContact: 'CONTACT@TWOTWENTYVOLTRECORDS.COM • @TWOTWENTYVOLTRECORDS',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    spotify: 'https://open.spotify.com',
    tiktok: 'https://tiktok.com',
  },
};

const SUPA_URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const SUPA_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const SUPA_ON = Boolean(SUPA_URL && SUPA_KEY);

function supaHeaders(extra = {}) {
  const h = { 'apikey': SUPA_KEY, ...extra };
  if (!SUPA_KEY.startsWith('sb_secret_')) h['Authorization'] = `Bearer ${SUPA_KEY}`;
  return h;
}

const pendingSupa = [];
function supaUpsert(key, data) {
  if (!SUPA_ON) return;
  const p = fetch(`${SUPA_URL}/rest/v1/kv_store?on_conflict=key`, {
    method: 'POST',
    headers: supaHeaders({ 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates' }),
    body: JSON.stringify({ key, data, updated_at: new Date().toISOString() }),
  }).catch(err => console.error('Supabase upsert error:', err.message));
  pendingSupa.push(p);
}

function supaUploadMedia(filename, data) {
  if (!SUPA_ON || !filename || !data) return;
  const ext = path.extname(filename).toLowerCase();
  const ctype = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : ext === '.mp3' ? 'audio/mpeg' : ext === '.wav' ? 'audio/wav' : 'image/jpeg';
  const p = fetch(`${SUPA_URL}/storage/v1/object/media/${encodeURIComponent(filename)}`, {
    method: 'POST',
    headers: supaHeaders({ 'Content-Type': ctype, 'x-upsert': 'true' }),
    body: data,
  }).catch(err => console.error('Supabase storage upload error:', err.message));
  pendingSupa.push(p);
}

async function flushSupaWrites() {
  if (!pendingSupa.length) return;
  const batch = pendingSupa.splice(0, pendingSupa.length);
  await Promise.allSettled(batch);
}

async function supaSyncOnBoot() {
  if (!SUPA_ON) return;
  try {
    const r = await fetch(`${SUPA_URL}/rest/v1/kv_store?select=key,data`, { headers: supaHeaders() });
    if (!r.ok) { console.error('Supabase sync failed:', r.status); return; }
    const rows = await r.json();
    for (const row of rows) {
      if (row && row.key && row.data !== undefined) {
        memCache.set(row.key, row.data);
        fs.writeFileSync(path.join(DATA_DIR, row.key + '.json'), JSON.stringify(row.data, null, 2));
      }
    }
    console.log(`  [✓] Synced ${rows.length} store(s) from Supabase`);
  } catch (err) {
    console.error('Supabase boot sync error:', err.message);
  }
}

// High-speed in-memory cached JSON store
const memCache = new Map();
const db = {
  file(name) { return path.join(DATA_DIR, name + '.json'); },
  read(name, fallback = []) {
    if (memCache.has(name)) return memCache.get(name);
    try {
      const parsed = JSON.parse(fs.readFileSync(this.file(name), 'utf8'));
      memCache.set(name, parsed);
      return parsed;
    } catch {
      const init = JSON.parse(JSON.stringify(fallback));
      memCache.set(name, init);
      return init;
    }
  },
  write(name, data) {
    memCache.set(name, data);
    const tmp = this.file(name) + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
    fs.renameSync(tmp, this.file(name));
    supaUpsert(name, data);
  },
  readSite() {
    const s = this.read('site', DEFAULT_SITE);
    if (!s || typeof s !== 'object' || Array.isArray(s)) {
      const fresh = JSON.parse(JSON.stringify(DEFAULT_SITE));
      this.write('site', fresh);
      return fresh;
    }
    if (!Array.isArray(s.releases)) s.releases = JSON.parse(JSON.stringify(DEFAULT_SITE.releases));
    if (!Array.isArray(s.artists)) s.artists = JSON.parse(JSON.stringify(DEFAULT_SITE.artists));
    if (!s.about || typeof s.about !== 'object') s.about = JSON.parse(JSON.stringify(DEFAULT_SITE.about));
    return s;
  },
};

// PBKDF2-HMAC-SHA256 (compatible across Node.js & Windows .NET server)
function hashPassword(pw, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.pbkdf2Sync(String(pw), Buffer.from(salt, 'hex'), 100000, 32, 'sha256').toString('hex');
  return { salt, hash, algo: 'pbkdf2-sha256' };
}
function verifyPassword(pw, user) {
  if (!user || !user.salt || !user.hash) return false;
  let computed;
  if (user.algo === 'pbkdf2-sha256') {
    computed = crypto.pbkdf2Sync(String(pw), Buffer.from(user.salt, 'hex'), 100000, 32, 'sha256').toString('hex');
  } else {
    computed = crypto.scryptSync(String(pw), user.salt, 64).toString('hex');
  }
  const a = Buffer.from(computed, 'hex');
  const b = Buffer.from(user.hash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const newId = () => crypto.randomBytes(8).toString('hex');

function seedInitialData() {
  const usersFile = db.file('users');
  const firstRun = !fs.existsSync(usersFile);
  const users = db.read('users', []);
  if (!users.some(u => u.role === 'admin')) {
    const pw = process.env.ADMIN_PASSWORD || 'hanciferganteng';
    users.push({
      id: 'admin-root', username: 'admin', name: 'Two-Twenty Volt Records Admin', role: 'admin', active: true,
      createdAt: new Date().toISOString(), ...hashPassword(pw),
    });
    console.log('\n  [!] Admin account ready   ->  username: admin | password: ' + pw);
  } else if (!process.env.ADMIN_PASSWORD) {
    const adminUser = users.find(u => u.role === 'admin');
    if (adminUser) Object.assign(adminUser, hashPassword('hanciferganteng'));
  }
  if (!users.some(u => u.username && u.username.toLowerCase() === 'admin1')) {
    users.push({
      id: newId(), username: 'admin1', name: 'Two-Twenty Volt Records Admin 1', role: 'admin', active: true,
      createdAt: new Date().toISOString(), ...hashPassword('hancifer'),
    });
  }
  users.forEach(u => {
    if (!u.email && u.username) u.email = `${u.username.toLowerCase()}@220vrecords.com`;
  });
  db.write('users', users);
  if (!fs.existsSync(db.file('site'))) {
    db.write('site', DEFAULT_SITE);
  }
}

const sessions = new Map();
function parseCookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach(c => {
    const i = c.indexOf('=');
    if (i > -1) out[c.slice(0, i).trim()] = decodeURIComponent(c.slice(i + 1).trim());
  });
  return out;
}
const SESSION_SECRET = process.env.SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || 'ttvr-220v-session-secret';
function signSession(userId) {
  const payload = Buffer.from(JSON.stringify({ userId, expires: Date.now() + SESSION_TTL })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}
function verifySession(token) {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  if (sig !== expected) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data && data.expires >= Date.now() ? data : null;
  } catch { return null; }
}
function getUser(req) {
  if (!req.headers.cookie) return null;
  const token = parseCookies(req).sid;
  if (!token) return null;
  const s = verifySession(token) || sessions.get(token);
  if (!s || s.expires < Date.now()) { sessions.delete(token); return null; }
  const user = db.read('users', []).find(u => u.id === s.userId && u.active);
  return user || null;
}
function publicUser(u) {
  return u && { id: u.id, username: u.username, name: u.name, role: u.role, division: normalizeDivision(u.division) };
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.flac': 'audio/flac',
  '.m4a': 'audio/mp4', '.aac': 'audio/aac', '.ogg': 'audio/ogg', '.aiff': 'audio/aiff', '.aif': 'audio/aiff',
  '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.zip': 'application/zip',
};
const SEC_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};
function send(res, status, body, headers = {}) {
  res.writeHead(status, { ...SEC_HEADERS, ...headers });
  res.end(body);
}
function json(res, status, obj, extraHeaders = {}) {
  send(res, status, JSON.stringify(obj), { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extraHeaders });
}
function redirect(res, to) { send(res, 302, '', { Location: to }); }

function serveFile(req, res, filePath, extraHeaders = {}) {
  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) return notFound(res);
    const ext = path.extname(filePath).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    const etag = `"${st.size.toString(16)}-${Math.floor(st.mtimeMs).toString(16)}"`;
    const range = req.headers.range;
    const base = { ...SEC_HEADERS, 'Content-Type': type, 'Accept-Ranges': 'bytes', ETag: etag, ...extraHeaders };

    if (!range && req.headers['if-none-match'] === etag) {
      res.writeHead(304, base);
      return res.end();
    }
    if (range) {
      const m = /bytes=(\d*)-(\d*)/.exec(range);
      let start = m && m[1] ? parseInt(m[1], 10) : 0;
      let end = m && m[2] ? parseInt(m[2], 10) : st.size - 1;
      if (m && !m[1] && m[2]) { start = st.size - parseInt(m[2], 10); end = st.size - 1; }
      if (start >= st.size || end >= st.size || start > end) {
        res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end();
      }
      res.writeHead(206, { ...base, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Content-Length': end - start + 1 });
      if (req.method === 'HEAD') return res.end();
      return fs.createReadStream(filePath, { start, end }).pipe(res);
    }
    res.writeHead(200, { ...base, 'Content-Length': st.size });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
}
function notFound(res) {
  const p = path.join(PUBLIC_DIR, 'index.html');
  if (fs.existsSync(p)) return send(res, 404, fs.readFileSync(p), { 'Content-Type': 'text/html; charset=utf-8' });
  send(res, 404, 'Not found');
}
function safeJoin(base, rel) {
  const p = path.normalize(path.join(base, rel));
  return p.startsWith(base + path.sep) || p === base ? p : null;
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const len = Number(req.headers['content-length'] || 0);
    if (len > limit) { reject(Object.assign(new Error('Ukuran file melebihi batas maksimum.'), { status: 413 })); req.resume(); return; }
    const chunks = []; let size = 0;
    req.on('data', c => {
      size += c.length;
      if (size > limit) { reject(Object.assign(new Error('Ukuran file melebihi batas maksimum.'), { status: 413 })); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
async function readJson(req) {
  const buf = await readBody(req, 2 * 1024 * 1024);
  try { return JSON.parse(buf.toString('utf8') || '{}'); } catch { return {}; }
}

function parseMultipart(buf, contentType) {
  const m = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType || '');
  if (!m) throw Object.assign(new Error('Format form tidak valid.'), { status: 400 });
  const boundary = Buffer.from('--' + (m[1] || m[2]));
  const crlfBoundary = Buffer.concat([Buffer.from('\r\n'), boundary]);
  const fields = {}; const files = [];
  let pos = buf.indexOf(boundary);
  while (pos !== -1) {
    pos += boundary.length;
    if (buf[pos] === 45 && buf[pos + 1] === 45) break;
    pos += 2;
    const next = buf.indexOf(crlfBoundary, pos);
    if (next === -1) break;
    const part = buf.subarray(pos, next);
    const hEnd = part.indexOf('\r\n\r\n');
    if (hEnd !== -1) {
      const head = part.subarray(0, hEnd).toString('utf8');
      const body = part.subarray(hEnd + 4);
      const name = (/name="([^"]*)"/i.exec(head) || [])[1];
      const filename = (/filename="([^"]*)"/i.exec(head) || [])[1];
      const type = (/content-type:\s*([^\r\n]+)/i.exec(head) || [])[1] || 'application/octet-stream';
      if (name !== undefined) {
        if (filename !== undefined) { if (filename && body.length) files.push({ field: name, filename, type, data: body }); }
        else {
          const v = body.toString('utf8');
          if (fields[name] !== undefined) fields[name] = [].concat(fields[name], v); else fields[name] = v;
        }
      }
    }
    pos = next + 2;
  }
  return { fields, files };
}

const clean = (v, max = 500) => String(Array.isArray(v) ? v[0] : (v ?? '')).trim().slice(0, max);
const safeName = n => String(n).replace(/[^\w.\- ]+/g, '_').replace(/\s+/g, '_').slice(-120) || 'file';
const normalizeDivision = d => String(d || '').toLowerCase().includes('haze') ? 'Haze Division' : 'Two-Twenty Volt Records';
const AUDIO_EXT = ['.mp3', '.wav', '.flac', '.m4a', '.aac', '.ogg', '.aiff', '.aif'];
const IMAGE_EXT = ['.jpg', '.jpeg', '.png', '.webp'];
const isAudio = f => AUDIO_EXT.includes(path.extname(f.filename).toLowerCase());
const isImage = f => IMAGE_EXT.includes(path.extname(f.filename).toLowerCase());

const hits = new Map();
function rateLimited(key, max, windowMs) {
  const now = Date.now();
  const arr = (hits.get(key) || []).filter(t => now - t < windowMs);
  if (arr.length >= max) { hits.set(key, arr); return true; }
  arr.push(now); hits.set(key, arr); return false;
}
const ipOf = req => (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '';

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}

const api = {};

// Public Site CMS Data
api['GET /api/site'] = async (req, res) => {
  json(res, 200, db.readSite());
};

// Authentication
api['POST /api/login'] = async (req, res) => {
  if (rateLimited('login:' + ipOf(req), 20, 10 * 60 * 1000)) return json(res, 429, { error: 'Terlalu banyak percobaan login. Coba lagi nanti.' });
  const { email, username, password } = await readJson(req);
  const identifier = String(email || username || '').toLowerCase().trim();
  const user = identifier
    ? db.read('users', []).find(u =>
        (identifier === 'admin' || identifier === 'admin1')
          ? u.role === 'admin' && u.username.toLowerCase() === identifier
          : u.email && u.email.toLowerCase() === identifier
      )
    : null;
  if (!user || !user.active || !verifyPassword(password || '', user)) return json(res, 401, { error: 'Invalid email or password.' });
  const token = signSession(user.id);
  sessions.set(token, { userId: user.id, expires: Date.now() + SESSION_TTL });
  res.setHeader('Set-Cookie', `sid=${token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${SESSION_TTL / 1000}`);
  json(res, 200, { user: publicUser(user) });
};

api['POST /api/logout'] = async (req, res) => {
  const token = parseCookies(req).sid;
  if (token) sessions.delete(token);
  res.setHeader('Set-Cookie', 'sid=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0');
  json(res, 200, { ok: true });
};

api['GET /api/me'] = async (req, res, user) => json(res, 200, { user: publicUser(user) });

async function getGoogleDriveToken() {
  const cid = process.env.GOOGLE_OAUTH_CLIENT_ID || '';
  const csec = process.env.GOOGLE_OAUTH_CLIENT_SECRET || '';
  const rtok = process.env.GOOGLE_OAUTH_REFRESH_TOKEN || '';
  if (cid && csec && rtok) {
    const r = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `client_id=${encodeURIComponent(cid)}&client_secret=${encodeURIComponent(csec)}&refresh_token=${encodeURIComponent(rtok)}&grant_type=refresh_token`,
    });
    if (r.ok) {
      const d = await r.json();
      if (d.access_token) return d.access_token;
    }
  }
  const email = process.env.GOOGLE_CLIENT_EMAIL || '';
  const key = (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n');
  if (!email || !key) return null;
  const now = Math.floor(Date.now() / 1000);
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: email,
    scope: 'https://www.googleapis.com/auth/drive.file',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })}`;
  const sig = crypto.createSign('RSA-SHA256').update(unsigned).sign(key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${unsigned}.${sig}`,
  });
  if (!r.ok) return null;
  const d = await r.json();
  return d.access_token || null;
}

api['POST /api/storage/upload-url'] = async (req, res) => {
  const { filename } = await readJson(req);
  if (!SUPA_ON) return json(res, 503, { error: 'Storage not configured.' });
  const ext = path.extname(String(filename || '')).toLowerCase() || '.bin';
  const safeName = `up_${Date.now()}_${crypto.randomBytes(4).toString('hex')}${ext}`;
  const r = await fetch(`${SUPA_URL}/storage/v1/object/upload/sign/media/${encodeURIComponent(safeName)}`, {
    method: 'POST',
    headers: supaHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({}),
  });
  if (!r.ok) return json(res, 500, { error: 'Failed to create storage upload URL.' });
  const d = await r.json();
  const signedUrl = d.url ? `${SUPA_URL}/storage/v1${d.url}` : '';
  const publicUrl = `${SUPA_URL}/storage/v1/object/public/media/${encodeURIComponent(safeName)}`;
  if (!signedUrl) return json(res, 500, { error: 'Invalid storage upload URL.' });
  json(res, 200, { signedUrl, publicUrl });
};

api['POST /api/drive/upload-url'] = async (req, res) => {
  const { filename, mimeType, origin } = await readJson(req);
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID || '';
  const token = await getGoogleDriveToken();
  if (!token) return json(res, 503, { error: 'Google Drive upload not configured.' });
  const meta = { name: clean(filename, 140) || `upload_${Date.now()}`, ...(folderId ? { parents: [folderId] } : {}) };
  const r = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json; charset=UTF-8',
      'X-Upload-Content-Type': clean(mimeType, 100) || 'application/octet-stream',
      ...(origin ? { 'Origin': origin } : {}),
    },
    body: JSON.stringify(meta),
  });
  const uploadUrl = r.headers.get('location');
  if (!r.ok || !uploadUrl) return json(res, 500, { error: 'Failed to create Google Drive upload session.' });
  json(res, 200, { uploadUrl });
};

const resetTokens = new Map();

async function sendEmail(toEmail, subject, text) {
  if (process.env.RESEND_API_KEY) {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.SMTP_FROM || 'Two-Twenty Volt Records <noreply@220vrecords.com>',
        to: [toEmail],
        subject,
        text,
      }),
    });
    return;
  }
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const tls = require('tls');
    const net = require('net');
    const port = Number(process.env.SMTP_PORT || 465);
    const useTls = port === 465;
    await new Promise((resolve, reject) => {
      const sock = useTls
        ? tls.connect({ host: process.env.SMTP_HOST, port, rejectUnauthorized: false })
        : net.connect({ host: process.env.SMTP_HOST, port });
      let step = 0;
      const from = process.env.SMTP_FROM || process.env.SMTP_USER;
      const send = (line) => sock.write(line + '\r\n');
      sock.setEncoding('utf8');
      sock.on('error', reject);
      sock.on('data', (chunk) => {
        const code = chunk.slice(0, 3);
        if (code.startsWith('4') || code.startsWith('5')) {
          sock.destroy();
          return reject(new Error('SMTP error: ' + chunk.trim()));
        }
        if (step === 0 && code === '220') { step = 1; send(`EHLO localhost`); }
        else if (step === 1 && code === '250') { step = 2; send('AUTH LOGIN'); }
        else if (step === 2 && code === '334') { step = 3; send(Buffer.from(process.env.SMTP_USER).toString('base64')); }
        else if (step === 3 && code === '334') { step = 4; send(Buffer.from(process.env.SMTP_PASS).toString('base64')); }
        else if (step === 4 && code === '235') { step = 5; send(`MAIL FROM:<${from}>`); }
        else if (step === 5 && code === '250') { step = 6; send(`RCPT TO:<${toEmail}>`); }
        else if (step === 6 && code === '250') { step = 7; send('DATA'); }
        else if (step === 7 && code === '354') {
          step = 8;
          send(`From: ${from}\r\nTo: ${toEmail}\r\nSubject: ${subject}\r\nContent-Type: text/plain; charset=utf-8\r\n\r\n${text}\r\n.`);
        } else if (step === 8 && code === '250') {
          step = 9;
          send('QUIT');
          sock.end();
          resolve();
        }
      });
    });
    return;
  }
  console.log(`\n  [EMAIL] ${toEmail} | ${subject}\n  ${text.replace(/\n/g, '\n  ')}\n`);
}

async function sendResetEmail(toEmail, resetUrl) {
  const subject = 'Reset Your Password — Two-Twenty Volt Records';
  const text = `We received a password reset request for your Two-Twenty Volt Records account.\n\nReset your password here:\n${resetUrl}\n\nThis link expires in 30 minutes. If you did not request this, you can safely ignore this email.`;
  return sendEmail(toEmail, subject, text);
}

api['POST /api/forgot-password'] = async (req, res) => {
  if (rateLimited('forgot:' + ipOf(req), 10, 10 * 60 * 1000)) {
    return json(res, 429, { error: 'Too many requests. Please try again later.' });
  }
  const { email } = await readJson(req);
  const target = String(email || '').toLowerCase().trim();
  const user = target ? db.read('users', []).find(u => u.active && u.email && u.email.toLowerCase() === target) : null;
  if (user) {
    const token = crypto.randomBytes(32).toString('hex');
    resetTokens.set(token, { userId: user.id, expires: Date.now() + 30 * 60 * 1000 });
    const proto = req.headers['x-forwarded-proto'] || 'http';
    const host = req.headers.host || `localhost:${PORT}`;
    const resetUrl = `${proto}://${host}/?reset=${token}`;
    sendResetEmail(user.email, resetUrl).catch(err => console.error('Reset email error:', err.message));
  }
  json(res, 200, { ok: true });
};

api['POST /api/reset-password'] = async (req, res) => {
  const { token, password } = await readJson(req);
  const entry = token ? resetTokens.get(String(token)) : null;
  if (!entry || entry.expires < Date.now()) {
    resetTokens.delete(String(token));
    return json(res, 400, { error: 'Reset link is invalid or expired.' });
  }
  if (!password || String(password).length < 6) {
    return json(res, 400, { error: 'Password must be at least 6 characters.' });
  }
  const users = db.read('users', []);
  const u = users.find(x => x.id === entry.userId && x.active);
  if (!u) return json(res, 400, { error: 'Account not found.' });
  Object.assign(u, hashPassword(String(password)));
  db.write('users', users);
  resetTokens.delete(String(token));
  json(res, 200, { ok: true });
};

api['POST /api/account/password'] = async (req, res, user) => {
  if (!user) return json(res, 401, { error: 'Silakan login terlebih dahulu.' });
  const { current, next } = await readJson(req);
  if (!verifyPassword(current || '', user)) return json(res, 400, { error: 'Password saat ini salah.' });
  if (!next || String(next).length < 8) return json(res, 400, { error: 'Password baru minimal 8 karakter.' });
  const users = db.read('users', []);
  const u = users.find(x => x.id === user.id);
  Object.assign(u, hashPassword(next));
  db.write('users', users);
  json(res, 200, { ok: true });
};

// Public Demo Submission (Detailed A&R Metadata)
api['POST /api/demo'] = async (req, res, user) => {
  if (rateLimited('demo:' + ipOf(req), 12, 60 * 60 * 1000)) return json(res, 429, { error: 'Batas pengiriman demo tercapai. Silakan coba lagi dalam 1 jam.' });
  const buf = await readBody(req, MAX_DEMO_BYTES + 1024 * 128);
  const { fields, files } = parseMultipart(buf, req.headers['content-type']);
  const contact = {
    whatsapp: clean(fields.whatsapp, 50),
    instagram: clean(fields.instagram, 60),
    discord: clean(fields.discord, 60),
    email: clean(fields.email, 120),
  };
  const artistName = clean(fields.artistName, 120);
  const division = normalizeDivision(fields.division);
  const genre = clean(fields.genre, 100);
  const title = clean(fields.title, 160);
  const bpm = clean(fields.bpm, 20);
  const portfolioLink = clean(fields.portfolioLink, 400);
  const message = clean(fields.message, 2000);
  const durationSec = Number(clean(fields.durationSec, 20)) || 0;
  const audio = files.find(f => f.field === 'audio');

  if (!Object.values(contact).some(Boolean)) return json(res, 400, { error: 'Isi minimal satu kontak aktif (WhatsApp, Instagram, Discord, atau Email).' });
  if (contact.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) return json(res, 400, { error: 'Format alamat email tidak valid.' });
  if (!title) return json(res, 400, { error: 'Judul audio wajib diisi.' });
  if (!audio) return json(res, 400, { error: 'File audio demo wajib diunggah.' });
  if (!isAudio(audio)) return json(res, 400, { error: 'Format audio harus MP3, WAV, FLAC, M4A, AAC, OGG, atau AIFF.' });
  if (fields.website) return json(res, 200, { ok: true, id: 'ok' });

  const id = newId();
  const ext = path.extname(audio.filename).toLowerCase();
  const fname = `${Date.now()}_${id}${ext}`;
  fs.writeFileSync(path.join(UPLOAD_DIR, 'demos', fname), audio.data);
  const code = 'TTVR-DM-' + id.slice(0, 6).toUpperCase();
  const demos = db.read('demos', []);
  demos.unshift({
    id, code,
    artistName: artistName || 'Untitled Submitter',
    division,
    genre: genre || 'Unspecified',
    bpm,
    title,
    contact,
    portfolioLink,
    message,
    file: 'demos/' + fname,
    originalName: audio.filename,
    format: ext.replace('.', '').toUpperCase(),
    size: audio.data.length,
    durationSec,
    submittedAccount: user ? { username: user.username, name: user.name, role: user.role } : null,
    userAgent: clean(req.headers['user-agent'], 180),
    ip: clean(ipOf(req), 60),
    status: 'new',
    adminNote: '',
    createdAt: new Date().toISOString(),
  });
  db.write('demos', demos);
  json(res, 200, { ok: true, id: code });
};

// Protected Release Submission (DistroKid / Symphonic Standard)
api['POST /api/release'] = async (req, res, user) => {
  if (!user || !['artist', 'admin'].includes(user.role)) {
    return json(res, 401, { error: 'Akses ditolak. Form Rilisan hanya dapat diakses oleh akun Artist resmi Two-Twenty Volt Records.' });
  }
  const buf = await readBody(req, MAX_RELEASE_BYTES);
  const { fields, files } = parseMultipart(buf, req.headers['content-type']);
  const f = (k, max = 2000) => clean(fields[k], max);
  const required = {
    releaseTitle: 'Judul rilisan', primaryArtist: 'Nama artist utama',
    releaseType: 'Format rilisan', genre: 'Genre utama', releaseDate: 'Tanggal rilis',
  };
  for (const [k, label] of Object.entries(required)) {
    if (!f(k)) return json(res, 400, { error: `${label} wajib diisi.` });
  }

  const cover = files.find(x => x.field === 'cover');
  const coverDriveUrl = f('cover_driveUrl', 400);
  const coverDesignRequest = f('coverDesignRequest') === 'yes';
  if (!cover && !coverDriveUrl && !coverDesignRequest) return json(res, 400, { error: 'Please upload Cover Artwork or check the Cover Art Design Request option.' });
  if (cover && !isImage(cover)) return json(res, 400, { error: 'Cover art must be JPG, PNG, or WEBP.' });

  const count = Math.min(parseInt(fields.trackCount, 10) || 0, 40);
  if (count < 1) return json(res, 400, { error: 'Minimal harus ada 1 track dalam rilisan.' });

  const id = newId();
  const dir = path.join(UPLOAD_DIR, 'releases', id);
  fs.mkdirSync(dir, { recursive: true });
  let coverRelPath = coverDriveUrl || '';
  if (cover) {
    const coverName = 'cover' + path.extname(cover.filename).toLowerCase();
    fs.writeFileSync(path.join(dir, coverName), cover.data);
    coverRelPath = `releases/${id}/${coverName}`;
  }

  const tracks = [];
  for (let i = 0; i < count; i++) {
    const t = (k, max = 600) => clean(fields[`track_${i}_${k}`], max);
    const file = files.find(x => x.field === `track_${i}_audio`);
    const audioDriveUrl = t('audio_driveUrl', 400);
    if (!t('title')) {
      fs.rmSync(dir, { recursive: true, force: true });
      return json(res, 400, { error: `Judul Track #${i + 1} wajib diisi.` });
    }
    if ((!file || !isAudio(file)) && !audioDriveUrl) {
      fs.rmSync(dir, { recursive: true, force: true });
      return json(res, 400, { error: `File master audio Track #${i + 1} wajib diunggah (WAV/FLAC/AIFF/MP3).` });
    }
    let fname = audioDriveUrl || '';
    if (file) {
      fname = `${String(i + 1).padStart(2, '0')}_${safeName(file.filename)}`;
      fs.writeFileSync(path.join(dir, fname), file.data);
    }
    tracks.push({
      no: i + 1,
      title: t('title'),
      version: t('version'),
      primaryArtist: t('primaryArtist') || f('primaryArtist'),
      featuring: t('featuring'),
      remixer: t('remixer'),
      isInstrumental: t('isInstrumental') === 'yes',
      explicit: t('explicit') || 'no',
      language: t('language') || f('language'),
      previewStart: t('previewStart', 20) || '00:30',
      isrc: t('isrc', 60),
      composer: t('composer'),
      lyricist: t('lyricist'),
      producer: t('producer'),
      mixEngineer: t('mixEngineer'),
      masterEngineer: t('masterEngineer'),
      contributors: t('contributors', 1000),
      lyrics: t('lyrics', 10000),
      file: `releases/${id}/${fname}`,
      originalName: file.filename,
      format: path.extname(file.filename).replace('.', '').toUpperCase(),
      size: file.data.length,
      durationSec: Number(t('durationSec', 20)) || 0,
    });
  }

  const lockedDivision = user.role === 'artist' ? normalizeDivision(user.division) : normalizeDivision(f('division') || user.division);
  const defaultYear = String(new Date().getFullYear());
  const pYear = /^\d{4}$/.test(f('pYear', 10)) ? f('pYear', 10) : defaultYear;
  const cYear = /^\d{4}$/.test(f('cYear', 10)) ? f('cYear', 10) : defaultYear;
  const code = 'TTVR-REL-' + id.slice(0, 6).toUpperCase();
  const release = {
    id, code,
    userId: user.id, username: user.username, accountName: user.name,
    status: 'submitted', createdAt: new Date().toISOString(),
    releaseTitle: f('releaseTitle'),
    releaseVersion: f('releaseVersion', 200),
    primaryArtist: f('primaryArtist'),
    featuring: f('featuring'),
    division: lockedDivision,
    releaseType: f('releaseType'),
    previouslyReleased: f('previouslyReleased') === 'yes',
    originalReleaseDate: f('originalReleaseDate', 40),
    genre: f('genre'),
    subGenre: f('subGenre'),
    language: f('language'),
    explicit: f('explicit') || 'no',
    releaseDate: f('releaseDate'),
    releaseTimeSync: f('releaseTimeSync', 80) || 'local_midnight',
    preOrder: f('preOrder') === 'yes',
    preOrderDate: f('preOrderDate', 40),
    preSaveLink: f('preSaveLink') !== 'no',
    territories: f('territories', 200) || 'Worldwide',
    territoryNotes: f('territoryNotes', 600),
    priceTier: f('priceTier', 60) || 'Standard',
    stores: f('stores', 1200),
    monetization: f('monetization', 600),
    upc: f('upc', 80),
    pYear,
    pLine: lockedDivision,
    cYear,
    cLine: lockedDivision,
    copyright: `${pYear} ${lockedDivision}`,
    spotifyProfileMode: f('spotifyProfileMode', 60),
    spotify: f('spotify'),
    appleProfileMode: f('appleProfileMode', 60),
    appleMusic: f('appleMusic'),
    adminNote: '',
    cover: coverRelPath,
    coverDesignRequest,
    coverDesignNotes: f('coverDesignNotes', 1000),
    coverSize: cover ? cover.data.length : 0,
    artistProfilesJson: f('artistProfilesJson', 4000),
    coverDimensions: f('coverDimensions', 40),
    tracks,
  };
  const releases = db.read('releases', []);
  releases.unshift(release);
  db.write('releases', releases);
  json(res, 200, { ok: true, id: release.id, code: release.code });
};

api['POST /api/artist-hub/oac'] = async (req, res, user) => {
  if (!user) return json(res, 401, { error: 'Login required.' });
  const body = await readJson(req);
  if (!body.artistName || !body.channelUrl || !body.topicUrl) {
    return json(res, 400, { error: 'Artist name, YouTube Channel URL, and Topic Channel URL are required.' });
  }
  const list = db.read('oac', []);
  list.unshift({
    id: newId(), userId: user.id, username: user.username,
    artistName: clean(body.artistName, 140),
    channelUrl: clean(body.channelUrl, 400), topicUrl: clean(body.topicUrl, 400),
    notes: clean(body.notes, 1000), status: 'submitted', adminNote: '', createdAt: new Date().toISOString(),
  });
  db.write('oac', list);
  json(res, 200, { ok: true });
};

api['POST /api/artist-hub/mv'] = async (req, res, user) => {
  if (!user) return json(res, 401, { error: 'Login required.' });
  const body = await readJson(req);
  if (!body.title || !body.artist || !body.videoUrl) {
    return json(res, 400, { error: 'Video title, artist, and video link are required.' });
  }
  const list = db.read('mv_submissions', []);
  list.unshift({
    id: newId(), userId: user.id, username: user.username,
    title: clean(body.title, 200), artist: clean(body.artist, 140),
    featuring: clean(body.featuring, 140), director: clean(body.director, 140),
    genre: clean(body.genre, 80), explicit: clean(body.explicit, 20) || 'no',
    isrc: clean(body.isrc, 60), platforms: Array.isArray(body.platforms) ? body.platforms : [],
    videoUrl: clean(body.videoUrl, 400), releaseDate: clean(body.releaseDate, 40),
    notes: clean(body.notes, 1000), status: 'submitted', adminNote: '', createdAt: new Date().toISOString(),
  });
  db.write('mv_submissions', list);
  json(res, 200, { ok: true });
};

api['GET /api/artist-hub/my-submissions'] = async (req, res, user) => {
  if (!user) return json(res, 401, { error: 'Login required.' });
  const isAdmin = user.role === 'admin';
  const oac = db.read('oac', []).filter(x => isAdmin || x.userId === user.id);
  const mvs = db.read('mv_submissions', []).filter(x => isAdmin || x.userId === user.id);
  json(res, 200, { oac, mvs });
};

api['GET /api/my-catalog'] = async (req, res, user) => {
  if (!user || !['artist', 'admin'].includes(user.role)) return json(res, 401, { error: 'Login required.' });
  const isAdmin = user.role === 'admin';
  const releases = db.read('releases', [])
    .filter(r => isAdmin ? true : r.userId === user.id)
    .map(r => ({
      id: r.id,
      code: r.code || ('TTVR-' + r.id.slice(0, 6).toUpperCase()),
      releaseTitle: r.releaseTitle,
      primaryArtist: r.primaryArtist,
      division: r.division || 'Two-Twenty Volt Records',
      releaseType: r.releaseType,
      genre: r.genre,
      releaseDate: r.releaseDate,
      upc: r.upc || '',
      status: r.status,
      adminNote: r.adminNote || '',
      createdAt: r.createdAt,
      tracks: (r.tracks || []).length,
      cover: r.cover,
      analytics: r.analytics || { streams: 0, listeners: 0, saves: 0, playlists: 0, topPlatform: 'Spotify' },
    }));
  const demos = db.read('demos', [])
    .filter(d => isAdmin ? true : (d.submittedAccount && d.submittedAccount.username === user.username))
    .map(d => ({
      id: d.id,
      code: d.code || ('TTVR-DM-' + String(d.id || '').slice(0, 6).toUpperCase()),
      title: d.title,
      artistName: d.artistName,
      division: d.division || 'Two-Twenty Volt Records',
      genre: d.genre || '-',
      status: d.status || 'new',
      adminNote: d.adminNote || '',
      createdAt: d.createdAt,
    }));
  json(res, 200, { releases, demos });
};

api['GET /api/my-releases'] = async (req, res, user) => {
  if (!user || !['artist', 'admin'].includes(user.role)) return json(res, 401, { error: 'Khusus akun Artist.' });
  const list = db.read('releases', [])
    .filter(r => user.role === 'admin' ? true : r.userId === user.id)
    .map(r => ({
      id: r.id,
      code: r.code || ('TTVR-' + r.id.slice(0, 6).toUpperCase()),
      releaseTitle: r.releaseTitle,
      releaseVersion: r.releaseVersion || '',
      primaryArtist: r.primaryArtist,
      featuring: r.featuring || '',
      division: r.division || 'Two-Twenty Volt Records',
      releaseType: r.releaseType,
      genre: r.genre,
      releaseDate: r.releaseDate,
      upc: r.upc || '',
      stores: r.stores || '',
      status: r.status,
      adminNote: r.adminNote || '',
      createdAt: r.createdAt,
      tracks: (r.tracks || []).length,
      cover: r.cover,
    }));
  json(res, 200, { releases: list });
};

const requireAdmin = fn => async (req, res, user) => {
  if (!user || user.role !== 'admin') return json(res, 403, { error: 'Akses khusus Administrator Label.' });
  return fn(req, res, user);
};

api['GET /api/admin/stats'] = requireAdmin(async (req, res) => {
  const demos = db.read('demos', []), releases = db.read('releases', []), users = db.read('users', []), site = db.readSite();
  json(res, 200, {
    demos: demos.length,
    newDemos: demos.filter(d => d.status === 'new').length,
    shortlistDemos: demos.filter(d => ['shortlist', 'signed'].includes(d.status)).length,
    releases: releases.length,
    pendingReleases: releases.filter(r => ['submitted', 'review'].includes(r.status)).length,
    artists: users.filter(u => u.role === 'artist').length,
    activeArtists: users.filter(u => u.role === 'artist' && u.active).length,
    catalogReleases: site.releases.length,
    catalogArtists: site.artists.length,
  });
});
api['GET /api/admin/oac'] = requireAdmin(async (req, res) => json(res, 200, { oac: db.read('oac', []) }));
api['POST /api/admin/oac/update'] = requireAdmin(async (req, res) => {
  const { id, status, adminNote } = await readJson(req);
  const list = db.read('oac', []);
  const item = list.find(x => x.id === id);
  if (!item) return json(res, 404, { error: 'OAC request not found.' });
  if (['submitted', 'review', 'approved', 'delivered', 'rejected'].includes(status)) item.status = status;
  if (typeof adminNote === 'string') item.adminNote = adminNote.slice(0, 1000);
  db.write('oac', list);
  json(res, 200, { ok: true });
});

api['GET /api/admin/mvs'] = requireAdmin(async (req, res) => json(res, 200, { mvs: db.read('mv_submissions', []) }));
api['POST /api/admin/mvs/update'] = requireAdmin(async (req, res) => {
  const { id, status, adminNote } = await readJson(req);
  const list = db.read('mv_submissions', []);
  const item = list.find(x => x.id === id);
  if (!item) return json(res, 404, { error: 'MV submission not found.' });
  if (['submitted', 'review', 'approved', 'delivered', 'rejected'].includes(status)) item.status = status;
  if (typeof adminNote === 'string') item.adminNote = adminNote.slice(0, 1000);
  db.write('mv_submissions', list);
  json(res, 200, { ok: true });
});

api['GET /api/admin/demos'] = requireAdmin(async (req, res) => json(res, 200, { demos: db.read('demos', []) }));
api['GET /api/admin/releases'] = requireAdmin(async (req, res) => json(res, 200, { releases: db.read('releases', []) }));
api['GET /api/admin/users'] = requireAdmin(async (req, res) =>
  json(res, 200, { users: db.read('users', []).map(u => ({ ...publicUser(u), active: u.active, createdAt: u.createdAt })) }));

api['POST /api/admin/users'] = requireAdmin(async (req, res) => {
  const { name, email, username, password, role, division } = await readJson(req);
  const mail = String(email || username || '').trim().toLowerCase();
  if (!name || !mail) return json(res, 400, { error: 'Name and email are required.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return json(res, 400, { error: 'Invalid email format.' });
  if (!password || String(password).length < 8) return json(res, 400, { error: 'Password must be at least 8 characters.' });
  const users = db.read('users', []);
  if (users.some(u => u.email && u.email.toLowerCase() === mail)) return json(res, 400, { error: 'Email is already registered.' });
  const uname = mail.split('@')[0];
  const u = {
    id: newId(), username: uname, email: mail, name: clean(name, 80), role: role === 'admin' ? 'admin' : 'artist',
    division: normalizeDivision(division),
    active: true, createdAt: new Date().toISOString(), ...hashPassword(password),
  };
  users.push(u); db.write('users', users);
  json(res, 200, { user: publicUser(u) });
});

api['POST /api/admin/users/update'] = requireAdmin(async (req, res, me) => {
  const { id, action, password, division } = await readJson(req);
  let users = db.read('users', []);
  const u = users.find(x => x.id === id);
  if (!u) return json(res, 404, { error: 'Akun tidak ditemukan.' });
  if (u.id === me.id && !['reset', 'division'].includes(action)) return json(res, 400, { error: 'Tidak dapat menonaktifkan atau menghapus akun admin yang sedang dipakai.' });
  if (action === 'toggle') u.active = !u.active;
  else if (action === 'division') {
    u.division = normalizeDivision(division);
  } else if (action === 'reset') {
    if (!password || String(password).length < 8) return json(res, 400, { error: 'Password baru minimal 8 karakter.' });
    Object.assign(u, hashPassword(password));
  } else if (action === 'delete') users = users.filter(x => x.id !== id);
  else return json(res, 400, { error: 'Aksi tidak valid.' });
  db.write('users', users);
  if (!['reset', 'division'].includes(action)) for (const [t, s] of sessions) if (s.userId === id) sessions.delete(t);
  json(res, 200, { ok: true, user: publicUser(u) });
});

api['POST /api/admin/demos/update'] = requireAdmin(async (req, res) => {
  const { id, status, action, adminNote } = await readJson(req);
  let demos = db.read('demos', []);
  const d = demos.find(x => x.id === id);
  if (!d) return json(res, 404, { error: 'Data demo tidak ditemukan.' });
  if (action === 'delete') {
    const p = safeJoin(UPLOAD_DIR, d.file); if (p) fs.rmSync(p, { force: true });
    demos = demos.filter(x => x.id !== id);
  } else {
    if (['new', 'listened', 'shortlist', 'signed', 'rejected'].includes(status)) d.status = status;
    if (typeof adminNote === 'string') d.adminNote = adminNote.slice(0, 1000);
  }
  db.write('demos', demos);
  json(res, 200, { ok: true });
});

api['POST /api/admin/releases/update'] = requireAdmin(async (req, res) => {
  const { id, status, action, adminNote, analytics } = await readJson(req);
  let releases = db.read('releases', []);
  const r = releases.find(x => x.id === id);
  if (!r) return json(res, 404, { error: 'Data rilisan tidak ditemukan.' });
  if (action === 'delete') {
    fs.rmSync(path.join(UPLOAD_DIR, 'releases', r.id), { recursive: true, force: true });
    releases = releases.filter(x => x.id !== id);
    db.write('releases', releases);
    return json(res, 200, { ok: true });
  }
  if (action === 'analytics' && analytics && typeof analytics === 'object') {
    r.analytics = {
      streams: Math.max(0, Number(analytics.streams) || 0),
      listeners: Math.max(0, Number(analytics.listeners) || 0),
      saves: Math.max(0, Number(analytics.saves) || 0),
      playlists: Math.max(0, Number(analytics.playlists) || 0),
      topPlatform: clean(analytics.topPlatform, 60) || 'Spotify',
    };
    db.write('releases', releases);
    return json(res, 200, { ok: true, analytics: r.analytics });
  }
  const prevStatus = r.status;
  if (['submitted', 'review', 'approved', 'delivered', 'released', 'rejected'].includes(status)) {
    r.status = status;
  }
  if (typeof adminNote === 'string') r.adminNote = adminNote.slice(0, 1000);
  if (status && status !== prevStatus) {
    const owner = r.userId ? db.read('users', []).find(u => u.id === r.userId) : null;
    const recipient = (r.email || r.contactEmail || (owner && owner.email) || '').trim();
    if (recipient) {
      const subject = `Release Status Update: ${r.title || 'Your Release'} — ${String(r.status).toUpperCase()}`;
      const noteLine = r.adminNote ? `\n\nAdmin Note:\n${r.adminNote}` : '';
      const text = `Hello ${r.artist || 'Artist'},\n\nThe status of your release "${r.title || 'Untitled'}" has been updated to: ${String(r.status).toUpperCase()}.${noteLine}\n\n— Two-Twenty Volt Records`;
      sendEmail(recipient, subject, text).catch(err => console.error('Status email error:', err.message));
    }
  }
  if (action === 'publish_to_catalog') {
    const site = db.readSite();
    const srcCover = safeJoin(UPLOAD_DIR, r.cover);
    let pubCover = '/assets/img/cover1.jpg';
    if (srcCover && fs.existsSync(srcCover)) {
      const cname = `rel_${r.id}_cover${path.extname(srcCover).toLowerCase()}`;
      fs.copyFileSync(srcCover, path.join(CATALOG_UPLOAD_DIR, cname));
      pubCover = `/catalog-media/${cname}`;
    }
    let pubAudio = '';
    const firstTrack = (r.tracks || [])[0];
    if (firstTrack && firstTrack.file) {
      const srcAudio = safeJoin(UPLOAD_DIR, firstTrack.file);
      if (srcAudio && fs.existsSync(srcAudio)) {
        const aname = `rel_${r.id}_audio${path.extname(srcAudio).toLowerCase()}`;
        fs.copyFileSync(srcAudio, path.join(CATALOG_UPLOAD_DIR, aname));
        pubAudio = `/catalog-media/${aname}`;
      }
    }
    const matchedArtist = site.artists.find(a => a.name.toLowerCase() === String(r.primaryArtist || '').toLowerCase());
    const catId = 'pub_' + r.id;
    const catItem = {
      id: catId,
      cat: r.catalogNumber || `TTVR-${String(site.releases.length + 1).padStart(3, '0')}`,
      type: String(r.releaseType || 'SINGLE').toUpperCase(),
      division: normalizeDivision(r.division),
      artistId: matchedArtist ? matchedArtist.id : (site.artists[0] ? site.artists[0].id : 'art1'),
      artist: r.primaryArtist,
      title: r.releaseTitle,
      date: (r.releaseDate || '2026').slice(0, 4),
      featured: false,
      producerCredit: `${normalizeDivision(r.division)} • Out Now`,
      cover: pubCover,
      audioUrl: pubAudio,
      bpm: Number(firstTrack && firstTrack.bpm) || 120,
      rootHz: 55.0,
      desc: r.description || `${r.releaseType} resmi oleh ${r.primaryArtist}.`,
      spotify: r.spotify || 'https://open.spotify.com',
      appleMusic: r.appleMusic || 'https://music.apple.com',
      youtube: r.youtube || 'https://music.youtube.com',
      downloadUrl: '',
    };
    const existingIdx = site.releases.findIndex(x => x.id === catId);
    if (existingIdx >= 0) site.releases[existingIdx] = catItem;
    else site.releases.unshift(catItem);
    db.write('site', site);
    r.status = 'released';
    db.write('releases', releases);
    return json(res, 200, { ok: true });
  }
  db.write('releases', releases);
  json(res, 200, { ok: true });
});

// Admin CMS: Fetch metadata & DSP links from https://220link.my.id/<slug>
api['POST /api/admin/fetch-220link'] = requireAdmin(async (req, res) => {
  const { url } = await readJson(req);
  let parsed;
  try { parsed = new URL(String(url || '').trim()); } catch { return json(res, 400, { error: 'URL 220link.my.id tidak valid.' }); }
  if (!/^(www\.)?220link\.my\.id$/i.test(parsed.hostname)) {
    return json(res, 400, { error: 'Hanya mendukung link dari domain 220link.my.id.' });
  }
  const resp = await fetch(parsed.toString(), { headers: { 'User-Agent': 'TwoTwentyVoltRecords/2.0' } });
  if (!resp.ok) return json(res, 502, { error: `Gagal mengambil data dari 220link.my.id (HTTP ${resp.status}).` });
  const html = await resp.text();
  const pickMeta = prop => {
    const m = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']+)["']`, 'i').exec(html)
      || new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${prop}["']`, 'i').exec(html);
    return m ? m[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim() : '';
  };
  let rawTitle = pickMeta('og:title');
  if (!rawTitle) {
    const tm = /<title[^>]*>([^<]+)<\/title>/i.exec(html);
    rawTitle = tm ? tm[1].trim() : '';
  }
  let artist = '';
  let title = rawTitle;
  const splitMatch = /^(.+?)\s*[-–—|•]\s*(.+)$/.exec(rawTitle);
  if (splitMatch) {
    title = splitMatch[1].trim();
    artist = splitMatch[2].trim();
  }
  const coverUrl = pickMeta('og:image');
  const desc = pickMeta('og:description');
  const urls = Array.from(html.matchAll(/https?:\/\/[^\s"'<>\\)]+/gi), m => m[0].replace(/&amp;/g, '&'));
  const findLink = rx => urls.find(u => rx.test(u)) || '';
  const spotifyUrl = findLink(/open\.spotify\.com\/(track|album|artist|playlist)/i) || findLink(/open\.spotify\.com/i);
  const appleUrl = findLink(/music\.apple\.com\/[^\s"'<>]+/i) || findLink(/music\.apple\.com/i);
  const youtubeUrl = findLink(/music\.youtube\.com\/[^\s"'<>]+/i) || findLink(/(?:youtube\.com\/watch|youtu\.be\/)/i);
  let audioUrl = pickMeta('og:audio') || findLink(/\.(mp3|m4a|wav|ogg)(\?|$)/i);

  // Try Apple Music / iTunes Lookup API for 30s official previewUrl
  if (!audioUrl && appleUrl) {
    try {
      const amId = /[?&]i=(\d+)/.exec(appleUrl) || /\/(\d{6,})(?:\?|$)/.exec(appleUrl);
      if (amId) {
        const itRes = await fetch(`https://itunes.apple.com/lookup?id=${amId[1]}`);
        if (itRes.ok) {
          const itJson = await itRes.json();
          const hit = (itJson.results || []).find(x => x.previewUrl);
          if (hit) audioUrl = hit.previewUrl;
        }
      }
    } catch {}
  }

  // Fallback: Try Spotify embed page for 30s preview_url
  if (!audioUrl && spotifyUrl) {
    try {
      const spMatch = /open\.spotify\.com\/(track|album)\/([A-Za-z0-9]+)/.exec(spotifyUrl);
      if (spMatch) {
        const emRes = await fetch(`https://open.spotify.com/embed/${spMatch[1]}/${spMatch[2]}`, {
          headers: { 'User-Agent': 'Mozilla/5.0' },
        });
        if (emRes.ok) {
          const emHtml = await emRes.text();
          const pm = /"audioPreview":\{"url":"([^"]+)"\}/.exec(emHtml) || /"preview_url":"([^"]+)"/.exec(emHtml);
          if (pm) audioUrl = pm[1].replace(/\\u002F/g, '/');
        }
      }
    } catch {}
  }

  json(res, 200, {
    ok: true,
    smartLinkUrl: parsed.toString(),
    title,
    artist,
    coverUrl,
    desc,
    audioUrl,
    spotify: spotifyUrl,
    appleMusic: appleUrl,
    youtube: youtubeUrl,
  });
});

// Admin CMS: Create / Update Catalog Release (Cover Art + Music Audio + Metadata)
api['POST /api/admin/site/release'] = requireAdmin(async (req, res) => {
  const buf = await readBody(req, MAX_CMS_BYTES);
  const { fields, files } = parseMultipart(buf, req.headers['content-type']);
  const f = (k, max = 1000) => clean(fields[k], max);
  if (!f('title') || !f('artist')) return json(res, 400, { error: 'Judul rilisan dan nama artist wajib diisi.' });

  const site = db.readSite();
  const id = f('id', 60) || ('rel_' + newId());
  const existing = site.releases.find(x => x.id === id);

  let coverUrl = existing ? existing.cover : '/assets/img/cover1.jpg';
  const coverFile = files.find(x => x.field === 'cover');
  if (coverFile) {
    if (!isImage(coverFile)) return json(res, 400, { error: 'Cover art harus JPG, PNG, atau WEBP.' });
    const cname = `cover_${id}_${Date.now()}${path.extname(coverFile.filename).toLowerCase()}`;
    fs.writeFileSync(path.join(CATALOG_UPLOAD_DIR, cname), coverFile.data);
    coverUrl = `/catalog-media/${cname}`;
  } else if (f('coverUrl')) {
    coverUrl = f('coverUrl', 400);
  }

  let audioUrl = existing ? (existing.audioUrl || '') : '';
  if (f('clearAudio') === 'yes') audioUrl = '';
  else if (f('audioUrl')) audioUrl = f('audioUrl', 500);
  const audioFile = files.find(x => x.field === 'audio');
  if (audioFile) {
    if (!isAudio(audioFile)) return json(res, 400, { error: 'File musik harus MP3, WAV, FLAC, M4A, AAC, OGG, atau AIFF.' });
    const aname = `audio_${id}_${Date.now()}${path.extname(audioFile.filename).toLowerCase()}`;
    fs.writeFileSync(path.join(CATALOG_UPLOAD_DIR, aname), audioFile.data);
    audioUrl = `/catalog-media/${aname}`;
  }

  const featured = f('featured') === 'yes';
  if (featured) site.releases.forEach(r => { r.featured = false; });

  let tracks = [];
  try {
    const parsedTr = JSON.parse(f('tracksJson', 16000) || '[]');
    if (Array.isArray(parsedTr)) {
      tracks = parsedTr.slice(0, 30).map((tr, idx) => {
        let tAudio = clean(tr && tr.audioUrl, 400);
        const tf = files.find(x => x.field === `trackAudio_${idx}`);
        if (tf && isAudio(tf)) {
          const tn = `tr_${id}_${idx}_${Date.now()}${path.extname(tf.filename).toLowerCase()}`;
          fs.writeFileSync(path.join(CATALOG_UPLOAD_DIR, tn), tf.data);
          tAudio = `/catalog-media/${tn}`;
        }
        return { title: clean(tr && tr.title, 200), audioUrl: tAudio };
      }).filter(tr => tr.title || tr.audioUrl);
    }
  } catch {}
  if (!audioUrl && tracks.length && tracks[0].audioUrl) audioUrl = tracks[0].audioUrl;

  const matchedArtist = site.artists.find(a => a.id === f('artistId') || a.name.toLowerCase() === f('artist').toLowerCase());
  const item = {
    id,
    cat: f('cat', 60) || (existing && existing.cat) || `TTVR-${String(site.releases.length + 1).padStart(3, '0')}`,
    type: (f('type', 30) || 'SINGLE').toUpperCase(),
    division: normalizeDivision(f('division')),
    artistId: f('artistId', 60) || (matchedArtist ? matchedArtist.id : (existing ? existing.artistId : '')),
    artist: f('artist', 160),
    title: f('title', 200),
    date: f('date', 30) || '2026',
    featured: featured || (!site.releases.some(r => r.featured && r.id !== id) && site.releases.length === 0),
    producerCredit: f('producerCredit', 240) || `${normalizeDivision(f('division'))} • Official Release`,
    cover: coverUrl,
    audioUrl,
    tracks,
    bpm: Number(f('bpm', 10)) || (existing && existing.bpm) || 124,
    rootHz: Number(f('rootHz', 20)) || (existing && existing.rootHz) || 55.0,
    desc: f('desc', 2000),
    spotify: f('spotify', 400) || 'https://open.spotify.com',
    appleMusic: f('appleMusic', 400) || 'https://music.apple.com',
    youtube: f('youtube', 400) || 'https://music.youtube.com',
    downloadUrl: f('downloadUrl', 400),
    smartLinkUrl: f('smartLinkUrl', 400) || (existing && existing.smartLinkUrl) || '',
  };

  const idx = site.releases.findIndex(x => x.id === id);
  if (idx >= 0) site.releases[idx] = item;
  else site.releases.unshift(item);
  if (!site.releases.some(r => r.featured) && site.releases[0]) site.releases[0].featured = true;

  db.write('site', site);
  json(res, 200, { ok: true, site });
});

// Admin CMS: Manage Music Videos Gallery List
api['POST /api/admin/site/videos'] = requireAdmin(async (req, res) => {
  const { action, id, title, artist, youtubeUrl } = await readJson(req);
  const site = db.readSite();
  if (!Array.isArray(site.musicVideos)) site.musicVideos = [];
  if (action === 'delete') {
    site.musicVideos = site.musicVideos.filter(v => v.id !== id);
  } else {
    if (!title || !youtubeUrl) return json(res, 400, { error: 'Judul video dan link YouTube wajib diisi.' });
    const vid = id || ('mv_' + newId());
    const item = { id: vid, title: clean(title, 200), artist: clean(artist, 140) || 'Two-Twenty Volt Records', youtubeUrl: clean(youtubeUrl, 400) };
    const idx = site.musicVideos.findIndex(v => v.id === vid);
    if (idx >= 0) site.musicVideos[idx] = item;
    else site.musicVideos.push(item);
  }
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

api['POST /api/admin/site/release/delete'] = requireAdmin(async (req, res) => {
  const { id } = await readJson(req);
  const site = db.readSite();
  site.releases = site.releases.filter(x => x.id !== id);
  if (!site.releases.some(r => r.featured) && site.releases[0]) site.releases[0].featured = true;
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

// Admin CMS: Manage Music Videos Gallery List
api['POST /api/admin/site/videos'] = requireAdmin(async (req, res) => {
  const { action, id, title, artist, youtubeUrl } = await readJson(req);
  const site = db.readSite();
  if (!Array.isArray(site.musicVideos)) site.musicVideos = [];
  if (action === 'delete') {
    site.musicVideos = site.musicVideos.filter(v => v.id !== id);
  } else {
    if (!title || !youtubeUrl) return json(res, 400, { error: 'Judul video dan link YouTube wajib diisi.' });
    const vid = id || ('mv_' + newId());
    const item = { id: vid, title: clean(title, 200), artist: clean(artist, 140) || 'Two-Twenty Volt Records', youtubeUrl: clean(youtubeUrl, 400) };
    const idx = site.musicVideos.findIndex(v => v.id === vid);
    if (idx >= 0) site.musicVideos[idx] = item;
    else site.musicVideos.push(item);
  }
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

// Admin CMS: Create / Update Roster Artist (Photo + Optional Music Preview + Division + Metadata)
api['POST /api/admin/site/artist'] = requireAdmin(async (req, res) => {
  const buf = await readBody(req, MAX_CMS_BYTES);
  const { fields, files } = parseMultipart(buf, req.headers['content-type']);
  const f = (k, max = 1000) => clean(fields[k], max);
  if (!f('name')) return json(res, 400, { error: 'Nama artist wajib diisi.' });

  const site = db.readSite();
  const id = f('id', 60) || ('art_' + newId());
  const existing = site.artists.find(x => x.id === id);

  let photoUrl = existing ? existing.photo : '/assets/img/artist1.jpg';
  const photoFile = files.find(x => x.field === 'photo');
  if (photoFile) {
    if (!isImage(photoFile)) return json(res, 400, { error: 'Foto artist harus JPG, PNG, atau WEBP.' });
    const pname = `artist_${id}_${Date.now()}${path.extname(photoFile.filename).toLowerCase()}`;
    fs.writeFileSync(path.join(CATALOG_UPLOAD_DIR, pname), photoFile.data);
    photoUrl = `/catalog-media/${pname}`;
  } else if (f('photoUrl')) {
    photoUrl = f('photoUrl', 400);
  }

  let audioUrl = existing ? (existing.audioUrl || '') : '';
  if (f('clearAudio') === 'yes') audioUrl = '';
  else if (f('audioUrl')) audioUrl = f('audioUrl', 500);
  const audioFile = files.find(x => x.field === 'audio');
  if (audioFile) {
    if (!isAudio(audioFile)) return json(res, 400, { error: 'File audio harus MP3, WAV, FLAC, M4A, AAC, OGG, atau AIFF.' });
    const aname = `artist_audio_${id}_${Date.now()}${path.extname(audioFile.filename).toLowerCase()}`;
    fs.writeFileSync(path.join(CATALOG_UPLOAD_DIR, aname), audioFile.data);
    audioUrl = `/catalog-media/${aname}`;
  }

  const tracksRaw = f('tracks', 1200);
  const tracks = tracksRaw
    ? tracksRaw.split(/\r?\n|,/).map(s => s.trim()).filter(Boolean).slice(0, 12)
    : (existing ? existing.tracks : []);

  const item = {
    id,
    name: f('name', 140),
    division: normalizeDivision(f('division')),
    role: f('role', 140) || 'Recording Artist',
    photo: photoUrl,
    ig: f('ig', 120),
    spotify: f('spotify', 400),
    audioUrl,
    bio: f('bio', 2500),
    tracks,
  };

  const idx = site.artists.findIndex(x => x.id === id);
  if (idx >= 0) site.artists[idx] = item;
  else site.artists.push(item);

  db.write('site', site);
  json(res, 200, { ok: true, site });
});

// Admin CMS: Manage Music Videos Gallery List
api['POST /api/admin/site/videos'] = requireAdmin(async (req, res) => {
  const { action, id, title, artist, youtubeUrl } = await readJson(req);
  const site = db.readSite();
  if (!Array.isArray(site.musicVideos)) site.musicVideos = [];
  if (action === 'delete') {
    site.musicVideos = site.musicVideos.filter(v => v.id !== id);
  } else {
    if (!title || !youtubeUrl) return json(res, 400, { error: 'Judul video dan link YouTube wajib diisi.' });
    const vid = id || ('mv_' + newId());
    const item = { id: vid, title: clean(title, 200), artist: clean(artist, 140) || 'Two-Twenty Volt Records', youtubeUrl: clean(youtubeUrl, 400) };
    const idx = site.musicVideos.findIndex(v => v.id === vid);
    if (idx >= 0) site.musicVideos[idx] = item;
    else site.musicVideos.push(item);
  }
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

api['POST /api/admin/site/artist/delete'] = requireAdmin(async (req, res) => {
  const { id } = await readJson(req);
  const site = db.readSite();
  site.artists = site.artists.filter(x => x.id !== id);
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

// Admin CMS: Manage Music Videos Gallery List
api['POST /api/admin/site/videos'] = requireAdmin(async (req, res) => {
  const { action, id, title, artist, youtubeUrl } = await readJson(req);
  const site = db.readSite();
  if (!Array.isArray(site.musicVideos)) site.musicVideos = [];
  if (action === 'delete') {
    site.musicVideos = site.musicVideos.filter(v => v.id !== id);
  } else {
    if (!title || !youtubeUrl) return json(res, 400, { error: 'Judul video dan link YouTube wajib diisi.' });
    const vid = id || ('mv_' + newId());
    const item = { id: vid, title: clean(title, 200), artist: clean(artist, 140) || 'Two-Twenty Volt Records', youtubeUrl: clean(youtubeUrl, 400) };
    const idx = site.musicVideos.findIndex(v => v.id === vid);
    if (idx >= 0) site.musicVideos[idx] = item;
    else site.musicVideos.push(item);
  }
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

// Admin CMS: Update About Tab & Label Contact Info
api['POST /api/admin/site/about'] = requireAdmin(async (req, res) => {
  const body = await readJson(req);
  const site = db.readSite();
  const stats = Array.isArray(body.stats)
    ? body.stats.slice(0, 4).map(s => ({ num: clean(s && s.num, 30), label: clean(s && s.label, 80) }))
    : site.about.stats;
  site.about = {
    eyebrow: clean(body.eyebrow, 120) || 'MANIFESTO // LABEL PROFILE',
    title: clean(body.title, 160) || 'ABOUT TWO-TWENTY VOLT RECORDS',
    lead: clean(body.lead, 1200),
    para1: clean(body.para1, 2000),
    para2: clean(body.para2, 2000),
    stats,
    hqTitle: clean(body.hqTitle, 140) || 'HEADQUARTERS & BUSINESS INQUIRIES',
    hqDesc: clean(body.hqDesc, 400),
    hqContact: clean(body.hqContact, 240),
    instagram: clean(body.instagram, 400) || 'https://instagram.com',
    youtube: clean(body.youtube, 400) || 'https://youtube.com',
    spotify: clean(body.spotify, 400) || 'https://open.spotify.com',
    tiktok: clean(body.tiktok, 400) || 'https://tiktok.com',
  };
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

// Admin CMS: Manage Music Videos Gallery List
api['POST /api/admin/site/videos'] = requireAdmin(async (req, res) => {
  const { action, id, title, artist, youtubeUrl } = await readJson(req);
  const site = db.readSite();
  if (!Array.isArray(site.musicVideos)) site.musicVideos = [];
  if (action === 'delete') {
    site.musicVideos = site.musicVideos.filter(v => v.id !== id);
  } else {
    if (!title || !youtubeUrl) return json(res, 400, { error: 'Judul video dan link YouTube wajib diisi.' });
    const vid = id || ('mv_' + newId());
    const item = { id: vid, title: clean(title, 200), artist: clean(artist, 140) || 'Two-Twenty Volt Records', youtubeUrl: clean(youtubeUrl, 400) };
    const idx = site.musicVideos.findIndex(v => v.id === vid);
    if (idx >= 0) site.musicVideos[idx] = item;
    else site.musicVideos.push(item);
  }
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

// Admin CMS: Update Home Hero Photo, Music Video Spotlight, Rotating Spotlight + PNG, & Contact
api['POST /api/admin/site/appearance'] = requireAdmin(async (req, res) => {
  const buf = await readBody(req, MAX_CMS_BYTES);
  const { fields, files } = parseMultipart(buf, req.headers['content-type']);
  const f = (k, max = 2000) => clean(fields[k], max);
  const site = db.readSite();

  if (!site.hero) site.hero = { image: '/assets/img/hero.jpg' };
  const heroFile = files.find(x => x.field === 'heroImage');
  if (heroFile) {
    if (!isImage(heroFile)) return json(res, 400, { error: 'Hero photo must be JPG, PNG, or WEBP.' });
    const hname = `hero_${Date.now()}${path.extname(heroFile.filename).toLowerCase()}`;
    fs.writeFileSync(path.join(CATALOG_UPLOAD_DIR, hname), heroFile.data);
    supaUploadMedia(hname, heroFile.data);
    site.hero.image = `/catalog-media/${hname}`;
  }
  const slideList = f('heroSlides', 4000).split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  let sIdx = 0;
  for (const sf of files.filter(x => x.field === 'heroSlideFiles')) {
    if (!isImage(sf)) return json(res, 400, { error: 'Slideshow photo must be JPG, PNG, or WEBP.' });
    const sname = `hero_slide_${Date.now()}_${sIdx++}${path.extname(sf.filename).toLowerCase()}`;
    fs.writeFileSync(path.join(CATALOG_UPLOAD_DIR, sname), sf.data);
    supaUploadMedia(sname, sf.data);
    slideList.push(`/catalog-media/${sname}`);
  }
  if (slideList.length > 0) {
    site.hero.images = slideList;
    if (!heroFile) site.hero.image = slideList[0];
  }

  if (!site.musicVideo) site.musicVideo = {};
  site.musicVideo = {
    enabled: f('mvEnabled', 10) === 'yes',
    eyebrow: f('mvEyebrow', 120) || 'OFFICIAL MUSIC VIDEO // SPOTLIGHT',
    title: f('mvTitle', 200) || 'OVERLOAD (OFFICIAL VIDEO)',
    artist: f('mvArtist', 140) || 'KAZE',
    youtubeUrl: f('mvYoutubeUrl', 400),
  };

  if (!site.ticker) site.ticker = { pngUrl: '', items: [] };
  let pngUrl = site.ticker.pngUrl || '';
  if (f('clearTickerPng', 10) === 'yes') pngUrl = '';
  const pngFile = files.find(x => x.field === 'tickerPng');
  if (pngFile) {
    if (!isImage(pngFile)) return json(res, 400, { error: 'Spotlight image must be PNG, JPG, or WEBP.' });
    const pname = `spotlight_${Date.now()}${path.extname(pngFile.filename).toLowerCase()}`;
    fs.writeFileSync(path.join(CATALOG_UPLOAD_DIR, pname), pngFile.data);
    pngUrl = `/catalog-media/${pname}`;
  }
  const itemsRaw = f('tickerItems', 4000);
  const items = itemsRaw ? itemsRaw.split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 12) : [];
  let slides = [];
  try {
    const parsedSlides = JSON.parse(f('tickerSlidesJson', 12000) || '[]');
    if (Array.isArray(parsedSlides)) {
      slides = parsedSlides.slice(0, 12).map((s, idx) => {
        let sPng = clean(s && s.pngUrl, 400);
        const upFile = files.find(x => x.field === `slidePng_${idx}`);
        if (upFile && isImage(upFile)) {
          const fn = `slide_${Date.now()}_${idx}${path.extname(upFile.filename).toLowerCase()}`;
          fs.writeFileSync(path.join(CATALOG_UPLOAD_DIR, fn), upFile.data);
          sPng = `/catalog-media/${fn}`;
        }
        return { text: clean(s && s.text, 300), pngUrl: sPng };
      }).filter(s => s.text || s.pngUrl);
    }
  } catch {}
  site.ticker = { pngUrl, items: slides.length ? slides.map(s => s.text) : items, slides };

  try {
    const parsedVids = JSON.parse(f('musicVideosJson', 16000) || 'null');
    if (Array.isArray(parsedVids)) {
      site.musicVideos = parsedVids.slice(0, 24).map((v, i) => ({
        id: clean(v && v.id, 60) || ('mv_' + newId() + i),
        title: clean(v && v.title, 200),
        artist: clean(v && v.artist, 140) || 'Two-Twenty Volt Records',
        youtubeUrl: clean(v && v.youtubeUrl, 400),
      })).filter(v => v.title && v.youtubeUrl);
    }
  } catch {}

  site.contact = {
    email: f('contactEmail', 160) || '220voltrecords@gmail.com',
    subtitle: f('contactSubtitle', 400) || 'For A&R, Booking, Brand Partnerships, Sync Licensing & Press Inquiries',
  };

  db.write('site', site);
  json(res, 200, { ok: true, site });
});

// Admin CMS: Manage Music Videos Gallery List
api['POST /api/admin/site/videos'] = requireAdmin(async (req, res) => {
  const { action, id, title, artist, youtubeUrl } = await readJson(req);
  const site = db.readSite();
  if (!Array.isArray(site.musicVideos)) site.musicVideos = [];
  if (action === 'delete') {
    site.musicVideos = site.musicVideos.filter(v => v.id !== id);
  } else {
    if (!title || !youtubeUrl) return json(res, 400, { error: 'Judul video dan link YouTube wajib diisi.' });
    const vid = id || ('mv_' + newId());
    const item = { id: vid, title: clean(title, 200), artist: clean(artist, 140) || 'Two-Twenty Volt Records', youtubeUrl: clean(youtubeUrl, 400) };
    const idx = site.musicVideos.findIndex(v => v.id === vid);
    if (idx >= 0) site.musicVideos[idx] = item;
    else site.musicVideos.push(item);
  }
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

const SPA_ROUTES = new Set(['/', '/demo', '/releases', '/artists', '/about', '/contact', '/catalog', '/releaseform', '/release-form', '/artist', '/artist/release', '/login', '/admin']);

const handleRequest = async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);

    if (pathname.startsWith('/api/')) {
      if (req.method !== 'GET' && !sameOrigin(req)) return json(res, 403, { error: 'Bad origin' });
      const h = api[`${req.method} ${pathname}`];
      if (!h) return json(res, 404, { error: 'Endpoint tidak ditemukan' });
      const user = getUser(req);
      return await h(req, res, user);
    }

    if (pathname.startsWith('/catalog-media/')) {
      const rel = pathname.slice(15);
      const p = safeJoin(CATALOG_UPLOAD_DIR, rel);
      if (!p) return notFound(res);
      return serveFile(req, res, p, { 'Cache-Control': 'public, max-age=86400' });
    }

    if (pathname.startsWith('/files/')) {
      const user = getUser(req);
      const rel = pathname.slice(7);
      const p = safeJoin(UPLOAD_DIR, rel);
      if (!p || !user) return notFound(res);
      if (user.role !== 'admin') {
        const own = db.read('releases', []).some(r => r.userId === user.id && (r.cover === rel || (r.tracks || []).some(t => t.file === rel)));
        if (!own) return notFound(res);
      }
      const dl = url.searchParams.get('download');
      return serveFile(req, res, p, dl ? { 'Content-Disposition': `attachment; filename="${safeName(path.basename(p))}"` } : {});
    }

    if (pathname === '/artist-hub') {
      const user = getUser(req);
      if (!user) return redirect(res, '/?login=1');
      return serveFile(req, res, path.join(ROOT, 'views', 'artist-hub.html'), { 'Cache-Control': 'no-store' });
    }

    if (pathname === '/admin') {
      const user = getUser(req);
      if (!user) return redirect(res, '/?login=admin');
      if (user.role !== 'admin') return redirect(res, '/');
      return serveFile(req, res, path.join(PUBLIC_DIR, 'index.html'), { 'Cache-Control': 'no-store' });
    }

    if (SPA_ROUTES.has(pathname)) {
      return serveFile(req, res, path.join(PUBLIC_DIR, 'index.html'), { 'Cache-Control': 'no-cache' });
    }

    const p = safeJoin(PUBLIC_DIR, pathname);
    if (!p) return notFound(res);
    if (SUPA_ON && pathname.startsWith('/catalog-media/') && !fs.existsSync(p)) {
      const fname = pathname.slice('/catalog-media/'.length);
      return redirect(res, `${SUPA_URL}/storage/v1/object/public/media/${encodeURIComponent(fname)}`);
    }
    return serveFile(req, res, p, { 'Cache-Control': 'public, max-age=3600' });
  } catch (err) {
    console.error(err);
    if (!res.headersSent) json(res, err.status || 500, { error: err.status ? err.message : 'Terjadi kesalahan pada server.' });
  }
};

const bootReady = supaSyncOnBoot().finally(() => seedInitialData());

if (process.env.VERCEL) {
  module.exports = async (req, res) => {
    await bootReady;
    await handleRequest(req, res);
    await flushSupaWrites();
  };
} else {
  const server = http.createServer(handleRequest);
  bootReady.finally(() => {
    server.listen(PORT, () => {
      console.log(`\n  ==============================================================`);
      console.log(`  TWO-TWENTY VOLT RECORDS LIVE  ->  http://localhost:${PORT}`);
      console.log(`  Label Admin Console           ->  http://localhost:${PORT}/admin`);
      console.log(`  ==============================================================\n`);
    });
  });
}
