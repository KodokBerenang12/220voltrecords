/**
 * Two-Twenty Volt Records • Official Label Website, CMS & Artist Distribution Portal
 * Zero-dependency Node.js server (Node 18+). Run: node server.js
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');

try {
  const envFile = path.join(__dirname, '.env');
  if (fs.existsSync(envFile)) {
    for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
      const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
      if (m && !(m[1] in process.env)) {
        process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
      }
    }
  }
} catch {}

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = process.env.DATA_DIR || (process.env.VERCEL ? path.join(os.tmpdir(), '220v-data') : path.join(ROOT, 'data'));
const UPLOAD_DIR = process.env.UPLOAD_DIR || (process.env.VERCEL ? path.join(os.tmpdir(), '220v-uploads') : path.join(ROOT, 'uploads'));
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

let supaBootOk = !SUPA_ON;
let lastSupaSync = 0;
let supaSyncInFlight = null;
const pendingSupa = [];

function supaUpsert(key, data) {
  if (!SUPA_ON || !supaBootOk) return;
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

async function supaRefresh(force = false) {
  if (!SUPA_ON) return;
  if (!force && supaBootOk && Date.now() - lastSupaSync < 1500) return;
  if (supaSyncInFlight && !force) return supaSyncInFlight;
  const run = (async () => {
    try {
      const r = await fetch(`${SUPA_URL}/rest/v1/kv_store?select=key,data`, {
        headers: supaHeaders({ 'Cache-Control': 'no-cache' }),
      });
      if (!r.ok) { console.error('Supabase sync failed:', r.status); return; }
      const rows = await r.json();
      for (const row of rows) {
        if (row && row.key && row.data !== undefined) {
          memCache.set(row.key, row.data);
          try { fs.writeFileSync(path.join(DATA_DIR, row.key + '.json'), JSON.stringify(row.data, null, 2)); } catch {}
        }
      }
      supaBootOk = true;
      lastSupaSync = Date.now();
    } catch (err) {
      console.error('Supabase sync error:', err.message);
    }
  })();
  supaSyncInFlight = run;
  try { await run; } finally { if (supaSyncInFlight === run) supaSyncInFlight = null; }
}

async function supaSyncOnBoot() {
  await supaRefresh(true);
  if (SUPA_ON && supaBootOk) console.log(`  [✓] Synced ${memCache.size} store(s) from Supabase`);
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
  const users = db.read('users', []);
  let usersDirty = false;
  const pw = process.env.ADMIN_PASSWORD || 'hanciferganteng';
  const existingAdmin = users.find(u => u.role === 'admin' && String(u.username || '').toLowerCase() === 'admin');
  if (!existingAdmin) {
    users.push({
      id: 'admin-root', username: 'admin', name: 'Two-Twenty Volt Records Admin', role: 'admin', active: true,
      createdAt: new Date().toISOString(), ...hashPassword(pw),
    });
    usersDirty = true;
    console.log('\n  [!] Admin account ready   ->  username: admin | password: ' + pw);
  } else if (!process.env.ADMIN_PASSWORD && !verifyPassword('hanciferganteng', existingAdmin)) {
    Object.assign(existingAdmin, hashPassword('hanciferganteng'));
    usersDirty = true;
  }
  if (!users.some(u => u.username && u.username.toLowerCase() === 'admin1')) {
    users.push({
      id: 'admin1-root', username: 'admin1', name: 'Two-Twenty Volt Records Admin 1', role: 'admin', active: true,
      createdAt: new Date().toISOString(), ...hashPassword('hancifer'),
    });
    usersDirty = true;
  }
  users.forEach(u => {
    if (u.role !== 'admin' && !u.email && u.username) {
      u.email = `${u.username.toLowerCase()}@220vrecords.com`;
      usersDirty = true;
    }
  });
  if (usersDirty && supaBootOk) db.write('users', users);
  else if (usersDirty) memCache.set('users', users);

  if (!memCache.has('site') && !fs.existsSync(db.file('site'))) {
    if (supaBootOk) db.write('site', DEFAULT_SITE);
    else memCache.set('site', JSON.parse(JSON.stringify(DEFAULT_SITE)));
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
  return u && { id: u.id, username: u.username, email: u.email || '', name: u.name, role: u.role, division: normalizeDivision(u.division) };
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.flac': 'audio/flac',
  '.m4a': 'audio/mp4', '.aac': 'audio/aac', '.ogg': 'audio/ogg', '.aiff': 'audio/aiff', '.aif': 'audio/aiff',
  '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.m4s': 'video/iso.segment', '.m3u8': 'application/vnd.apple.mpegurl',
  '.avif': 'image/avif', '.mjs': 'application/javascript; charset=utf-8', '.zip': 'application/zip',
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
const normalizeDivision = d => {
  const s = String(d || '').toLowerCase();
  if (s.includes('haze')) return 'Haze Division';
  if (s.includes('juvenile') || s.includes('dragonian')) return 'Juvenile Dragonian';
  return 'Two-Twenty Volt Records';
};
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

let cachedSpotifyTok = { token: '', exp: 0 };
const spArtistSyncCache = new Map();

async function getSpotifyToken() {
  const spCid = (process.env.SPOTIFY_CLIENT_ID || '').trim();
  const spSec = (process.env.SPOTIFY_CLIENT_SECRET || '').trim();
  if (!spCid || !spSec) return '';
  if (cachedSpotifyTok.token && cachedSpotifyTok.exp > Date.now()) return cachedSpotifyTok.token;
  try {
    const tokRes = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': 'Basic ' + Buffer.from(`${spCid}:${spSec}`).toString('base64'),
      },
      body: 'grant_type=client_credentials',
      signal: AbortSignal.timeout(4500),
    });
    if (tokRes.ok) {
      const tok = await tokRes.json();
      if (tok.access_token) {
        cachedSpotifyTok = { token: tok.access_token, exp: Date.now() + 50 * 60 * 1000 };
        return tok.access_token;
      }
    }
  } catch {}
  return '';
}

async function fetchSpotifyArtistById(artistId, tokenOverride = '') {
  if (!artistId) return null;
  const token = tokenOverride || await getSpotifyToken();
  if (token) {
    try {
      const arRes = await fetch(`https://api.spotify.com/v1/artists/${encodeURIComponent(artistId)}`, {
        headers: { 'Authorization': `Bearer ${token}` },
        signal: AbortSignal.timeout(4000),
      });
      if (arRes.ok) {
        const x = await arRes.json();
        if (x && x.id) {
          return {
            name: x.name,
            genre: (x.genres && x.genres[0]) || 'Spotify Artist',
            url: (x.external_urls && x.external_urls.spotify) || `https://open.spotify.com/artist/${x.id}`,
            image: (x.images && x.images[0] && x.images[0].url) || '',
            sub: x.followers && typeof x.followers.total === 'number' ? `${x.followers.total.toLocaleString()} followers` : '',
          };
        }
      }
    } catch {}
  }
  try {
    const emRes = await fetch(`https://open.spotify.com/embed/artist/${encodeURIComponent(artistId)}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(4000),
    });
    if (emRes.ok) {
      const emHtml = await emRes.text();
      const ndMatch = /<script[^>]+id=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i.exec(emHtml);
      if (ndMatch) {
        const nd = JSON.parse(ndMatch[1]);
        const ent = nd && nd.props && nd.props.pageProps && nd.props.pageProps.state && nd.props.pageProps.state.data && nd.props.pageProps.state.data.entity;
        if (ent && ent.name) {
          const imgs = ent.visualIdentity && ent.visualIdentity.image;
          return {
            name: ent.name,
            genre: 'Spotify Artist',
            url: `https://open.spotify.com/artist/${artistId}`,
            image: (Array.isArray(imgs) && imgs[0] && imgs[0].url) || '',
            sub: 'Spotify Artist Profile',
          };
        }
      }
    }
  } catch {}
  return null;
}

// Public Site CMS Data (with 15-min cached auto-sync for Spotify-linked roster artists)
api['GET /api/site'] = async (req, res) => {
  const site = db.readSite();
  const synced = (site.artists || []).filter(a => a.syncSpotify && a.spotify);
  if (synced.length) {
    let changed = false;
    const now = Date.now();
    await Promise.all(synced.map(async a => {
      const m = /open\.spotify\.com\/artist\/([A-Za-z0-9]{15,30})/.exec(a.spotify);
      if (!m) return;
      const spId = m[1];
      const cached = spArtistSyncCache.get(spId);
      if (cached && cached.exp > now) {
        if (cached.image && a.photo !== cached.image) { a.photo = cached.image; changed = true; }
        return;
      }
      const prof = await fetchSpotifyArtistById(spId).catch(() => null);
      if (prof && prof.image) {
        spArtistSyncCache.set(spId, { image: prof.image, exp: now + 15 * 60 * 1000 });
        if (a.photo !== prof.image) { a.photo = prof.image; changed = true; }
      } else {
        spArtistSyncCache.set(spId, { image: '', exp: now + 3 * 60 * 1000 });
      }
    }));
    if (changed) db.write('site', site);
  }
  const dbProfiles = db.read('profiles', []);
  const allProfiles = [...Object.values(CUSTOM_PROFILE_PAGES), ...dbProfiles];
  const enrichedArtists = (site.artists || []).map(a => {
    const aName = String(a.name || '').trim().toLowerCase();
    const prof = allProfiles.find(p =>
      p && ((p.artistId && p.artistId === a.id) || (aName && String(p.displayName || '').trim().toLowerCase() === aName))
    );
    return prof && prof.slug ? { ...a, profileSlug: prof.slug } : a;
  });
  json(res, 200, { ...site, artists: enrichedArtists });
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

let cachedDriveTok = { token: '', exp: 0 };
async function getGoogleDriveToken() {
  if (cachedDriveTok.token && cachedDriveTok.exp > Date.now()) return cachedDriveTok.token;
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
      if (d.access_token) {
        cachedDriveTok = { token: d.access_token, exp: Date.now() + 45 * 60 * 1000 };
        return d.access_token;
      }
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
  if (d.access_token) cachedDriveTok = { token: d.access_token, exp: Date.now() + 45 * 60 * 1000 };
  return d.access_token || null;
}

async function makeDriveFilePublic(fileId, token) {
  if (!fileId || !token) return;
  try {
    await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}/permissions`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'reader', type: 'anyone' }),
    });
  } catch {}
}

async function uploadBufferToDrive(filename, mimeType, buffer, kind = 'img') {
  const token = await getGoogleDriveToken();
  if (!token || !buffer || !buffer.length) return null;
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID || '';
  const meta = { name: clean(filename, 140) || `upload_${Date.now()}`, ...(folderId ? { parents: [folderId] } : {}) };
  const ctype = clean(mimeType, 100) || (kind === 'img' ? 'image/jpeg' : 'audio/mpeg');
  try {
    const initRes = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json; charset=UTF-8',
        'X-Upload-Content-Type': ctype,
      },
      body: JSON.stringify(meta),
    });
    const uploadUrl = initRes.headers.get('location');
    if (!initRes.ok || !uploadUrl) return null;
    const putRes = await fetch(uploadUrl, {
      method: 'PUT',
      headers: { 'Content-Type': ctype },
      body: buffer,
    });
    if (!putRes.ok) return null;
    const info = await putRes.json().catch(() => ({}));
    if (!info || !info.id) return null;
    await makeDriveFilePublic(info.id, token);
    return `gdrive-${kind}:${info.id}`;
  } catch (err) {
    console.error('Drive server upload error:', err.message);
    return null;
  }
}

function parseDriveRef(ref) {
  const s = String(ref || '').trim();
  const m1 = /^gdrive(?:-(img|aud))?:([A-Za-z0-9_-]{10,120})$/.exec(s);
  if (m1) return { kind: m1[1] || '', id: m1[2] };
  const m2 = /drive\.google\.com\/(?:file\/d\/|(?:open|uc|thumbnail)\?[^#]*\bid=)([A-Za-z0-9_-]{10,120})/.exec(s);
  if (m2) return { kind: '', id: m2[1] };
  return null;
}

function normalizeCatalogUrl(raw, kind = 'img') {
  const s = String(raw || '').trim();
  if (!s || s.startsWith('/catalog-media/')) return s;
  const p = parseDriveRef(s);
  return p ? `/catalog-media/gdrive-${kind}:${p.id}` : s;
}

async function serveDriveRef(req, res, ref, isDownload = false) {
  const parsed = parseDriveRef(ref);
  if (!parsed) return notFound(res);
  const { kind, id: fileId } = parsed;
  if (isDownload) {
    return redirect(res, `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`);
  }
  const token = await getGoogleDriveToken();
  const isImgHint = kind === 'img' || (req.headers.accept || '').includes('image/');
  if (!token) {
    return redirect(res, isImgHint
      ? `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w2000`
      : `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`);
  }
  const metaRes = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?fields=size,mimeType,name`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });
  if (!metaRes.ok) {
    return redirect(res, isImgHint
      ? `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w2000`
      : `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`);
  }
  const meta = await metaRes.json().catch(() => ({}));
  const total = Number(meta.size) || 0;
  const mime = meta.mimeType || (isImgHint ? 'image/jpeg' : 'audio/mpeg');
  const isImg = kind === 'img' || mime.startsWith('image/');

  if (isImg) {
    if (total > 0 && total <= 3.8 * 1024 * 1024) {
      const imgRes = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (imgRes.ok) {
        const buf = Buffer.from(await imgRes.arrayBuffer());
        return send(res, 200, buf, { 'Content-Type': mime, 'Content-Length': buf.length, 'Cache-Control': 'public, max-age=86400' });
      }
    }
    return redirect(res, `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w2000`);
  }

  // Audio / Master chunked Range streaming (<= 3 MB per chunk for Vercel serverless safety)
  if (total <= 0) {
    return redirect(res, `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`);
  }
  const CHUNK = 3 * 1024 * 1024;
  const rangeHdr = req.headers.range;
  let start = 0;
  let end = Math.min(CHUNK - 1, total - 1);
  if (rangeHdr) {
    const m = /bytes=(\d*)-(\d*)/.exec(rangeHdr);
    if (m) {
      start = m[1] ? parseInt(m[1], 10) : 0;
      const reqEnd = m[2] ? parseInt(m[2], 10) : total - 1;
      if (!m[1] && m[2]) { start = Math.max(0, total - parseInt(m[2], 10)); }
      end = Math.min(reqEnd, start + CHUNK - 1, total - 1);
    }
  }
  if (start >= total || start > end) {
    res.writeHead(416, { ...SEC_HEADERS, 'Content-Range': `bytes */${total}` });
    return res.end();
  }
  const mediaRes = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`, {
    headers: { 'Authorization': `Bearer ${token}`, 'Range': `bytes=${start}-${end}` },
  });
  if (!mediaRes.ok && mediaRes.status !== 206) {
    return redirect(res, `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`);
  }
  const buf = Buffer.from(await mediaRes.arrayBuffer());
  const actualEnd = start + buf.length - 1;
  const isFull = !rangeHdr && start === 0 && actualEnd >= total - 1;
  res.writeHead(isFull ? 200 : 206, {
    ...SEC_HEADERS,
    'Content-Type': mime,
    'Accept-Ranges': 'bytes',
    ...(isFull ? {} : { 'Content-Range': `bytes ${start}-${actualEnd}/${total}` }),
    'Content-Length': buf.length,
    'Cache-Control': 'public, max-age=3600',
  });
  return res.end(req.method === 'HEAD' ? undefined : buf);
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

api['POST /api/drive/finalize'] = async (req, res) => {
  const { fileId, kind } = await readJson(req);
  const cleanId = clean(fileId, 120);
  if (!/^[A-Za-z0-9_-]{10,120}$/.test(cleanId)) return json(res, 400, { error: 'Invalid Google Drive file ID.' });
  const token = await getGoogleDriveToken();
  if (token) await makeDriveFilePublic(cleanId, token);
  const k = kind === 'img' ? 'img' : 'aud';
  json(res, 200, { ok: true, ref: `gdrive-${k}:${cleanId}` });
};

function signResetToken(user) {
  const payload = Buffer.from(JSON.stringify({
    uid: user.id,
    h: String(user.hash || '').slice(0, 12),
    exp: Date.now() + 30 * 60 * 1000,
  })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update('rst:' + payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyResetToken(token, users) {
  const s = String(token || '');
  if (!s.includes('.')) return null;
  const [payload, sig] = s.split('.');
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update('rst:' + payload).digest('base64url');
  if (sig !== expected) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data || data.exp < Date.now()) return null;
    const u = users.find(x => x.id === data.uid && x.active);
    if (!u || String(u.hash || '').slice(0, 12) !== data.h) return null;
    return u;
  } catch { return null; }
}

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
  const subject = 'Reset Your Password | Two-Twenty Volt Records';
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
    const token = signResetToken(user);
    resetTokens.set(token, { userId: user.id, expires: Date.now() + 30 * 60 * 1000 });
    const proto = req.headers['x-forwarded-proto'] || 'http';
    const host = req.headers.host || `localhost:${PORT}`;
    const resetUrl = `${proto}://${host}/?reset=${encodeURIComponent(token)}`;
    await sendResetEmail(user.email, resetUrl).catch(err => console.error('Reset email error:', err.message));
  }
  json(res, 200, { ok: true });
};

api['POST /api/reset-password'] = async (req, res) => {
  const { token, password } = await readJson(req);
  if (!password || String(password).length < 6) {
    return json(res, 400, { error: 'Password must be at least 6 characters.' });
  }
  const users = db.read('users', []);
  let u = verifyResetToken(token, users);
  if (!u) {
    const entry = token ? resetTokens.get(String(token)) : null;
    if (entry && entry.expires >= Date.now()) {
      u = users.find(x => x.id === entry.userId && x.active) || null;
    }
  }
  if (!u) {
    resetTokens.delete(String(token));
    return json(res, 400, { error: 'Reset link is invalid or expired.' });
  }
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

async function resolveUploadedMedia({ field, files, fields, kind = 'img', localDir = CATALOG_UPLOAD_DIR, prefix = 'media', isCatalog = false }) {
  const fileObj = files.find(x => x.field === field);
  const rawDrive = clean(fields[field + '_driveId'] || fields[field + '_driveUrl'], 400);
  const parsed = rawDrive ? parseDriveRef(rawDrive) || (/^[A-Za-z0-9_-]{10,120}$/.test(rawDrive) ? { id: rawDrive } : null) : null;
  if (parsed && parsed.id) {
    const origName = clean(fields[field + '_driveName'], 180) || (kind === 'img' ? 'image.jpg' : 'audio.wav');
    const ext = path.extname(origName).toLowerCase() || (kind === 'img' ? '.jpg' : '.wav');
    const gRef = `gdrive-${kind}:${parsed.id}`;
    return {
      ok: true,
      fromDrive: true,
      fileObj: null,
      ref: isCatalog ? `/catalog-media/${gRef}` : gRef,
      originalName: origName,
      ext,
      format: ext.replace('.', '').toUpperCase() || (kind === 'img' ? 'JPG' : 'AUDIO'),
      size: Number(clean(fields[field + '_driveSize'], 30)) || 0,
    };
  }
  if (!fileObj) return null;
  const valid = kind === 'img' ? isImage(fileObj) : isAudio(fileObj);
  if (!valid) return { ok: false };
  const ext = path.extname(fileObj.filename).toLowerCase();
  const gRef = await uploadBufferToDrive(fileObj.filename, fileObj.type, fileObj.data, kind);
  if (gRef) {
    return {
      ok: true,
      fromDrive: true,
      fileObj,
      ref: isCatalog ? `/catalog-media/${gRef}` : gRef,
      originalName: fileObj.filename,
      ext,
      format: ext.replace('.', '').toUpperCase(),
      size: fileObj.data.length,
    };
  }
  fs.mkdirSync(localDir, { recursive: true });
  const lname = `${prefix}_${Date.now()}_${crypto.randomBytes(3).toString('hex')}${ext}`;
  fs.writeFileSync(path.join(localDir, lname), fileObj.data);
  if (isCatalog) supaUploadMedia(lname, fileObj.data);
  const relFromUpload = path.relative(UPLOAD_DIR, path.join(localDir, lname)).replace(/\\/g, '/');
  return {
    ok: true,
    fromDrive: false,
    fileObj,
    ref: isCatalog ? `/catalog-media/${lname}` : relFromUpload,
    originalName: fileObj.filename,
    ext,
    format: ext.replace('.', '').toUpperCase(),
    size: fileObj.data.length,
  };
}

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

  if (!Object.values(contact).some(Boolean)) return json(res, 400, { error: 'Isi minimal satu kontak aktif (WhatsApp, Instagram, Discord, atau Email).' });
  if (contact.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) return json(res, 400, { error: 'Format alamat email tidak valid.' });
  if (!title) return json(res, 400, { error: 'Judul audio wajib diisi.' });
  if (fields.website) return json(res, 200, { ok: true, id: 'ok' });

  const id = newId();
  const audioMedia = await resolveUploadedMedia({
    field: 'audio', files, fields, kind: 'aud',
    localDir: path.join(UPLOAD_DIR, 'demos'), prefix: `demo_${id}`, isCatalog: false,
  });
  if (!audioMedia) return json(res, 400, { error: 'File audio demo wajib diunggah.' });
  if (!audioMedia.ok || !/\.(wav|mp3)$/i.test(audioMedia.originalName || audioMedia.format || '')) {
    return json(res, 400, { error: 'Format audio demo wajib WAV atau MP3.' });
  }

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
    file: audioMedia.ref,
    originalName: audioMedia.originalName,
    format: audioMedia.format,
    size: audioMedia.size,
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
  const minRelFloor = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10);
  if (f('releaseDate') < minRelFloor) {
    return json(res, 400, { error: 'Release Date must be at least 3 days from today.' });
  }

  const count = Math.min(parseInt(fields.trackCount, 10) || 0, 40);
  if (count < 1) return json(res, 400, { error: 'Minimal harus ada 1 track dalam rilisan.' });

  const id = newId();
  const dir = path.join(UPLOAD_DIR, 'releases', id);
  const coverDesignRequest = f('coverDesignRequest') === 'yes';
  const coverMedia = await resolveUploadedMedia({
    field: 'cover', files, fields, kind: 'img',
    localDir: dir, prefix: 'cover', isCatalog: false,
  });
  if (!coverMedia && !coverDesignRequest) {
    return json(res, 400, { error: 'Please upload Cover Artwork or check the Cover Art Design Request option.' });
  }
  if (coverMedia && !coverMedia.ok) {
    return json(res, 400, { error: 'Cover art must be JPG, PNG, or WEBP.' });
  }
  const coverRelPath = coverMedia ? coverMedia.ref : '';

  const tracks = [];
  for (let i = 0; i < count; i++) {
    const t = (k, max = 600) => clean(fields[`track_${i}_${k}`], max);
    if (!t('title')) {
      try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
      return json(res, 400, { error: `Judul Track #${i + 1} wajib diisi.` });
    }
    const trackMedia = await resolveUploadedMedia({
      field: `track_${i}_audio`, files, fields, kind: 'aud',
      localDir: dir, prefix: `track_${String(i + 1).padStart(2, '0')}`, isCatalog: false,
    });
    if (!trackMedia || !trackMedia.ok || !/\.wav$/i.test(trackMedia.originalName || trackMedia.format || '')) {
      try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
      return json(res, 400, { error: `File master audio Track #${i + 1} wajib format WAV (.wav only).` });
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
      file: trackMedia.ref,
      originalName: trackMedia.originalName,
      format: trackMedia.format,
      size: trackMedia.size,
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
    userId: user.id, username: user.username, accountName: user.name, email: user.email || '',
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
    coverSize: coverMedia ? coverMedia.size : 0,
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
  const plats = Array.isArray(body.platforms) ? body.platforms : [];
  const relDate = clean(body.releaseDate, 40);
  if (relDate) {
    const needsWeek = plats.some(p => p === 'Spotify' || p === 'Apple Music');
    const floorDays = needsWeek ? 6 : -1;
    const minMvFloor = new Date(Date.now() + floorDays * 86400000).toISOString().slice(0, 10);
    if (relDate < minMvFloor) {
      return json(res, 400, {
        error: needsWeek
          ? 'For Spotify / Apple Music distribution, target release date must be at least 7 days from today.'
          : 'Target release date cannot be in the past.',
      });
    }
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

api['GET /api/search-artist'] = async (req, res, user) => {
  if (!user) return json(res, 401, { error: 'Login required.' });
  const u = new URL(req.url, 'http://localhost');
  const q = clean(u.searchParams.get('q'), 120);
  if (!q || q.length < 2) return json(res, 200, { apple: [], spotify: [] });

  const ql = q.toLowerCase();
  const rankByName = (a, b) => {
    const an = String(a.name || '').toLowerCase();
    const bn = String(b.name || '').toLowerCase();
    const aScore = an === ql ? 0 : an.startsWith(ql) ? 1 : 2;
    const bScore = bn === ql ? 0 : bn.startsWith(ql) ? 1 : 2;
    return aScore - bScore;
  };

  const site = db.readSite();
  const localSpotify = (site.artists || [])
    .filter(a => a.name && a.name.toLowerCase().includes(ql) && a.spotify)
    .slice(0, 6)
    .map(a => ({
      name: a.name,
      genre: a.role || 'Label Roster',
      url: a.spotify,
      image: a.photo || '',
      sub: a.division || 'Two-Twenty Volt Records',
    }));

  let apple = [];
  let topAppleTrackUrl = '';
  try {
    const [artRes, songRes] = await Promise.all([
      fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=musicArtist&limit=8`, { signal: AbortSignal.timeout(4500) }),
      fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&entity=song&limit=20`, { signal: AbortSignal.timeout(4500) }),
    ]);
    const artById = new Map();
    if (songRes.ok) {
      const sd = await songRes.json();
      for (const s of (sd.results || [])) {
        if (!topAppleTrackUrl && s.trackViewUrl && String(s.artistName || '').toLowerCase() === ql) {
          topAppleTrackUrl = s.trackViewUrl;
        }
        if (s.artistId && !artById.has(s.artistId)) {
          artById.set(s.artistId, {
            image: s.artworkUrl100 || s.artworkUrl60 || '',
            sub: s.trackName ? `Track: ${s.trackName}` : '',
            url: s.artistViewUrl || '',
            trackUrl: s.trackViewUrl || '',
            name: s.artistName || '',
            genre: s.primaryGenreName || 'Artist',
          });
        }
      }
    }
    if (artRes.ok) {
      const d = await artRes.json();
      apple = (d.results || [])
        .filter(x => x.artistLinkUrl)
        .map(x => {
          const extra = artById.get(x.artistId) || {};
          return {
            id: x.artistId,
            name: x.artistName,
            genre: x.primaryGenreName || extra.genre || 'Artist',
            url: x.artistLinkUrl,
            trackUrl: extra.trackUrl || '',
            image: extra.image || '',
            sub: extra.sub || '',
          };
        });
    }
    for (const [id, v] of artById.entries()) {
      if (v.url && !apple.some(a => a.id === id)) {
        apple.push({ id, name: v.name, genre: v.genre, url: v.url, trackUrl: v.trackUrl || '', image: v.image, sub: v.sub });
      }
    }
    apple.sort(rankByName);
    apple = apple.slice(0, 8);
  } catch {}

  let spotify = [...localSpotify];
  let spotifyNote = '';
  let spToken = '';
  const spCid = (process.env.SPOTIFY_CLIENT_ID || '').trim();
  const spSec = (process.env.SPOTIFY_CLIENT_SECRET || '').trim();

  const directSpMatch = /open\.spotify\.com\/artist\/([A-Za-z0-9]{15,30})/.exec(q)
    || /spotify:artist:([A-Za-z0-9]{15,30})/.exec(q)
    || (/^[A-Za-z0-9]{22}$/.test(q) ? [q, q] : null);

  if (spCid && spSec) {
    try {
      spToken = await getSpotifyToken();
      if (spToken) {
        if (directSpMatch) {
          const one = await fetchSpotifyArtistById(directSpMatch[1], spToken);
          if (one) spotify.push(one);
        } else {
          const sRes = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(q)}&type=artist&limit=10`, {
            headers: { 'Authorization': `Bearer ${spToken}` },
            signal: AbortSignal.timeout(4500),
          });
          if (sRes.ok) {
            const sJson = await sRes.json();
            const items = ((sJson.artists && sJson.artists.items) || []).map(x => ({
              name: x.name,
              genre: (x.genres && x.genres[0]) || 'Spotify Artist',
              url: x.external_urls && x.external_urls.spotify,
              image: (x.images && x.images[0] && x.images[0].url) || '',
              sub: x.followers && typeof x.followers.total === 'number' ? `${x.followers.total.toLocaleString()} followers` : '',
            })).filter(x => x.url);
            const seen = new Set(spotify.map(x => x.url));
            for (const it of items) {
              if (!seen.has(it.url)) { spotify.push(it); seen.add(it.url); }
            }
          } else {
            if (sRes.status === 401) cachedSpotifyTok = { token: '', exp: 0 };
            spotifyNote = `Spotify Search HTTP ${sRes.status}`;
          }
        }
      }
    } catch (err) {
      spotifyNote = `Spotify API Error: ${err.message}`;
    }
  } else {
    spotifyNote = 'SPOTIFY_CLIENT_ID / SECRET belum aktif di server.';
  }

  // Fallback when Spotify Web API /v1/search is restricted (HTTP 403 Dev Mode):
  // Resolve Spotify Artist URLs via MusicBrainz public database -> fetch full profile via /v1/artists/{id} or Embed
  if (!directSpMatch && spotify.length <= localSpotify.length) {
    try {
      const mbRes = await fetch(`https://musicbrainz.org/ws/2/artist?query=artist:${encodeURIComponent(q)}&fmt=json&limit=4`, {
        headers: { 'User-Agent': 'TwoTwentyVoltRecords/2.0 (https://220voltrecords.asia)' },
        signal: AbortSignal.timeout(4000),
      });
      if (mbRes.ok) {
        const mb = await mbRes.json();
        const mbArtists = (mb && mb.artists) || [];
        if (mbArtists.length) {
          const topMb = mbArtists[0];
          const relRes = await fetch(`https://musicbrainz.org/ws/2/artist/${encodeURIComponent(topMb.id)}?inc=url-rels&fmt=json`, {
            headers: { 'User-Agent': 'TwoTwentyVoltRecords/2.0 (https://220voltrecords.asia)' },
            signal: AbortSignal.timeout(4000),
          });
          if (relRes.ok) {
            const relJson = await relRes.json();
            for (const rel of (relJson.relations || [])) {
              const u = rel && rel.url && rel.url.resource;
              const sm = /open\.spotify\.com\/artist\/([A-Za-z0-9]{15,30})/.exec(u || '');
              if (sm) {
                const prof = await fetchSpotifyArtistById(sm[1], spToken);
                if (prof) spotify.push(prof);
              }
            }
          }
        }
      }
    } catch {}
    if (spotify.length > localSpotify.length) spotifyNote = '';
  }

  spotify.sort(rankByName);
  json(res, 200, { apple, spotify, spotifyNote });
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

const isStaff = u => Boolean(u && (u.role === 'admin' || u.role === 'division_manager'));
const requireAdmin = fn => async (req, res, user) => {
  if (!user || user.role !== 'admin') return json(res, 403, { error: 'Akses khusus Administrator Label.' });
  return fn(req, res, user);
};
const requireStaff = fn => async (req, res, user) => {
  if (!isStaff(user)) return json(res, 403, { error: 'Akses khusus Admin atau Division Manager.' });
  return fn(req, res, user);
};

api['GET /api/admin/stats'] = requireStaff(async (req, res, me) => {
  const demos = db.read('demos', []), releases = db.read('releases', []), users = db.read('users', []), site = db.readSite();
  if (me.role === 'division_manager') {
    const myDiv = normalizeDivision(me.division);
    const divArtists = users.filter(u => u.role === 'artist' && normalizeDivision(u.division) === myDiv);
    const divRoster = (site.artists || []).filter(a => normalizeDivision(a.division) === myDiv);
    return json(res, 200, {
      demos: 0,
      newDemos: 0,
      shortlistDemos: 0,
      releases: 0,
      pendingReleases: 0,
      artists: divArtists.length,
      activeArtists: divArtists.filter(u => u.active).length,
      catalogReleases: 0,
      catalogArtists: divRoster.length,
    });
  }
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
api['GET /api/admin/users'] = requireStaff(async (req, res, me) => {
  let list = db.read('users', []);
  if (me.role === 'division_manager') {
    const myDiv = normalizeDivision(me.division);
    list = list.filter(u => u.role === 'artist' && normalizeDivision(u.division) === myDiv);
  }
  json(res, 200, { users: list.map(u => ({ ...publicUser(u), active: u.active, createdAt: u.createdAt })) });
});

api['POST /api/admin/users'] = requireStaff(async (req, res, me) => {
  const { name, email, username, password, role, division } = await readJson(req);
  const mail = String(email || username || '').trim().toLowerCase();
  if (!name || !mail) return json(res, 400, { error: 'Name and email are required.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return json(res, 400, { error: 'Invalid email format.' });
  if (!password || String(password).length < 8) return json(res, 400, { error: 'Password must be at least 8 characters.' });
  const users = db.read('users', []);
  if (users.some(u => u.email && u.email.toLowerCase() === mail)) return json(res, 400, { error: 'Email is already registered.' });
  const uname = mail.split('@')[0];
  const isDivMgr = me.role === 'division_manager';
  const assignedRole = isDivMgr
    ? 'artist'
    : (['admin', 'division_manager', 'artist'].includes(role) ? role : 'artist');
  const assignedDivision = isDivMgr ? normalizeDivision(me.division) : normalizeDivision(division);
  const u = {
    id: newId(), username: uname, email: mail, name: clean(name, 80), role: assignedRole,
    division: assignedDivision,
    active: true, createdAt: new Date().toISOString(), ...hashPassword(password),
  };
  users.push(u); db.write('users', users);
  json(res, 200, { user: publicUser(u) });
});

api['POST /api/admin/users/update'] = requireStaff(async (req, res, me) => {
  const { id, action, password, division } = await readJson(req);
  let users = db.read('users', []);
  const u = users.find(x => x.id === id);
  if (!u) return json(res, 404, { error: 'Akun tidak ditemukan.' });
  if (me.role === 'division_manager') {
    const myDiv = normalizeDivision(me.division);
    if (u.role !== 'artist' || normalizeDivision(u.division) !== myDiv) {
      return json(res, 403, { error: 'Anda hanya dapat mengelola akun artist di divisi Anda sendiri.' });
    }
    if (action === 'division') {
      return json(res, 403, { error: 'Division Manager tidak dapat memindahkan artist ke divisi lain.' });
    }
  }
  if (u.id === me.id && !['reset', 'division'].includes(action)) return json(res, 400, { error: 'Tidak dapat menonaktifkan atau menghapus akun yang sedang dipakai.' });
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
    if (d.file && !parseDriveRef(d.file)) {
      const p = safeJoin(UPLOAD_DIR, d.file); if (p) try { fs.rmSync(p, { force: true }); } catch {}
    }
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
    try { fs.rmSync(path.join(UPLOAD_DIR, 'releases', r.id), { recursive: true, force: true }); } catch {}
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
    const relTitle = r.releaseTitle || r.title || 'Untitled';
    const relArtist = r.primaryArtist || r.artist || 'Artist';
    if (recipient) {
      const subject = `Release Status Update: ${relTitle} (${String(r.status).toUpperCase()})`;
      const noteLine = r.adminNote ? `\n\nAdmin Note:\n${r.adminNote}` : '';
      const text = `Hello ${relArtist},\n\nThe status of your release "${relTitle}" has been updated to: ${String(r.status).toUpperCase()}.${noteLine}\n\nTwo-Twenty Volt Records`;
      await sendEmail(recipient, subject, text).catch(err => console.error('Status email error:', err.message));
    }
  }
  if (action === 'publish_to_catalog') {
    const site = db.readSite();
    let pubCover = '/assets/img/cover1.jpg';
    const covDrive = parseDriveRef(r.cover);
    if (covDrive) {
      pubCover = `/catalog-media/gdrive-img:${covDrive.id}`;
    } else if (r.cover) {
      const srcCover = safeJoin(UPLOAD_DIR, r.cover);
      if (srcCover && fs.existsSync(srcCover)) {
        const cname = `rel_${r.id}_cover${path.extname(srcCover).toLowerCase()}`;
        fs.copyFileSync(srcCover, path.join(CATALOG_UPLOAD_DIR, cname));
        supaUploadMedia(cname, fs.readFileSync(srcCover));
        pubCover = `/catalog-media/${cname}`;
      }
    }
    let pubAudio = '';
    const firstTrack = (r.tracks || [])[0];
    if (firstTrack && firstTrack.file) {
      const audDrive = parseDriveRef(firstTrack.file);
      if (audDrive) {
        pubAudio = `/catalog-media/gdrive-aud:${audDrive.id}`;
      } else {
        const srcAudio = safeJoin(UPLOAD_DIR, firstTrack.file);
        if (srcAudio && fs.existsSync(srcAudio)) {
          const aname = `rel_${r.id}_audio${path.extname(srcAudio).toLowerCase()}`;
          fs.copyFileSync(srcAudio, path.join(CATALOG_UPLOAD_DIR, aname));
          supaUploadMedia(aname, fs.readFileSync(srcAudio));
          pubAudio = `/catalog-media/${aname}`;
        }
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

api['POST /api/admin/fetch-spotify-artist'] = requireStaff(async (req, res) => {
  const { url } = await readJson(req);
  const m = /open\.spotify\.com\/artist\/([A-Za-z0-9]{15,30})/.exec(String(url || '').trim())
    || /spotify:artist:([A-Za-z0-9]{15,30})/.exec(String(url || '').trim());
  if (!m) return json(res, 400, { error: 'Masukkan link Spotify Artist yang valid (contoh: https://open.spotify.com/artist/...).' });
  const spId = m[1];
  const prof = await fetchSpotifyArtistById(spId);
  let bio = '';
  try {
    const pageRes = await fetch(`https://open.spotify.com/artist/${encodeURIComponent(spId)}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36' },
      signal: AbortSignal.timeout(4000),
    });
    if (pageRes.ok) {
      const html = await pageRes.text();
      const ogDesc = /<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i.exec(html)
        || /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i.exec(html);
      if (ogDesc && ogDesc[1]) {
        bio = ogDesc[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim();
      }
    }
  } catch {}
  if (!prof) return json(res, 404, { error: 'Profil artist Spotify tidak ditemukan.' });
  json(res, 200, {
    ok: true,
    id: spId,
    name: prof.name || '',
    image: prof.image || '',
    genre: prof.genre || '',
    sub: prof.sub || '',
    bio: bio || (prof.sub ? `${prof.name} on Spotify (${prof.sub}).` : ''),
    url: prof.url || `https://open.spotify.com/artist/${spId}`,
  });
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
  const coverMedia = await resolveUploadedMedia({
    field: 'cover', files, fields, kind: 'img', prefix: `cover_${id}`, isCatalog: true,
  });
  if (coverMedia) {
    if (!coverMedia.ok) return json(res, 400, { error: 'Cover art harus JPG, PNG, atau WEBP.' });
    coverUrl = coverMedia.ref;
  } else if (f('coverUrl')) {
    coverUrl = normalizeCatalogUrl(f('coverUrl', 400), 'img');
  }

  let audioUrl = existing ? (existing.audioUrl || '') : '';
  if (f('clearAudio') === 'yes') audioUrl = '';
  else if (f('audioUrl')) audioUrl = normalizeCatalogUrl(f('audioUrl', 500), 'aud');
  const audioMedia = await resolveUploadedMedia({
    field: 'audio', files, fields, kind: 'aud', prefix: `audio_${id}`, isCatalog: true,
  });
  if (audioMedia) {
    if (!audioMedia.ok) return json(res, 400, { error: 'File musik harus MP3, WAV, FLAC, M4A, AAC, OGG, atau AIFF.' });
    audioUrl = audioMedia.ref;
  }

  const featured = f('featured') === 'yes';
  if (featured) site.releases.forEach(r => { r.featured = false; });

  let tracks = [];
  try {
    const parsedTr = JSON.parse(f('tracksJson', 16000) || '[]');
    if (Array.isArray(parsedTr)) {
      const builtTracks = [];
      for (let idx = 0; idx < Math.min(parsedTr.length, 30); idx++) {
        const tr = parsedTr[idx];
        let tAudio = normalizeCatalogUrl(clean(tr && tr.audioUrl, 400), 'aud');
        const trMedia = await resolveUploadedMedia({
          field: `trackAudio_${idx}`, files, fields, kind: 'aud', prefix: `tr_${id}_${idx}`, isCatalog: true,
        });
        if (trMedia && trMedia.ok) tAudio = trMedia.ref;
        const tTitle = clean(tr && tr.title, 200);
        if (tTitle || tAudio) builtTracks.push({ title: tTitle, audioUrl: tAudio });
      }
      tracks = builtTracks;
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

api['POST /api/admin/site/release/delete'] = requireAdmin(async (req, res) => {
  const { id } = await readJson(req);
  const site = db.readSite();
  site.releases = site.releases.filter(x => x.id !== id);
  if (!site.releases.some(r => r.featured) && site.releases[0]) site.releases[0].featured = true;
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

// Admin / Division Manager CMS: Create / Update Roster Artist (Photo + Optional Music Preview + Division + Metadata)
api['POST /api/admin/site/artist'] = requireStaff(async (req, res, me) => {
  const buf = await readBody(req, MAX_CMS_BYTES);
  const { fields, files } = parseMultipart(buf, req.headers['content-type']);
  const f = (k, max = 1000) => clean(fields[k], max);
  if (!f('name')) return json(res, 400, { error: 'Nama artist wajib diisi.' });

  const site = db.readSite();
  const id = f('id', 60) || ('art_' + newId());
  const existing = site.artists.find(x => x.id === id);
  if (me.role === 'division_manager' && existing && normalizeDivision(existing.division) !== normalizeDivision(me.division)) {
    return json(res, 403, { error: 'Anda hanya dapat mengedit halaman artist di divisi Anda sendiri.' });
  }

  const syncSpotify = f('syncSpotify') === 'yes';
  const spotifyUrl = f('spotify', 400);
  let photoUrl = existing ? existing.photo : '/assets/img/artist1.jpg';
  if (syncSpotify && spotifyUrl) {
    const sm = /open\.spotify\.com\/artist\/([A-Za-z0-9]{15,30})/.exec(spotifyUrl);
    if (sm) {
      const prof = await fetchSpotifyArtistById(sm[1]).catch(() => null);
      if (prof && prof.image) {
        photoUrl = prof.image;
        spArtistSyncCache.set(sm[1], { image: prof.image, exp: Date.now() + 15 * 60 * 1000 });
      }
    }
  } else {
    const photoMedia = await resolveUploadedMedia({
      field: 'photo', files, fields, kind: 'img', prefix: `artist_${id}`, isCatalog: true,
    });
    if (photoMedia) {
      if (!photoMedia.ok) return json(res, 400, { error: 'Foto artist harus JPG, PNG, atau WEBP.' });
      photoUrl = photoMedia.ref;
    } else if (f('photoUrl')) {
      photoUrl = normalizeCatalogUrl(f('photoUrl', 400), 'img');
    }
  }

  let audioUrl = existing ? (existing.audioUrl || '') : '';
  if (f('clearAudio') === 'yes') audioUrl = '';
  else if (f('audioUrl')) audioUrl = normalizeCatalogUrl(f('audioUrl', 500), 'aud');
  const audioMedia = await resolveUploadedMedia({
    field: 'audio', files, fields, kind: 'aud', prefix: `artist_audio_${id}`, isCatalog: true,
  });
  if (audioMedia) {
    if (!audioMedia.ok) return json(res, 400, { error: 'File audio harus MP3, WAV, FLAC, M4A, AAC, OGG, atau AIFF.' });
    audioUrl = audioMedia.ref;
  }

  const tracksRaw = f('tracks', 1200);
  const tracks = tracksRaw
    ? tracksRaw.split(/\r?\n|,/).map(s => s.trim()).filter(Boolean).slice(0, 12)
    : (existing ? existing.tracks : []);

  const item = {
    id,
    name: f('name', 140),
    division: me.role === 'division_manager' ? normalizeDivision(me.division) : normalizeDivision(f('division')),
    role: f('role', 140) || 'Recording Artist',
    photo: photoUrl,
    ig: f('ig', 120),
    spotify: spotifyUrl,
    syncSpotify,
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

api['POST /api/admin/site/artist/delete'] = requireStaff(async (req, res, me) => {
  const { id } = await readJson(req);
  const site = db.readSite();
  if (me.role === 'division_manager') {
    const target = site.artists.find(x => x.id === id);
    if (target && normalizeDivision(target.division) !== normalizeDivision(me.division)) {
      return json(res, 403, { error: 'Anda hanya dapat menghapus halaman artist di divisi Anda sendiri.' });
    }
  }
  site.artists = site.artists.filter(x => x.id !== id);
  db.write('site', site);
  json(res, 200, { ok: true, site });
});

api['POST /api/admin/site/reorder'] = requireStaff(async (req, res, me) => {
  const { type, id, direction } = await readJson(req);
  if (!['releases', 'artists'].includes(type) || !id || !['up', 'down'].includes(direction)) {
    return json(res, 400, { error: 'Parameter reorder tidak valid.' });
  }
  if (me.role === 'division_manager' && type !== 'artists') {
    return json(res, 403, { error: 'Akses khusus Administrator Label.' });
  }
  const site = db.readSite();
  const list = Array.isArray(site[type]) ? site[type] : [];
  const idx = list.findIndex(x => x.id === id);
  if (idx === -1) return json(res, 404, { error: 'Item tidak ditemukan.' });
  if (me.role === 'division_manager') {
    const myDiv = normalizeDivision(me.division);
    if (normalizeDivision(list[idx].division) !== myDiv) {
      return json(res, 403, { error: 'Anda hanya dapat mengatur urutan artist di divisi Anda sendiri.' });
    }
    const step = direction === 'up' ? -1 : 1;
    let targetIdx = idx + step;
    while (targetIdx >= 0 && targetIdx < list.length && normalizeDivision(list[targetIdx].division) !== myDiv) {
      targetIdx += step;
    }
    if (targetIdx >= 0 && targetIdx < list.length) {
      [list[idx], list[targetIdx]] = [list[targetIdx], list[idx]];
      site[type] = list;
      db.write('site', site);
    }
    return json(res, 200, { ok: true, site });
  }
  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx >= 0 && targetIdx < list.length) {
    [list[idx], list[targetIdx]] = [list[targetIdx], list[idx]];
    site[type] = list;
    db.write('site', site);
  }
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

// Admin CMS: Update Home Hero Photo, Music Video Spotlight, Rotating Spotlight + PNG, & Contact
api['POST /api/admin/site/appearance'] = requireAdmin(async (req, res) => {
  const buf = await readBody(req, MAX_CMS_BYTES);
  const { fields, files } = parseMultipart(buf, req.headers['content-type']);
  const f = (k, max = 2000) => clean(fields[k], max);
  const site = db.readSite();

  if (!site.hero) site.hero = { image: '/assets/img/hero.jpg' };
  const heroMedia = await resolveUploadedMedia({
    field: 'heroImage', files, fields, kind: 'img', prefix: 'hero', isCatalog: true,
  });
  if (heroMedia) {
    if (!heroMedia.ok) return json(res, 400, { error: 'Hero photo must be JPG, PNG, or WEBP.' });
    site.hero.image = heroMedia.ref;
  }
  const slideList = f('heroSlides', 4000).split(/\r?\n/).map(s => normalizeCatalogUrl(s.trim(), 'img')).filter(Boolean);
  const multiDriveIds = [].concat(fields.heroSlideFiles_driveId || fields.heroSlideFiles_driveUrl || []).map(v => String(v || '').trim()).filter(Boolean);
  for (const rawD of multiDriveIds) {
    const p = parseDriveRef(rawD) || (/^[A-Za-z0-9_-]{10,120}$/.test(rawD) ? { id: rawD } : null);
    if (p && p.id) slideList.push(`/catalog-media/gdrive-img:${p.id}`);
  }
  let sIdx = 0;
  for (const sf of files.filter(x => x.field === 'heroSlideFiles')) {
    if (!isImage(sf)) return json(res, 400, { error: 'Slideshow photo must be JPG, PNG, or WEBP.' });
    const gRef = await uploadBufferToDrive(sf.filename, sf.type, sf.data, 'img');
    if (gRef) {
      slideList.push(`/catalog-media/${gRef}`);
    } else {
      const sname = `hero_slide_${Date.now()}_${sIdx++}${path.extname(sf.filename).toLowerCase()}`;
      fs.writeFileSync(path.join(CATALOG_UPLOAD_DIR, sname), sf.data);
      supaUploadMedia(sname, sf.data);
      slideList.push(`/catalog-media/${sname}`);
    }
  }
  if (slideList.length > 0) {
    site.hero.images = slideList;
    if (!heroMedia) site.hero.image = slideList[0];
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
  const pngMedia = await resolveUploadedMedia({
    field: 'tickerPng', files, fields, kind: 'img', prefix: 'spotlight', isCatalog: true,
  });
  if (pngMedia) {
    if (!pngMedia.ok) return json(res, 400, { error: 'Spotlight image must be PNG, JPG, or WEBP.' });
    pngUrl = pngMedia.ref;
  }
  const itemsRaw = f('tickerItems', 4000);
  const items = itemsRaw ? itemsRaw.split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 12) : [];
  let slides = [];
  try {
    const parsedSlides = JSON.parse(f('tickerSlidesJson', 12000) || '[]');
    if (Array.isArray(parsedSlides)) {
      const builtSlides = [];
      for (let idx = 0; idx < Math.min(parsedSlides.length, 12); idx++) {
        const s = parsedSlides[idx];
        let sPng = normalizeCatalogUrl(clean(s && s.pngUrl, 400), 'img');
        const slMedia = await resolveUploadedMedia({
          field: `slidePng_${idx}`, files, fields, kind: 'img', prefix: `slide_${idx}`, isCatalog: true,
        });
        if (slMedia && slMedia.ok) sPng = slMedia.ref;
        let sPngLight = normalizeCatalogUrl(clean(s && s.pngLightUrl, 400), 'img');
        const slLightMedia = await resolveUploadedMedia({
          field: `slidePngLight_${idx}`, files, fields, kind: 'img', prefix: `slide_light_${idx}`, isCatalog: true,
        });
        if (slLightMedia && slLightMedia.ok) sPngLight = slLightMedia.ref;
        const sTxt = clean(s && s.text, 300);
        if (sTxt || sPng || sPngLight) builtSlides.push({ text: sTxt, pngUrl: sPng, pngLightUrl: sPngLight });
      }
      slides = builtSlides;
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

  try {
    const parsedPlayerTracks = JSON.parse(f('playerTracksJson', 24000) || 'null');
    if (Array.isArray(parsedPlayerTracks)) {
      const builtTracks = [];
      for (let idx = 0; idx < Math.min(parsedPlayerTracks.length, 30); idx++) {
        const pt = parsedPlayerTracks[idx];
        let ptAudio = normalizeCatalogUrl(clean(pt && pt.audioUrl, 500), 'aud');
        const ptMedia = await resolveUploadedMedia({
          field: `playerTrackAudio_${idx}`, files, fields, kind: 'aud', prefix: `vp_${idx}`, isCatalog: true,
        });
        if (ptMedia && ptMedia.ok) ptAudio = ptMedia.ref;
        const ptTitle = clean(pt && pt.title, 200);
        const ptArtist = clean(pt && pt.artist, 140) || 'Two-Twenty Volt Records';
        let ptCover = normalizeCatalogUrl(clean(pt && pt.cover, 400), 'img');
        const ptCovMedia = await resolveUploadedMedia({
          field: `playerTrackCover_${idx}`, files, fields, kind: 'img', prefix: `vp_cov_${idx}`, isCatalog: true,
        });
        if (ptCovMedia && ptCovMedia.ok) ptCover = ptCovMedia.ref;
        if (ptTitle || ptAudio) {
          builtTracks.push({
            id: clean(pt && pt.id, 60) || ('vp_' + newId() + idx),
            title: ptTitle || 'Untitled Track',
            artist: ptArtist,
            audioUrl: ptAudio,
            cover: ptCover,
          });
        }
      }
      site.playerTracks = builtTracks;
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

const RESERVED_SLUGS = new Set([
  '', 'demo', 'releases', 'artists', 'about', 'contact', 'catalog',
  'releaseform', 'release-form', 'artist', 'artist-hub', 'login',
  'admin', 'api', 'assets', 'catalog-media', 'files', 'css', 'js', '404', 'index.html',
  'robots.txt', 'favicon.ico', 'sitemap.xml',
]);
const cleanSlug = s => String(s || '').trim().toLowerCase().replace(/^@+/, '').replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
const escAttr = s => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const safeLinkUrl = u => {
  const s = String(u || '').trim().slice(0, 500);
  if (!s) return '';
  if (/^https?:\/\//i.test(s) || s.startsWith('/')) return s;
  return 'https://' + s;
};
function parseJsonArray(raw, maxLen = 20) {
  try {
    const arr = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return Array.isArray(arr) ? arr.slice(0, maxLen) : [];
  } catch { return []; }
}
function findProfileForUser(profiles, user) {
  if (!user) return null;
  let found = profiles.find(p => p && p.ownerUserId && p.ownerUserId === user.id);
  if (found) return found;
  const uSlug = cleanSlug(user.username || '');
  const uName = String(user.name || '').trim().toLowerCase();
  found = profiles.find(p => p && !p.ownerUserId && (
    (uSlug && p.slug === uSlug) ||
    (uName && String(p.displayName || '').trim().toLowerCase() === uName)
  ));
  return found || null;
}

// Developer-only custom profile pages (strictly locked from Artist / Admin dashboard edits)
const CUSTOM_PROFILE_PAGES = {
  hancifer: {
    id: 'custom_hancifer',
    slug: 'hancifer',
    artistId: 'art1',
    displayName: 'Hancifer',
    handle: '@hancifermusic',
    division: 'Two-Twenty Volt Records',
    role: 'Rapper / Producer / Mix & Master Engineer',
    bio: 'Official interactive Persona 3 Reload profile, music catalog & links for Hancifer | Two-Twenty Volt Records & 4Ksatria.',
    avatar: '/assets/profiles/hancifer-portrait.jpg',
    ogImage: '/assets/profiles/hancifer-og.jpg',
    customLocked: true,
    socials: [
      { platform: 'instagram', label: 'INSTAGRAM', handle: '@hancifermusic', url: 'https://instagram.com/hancifermusic', desc: 'Official Instagram: studio sessions, snippets & release updates.' },
      { platform: 'spotify', label: 'SPOTIFY', handle: 'Hancifer', url: 'https://open.spotify.com', desc: 'Stream official Hancifer & 4Ksatria releases on Spotify.' },
      { platform: 'youtube', label: 'YOUTUBE', handle: 'Hancifer / 220V', url: 'https://www.youtube.com/watch?v=SxYGEKXQIsY', desc: 'Music videos, mix/master showcases & Two-Twenty Volt Records premieres.' },
      { platform: 'tiktok', label: 'TIKTOK', handle: '@hancifermusic', url: 'https://tiktok.com', desc: 'Short-form beat breakdowns, vocal mixes & previews.' },
    ],
  },
};

const FOURK_PLAYLIST_ID = '6G6sl07tHBcHeaKGWujRW6';
const FOURK_PLAYLIST_URL = 'https://open.spotify.com/playlist/6G6sl07tHBcHeaKGWujRW6';
const DEFAULT_4K_TRACKS = [
  { id: '4zoZC9LSOJEV8hVGU7gAgG', title: 'Cuma Kamu', artist: 'valenlmao', url: 'https://open.spotify.com/track/4zoZC9LSOJEV8hVGU7gAgG', cover: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e025e65b277a7c56b5edb0defe8', previewUrl: 'https://p.scdn.co/mp3-preview/5221881813b263988251236bafa426c3d7cab694', year: '2026' },
  { id: '7rLYl9l8n5ORLhfCUlCMtG', title: 'For You', artist: 'valenlmao, Hancifer, Zethara Amoura', url: 'https://open.spotify.com/track/7rLYl9l8n5ORLhfCUlCMtG', cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e026ff217e7f425d99690aa17b1', previewUrl: 'https://p.scdn.co/mp3-preview/1e3540f553675ba75401bef93e767d4a11ed9a01', year: '2026' },
  { id: '3tiZbxK4RhFJrvbAoZ3cTK', title: 'GA BIASA', artist: '4Ksatria', url: 'https://open.spotify.com/track/3tiZbxK4RhFJrvbAoZ3cTK', cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02f1287001bec79c3b91719c56', previewUrl: 'https://p.scdn.co/mp3-preview/0753c7891ef570303d27379c8391a3b87ae4374b', year: '2026' },
  { id: '1ya3T3rZe82DTwPApf0klw', title: 'Rindu', artist: '4Ksatria, Nusantara Batu', url: 'https://open.spotify.com/track/1ya3T3rZe82DTwPApf0klw', cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e265116fa631e372cf037219', previewUrl: 'https://p.scdn.co/mp3-preview/39656cd1b55c85590006a9179557a94106bc2a8a', year: '2026' },
  { id: '2CkRiHnzp3T5VokscV1rHh', title: 'Fall Apart (Jatuh Lagi)', artist: 'Saint House, valenlmao, Hancifer, D4NI5', url: 'https://open.spotify.com/track/2CkRiHnzp3T5VokscV1rHh', cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e025057ad0f484db761978c2f90', previewUrl: 'https://p.scdn.co/mp3-preview/fd49ed2df88afc3389deabc3598ef20f09ca7593', year: '2026' },
  { id: '6yUQn86oniNg45CsWVJvoa', title: 'Calling Kamu', artist: '4Ksatria, loch!', url: 'https://open.spotify.com/track/6yUQn86oniNg45CsWVJvoa', cover: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e022fc9a40f78ed1114660830dd', previewUrl: 'https://p.scdn.co/mp3-preview/62259b866aa85a0a13dfe9d20436d933492a07ed', year: '2026' },
  { id: '7G1jhDIrCOp3BkSUHPFDHt', title: "I'm Stuck - Extended Mix", artist: 'HQThree, 4Ksatria, LuminiX', url: 'https://open.spotify.com/track/7G1jhDIrCOp3BkSUHPFDHt', cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e028d25bb47fba241e7bd508888', previewUrl: 'https://p.scdn.co/mp3-preview/47f98c10ec116fd9e54dda9cf016572b1a15f10b', year: '2026' },
];
let spPlaylistCache = { exp: 0, data: null };

async function fetchSpotifyTrackCover(trackUrl, trackId) {
  const seeded = DEFAULT_4K_TRACKS.find(x => x.id === trackId);
  if (seeded && seeded.cover) return seeded.cover;
  try {
    const r = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(trackUrl)}`, {
      signal: AbortSignal.timeout(2500),
    });
    if (r.ok) {
      const o = await r.json();
      if (o && o.thumbnail_url) return o.thumbnail_url;
    }
  } catch {}
  return '';
}

async function fetch4KsatriaPlaylist() {
  const now = Date.now();
  if (spPlaylistCache.data && now < spPlaylistCache.exp) return spPlaylistCache.data;
  try {
    const r = await fetch(`https://open.spotify.com/embed/playlist/${FOURK_PLAYLIST_ID}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      signal: AbortSignal.timeout(4500),
    });
    if (r.ok) {
      const html = await r.text();
      const m = /id=["']?__NEXT_DATA__["']?[^>]*>([\s\S]*?)<\/script>/.exec(html);
      const j = m ? JSON.parse(m[1]) : null;
      const ent = j && j.props && j.props.pageProps && j.props.pageProps.state && j.props.pageProps.state.data && j.props.pageProps.state.data.entity;
      const list = Array.isArray(ent && ent.trackList) ? ent.trackList : [];
      if (list.length > 0) {
        const tracks = await Promise.all(list.map(async (t, idx) => {
          const uriParts = String(t.uri || '').split(':');
          const trackId = uriParts[2] || '';
          const trackUrl = trackId ? `https://open.spotify.com/track/${trackId}` : FOURK_PLAYLIST_URL;
          const cover = trackId ? await fetchSpotifyTrackCover(trackUrl, trackId) : '';
          return {
            id: trackId || `4k_${idx}`,
            title: String(t.title || 'Untitled').trim(),
            artist: String(t.subtitle || '4Ksatria').replace(/\u00a0/g, ' ').trim(),
            url: trackUrl,
            cover,
            previewUrl: (t.audioPreview && t.audioPreview.url) || '',
            year: '2026',
          };
        }));
        const data = {
          name: (ent && ent.name) || '4Ksatria #JJCORE',
          url: FOURK_PLAYLIST_URL,
          tracks,
        };
        spPlaylistCache = { exp: now + 2 * 60 * 1000, data };
        return data;
      }
    }
  } catch {}
  return spPlaylistCache.data || { name: '4Ksatria #JJCORE', url: FOURK_PLAYLIST_URL, tracks: DEFAULT_4K_TRACKS };
}

api['GET /api/4ksatria-playlist'] = async (req, res) => {
  const pl = await fetch4KsatriaPlaylist();
  json(res, 200, pl);
};

function buildCustomProfileData(slug, crewPlaylist = null) {
  const cfg = CUSTOM_PROFILE_PAGES[slug];
  if (!cfg) return null;
  const saved = db.read('profiles', []).find(p => p && p.slug === slug) || null;
  const site = db.readSite();
  const rels = Array.isArray(site.releases) ? site.releases : [];
  const mvs = Array.isArray(site.musicVideos) ? site.musicVideos : [];

  const relTracks = rels
    .filter(r => {
      const a = String(r.artist || '').toLowerCase();
      return a.includes('hancifer') || a.includes('4ksatria') || (cfg.artistId && r.artistId === cfg.artistId);
    })
    .map(r => {
      const isCrew = String(r.artist || '').toLowerCase().includes('4ksatria');
      return {
        title: r.title,
        artist: r.artist,
        cover: r.cover || '/assets/profiles/hancifer-portrait.jpg',
        url: r.smartLinkUrl || r.spotify || r.appleMusic || r.youtube || '',
        audioUrl: r.audioUrl || '',
        year: r.date || '2026',
        desc: r.desc || `${r.producerCredit || 'Two-Twenty Volt Records'} • Official Release.`,
        tag: isCrew ? '4KSATRIA' : (r.type || 'HANCIFER'),
        category: isCrew ? '4ksatria' : 'hancifer',
      };
    });

  const mvTracks = mvs
    .filter(m => String((m.artist || '') + ' ' + (m.title || '')).toLowerCase().includes('hancifer') || String(m.artist || '').toLowerCase().includes('4ksatria'))
    .map(m => {
      const ytMatch = /(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/.exec(String(m.youtubeUrl || ''));
      return {
        title: m.title,
        artist: m.artist,
        cover: ytMatch ? `https://i.ytimg.com/vi/${ytMatch[1]}/hqdefault.jpg` : '/assets/profiles/hancifer-portrait.jpg',
        url: m.youtubeUrl || '',
        audioUrl: '',
        year: '2026',
        desc: 'Featured Music Video / Mix & Master showcase.',
        tag: 'MIX / MV',
        category: 'hancifer',
      };
    });

  const tracks = (saved && Array.isArray(saved.tracks) && saved.tracks.length)
    ? saved.tracks
    : [...relTracks, ...mvTracks];

  const walkmanTracks = (saved && Array.isArray(saved.walkmanTracks) && saved.walkmanTracks.length)
    ? saved.walkmanTracks
    : [
        ...relTracks.filter(t => t.audioUrl),
        ...rels.filter(r => r.audioUrl && !relTracks.some(t => t.audioUrl === r.audioUrl)).map(r => ({
          title: r.title,
          artist: r.artist,
          audioUrl: r.audioUrl,
        })),
      ];

  return {
    ...cfg,
    ...(saved ? {
      displayName: saved.displayName || cfg.displayName,
      handle: saved.handle || cfg.handle,
      role: saved.role || cfg.role,
      bio: saved.bio || cfg.bio,
      avatar: saved.avatar || cfg.avatar,
      socials: Array.isArray(saved.socials) && saved.socials.length ? saved.socials : cfg.socials,
      collaborators: Array.isArray(saved.collaborators) ? saved.collaborators : [],
    } : {}),
    id: cfg.id,
    slug: cfg.slug,
    customLocked: true,
    tracks,
    walkmanTracks,
    crewPlaylist: crewPlaylist || spPlaylistCache.data || { name: '4Ksatria #JJCORE', url: FOURK_PLAYLIST_URL, tracks: DEFAULT_4K_TRACKS },
  };
}

function findCustomProfileForUser(user) {
  if (!user) return null;
  const uSlug = cleanSlug(user.username || '');
  const uName = String(user.name || '').trim().toLowerCase();
  return Object.values(CUSTOM_PROFILE_PAGES).find(c =>
    c.slug === uSlug || c.displayName.toLowerCase() === uName
  ) || null;
}

// Public: list lightweight artist profile links so main website can link to /:slug
api['GET /api/profiles'] = async (req, res) => {
  const customList = Object.values(CUSTOM_PROFILE_PAGES).map(p => ({
    id: p.id,
    slug: p.slug,
    artistId: p.artistId || '',
    displayName: p.displayName,
    handle: p.handle || '',
    division: p.division,
    avatar: p.avatar,
    customLocked: true,
  }));
  const customSlugs = new Set(customList.map(c => c.slug));
  const dbList = db.read('profiles', [])
    .filter(p => p && !customSlugs.has(p.slug))
    .map(p => ({
      id: p.id,
      slug: p.slug,
      artistId: p.artistId || '',
      displayName: p.displayName || p.slug,
      handle: p.handle || '',
      division: p.division || 'Two-Twenty Volt Records',
      avatar: p.avatar || '',
      customLocked: false,
    }));
  json(res, 200, { profiles: [...customList, ...dbList] });
};

api['GET /api/profile'] = async (req, res) => {
  const u = new URL(req.url, 'http://localhost');
  const slug = cleanSlug(u.searchParams.get('slug') || '');
  if (!slug) return json(res, 400, { error: 'Slug is required.' });
  const profile = db.read('profiles', []).find(p => p && p.slug === slug);
  if (!profile) return json(res, 404, { error: 'Profile not found.' });
  json(res, 200, { profile });
};

async function buildSavedProfile(req, existing, opts) {
  const ct = String(req.headers['content-type'] || '');
  let fields = {}, files = {};
  if (ct.includes('multipart/form-data')) {
    const buf = await readBody(req, MAX_CMS_BYTES);
    ({ fields, files } = parseMultipart(buf, ct));
  } else {
    fields = await readJson(req);
  }
  const f = (k, max = 1000) => clean(fields[k], max);

  const rawSlug = f('slug', 60) || (existing ? existing.slug : '');
  const slug = cleanSlug(rawSlug);
  if (!slug || slug.length < 2) return { error: 'URL slug must be at least 2 characters (letters, numbers, dash, underscore).' };
  if (RESERVED_SLUGS.has(slug)) return { error: `URL "/${slug}" is reserved by the website. Please pick another slug.` };
  if (CUSTOM_PROFILE_PAGES[slug] && !opts.allowCustomSlug) {
    return { error: `URL "/${slug}" is a custom developer-managed page and cannot be claimed.` };
  }

  const profiles = db.read('profiles', []);
  const dup = profiles.find(p => p && p.slug === slug && (!existing || p.id !== existing.id));
  if (dup) return { error: `URL "/${slug}" is already taken by another artist.` };

  const id = existing ? existing.id : ('prof_' + newId());
  let avatar = existing ? (existing.avatar || '') : '';
  const avatarMedia = await resolveUploadedMedia({
    field: 'avatar', files, fields, kind: 'img', prefix: `prof_avatar_${id}`, isCatalog: true,
  });
  if (avatarMedia) {
    if (!avatarMedia.ok) return { error: 'Avatar image must be JPG, PNG, or WEBP.' };
    avatar = avatarMedia.ref;
  } else if (f('avatarUrl', 500)) {
    avatar = normalizeCatalogUrl(f('avatarUrl', 500), 'img');
  }

  let banner = existing ? (existing.banner || '') : '';
  if (f('clearBanner') === 'yes') banner = '';
  const bannerMedia = await resolveUploadedMedia({
    field: 'banner', files, fields, kind: 'img', prefix: `prof_banner_${id}`, isCatalog: true,
  });
  if (bannerMedia) {
    if (!bannerMedia.ok) return { error: 'Banner image must be JPG, PNG, or WEBP.' };
    banner = bannerMedia.ref;
  } else if (f('bannerUrl', 500)) {
    banner = normalizeCatalogUrl(f('bannerUrl', 500), 'img');
  }

  const socials = parseJsonArray(fields.socials, 16)
    .map(s => ({
      platform: clean(s && s.platform, 32).toLowerCase() || 'link',
      label: clean(s && s.label, 60) || 'Link',
      url: safeLinkUrl(s && s.url),
    }))
    .filter(s => s.url);

  const tracks = parseJsonArray(fields.tracks, 24)
    .map(t => ({
      title: clean(t && t.title, 120),
      artist: clean(t && t.artist, 120),
      cover: t && t.cover ? normalizeCatalogUrl(clean(t.cover, 500), 'img') : '',
      url: safeLinkUrl(t && t.url),
      tag: clean(t && t.tag, 40),
      year: clean(t && t.year, 16) || '2026',
      category: clean(t && t.category, 32),
      desc: clean(t && t.desc, 300),
    }))
    .filter(t => t.title);

  const walkmanTracks = parseJsonArray(fields.walkmanTracks, 24)
    .map(w => ({
      title: clean(w && w.title, 120),
      artist: clean(w && w.artist, 120),
      audioUrl: w && w.audioUrl ? normalizeCatalogUrl(clean(w.audioUrl, 500), 'aud') : '',
    }))
    .filter(w => w.title && w.audioUrl);

  const collaborators = parseJsonArray(fields.collaborators, 16)
    .map(c => ({
      name: clean(c && c.name, 80),
      role: clean(c && c.role, 80),
      url: safeLinkUrl(c && c.url),
    }))
    .filter(c => c.name);

  const displayName = f('displayName', 100) || (existing ? existing.displayName : slug);
  const item = {
    id,
    slug,
    ownerUserId: opts.ownerUserId !== undefined ? opts.ownerUserId : (existing ? existing.ownerUserId || '' : ''),
    artistId: opts.artistId !== undefined ? opts.artistId : (f('artistId', 60) || (existing ? existing.artistId || '' : '')),
    displayName,
    handle: f('handle', 80) || (existing ? existing.handle || '' : `@${slug}`),
    division: opts.division ? normalizeDivision(opts.division) : normalizeDivision(f('division') || (existing ? existing.division : '')),
    role: f('role', 100) || (existing ? existing.role || '' : 'Recording Artist'),
    bio: f('bio', 1000),
    avatar,
    banner,
    socials,
    tracks,
    walkmanTracks,
    collaborators,
    updatedAt: new Date().toISOString(),
  };

  const idx = profiles.findIndex(p => p && p.id === id);
  if (idx >= 0) profiles[idx] = item;
  else profiles.push(item);
  db.write('profiles', profiles);
  return { profile: item, profiles };
}

api['GET /api/my-profile'] = async (req, res, user) => {
  if (!user) return json(res, 401, { error: 'Please sign in first.' });
  const customMatch = findCustomProfileForUser(user);
  const site = db.readSite();
  const catalogReleases = (site.releases || []).map(r => ({
    id: r.id,
    title: r.title,
    artist: r.artist,
    cover: r.cover,
    audioUrl: r.audioUrl || '',
    url: r.smartLinkUrl || r.spotify || r.appleMusic || r.youtube || '',
    type: r.type || 'SINGLE',
  }));
  if (customMatch) {
    return json(res, 200, { profile: buildCustomProfileData(customMatch.slug), customLocked: true, catalogReleases });
  }
  const profiles = db.read('profiles', []).filter(p => p && !CUSTOM_PROFILE_PAGES[p.slug]);
  const profile = findProfileForUser(profiles, user);
  json(res, 200, { profile, customLocked: false, catalogReleases });
};

api['POST /api/my-profile'] = async (req, res, user) => {
  if (!user) return json(res, 401, { error: 'Please sign in first.' });
  const customMatch = findCustomProfileForUser(user);
  const profiles = db.read('profiles', []);
  if (customMatch) {
    const existing = profiles.find(p => p && p.slug === customMatch.slug) || { id: customMatch.id, slug: customMatch.slug };
    const out = await buildSavedProfile(req, existing, {
      ownerUserId: user.id,
      division: customMatch.division,
      allowCustomSlug: true,
    });
    if (out.error) return json(res, 400, { error: out.error });
    return json(res, 200, { ok: true, profile: buildCustomProfileData(customMatch.slug) });
  }
  const regularProfiles = profiles.filter(p => p && !CUSTOM_PROFILE_PAGES[p.slug]);
  const existing = findProfileForUser(regularProfiles, user);
  const out = await buildSavedProfile(req, existing, {
    ownerUserId: user.id,
    division: user.role === 'admin' ? undefined : (user.division || 'Two-Twenty Volt Records'),
  });
  if (out.error) return json(res, 400, { error: out.error });
  json(res, 200, { ok: true, profile: out.profile });
};

api['POST /api/profile/upload-media'] = async (req, res, user) => {
  if (!user) return json(res, 401, { error: 'Please sign in first.' });
  const buf = await readBody(req, MAX_CMS_BYTES);
  const { fields, files } = parseMultipart(buf, req.headers['content-type']);
  const kind = clean(fields.kind, 10) === 'img' ? 'img' : 'aud';
  const media = await resolveUploadedMedia({
    field: 'file', files, fields, kind, prefix: `prof_${kind}_${newId()}`, isCatalog: true,
  });
  if (!media || !media.ok) {
    return json(res, 400, {
      error: kind === 'img'
        ? 'Invalid image file. Use JPG, PNG, or WEBP.'
        : 'Invalid audio file. Use MP3, WAV, FLAC, M4A, AAC, or OGG.',
    });
  }
  json(res, 200, { ok: true, url: media.ref });
};

api['POST /api/profile/fetch-spotify'] = async (req, res, user) => {
  if (!user) return json(res, 401, { error: 'Please sign in first.' });
  const { url } = await readJson(req);
  const raw = String(url || '').trim();
  let parsed;
  try { parsed = new URL(raw); } catch { return json(res, 400, { error: 'Enter a valid Spotify or 220link URL.' }); }

  let title = '';
  let artist = '';
  let coverUrl = '';
  let audioUrl = '';
  const targetUrl = parsed.toString();

  // 1. Spotify Track / Album URL
  const spMatch = /open\.spotify\.com\/(track|album)\/([A-Za-z0-9]+)/i.exec(targetUrl);
  if (spMatch) {
    const kind = spMatch[1].toLowerCase();
    const spId = spMatch[2];
    try {
      const oeRes = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(`https://open.spotify.com/${kind}/${spId}`)}`);
      if (oeRes.ok) {
        const oe = await oeRes.json();
        if (oe.title) title = String(oe.title).trim();
        if (oe.thumbnail_url) coverUrl = String(oe.thumbnail_url).trim();
      }
    } catch {}
    try {
      const emRes = await fetch(`https://open.spotify.com/embed/${kind}/${spId}`, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
      });
      if (emRes.ok) {
        const emHtml = await emRes.text();
        const pm = /"audioPreview":\{"url":"([^"]+)"\}/.exec(emHtml) || /"preview_url":"([^"]+)"/.exec(emHtml);
        if (pm) audioUrl = pm[1].replace(/\\u002F/g, '/');
        const subM = /"subtitle":"([^"]+)"/.exec(emHtml);
        if (subM && !artist) artist = subM[1].replace(/\\u0026/g, '&').trim();
        const ttlM = /"title":"([^"]+)"/.exec(emHtml);
        if (ttlM && !title) title = ttlM[1].replace(/\\u0026/g, '&').trim();
      }
    } catch {}
    if (!title && !coverUrl && !audioUrl) {
      return json(res, 404, { error: 'Could not fetch track details from that Spotify link.' });
    }
    return json(res, 200, { ok: true, title: title || 'Spotify Track', artist, coverUrl, audioUrl, url: targetUrl });
  }

  // 2. 220link.my.id URL
  if (/^(www\.)?220link\.my\.id$/i.test(parsed.hostname)) {
    try {
      const resp = await fetch(targetUrl, { headers: { 'User-Agent': 'TwoTwentyVoltRecords/2.0' } });
      if (!resp.ok) return json(res, 502, { error: `Failed to fetch 220link (HTTP ${resp.status}).` });
      const html = await resp.text();
      const pickMeta = prop => {
        const m = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']+)["']`, 'i').exec(html)
          || new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${prop}["']`, 'i').exec(html);
        return m ? m[1].replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim() : '';
      };
      const rawTitle = pickMeta('og:title');
      const sp = /^(.+?)\s*[-–—|•]\s*(.+)$/.exec(rawTitle);
      title = sp ? sp[1].trim() : rawTitle;
      artist = sp ? sp[2].trim() : '';
      coverUrl = pickMeta('og:image');
      const urls = Array.from(html.matchAll(/https?:\/\/[^\s"'<>\\)]+/gi), m => m[0].replace(/&amp;/g, '&'));
      const spLink = urls.find(u => /open\.spotify\.com\/(track|album)/i.test(u)) || '';
      const amLink = urls.find(u => /music\.apple\.com/i.test(u)) || '';
      if (amLink) {
        const amId = /[?&]i=(\d+)/.exec(amLink) || /\/(\d{6,})(?:\?|$)/.exec(amLink);
        if (amId) {
          const itRes = await fetch(`https://itunes.apple.com/lookup?id=${amId[1]}`);
          if (itRes.ok) {
            const itJson = await itRes.json();
            const hit = (itJson.results || []).find(x => x.previewUrl);
            if (hit) audioUrl = hit.previewUrl;
          }
        }
      }
      if (!audioUrl && spLink) {
        const m2 = /open\.spotify\.com\/(track|album)\/([A-Za-z0-9]+)/i.exec(spLink);
        if (m2) {
          const emRes = await fetch(`https://open.spotify.com/embed/${m2[1]}/${m2[2]}`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
          if (emRes.ok) {
            const emHtml = await emRes.text();
            const pm = /"audioPreview":\{"url":"([^"]+)"\}/.exec(emHtml) || /"preview_url":"([^"]+)"/.exec(emHtml);
            if (pm) audioUrl = pm[1].replace(/\\u002F/g, '/');
          }
        }
      }
      return json(res, 200, { ok: true, title: title || 'Release', artist, coverUrl, audioUrl, url: targetUrl });
    } catch {
      return json(res, 502, { error: 'Failed to fetch from 220link.my.id.' });
    }
  }

  return json(res, 400, { error: 'Only Spotify (open.spotify.com/track/...) or 220link.my.id URLs are supported.' });
};

api['GET /api/admin/profiles'] = requireStaff(async (req, res, me) => {
  const customList = Object.values(CUSTOM_PROFILE_PAGES).map(c => buildCustomProfileData(c.slug));
  const customSlugs = new Set(customList.map(c => c.slug));
  let list = [
    ...customList,
    ...db.read('profiles', []).filter(p => p && !customSlugs.has(p.slug)),
  ];
  if (me.role === 'division_manager') {
    const myDiv = normalizeDivision(me.division);
    list = list.filter(p => p && normalizeDivision(p.division) === myDiv);
  }
  json(res, 200, { profiles: list });
});

api['POST /api/admin/profiles'] = requireStaff(async (req, res, me) => {
  const ct = String(req.headers['content-type'] || '');
  const clonedReq = req;
  const buf = ct.includes('multipart/form-data') ? await readBody(req, MAX_CMS_BYTES) : null;
  const parsed = buf ? parseMultipart(buf, ct) : { fields: await readJson(clonedReq), files: {} };
  const targetId = clean(parsed.fields.id, 60);
  const profiles = db.read('profiles', []);
  const customById = Object.values(CUSTOM_PROFILE_PAGES).find(c => c.id === targetId);
  const existing = customById
    ? (profiles.find(p => p && p.slug === customById.slug) || { id: customById.id, slug: customById.slug, division: customById.division })
    : (targetId ? profiles.find(p => p && p.id === targetId) : null);
  if (me.role === 'division_manager' && existing && normalizeDivision(existing.division) !== normalizeDivision(me.division)) {
    return json(res, 403, { error: 'You can only edit profile pages in your own division.' });
  }
  // Re-build inline using already parsed fields/files
  const f = (k, max = 1000) => clean(parsed.fields[k], max);
  const rawSlug = customById ? customById.slug : (f('slug', 60) || (existing ? existing.slug : ''));
  const slug = cleanSlug(rawSlug);
  if (!slug || slug.length < 2) return json(res, 400, { error: 'URL slug must be at least 2 characters.' });
  if (RESERVED_SLUGS.has(slug)) return json(res, 400, { error: `URL "/${slug}" is reserved by the website.` });
  if (CUSTOM_PROFILE_PAGES[slug] && !customById) {
    return json(res, 403, { error: `URL "/${slug}" is a custom page. Edit it via its existing entry.` });
  }
  const dup = profiles.find(p => p && p.slug === slug && (!existing || p.id !== existing.id));
  if (dup) return json(res, 400, { error: `URL "/${slug}" is already taken.` });

  const id = existing ? existing.id : ('prof_' + newId());
  let avatar = existing ? (existing.avatar || '') : '';
  const avatarMedia = await resolveUploadedMedia({
    field: 'avatar', files: parsed.files, fields: parsed.fields, kind: 'img', prefix: `prof_avatar_${id}`, isCatalog: true,
  });
  if (avatarMedia) {
    if (!avatarMedia.ok) return json(res, 400, { error: 'Avatar image must be JPG, PNG, or WEBP.' });
    avatar = avatarMedia.ref;
  } else if (f('avatarUrl', 500)) {
    avatar = normalizeCatalogUrl(f('avatarUrl', 500), 'img');
  }
  let banner = existing ? (existing.banner || '') : '';
  if (f('clearBanner') === 'yes') banner = '';
  const bannerMedia = await resolveUploadedMedia({
    field: 'banner', files: parsed.files, fields: parsed.fields, kind: 'img', prefix: `prof_banner_${id}`, isCatalog: true,
  });
  if (bannerMedia) {
    if (!bannerMedia.ok) return json(res, 400, { error: 'Banner image must be JPG, PNG, or WEBP.' });
    banner = bannerMedia.ref;
  } else if (f('bannerUrl', 500)) {
    banner = normalizeCatalogUrl(f('bannerUrl', 500), 'img');
  }
  const socials = parseJsonArray(parsed.fields.socials, 16)
    .map(s => ({ platform: clean(s && s.platform, 32).toLowerCase() || 'link', label: clean(s && s.label, 60) || 'Link', url: safeLinkUrl(s && s.url) }))
    .filter(s => s.url);
  const tracks = parseJsonArray(parsed.fields.tracks, 24)
    .map(t => ({
      title: clean(t && t.title, 120),
      artist: clean(t && t.artist, 120),
      cover: t && t.cover ? normalizeCatalogUrl(clean(t.cover, 500), 'img') : '',
      url: safeLinkUrl(t && t.url),
      tag: clean(t && t.tag, 40),
      year: clean(t && t.year, 16) || '2026',
      category: clean(t && t.category, 32),
      desc: clean(t && t.desc, 300),
    }))
    .filter(t => t.title);
  const walkmanTracks = parseJsonArray(parsed.fields.walkmanTracks, 24)
    .map(w => ({ title: clean(w && w.title, 120), artist: clean(w && w.artist, 120), audioUrl: w && w.audioUrl ? normalizeCatalogUrl(clean(w.audioUrl, 500), 'aud') : '' }))
    .filter(w => w.title && w.audioUrl);
  const collaborators = parseJsonArray(parsed.fields.collaborators, 16)
    .map(c => ({ name: clean(c && c.name, 80), role: clean(c && c.role, 80), url: safeLinkUrl(c && c.url) }))
    .filter(c => c.name);

  const item = {
    id,
    slug,
    ownerUserId: parsed.fields.ownerUserId !== undefined ? f('ownerUserId', 80) : (existing ? existing.ownerUserId || '' : ''),
    artistId: parsed.fields.artistId !== undefined ? f('artistId', 60) : (existing ? existing.artistId || '' : ''),
    displayName: f('displayName', 100) || (existing ? existing.displayName : slug),
    handle: f('handle', 80) || (existing ? existing.handle || '' : `@${slug}`),
    division: me.role === 'division_manager' ? normalizeDivision(me.division) : normalizeDivision(f('division') || (existing ? existing.division : '')),
    role: f('role', 100) || (existing ? existing.role || '' : 'Recording Artist'),
    bio: f('bio', 1000),
    avatar,
    banner,
    socials,
    tracks,
    walkmanTracks,
    collaborators,
    updatedAt: new Date().toISOString(),
  };
  const idx = profiles.findIndex(p => p && p.id === id);
  if (idx >= 0) profiles[idx] = item;
  else profiles.push(item);
  db.write('profiles', profiles);
  json(res, 200, { ok: true, profile: item, profiles });
});

api['POST /api/admin/profiles/delete'] = requireStaff(async (req, res, me) => {
  const { id } = await readJson(req);
  if (Object.values(CUSTOM_PROFILE_PAGES).some(c => c.id === id)) {
    return json(res, 403, { error: 'Custom developer-managed profile pages cannot be deleted.' });
  }
  let profiles = db.read('profiles', []);
  const target = profiles.find(p => p && p.id === id);
  if (!target) return json(res, 404, { error: 'Profile not found.' });
  if (me.role === 'division_manager' && normalizeDivision(target.division) !== normalizeDivision(me.division)) {
    return json(res, 403, { error: 'You can only delete profile pages in your own division.' });
  }
  profiles = profiles.filter(p => p && p.id !== id);
  db.write('profiles', profiles);
  json(res, 200, { ok: true, profiles });
});

const SPA_ROUTES = new Set(['/', '/demo', '/releases', '/artists', '/about', '/contact', '/catalog', '/releaseform', '/release-form', '/artist', '/artist/release', '/login', '/admin']);

const handleRequest = async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);

    if (SUPA_ON) {
      const seg = pathname.replace(/^\/+|\/+$/g, '');
      const isSlugCandidate = seg && !seg.includes('/') && !/\.[a-z0-9]{1,8}$/i.test(seg) && !RESERVED_SLUGS.has(seg.toLowerCase());
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        await supaRefresh(true);
      } else if (pathname.startsWith('/api/') || pathname === '/admin' || pathname === '/artist-hub' || pathname.startsWith('/files/') || isSlugCandidate) {
        await supaRefresh(false);
      }
    }

    if (pathname.startsWith('/api/')) {
      if (req.method !== 'GET' && !sameOrigin(req)) return json(res, 403, { error: 'Bad origin' });
      const h = api[`${req.method} ${pathname}`];
      if (!h) return json(res, 404, { error: 'Endpoint tidak ditemukan' });
      const user = getUser(req);
      return await h(req, res, user);
    }

    if (pathname.startsWith('/catalog-media/')) {
      const rel = pathname.slice('/catalog-media/'.length);
      if (parseDriveRef(rel)) {
        return await serveDriveRef(req, res, rel, Boolean(url.searchParams.get('download')));
      }
      const p = safeJoin(CATALOG_UPLOAD_DIR, rel);
      if (p && fs.existsSync(p)) {
        return serveFile(req, res, p, { 'Cache-Control': 'public, max-age=86400' });
      }
      if (SUPA_ON && rel) {
        return redirect(res, `${SUPA_URL}/storage/v1/object/public/media/${encodeURIComponent(rel)}`);
      }
      return notFound(res);
    }

    if (pathname.startsWith('/files/')) {
      const user = getUser(req);
      if (!user) return notFound(res);
      const rel = pathname.slice('/files/'.length);
      if (!rel) return notFound(res);
      const relDrive = parseDriveRef(rel);
      if (user.role !== 'admin') {
        const matchRef = v => v === rel || Boolean(relDrive && (parseDriveRef(v) || {}).id === relDrive.id);
        const own = db.read('releases', []).some(r => r.userId === user.id && (matchRef(r.cover) || (r.tracks || []).some(t => matchRef(t.file))));
        if (!own) return notFound(res);
      }
      const dl = Boolean(url.searchParams.get('download'));
      if (relDrive) {
        return await serveDriveRef(req, res, rel, dl);
      }
      const p = safeJoin(UPLOAD_DIR, rel);
      if (!p) return notFound(res);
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
      if (!isStaff(user)) return redirect(res, '/');
      return serveFile(req, res, path.join(PUBLIC_DIR, 'index.html'), { 'Cache-Control': 'no-store' });
    }

    if (SPA_ROUTES.has(pathname)) {
      return serveFile(req, res, path.join(PUBLIC_DIR, 'index.html'), { 'Cache-Control': 'no-cache, no-store, must-revalidate' });
    }

    // Dynamic public artist profile / link-in-bio page at /:slug (with server-side OG tags for Discord & WhatsApp)
    const rawSeg = pathname.replace(/^\/+|\/+$/g, '');
    if (rawSeg && !rawSeg.includes('/') && !/\.[a-z0-9]{1,8}$/i.test(rawSeg)) {
      const slug = cleanSlug(rawSeg);
      if (slug && !RESERVED_SLUGS.has(slug)) {
        const isCustom = Boolean(CUSTOM_PROFILE_PAGES[slug]);
        const crewPl = isCustom ? await fetch4KsatriaPlaylist().catch(() => null) : null;
        const profile = isCustom
          ? buildCustomProfileData(slug, crewPl)
          : db.read('profiles', []).find(p => p && p.slug === slug);
        if (profile) {
          const tplPath = slug === 'hancifer'
            ? path.join(ROOT, 'views', 'profiles', 'hancifer.html')
            : path.join(ROOT, 'views', 'profile.html');
          if (fs.existsSync(tplPath)) {
            let html = fs.readFileSync(tplPath, 'utf8');
            const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() || (req.socket.encrypted ? 'https' : 'http');
            const host = String(req.headers['x-forwarded-host'] || req.headers.host || '220voltrecords.asia').split(',')[0].trim();
            const origin = `${proto}://${host}`;
            const pageUrl = `${origin}/${profile.slug}`;
            const ogImgRaw = profile.ogImage || profile.avatar || profile.banner || '/assets/logo-white.png';
            const ogImg = /^https?:\/\//i.test(ogImgRaw) ? ogImgRaw : `${origin}${ogImgRaw.startsWith('/') ? '' : '/'}${ogImgRaw}`;
            const ogTitle = `${profile.displayName} • Two-Twenty Volt Records`;
            const ogDesc = (profile.bio || `${profile.role || 'Artist'} • ${profile.division || 'Two-Twenty Volt Records'}`).slice(0, 220);
            const metaTags = [
              `<title>${escAttr(ogTitle)}</title>`,
              `<meta name="description" content="${escAttr(ogDesc)}" />`,
              `<meta property="og:type" content="profile" />`,
              `<meta property="og:site_name" content="Two-Twenty Volt Records" />`,
              `<meta property="og:title" content="${escAttr(ogTitle)}" />`,
              `<meta property="og:description" content="${escAttr(ogDesc)}" />`,
              `<meta property="og:url" content="${escAttr(pageUrl)}" />`,
              `<meta property="og:image" content="${escAttr(ogImg)}" />`,
              `<meta property="og:image:width" content="576" />`,
              `<meta property="og:image:height" content="576" />`,
              `<meta name="twitter:card" content="summary" />`,
              `<meta name="twitter:title" content="${escAttr(ogTitle)}" />`,
              `<meta name="twitter:description" content="${escAttr(ogDesc)}" />`,
              `<meta name="twitter:image" content="${escAttr(ogImg)}" />`,
            ].join('\n  ');
            const siteSnap = db.readSite();
            const enrichedProfile = {
              ...profile,
              labelSocials: {
                instagram: (siteSnap.about && siteSnap.about.instagram) || 'https://instagram.com',
                youtube: (siteSnap.about && siteSnap.about.youtube) || 'https://youtube.com',
                spotify: (siteSnap.about && siteSnap.about.spotify) || 'https://open.spotify.com',
              },
              tracks: (Array.isArray(profile.tracks) ? profile.tracks : []).map(t => {
                const matchedRel = (siteSnap.releases || []).find(r =>
                  String(r.title || '').toLowerCase() === String(t.title || '').toLowerCase()
                );
                return {
                  ...t,
                  audioUrl: t.audioUrl || (matchedRel && matchedRel.audioUrl) || '',
                  division: (matchedRel && matchedRel.division) || profile.division || 'Two-Twenty Volt Records',
                };
              }),
            };
            const safeJson = JSON.stringify(enrichedProfile).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
            html = html
              .replace('<!--__OG_META__-->', metaTags)
              .replace('<!--__PROFILE_BOOT__-->', `<script>window.__PROFILE_DATA__ = ${safeJson};</script>`);
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache, no-store, must-revalidate' });
            res.end(html);
            return;
          }
        }
      }
    }

    const p = safeJoin(PUBLIC_DIR, pathname);
    if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
      const hasFileExt = /\.[a-z0-9]{1,8}$/i.test(pathname);
      if (!hasFileExt && !pathname.startsWith('/api/')) {
        const idxPath = path.join(PUBLIC_DIR, 'index.html');
        if (fs.existsSync(idxPath)) {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
          fs.createReadStream(idxPath).pipe(res);
          return;
        }
      }
      return notFound(res);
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
