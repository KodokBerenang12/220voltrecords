param([int]$Port = 3000, [switch]$NoBrowser)
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path

$csharp = @'
using System;
using System.Collections;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Sockets;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;

public class TwoTwentyVoltServer {
    private readonly string Root;
    private readonly string PublicDir;
    private readonly string DataDir;
    private readonly string UploadDir;
    private readonly string CatalogUploadDir;
    private readonly int Port;
    private TcpListener Listener;
    private volatile bool Running = true;
    private readonly object DbLock = new object();
    private readonly Dictionary<string, List<Dictionary<string, object>>> ListCache = new Dictionary<string, List<Dictionary<string, object>>>(StringComparer.OrdinalIgnoreCase);
    private Dictionary<string, object> SiteCache = null;
    private readonly ConcurrentDictionary<string, SessionInfo> Sessions = new ConcurrentDictionary<string, SessionInfo>();

    private class SessionInfo { public string UserId; public DateTime Expires; }
    private class PartFile { public string Field; public string Filename; public string ContentType; public byte[] Data; }

    private static readonly HashSet<string> AudioExt = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { ".mp3",".wav",".flac",".m4a",".aac",".ogg",".aiff",".aif" };
    private static readonly HashSet<string> ImageExt = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { ".jpg",".jpeg",".png",".webp" };
    private static readonly HashSet<string> SpaRoutes = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { "/","/demo","/releases","/artists","/about","/contact","/catalog","/releaseform","/release-form","/artist","/artist/release","/login" };

    public TwoTwentyVoltServer(string root, int port) {
        Root = Path.GetFullPath(root);
        PublicDir = Path.Combine(Root, "public");
        DataDir = Path.Combine(Root, "data");
        UploadDir = Path.Combine(Root, "uploads");
        CatalogUploadDir = Path.Combine(UploadDir, "catalog");
        Port = port;

        Directory.CreateDirectory(DataDir);
        Directory.CreateDirectory(Path.Combine(UploadDir, "demos"));
        Directory.CreateDirectory(Path.Combine(UploadDir, "releases"));
        Directory.CreateDirectory(CatalogUploadDir);
        SeedAccounts();
        ReadSite();
    }

    private static Dictionary<string, object> Map(params object[] kv) {
        var d = new Dictionary<string, object>();
        for (int i = 0; i + 1 < kv.Length; i += 2) d[Convert.ToString(kv[i])] = kv[i + 1];
        return d;
    }

    private static object Val(IDictionary d, string k, object defVal = null) {
        if (d == null || !d.Contains(k) || d[k] == null) return defVal;
        return d[k];
    }

    private static string Str(IDictionary d, string k, string defVal = "") {
        object v = Val(d, k, null);
        return v == null ? defVal : Convert.ToString(v);
    }

    private static string NormalizeDivision(string raw) {
        string s = (raw ?? "").Trim();
        return s.IndexOf("haze", StringComparison.OrdinalIgnoreCase) >= 0 ? "Haze Division" : "Two-Twenty Volt Records";
    }

    private JavaScriptSerializer Json() {
        var s = new JavaScriptSerializer();
        s.MaxJsonLength = int.MaxValue;
        return s;
    }

    private List<Dictionary<string, object>> ReadDb(string name) {
        lock (DbLock) {
            List<Dictionary<string, object>> cached;
            if (ListCache.TryGetValue(name, out cached)) return cached;
            string f = Path.Combine(DataDir, name + ".json");
            if (!File.Exists(f)) {
                var empty = new List<Dictionary<string, object>>();
                ListCache[name] = empty;
                return empty;
            }
            try {
                var raw = File.ReadAllText(f, Encoding.UTF8);
                var arr = Json().Deserialize<List<Dictionary<string, object>>>(raw) ?? new List<Dictionary<string, object>>();
                ListCache[name] = arr;
                return arr;
            } catch {
                var fallback = new List<Dictionary<string, object>>();
                ListCache[name] = fallback;
                return fallback;
            }
        }
    }

    private void WriteDb(string name, List<Dictionary<string, object>> data) {
        lock (DbLock) {
            ListCache[name] = data;
            string f = Path.Combine(DataDir, name + ".json");
            string tmp = f + ".tmp";
            File.WriteAllText(tmp, Json().Serialize(data), Encoding.UTF8);
            if (File.Exists(f)) File.Delete(f);
            File.Move(tmp, f);
        }
    }

    private Dictionary<string, object> DefaultSite() {
        var releases = new List<Dictionary<string, object>> {
            Map("id","rel1","cat","TTVR-001","type","SINGLE","division","Two-Twenty Volt Records","artistId","art1","artist","KAZE","title","OVERLOAD","date","2026","featured",true,"producerCredit","Prod. VORTEX \u2022 Out Now on All Digital Platforms","cover","/assets/img/cover1.jpg","audioUrl","","bpm",142,"rootHz",55.0,"desc","Anthem Hip-Hop dan Trap berenergi tinggi dengan bassline 808 agresif serta rima tajam tentang ambisi skena bawah tanah.","spotify","https://open.spotify.com","appleMusic","https://music.apple.com","youtube","https://music.youtube.com","downloadUrl",""),
            Map("id","rel2","cat","TTVR-002","type","EP","division","Haze Division","artistId","art2","artist","NYX","title","VELVET SHADOWS EP","date","2026","featured",false,"producerCredit","Haze Division \u2022 4-Track Nocturnal R&B EP","cover","/assets/img/cover2.jpg","audioUrl","","bpm",96,"rootHz",65.41,"desc","4-track Alternative R&B EP bernuansa nocturnal dari Haze Division dengan vokal berlapis dan produksi minimalis yang intim.","spotify","https://open.spotify.com","appleMusic","https://music.apple.com","youtube","https://music.youtube.com","downloadUrl",""),
            Map("id","rel3","cat","TTVR-003","type","ALBUM","division","Haze Division","artistId","art3","artist","VORTEX","title","CONCRETE ANALOG","date","2026","featured",false,"producerCredit","Haze Division \u2022 Experimental Club LP","cover","/assets/img/cover3.jpg","audioUrl","","bpm",126,"rootHz",49.0,"desc","Album produser eksperimental yang memadukan tekstur vinyl analog, UK Garage, dan desain frekuensi bass klub malam.","spotify","https://open.spotify.com","appleMusic","https://music.apple.com","youtube","https://music.youtube.com","downloadUrl",""),
            Map("id","rel4","cat","TTVR-004","type","SINGLE","division","Two-Twenty Volt Records","artistId","art4","artist","RAKA & ZED","title","ROOFTOP CYPHER","date","2026","featured",false,"producerCredit","Two-Twenty Volt Records \u2022 Boom-Bap Single","cover","/assets/img/cover4.jpg","audioUrl","","bpm",92,"rootHz",58.27,"desc","Single kolaborasi duo rapper dengan ketukan boom-bap modern, bar bergantian tanpa jeda, dan atmosfer jalanan malam.","spotify","https://open.spotify.com","appleMusic","https://music.apple.com","youtube","https://music.youtube.com","downloadUrl","")
        };
        var artists = new List<Dictionary<string, object>> {
            Map("id","art1","name","KAZE","division","Two-Twenty Volt Records","role","Rapper / Songwriter","photo","/assets/img/artist1.jpg","ig","@kaze.official","spotify","https://open.spotify.com","audioUrl","","bio","Lahir dari skena klab bawah tanah, KAZE dikenal lewat flow presisi tinggi, diksi bilingual yang lugas, serta produksi trap tajam yang menjadi identitas utama Two-Twenty Volt Records.","tracks",new string[]{"OVERLOAD","BLACKOUT MODE","NORTHSIDE SIGNAL"}),
            Map("id","art2","name","NYX","division","Haze Division","role","R&B Vocalist / Producer","photo","/assets/img/artist2.jpg","ig","@nyx.official","spotify","https://open.spotify.com","audioUrl","","bio","Vokalis dan penulis lagu R&B kontemporer di bawah naungan Haze Division dengan karakter suara smoky dan aransemen neo-soul gelap yang menjembatani musik elektronik malam.","tracks",new string[]{"VELVET SHADOWS EP","2AM TRANSIT","NOCTURNE PULSE"}),
            Map("id","art3","name","VORTEX","division","Haze Division","role","Executive Producer / DJ","photo","/assets/img/artist3.jpg","ig","@vortex.sound","spotify","https://open.spotify.com","audioUrl","","bio","Arsitek suara dan turntablist eksperimental di Haze Division yang menggabungkan sampling piringan hitam klasik dengan desain bass masa depan.","tracks",new string[]{"CONCRETE ANALOG","STATIC PULSE","SUB ZERO DUB"}),
            Map("id","art4","name","RAKA & ZED","division","Two-Twenty Volt Records","role","Hip-Hop Duo","photo","/assets/img/artist4.jpg","ig","@rakazed.official","spotify","https://open.spotify.com","audioUrl","","bio","Duo hip-hop dengan chemistry panggung eksplosif di Two-Twenty Volt Records yang memadukan lirik realita urban, ketukan drum berat, dan kultur kolektif jalanan.","tracks",new string[]{"ROOFTOP CYPHER","VOLTAGE RUNNERS","CONCRETE JUNGLE"})
        };
        var stats = new List<Dictionary<string, object>> {
            Map("num","150+","label","GLOBAL DSP PLATFORMS"),
            Map("num","02","label","OFFICIAL LABEL DIVISIONS"),
            Map("num","24/7","label","A&R DEMO CURATION"),
            Map("num","100%","label","ARTIST-FIRST TRANSPARENCY")
        };
        var about = Map(
            "eyebrow","MANIFESTO // LABEL PROFILE",
            "title","ABOUT TWO-TWENTY VOLT RECORDS",
            "lead","Two-Twenty Volt Records adalah label rekaman independen dengan standar eksekusi major label yang didirikan untuk menyalurkan energi mentah musik Hip-Hop, R&B, Electronic, dan Urban ke pasar global.",
            "para1","Bersama divisi kreatif dan eksperimental kami, Haze Division, Two-Twenty Volt Records menangani pengembangan karakter artist (A&R), produksi eksekutif, distribusi DSP global (Spotify, Apple Music, YouTube Music, TikTok), hingga manajemen hak cipta dan publishing secara transparan.",
            "para2","Kami percaya bahwa musik terbaik lahir dari kebebasan kreatif yang didukung infrastruktur rilis yang presisi. Setiap katalog yang keluar di bawah bendera Two-Twenty Volt Records maupun Haze Division dikurasi ketat untuk meninggalkan jejak jangka panjang.",
            "stats",stats,
            "hqTitle","HEADQUARTERS & BUSINESS INQUIRIES",
            "hqDesc","Booking, Brand Partnership, Sync Licensing & Press Media:",
            "hqContact","CONTACT@TWOTWENTYVOLTRECORDS.COM \u2022 @TWOTWENTYVOLTRECORDS",
            "instagram","https://instagram.com",
            "youtube","https://youtube.com",
            "spotify","https://open.spotify.com",
            "tiktok","https://tiktok.com"
        );
        return Map("releases", releases, "artists", artists, "about", about);
    }

    private static List<Dictionary<string, object>> AsDictList(object raw) {
        var outList = new List<Dictionary<string, object>>();
        var enumerable = raw as IEnumerable;
        if (enumerable == null) return outList;
        foreach (var item in enumerable) {
            var d = item as Dictionary<string, object>;
            if (d != null) { outList.Add(d); continue; }
            var idic = item as IDictionary;
            if (idic != null) {
                var conv = new Dictionary<string, object>();
                foreach (DictionaryEntry de in idic) conv[Convert.ToString(de.Key)] = de.Value;
                outList.Add(conv);
            }
        }
        return outList;
    }

    private static Dictionary<string, object> AsDict(object raw) {
        var d = raw as Dictionary<string, object>;
        if (d != null) return d;
        var idic = raw as IDictionary;
        var conv = new Dictionary<string, object>();
        if (idic != null) {
            foreach (DictionaryEntry de in idic) conv[Convert.ToString(de.Key)] = de.Value;
        }
        return conv;
    }

    private Dictionary<string, object> ReadSite() {
        lock (DbLock) {
            if (SiteCache != null) return SiteCache;
            string f = Path.Combine(DataDir, "site.json");
            if (!File.Exists(f)) {
                SiteCache = DefaultSite();
                WriteSite(SiteCache);
                return SiteCache;
            }
            try {
                var raw = File.ReadAllText(f, Encoding.UTF8);
                var parsed = Json().Deserialize<Dictionary<string, object>>(raw);
                if (parsed == null) {
                    SiteCache = DefaultSite();
                    WriteSite(SiteCache);
                    return SiteCache;
                }
                parsed["releases"] = AsDictList(Val(parsed, "releases"));
                parsed["artists"] = AsDictList(Val(parsed, "artists"));
                parsed["about"] = AsDict(Val(parsed, "about"));
                SiteCache = parsed;
                return SiteCache;
            } catch {
                SiteCache = DefaultSite();
                WriteSite(SiteCache);
                return SiteCache;
            }
        }
    }

    private void WriteSite(Dictionary<string, object> site) {
        lock (DbLock) {
            SiteCache = site;
            string f = Path.Combine(DataDir, "site.json");
            string tmp = f + ".tmp";
            File.WriteAllText(tmp, Json().Serialize(site), Encoding.UTF8);
            if (File.Exists(f)) File.Delete(f);
            File.Move(tmp, f);
        }
    }

    private static string NewHex(int bytes) {
        byte[] b = new byte[bytes];
        using (var rng = RandomNumberGenerator.Create()) rng.GetBytes(b);
        var sb = new StringBuilder(bytes * 2);
        foreach (byte x in b) sb.Append(x.ToString("x2"));
        return sb.ToString();
    }

    private static byte[] FromHex(string hex) {
        byte[] b = new byte[hex.Length / 2];
        for (int i = 0; i < b.Length; i++) b[i] = Convert.ToByte(hex.Substring(i * 2, 2), 16);
        return b;
    }

    private static string Pbkdf2Sha256(string password, string saltHex) {
        byte[] salt = FromHex(saltHex);
        byte[] pwBytes = Encoding.UTF8.GetBytes(password ?? "");
        using (var hmac = new HMACSHA256(pwBytes)) {
            byte[] saltBlock = new byte[salt.Length + 4];
            Buffer.BlockCopy(salt, 0, saltBlock, 0, salt.Length);
            saltBlock[salt.Length + 3] = 1;
            byte[] u = hmac.ComputeHash(saltBlock);
            byte[] dk = (byte[])u.Clone();
            for (int iter = 1; iter < 100000; iter++) {
                u = hmac.ComputeHash(u);
                for (int j = 0; j < 32; j++) dk[j] ^= u[j];
            }
            var sb = new StringBuilder(64);
            foreach (byte x in dk) sb.Append(x.ToString("x2"));
            return sb.ToString();
        }
    }

    private static void SetPassword(Dictionary<string, object> u, string pw) {
        string salt = NewHex(16);
        u["salt"] = salt;
        u["hash"] = Pbkdf2Sha256(pw, salt);
        u["algo"] = "pbkdf2-sha256";
    }

    private static bool VerifyPassword(string pw, Dictionary<string, object> u) {
        if (u == null || !u.ContainsKey("salt") || !u.ContainsKey("hash")) return false;
        string expected = Convert.ToString(u["hash"]);
        string computed = Pbkdf2Sha256(pw ?? "", Convert.ToString(u["salt"]));
        if (expected.Length != computed.Length) return false;
        int diff = 0;
        for (int i = 0; i < expected.Length; i++) diff |= expected[i] ^ computed[i];
        return diff == 0;
    }

    private void SeedAccounts() {
        string usersPath = Path.Combine(DataDir, "users.json");
        bool firstRun = !File.Exists(usersPath);
        var users = ReadDb("users");
        if (!users.Any(u => Str(u, "role") == "admin")) {
            var admin = Map("id", NewHex(8), "username", "admin", "name", "Two-Twenty Volt Records Admin",
                "role", "admin", "active", true, "createdAt", DateTime.UtcNow.ToString("o"));
            SetPassword(admin, "hanciferganteng");
            users.Add(admin);
            Console.WriteLine("  [!] Admin account ready   ->  username: admin   | password: hanciferganteng");
        } else {
            var existingAdmin = users.FirstOrDefault(u => Str(u, "role") == "admin" && Str(u, "username").ToLowerInvariant() == "admin");
            if (existingAdmin != null) SetPassword(existingAdmin, "hanciferganteng");
        }
        if (!users.Any(u => Str(u, "username").ToLowerInvariant() == "admin1")) {
            var admin1 = Map("id", NewHex(8), "username", "admin1", "name", "Two-Twenty Volt Records Admin 1",
                "role", "admin", "active", true, "createdAt", DateTime.UtcNow.ToString("o"));
            SetPassword(admin1, "hancifer");
            users.Add(admin1);
        }
        if (firstRun && !users.Any(u => Str(u, "role") == "artist")) {
            var art = Map("id", NewHex(8), "username", "kaze", "name", "KAZE",
                "role", "artist", "active", true, "createdAt", DateTime.UtcNow.ToString("o"));
            SetPassword(art, "artist220v");
            users.Add(art);
            Console.WriteLine("  [!] Sample Artist ready   ->  username: kaze    | password: artist220v");
        }
        WriteDb("users", users);
    }

    public void Start() {
        Listener = new TcpListener(IPAddress.Loopback, Port);
        Listener.Start();
        AcceptLoop();
    }

    public void StartBackground() {
        Listener = new TcpListener(IPAddress.Loopback, Port);
        Listener.Start();
        var t = new Thread(AcceptLoop);
        t.IsBackground = true;
        t.Start();
    }

    private void AcceptLoop() {
        while (Running) {
            try {
                var client = Listener.AcceptTcpClient();
                ThreadPool.QueueUserWorkItem(_ => HandleClient(client));
            } catch { if (!Running) break; }
        }
    }

    public void Stop() { Running = false; try { Listener.Stop(); } catch {} }

    private static string ReadLineAscii(Stream s) {
        var ms = new MemoryStream();
        int b;
        while ((b = s.ReadByte()) != -1) {
            if (b == '\n') break;
            if (b != '\r') ms.WriteByte((byte)b);
            if (ms.Length > 16384) break;
        }
        if (b == -1 && ms.Length == 0) return null;
        return Encoding.UTF8.GetString(ms.ToArray());
    }

    private void HandleClient(TcpClient client) {
        using (client)
        using (var netStream = client.GetStream()) {
            netStream.ReadTimeout = 60000;
            netStream.WriteTimeout = 60000;
            ProcessStreams(netStream, netStream);
        }
    }

    public byte[] HandleRawHttpForTest(byte[] rawReq) {
        using (var inp = new MemoryStream(rawReq))
        using (var outp = new MemoryStream()) {
            ProcessStreams(inp, outp);
            return outp.ToArray();
        }
    }

    public void ProcessStreams(Stream inStream, Stream stream) {
        try {
            string reqLine = ReadLineAscii(inStream);
            if (string.IsNullOrEmpty(reqLine)) return;
            var parts = reqLine.Split(' ');
            if (parts.Length < 2) return;
            string method = parts[0].ToUpperInvariant();
            string rawTarget = parts[1];

            var headers = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
            string line;
            while (!string.IsNullOrEmpty(line = ReadLineAscii(inStream))) {
                int idx = line.IndexOf(':');
                if (idx > 0) headers[line.Substring(0, idx).Trim()] = line.Substring(idx + 1).Trim();
            }

            long contentLen = 0;
            if (headers.ContainsKey("Content-Length")) long.TryParse(headers["Content-Length"], out contentLen);
            if (contentLen > 520L * 1024 * 1024) {
                SendJson(stream, 413, Map("error", "Ukuran file melebihi batas maksimum."));
                return;
            }

            byte[] body = new byte[contentLen];
            int readTotal = 0;
            while (readTotal < contentLen) {
                int r = inStream.Read(body, readTotal, (int)Math.Min(65536, contentLen - readTotal));
                if (r <= 0) break;
                readTotal += r;
            }

            string pathOnly = rawTarget;
            string query = "";
            int qIdx = rawTarget.IndexOf('?');
            if (qIdx >= 0) { pathOnly = rawTarget.Substring(0, qIdx); query = rawTarget.Substring(qIdx + 1); }
            string pathname = Uri.UnescapeDataString(pathOnly);

            if (pathname.StartsWith("/api/", StringComparison.OrdinalIgnoreCase)) {
                var user = GetSessionUser(headers);
                HandleApi(stream, method, pathname, headers, body, user);
                return;
            }

            if (pathname.StartsWith("/catalog-media/", StringComparison.OrdinalIgnoreCase)) {
                string relMedia = pathname.Substring(15).Replace('/', Path.DirectorySeparatorChar);
                string fullMedia = SafeJoin(CatalogUploadDir, relMedia);
                if (fullMedia == null) { SendStatus(stream, 404, "Not Found"); return; }
                ServeFile(stream, method, fullMedia, headers, false, "public, max-age=86400");
                return;
            }

            if (pathname.Equals("/artist-hub", StringComparison.OrdinalIgnoreCase)) {
                var user = GetSessionUser(headers);
                if (user == null) { SendRedirect(stream, "/?login=1"); return; }
                ServeFile(stream, method, Path.Combine(Root, "views", "artist-hub.html"), headers, false, "no-store");
                return;
            }

            if (pathname.Equals("/admin", StringComparison.OrdinalIgnoreCase)) {
                var user = GetSessionUser(headers);
                if (user == null) { SendRedirect(stream, "/?login=admin"); return; }
                if (Str(user, "role") != "admin") { SendRedirect(stream, "/"); return; }
                ServeFile(stream, method, Path.Combine(PublicDir, "index.html"), headers, false, "no-store");
                return;
            }

            if (pathname.StartsWith("/files/", StringComparison.OrdinalIgnoreCase)) {
                var user = GetSessionUser(headers);
                string rel = pathname.Substring(7).Replace('/', Path.DirectorySeparatorChar);
                string full = SafeJoin(UploadDir, rel);
                if (full == null || user == null) { SendStatus(stream, 404, "Not Found"); return; }
                if (Str(user, "role") != "admin") {
                    string relNorm = pathname.Substring(7);
                    string uid = Str(user, "id");
                    bool own = ReadDb("releases").Any(r =>
                        Str(r, "userId") == uid &&
                        (Str(r, "cover") == relNorm || HasTrackFile(r, relNorm)));
                    if (!own) { SendStatus(stream, 404, "Not Found"); return; }
                }
                bool dl = query.IndexOf("download=", StringComparison.OrdinalIgnoreCase) >= 0;
                ServeFile(stream, method, full, headers, dl, "private, max-age=300");
                return;
            }

            if (SpaRoutes.Contains(pathname)) {
                ServeFile(stream, method, Path.Combine(PublicDir, "index.html"), headers, false, "no-cache");
                return;
            }

            string pubFile = SafeJoin(PublicDir, pathname.TrimStart('/').Replace('/', Path.DirectorySeparatorChar));
            if (pubFile != null && File.Exists(pubFile)) {
                ServeFile(stream, method, pubFile, headers, false, "public, max-age=3600");
            } else {
                ServeFile(stream, method, Path.Combine(PublicDir, "index.html"), headers, false, "no-cache");
            }
        } catch (Exception ex) {
            try { SendJson(stream, 500, Map("error", ex.Message)); } catch {}
        }
    }

    private static bool HasTrackFile(Dictionary<string, object> r, string relNorm) {
        if (!r.ContainsKey("tracks") || r["tracks"] == null) return false;
        var list = r["tracks"] as IEnumerable;
        if (list == null) return false;
        foreach (var item in list) {
            var d = item as IDictionary;
            if (d != null && d.Contains("file") && Convert.ToString(d["file"]) == relNorm) return true;
        }
        return false;
    }

    private Dictionary<string, object> GetSessionUser(Dictionary<string, string> headers) {
        if (!headers.ContainsKey("Cookie")) return null;
        string sid = null;
        foreach (var part in headers["Cookie"].Split(';')) {
            int i = part.IndexOf('=');
            if (i > 0 && part.Substring(0, i).Trim() == "sid") sid = Uri.UnescapeDataString(part.Substring(i + 1).Trim());
        }
        if (string.IsNullOrEmpty(sid)) return null;
        SessionInfo s;
        if (!Sessions.TryGetValue(sid, out s)) return null;
        if (s.Expires < DateTime.UtcNow) { SessionInfo rem; Sessions.TryRemove(sid, out rem); return null; }
        return ReadDb("users").FirstOrDefault(u => Str(u, "id") == s.UserId && Convert.ToBoolean(Val(u, "active", false)));
    }

    private static Dictionary<string, object> PublicUser(Dictionary<string, object> u) {
        if (u == null) return null;
        return Map("id", u["id"], "username", u["username"], "name", u["name"], "role", u["role"], "division", NormalizeDivision(Str(u, "division")));
    }

    private static string Clean(object v, int max = 500) {
        string s = Convert.ToString(v ?? "").Trim();
        return s.Length > max ? s.Substring(0, max) : s;
    }

    private static string SafeName(string n) {
        string s = Regex.Replace(n ?? "file", @"[^\w.\- ]+", "_");
        s = Regex.Replace(s, @"\s+", "_");
        return s.Length > 120 ? s.Substring(s.Length - 120) : s;
    }

    private void HandleApi(Stream stream, string method, string path, Dictionary<string, string> headers, byte[] body, Dictionary<string, object> user) {
        string key = method + " " + path.ToLowerInvariant();
        var j = Json();

        if (key == "GET /api/site") {
            SendJson(stream, 200, ReadSite());
            return;
        }

        if (key == "GET /api/me") {
            SendJson(stream, 200, Map("user", PublicUser(user)));
            return;
        }

        if (key == "POST /api/login") {
            var data = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
            string ident = Clean(Val(data, "email", ""), 120).ToLowerInvariant();
            if (string.IsNullOrEmpty(ident)) ident = Clean(Val(data, "username", ""), 60).ToLowerInvariant();
            string pw = Str(data, "password");
            var found = string.IsNullOrEmpty(ident) ? null : ReadDb("users").FirstOrDefault(u =>
                (ident == "admin" || ident == "admin1")
                    ? (Str(u, "role") == "admin" && Str(u, "username").ToLowerInvariant() == ident)
                    : (Str(u, "email").ToLowerInvariant() == ident));
            if (found == null || !Convert.ToBoolean(Val(found, "active", false)) || !VerifyPassword(pw, found)) {
                SendJson(stream, 401, Map("error", "Invalid email or password."));
                return;
            }
            string token = NewHex(32);
            Sessions[token] = new SessionInfo { UserId = Str(found, "id"), Expires = DateTime.UtcNow.AddDays(7) };
            SendJson(stream, 200, Map("user", PublicUser(found)),
                "sid=" + token + "; HttpOnly; Path=/; SameSite=Lax; Max-Age=604800");
            return;
        }

        if (key == "POST /api/logout") {
            SendJson(stream, 200, Map("ok", true), "sid=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0");
            return;
        }

        if (key == "POST /api/forgot-password") {
            var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
            string email = Clean(Val(d, "email", ""), 120).ToLowerInvariant();
            var found = string.IsNullOrEmpty(email) ? null : ReadDb("users").FirstOrDefault(u =>
                Convert.ToBoolean(Val(u, "active", false)) && Str(u, "email").ToLowerInvariant() == email);
            if (found != null) {
                string rtoken = NewHex(32);
                Sessions["reset:" + rtoken] = new SessionInfo { UserId = Str(found, "id"), Expires = DateTime.UtcNow.AddMinutes(30) };
                string host = "localhost:3000";
                string resetUrl = "http://" + host + "/?reset=" + rtoken;
                Console.WriteLine("\n  [PASSWORD RESET] " + email + " -> " + resetUrl + "\n");
            }
            SendJson(stream, 200, Map("ok", true));
            return;
        }

        if (key == "POST /api/reset-password") {
            var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
            string rtoken = Str(d, "token");
            string pw = Str(d, "password");
            SessionInfo sinfo;
            if (string.IsNullOrEmpty(rtoken) || !Sessions.TryGetValue("reset:" + rtoken, out sinfo) || sinfo.Expires < DateTime.UtcNow) {
                SessionInfo _ignored1;
                Sessions.TryRemove("reset:" + rtoken, out _ignored1);
                SendJson(stream, 400, Map("error", "Reset link is invalid or expired."));
                return;
            }
            if (pw.Length < 6) { SendJson(stream, 400, Map("error", "Password must be at least 6 characters.")); return; }
            var users = ReadDb("users");
            var u = users.FirstOrDefault(x => Str(x, "id") == sinfo.UserId && Convert.ToBoolean(Val(x, "active", false)));
            if (u == null) { SendJson(stream, 400, Map("error", "Account not found.")); return; }
            SetPassword(u, pw);
            WriteDb("users", users);
            SessionInfo _ignored2;
            Sessions.TryRemove("reset:" + rtoken, out _ignored2);
            SendJson(stream, 200, Map("ok", true));
            return;
        }

        if (key == "POST /api/account/password") {
            if (user == null) { SendJson(stream, 401, Map("error", "Silakan login terlebih dahulu.")); return; }
            var data = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
            string cur = Str(data, "current");
            string nxt = Str(data, "next");
            if (!VerifyPassword(cur, user)) { SendJson(stream, 400, Map("error", "Password saat ini salah.")); return; }
            if (nxt.Length < 8) { SendJson(stream, 400, Map("error", "Password baru minimal 8 karakter.")); return; }
            var users = ReadDb("users");
            var target = users.First(u => Str(u, "id") == Str(user, "id"));
            SetPassword(target, nxt);
            WriteDb("users", users);
            SendJson(stream, 200, Map("ok", true));
            return;
        }

        if (key == "POST /api/demo") {
            Dictionary<string, string> fields; List<PartFile> files;
            ParseMultipart(body, headers.ContainsKey("Content-Type") ? headers["Content-Type"] : "", out fields, out files);
            Func<string, int, string> F = (k, m) => Clean(fields.ContainsKey(k) ? fields[k] : "", m);
            string wa = F("whatsapp", 50);
            string ig = F("instagram", 60);
            string dc = F("discord", 60);
            string em = F("email", 120);
            string title = F("title", 160);
            var audio = files.FirstOrDefault(f => f.Field == "audio");

            if (string.IsNullOrEmpty(wa) && string.IsNullOrEmpty(ig) && string.IsNullOrEmpty(dc) && string.IsNullOrEmpty(em)) {
                SendJson(stream, 400, Map("error", "Isi minimal satu kontak aktif (WhatsApp, Instagram, Discord, atau Email).")); return;
            }
            if (!string.IsNullOrEmpty(em) && !Regex.IsMatch(em, @"^[^\s@]+@[^\s@]+\.[^\s@]+$")) {
                SendJson(stream, 400, Map("error", "Format alamat email tidak valid.")); return;
            }
            if (string.IsNullOrEmpty(title)) { SendJson(stream, 400, Map("error", "Judul audio wajib diisi.")); return; }
            if (audio == null) { SendJson(stream, 400, Map("error", "File audio demo wajib diunggah.")); return; }
            string ext = Path.GetExtension(audio.Filename).ToLowerInvariant();
            if (!AudioExt.Contains(ext)) { SendJson(stream, 400, Map("error", "Format audio harus MP3, WAV, FLAC, M4A, AAC, OGG, atau AIFF.")); return; }
            if (!string.IsNullOrEmpty(F("website", 50))) { SendJson(stream, 200, Map("ok", true, "id", "ok")); return; }

            string id = NewHex(8);
            string fname = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + "_" + id + ext;
            File.WriteAllBytes(Path.Combine(UploadDir, "demos", fname), audio.Data);

            double dur = 0; double.TryParse(F("durationSec", 20), out dur);
            string code = "TTVR-DM-" + id.Substring(0, 6).ToUpperInvariant();
            string ua = headers.ContainsKey("User-Agent") ? Clean(headers["User-Agent"], 180) : "";

            var demos = ReadDb("demos");
            demos.Insert(0, Map(
                "id", id, "code", code,
                "artistName", string.IsNullOrEmpty(F("artistName", 120)) ? "Untitled Submitter" : F("artistName", 120),
                "division", NormalizeDivision(F("division", 80)),
                "genre", string.IsNullOrEmpty(F("genre", 100)) ? "Unspecified" : F("genre", 100),
                "bpm", F("bpm", 20),
                "title", title,
                "contact", Map("whatsapp", wa, "instagram", ig, "discord", dc, "email", em),
                "portfolioLink", F("portfolioLink", 400),
                "message", F("message", 2000),
                "file", "demos/" + fname,
                "originalName", audio.Filename,
                "format", ext.TrimStart('.').ToUpperInvariant(),
                "size", audio.Data.Length,
                "durationSec", dur,
                "submittedAccount", user != null ? PublicUser(user) : null,
                "userAgent", ua,
                "status", "new",
                "adminNote", "",
                "createdAt", DateTime.UtcNow.ToString("o")
            ));
            WriteDb("demos", demos);
            SendJson(stream, 200, Map("ok", true, "id", code));
            return;
        }

        if (key == "POST /api/release") {
            if (user == null) {
                SendJson(stream, 401, Map("error", "Akses ditolak. Form Rilisan hanya dapat diakses oleh akun Artist resmi Two-Twenty Volt Records.")); return;
            }
            Dictionary<string, string> fields; List<PartFile> files;
            ParseMultipart(body, headers.ContainsKey("Content-Type") ? headers["Content-Type"] : "", out fields, out files);
            Func<string, int, string> F = (k, m) => Clean(fields.ContainsKey(k) ? fields[k] : "", m);

            if (string.IsNullOrEmpty(F("releaseTitle", 500)) || string.IsNullOrEmpty(F("primaryArtist", 500)) ||
                string.IsNullOrEmpty(F("releaseType", 100)) || string.IsNullOrEmpty(F("genre", 100)) || string.IsNullOrEmpty(F("releaseDate", 60))) {
                SendJson(stream, 400, Map("error", "Seluruh informasi wajib rilisan harus dilengkapi.")); return;
            }
            var cover = files.FirstOrDefault(x => x.Field == "cover");
            bool coverDesignRequest = F("coverDesignRequest", 10) == "yes";
            if (cover == null && !coverDesignRequest) {
                SendJson(stream, 400, Map("error", "Please upload Cover Artwork or check the Cover Art Design Request option.")); return;
            }
            if (cover != null && !ImageExt.Contains(Path.GetExtension(cover.Filename))) {
                SendJson(stream, 400, Map("error", "Cover art must be JPG, PNG, or WEBP.")); return;
            }
            int count = 0; int.TryParse(F("trackCount", 10), out count);
            if (count < 1) { SendJson(stream, 400, Map("error", "Minimal 1 track wajib diisi.")); return; }

            string id = NewHex(8);
            string dir = Path.Combine(UploadDir, "releases", id);
            Directory.CreateDirectory(dir);
            string coverRelPath = "";
            if (cover != null) {
                string coverName = "cover" + Path.GetExtension(cover.Filename).ToLowerInvariant();
                File.WriteAllBytes(Path.Combine(dir, coverName), cover.Data);
                coverRelPath = "releases/" + id + "/" + coverName;
            }

            var tracks = new List<Dictionary<string, object>>();
            for (int i = 0; i < Math.Min(count, 40); i++) {
                string pfx = "track_" + i + "_";
                string tTitle = F(pfx + "title", 500);
                var tFile = files.FirstOrDefault(x => x.Field == pfx + "audio");
                if (string.IsNullOrEmpty(tTitle) || tFile == null || !AudioExt.Contains(Path.GetExtension(tFile.Filename))) {
                    try { Directory.Delete(dir, true); } catch {}
                    SendJson(stream, 400, Map("error", "Judul dan master audio Track #" + (i + 1) + " wajib diunggah.")); return;
                }
                string fname = (i + 1).ToString("D2") + "_" + SafeName(tFile.Filename);
                File.WriteAllBytes(Path.Combine(dir, fname), tFile.Data);
                double tdur = 0; double.TryParse(F(pfx + "durationSec", 20), out tdur);
                tracks.Add(Map(
                    "no", i + 1,
                    "title", tTitle,
                    "version", F(pfx + "version", 200),
                    "primaryArtist", string.IsNullOrEmpty(F(pfx + "primaryArtist", 300)) ? F("primaryArtist", 300) : F(pfx + "primaryArtist", 300),
                    "featuring", F(pfx + "featuring", 500),
                    "remixer", F(pfx + "remixer", 300),
                    "isInstrumental", F(pfx + "isInstrumental", 10) == "yes",
                    "explicit", string.IsNullOrEmpty(F(pfx + "explicit", 20)) ? "no" : F(pfx + "explicit", 20),
                    "language", string.IsNullOrEmpty(F(pfx + "language", 60)) ? F("language", 60) : F(pfx + "language", 60),
                    "previewStart", string.IsNullOrEmpty(F(pfx + "previewStart", 20)) ? "00:30" : F(pfx + "previewStart", 20),
                    "isrc", F(pfx + "isrc", 100),
                    "composer", F(pfx + "composer", 500),
                    "lyricist", F(pfx + "lyricist", 500),
                    "producer", F(pfx + "producer", 500),
                    "mixEngineer", F(pfx + "mixEngineer", 300),
                    "masterEngineer", F(pfx + "masterEngineer", 300),
                    "contributors", F(pfx + "contributors", 1000),
                    "lyrics", F(pfx + "lyrics", 10000),
                    "file", "releases/" + id + "/" + fname,
                    "originalName", tFile.Filename,
                    "format", Path.GetExtension(tFile.Filename).TrimStart('.').ToUpperInvariant(),
                    "size", tFile.Data.Length,
                    "durationSec", tdur
                ));
            }

            string code = "TTVR-REL-" + id.Substring(0, 6).ToUpperInvariant();
            string lockedDivision = Str(user, "role") == "artist"
                ? NormalizeDivision(Str(user, "division"))
                : NormalizeDivision(string.IsNullOrEmpty(F("division", 80)) ? Str(user, "division") : F("division", 80));
            string defaultYear = DateTime.UtcNow.Year.ToString();
            string pYear = Regex.IsMatch(F("pYear", 10), @"^\d{4}$") ? F("pYear", 10) : defaultYear;
            string cYear = Regex.IsMatch(F("cYear", 10), @"^\d{4}$") ? F("cYear", 10) : defaultYear;

            var relObj = Map(
                "id", id, "code", code, "userId", user["id"], "username", user["username"], "accountName", user["name"],
                "status", "submitted", "createdAt", DateTime.UtcNow.ToString("o"),
                "releaseTitle", F("releaseTitle", 500),
                "releaseVersion", F("releaseVersion", 200),
                "primaryArtist", F("primaryArtist", 500),
                "featuring", F("featuring", 500),
                "division", lockedDivision,
                "releaseType", F("releaseType", 100),
                "previouslyReleased", F("previouslyReleased", 10) == "yes",
                "originalReleaseDate", F("originalReleaseDate", 40),
                "genre", F("genre", 100),
                "subGenre", F("subGenre", 150),
                "language", F("language", 100),
                "explicit", string.IsNullOrEmpty(F("explicit", 20)) ? "no" : F("explicit", 20),
                "releaseDate", F("releaseDate", 60),
                "releaseTimeSync", string.IsNullOrEmpty(F("releaseTimeSync", 80)) ? "local_midnight" : F("releaseTimeSync", 80),
                "preOrder", F("preOrder", 10) == "yes",
                "preOrderDate", F("preOrderDate", 40),
                "preSaveLink", F("preSaveLink", 10) != "no",
                "territories", string.IsNullOrEmpty(F("territories", 200)) ? "Worldwide" : F("territories", 200),
                "territoryNotes", F("territoryNotes", 600),
                "priceTier", string.IsNullOrEmpty(F("priceTier", 60)) ? "Standard" : F("priceTier", 60),
                "stores", F("stores", 1200),
                "monetization", F("monetization", 600),
                "upc", F("upc", 100),
                "pYear", pYear, "pLine", lockedDivision, "cYear", cYear, "cLine", lockedDivision,
                "copyright", pYear + " " + lockedDivision,
                "spotifyProfileMode", F("spotifyProfileMode", 60),
                "spotify", F("spotify", 500),
                "appleProfileMode", F("appleProfileMode", 60),
                "appleMusic", F("appleMusic", 500),
                "adminNote", "",
                "cover", coverRelPath,
                "coverDesignRequest", coverDesignRequest,
                "coverDesignNotes", F("coverDesignNotes", 1000),
                "coverSize", cover != null ? cover.Data.Length : 0,
                "artistProfilesJson", F("artistProfilesJson", 4000),
                "coverDimensions", F("coverDimensions", 40),
                "tracks", tracks
            );
            var releases = ReadDb("releases");
            releases.Insert(0, relObj);
            WriteDb("releases", releases);
            SendJson(stream, 200, Map("ok", true, "id", id, "code", code));
            return;
        }

        if (key == "POST /api/artist-hub/oac") {
            if (user == null) { SendJson(stream, 401, Map("error", "Login required.")); return; }
            var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
            string artName = Clean(Val(d, "artistName", ""), 140);
            string chUrl = Clean(Val(d, "channelUrl", ""), 400);
            string tpUrl = Clean(Val(d, "topicUrl", ""), 400);
            if (string.IsNullOrEmpty(artName) || string.IsNullOrEmpty(chUrl) || string.IsNullOrEmpty(tpUrl)) {
                SendJson(stream, 400, Map("error", "Artist name, YouTube Channel URL, and Topic Channel URL are required.")); return;
            }
            var list = ReadDb("oac");
            list.Insert(0, Map("id", NewHex(8), "userId", user["id"], "username", user["username"], "artistName", artName, "channelUrl", chUrl, "topicUrl", tpUrl, "notes", Clean(Val(d, "notes", ""), 1000), "status", "submitted", "adminNote", "", "createdAt", DateTime.UtcNow.ToString("o")));
            WriteDb("oac", list);
            SendJson(stream, 200, Map("ok", true));
            return;
        }

        if (key == "POST /api/artist-hub/mv") {
            if (user == null) { SendJson(stream, 401, Map("error", "Login required.")); return; }
            var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
            string title = Clean(Val(d, "title", ""), 200);
            string artist = Clean(Val(d, "artist", ""), 140);
            string vidUrl = Clean(Val(d, "videoUrl", ""), 400);
            if (string.IsNullOrEmpty(title) || string.IsNullOrEmpty(artist) || string.IsNullOrEmpty(vidUrl)) {
                SendJson(stream, 400, Map("error", "Video title, artist, and video link are required.")); return;
            }
            var list = ReadDb("mv_submissions");
            list.Insert(0, Map(
                "id", NewHex(8), "userId", user["id"], "username", user["username"],
                "title", title, "artist", artist,
                "featuring", Clean(Val(d, "featuring", ""), 140),
                "director", Clean(Val(d, "director", ""), 140),
                "genre", Clean(Val(d, "genre", ""), 80),
                "explicit", Clean(Val(d, "explicit", "no"), 20),
                "isrc", Clean(Val(d, "isrc", ""), 60),
                "platforms", Val(d, "platforms", new string[0]),
                "videoUrl", vidUrl, "releaseDate", Clean(Val(d, "releaseDate", ""), 40),
                "notes", Clean(Val(d, "notes", ""), 1000),
                "status", "submitted", "adminNote", "", "createdAt", DateTime.UtcNow.ToString("o")
            ));
            WriteDb("mv_submissions", list);
            SendJson(stream, 200, Map("ok", true));
            return;
        }

        if (key == "GET /api/artist-hub/my-submissions") {
            if (user == null) { SendJson(stream, 401, Map("error", "Login required.")); return; }
            bool isAdmin = Str(user, "role") == "admin";
            string uid = Str(user, "id");
            var oac = ReadDb("oac").Where(x => isAdmin || Str(x, "userId") == uid).ToList();
            var mvs = ReadDb("mv_submissions").Where(x => isAdmin || Str(x, "userId") == uid).ToList();
            SendJson(stream, 200, Map("oac", oac, "mvs", mvs));
            return;
        }

        if (key == "GET /api/my-catalog") {
            if (user == null) { SendJson(stream, 401, Map("error", "Login required.")); return; }
            bool isAdmin = Str(user, "role") == "admin";
            string uid = Str(user, "id");
            string uname = Str(user, "username");
            var relList = ReadDb("releases")
                .Where(r => isAdmin || Str(r, "userId") == uid)
                .Select(r => {
                    int tCount = 0;
                    var tArr = Val(r, "tracks") as ICollection;
                    if (tArr != null) tCount = tArr.Count;
                    var an = AsDict(Val(r, "analytics"));
                    return Map(
                        "id", Val(r, "id"),
                        "code", Str(r, "code", Str(r, "id")),
                        "releaseTitle", Str(r, "releaseTitle"),
                        "primaryArtist", Str(r, "primaryArtist"),
                        "division", Str(r, "division", "Two-Twenty Volt Records"),
                        "releaseType", Str(r, "releaseType"),
                        "genre", Str(r, "genre"),
                        "releaseDate", Str(r, "releaseDate"),
                        "upc", Str(r, "upc"),
                        "status", Str(r, "status"),
                        "adminNote", Str(r, "adminNote"),
                        "createdAt", Str(r, "createdAt"),
                        "tracks", tCount,
                        "cover", Str(r, "cover"),
                        "analytics", Map(
                            "streams", an.ContainsKey("streams") ? Convert.ToInt64(an["streams"]) : 0,
                            "listeners", an.ContainsKey("listeners") ? Convert.ToInt64(an["listeners"]) : 0,
                            "saves", an.ContainsKey("saves") ? Convert.ToInt64(an["saves"]) : 0,
                            "playlists", an.ContainsKey("playlists") ? Convert.ToInt64(an["playlists"]) : 0,
                            "topPlatform", Str(an, "topPlatform", "Spotify")
                        )
                    );
                }).ToList();
            var demoList = ReadDb("demos")
                .Where(d => {
                    if (isAdmin) return true;
                    var sa = AsDict(Val(d, "submittedAccount"));
                    return Str(sa, "username") == uname;
                })
                .Select(d => Map(
                    "id", Val(d, "id"),
                    "code", Str(d, "code", Str(d, "id")),
                    "title", Str(d, "title"),
                    "artistName", Str(d, "artistName"),
                    "division", Str(d, "division", "Two-Twenty Volt Records"),
                    "genre", Str(d, "genre", "-"),
                    "status", Str(d, "status", "new"),
                    "adminNote", Str(d, "adminNote"),
                    "createdAt", Str(d, "createdAt")
                )).ToList();
            SendJson(stream, 200, Map("releases", relList, "demos", demoList));
            return;
        }

        if (key == "GET /api/my-releases") {
            if (user == null) { SendJson(stream, 401, Map("error", "Khusus akun Artist.")); return; }
            bool isAdmin = Str(user, "role") == "admin";
            string uid = Str(user, "id");
            var list = ReadDb("releases")
                .Where(r => isAdmin || Str(r, "userId") == uid)
                .Select(r => {
                    int tCount = 0;
                    var tArr = Val(r, "tracks") as ICollection;
                    if (tArr != null) tCount = tArr.Count;
                    return Map(
                        "id", Val(r, "id"),
                        "code", Str(r, "code", Str(r, "id")),
                        "releaseTitle", Str(r, "releaseTitle"),
                        "releaseVersion", Str(r, "releaseVersion"),
                        "primaryArtist", Str(r, "primaryArtist"),
                        "featuring", Str(r, "featuring"),
                        "division", Str(r, "division", "Two-Twenty Volt Records"),
                        "releaseType", Str(r, "releaseType"),
                        "genre", Str(r, "genre"),
                        "releaseDate", Str(r, "releaseDate"),
                        "upc", Str(r, "upc"),
                        "stores", Str(r, "stores"),
                        "status", Str(r, "status"),
                        "adminNote", Str(r, "adminNote"),
                        "createdAt", Str(r, "createdAt"),
                        "tracks", tCount,
                        "cover", Str(r, "cover")
                    );
                }).ToList();
            SendJson(stream, 200, Map("releases", list));
            return;
        }

        if (path.StartsWith("/api/admin/", StringComparison.OrdinalIgnoreCase)) {
            if (user == null || Str(user, "role") != "admin") {
                SendJson(stream, 403, Map("error", "Akses khusus Administrator Label.")); return;
            }

            if (key == "GET /api/admin/stats") {
                var demos = ReadDb("demos"); var releases = ReadDb("releases"); var users = ReadDb("users"); var site = ReadSite();
                var catRel = AsDictList(Val(site, "releases"));
                var catArt = AsDictList(Val(site, "artists"));
                SendJson(stream, 200, Map(
                    "demos", demos.Count,
                    "newDemos", demos.Count(d => Str(d, "status") == "new"),
                    "shortlistDemos", demos.Count(d => Str(d, "status") == "shortlist" || Str(d, "status") == "signed"),
                    "releases", releases.Count,
                    "pendingReleases", releases.Count(r => Str(r, "status") == "submitted" || Str(r, "status") == "review"),
                    "artists", users.Count(u => Str(u, "role") == "artist"),
                    "activeArtists", users.Count(u => Str(u, "role") == "artist" && Convert.ToBoolean(Val(u, "active", false))),
                    "catalogReleases", catRel.Count,
                    "catalogArtists", catArt.Count
                ));
                return;
            }
            if (key == "GET /api/admin/oac") { SendJson(stream, 200, Map("oac", ReadDb("oac"))); return; }
            if (key == "POST /api/admin/oac/update") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string id = Clean(Val(d, "id", ""), 40);
                var list = ReadDb("oac");
                var item = list.FirstOrDefault(x => Str(x, "id") == id);
                if (item == null) { SendJson(stream, 404, Map("error", "OAC request not found.")); return; }
                string st = Clean(Val(d, "status", ""), 20);
                if (!string.IsNullOrEmpty(st)) item["status"] = st;
                if (d.ContainsKey("adminNote")) item["adminNote"] = Clean(d["adminNote"], 1000);
                WriteDb("oac", list);
                SendJson(stream, 200, Map("ok", true));
                return;
            }
            if (key == "GET /api/admin/mvs") { SendJson(stream, 200, Map("mvs", ReadDb("mv_submissions"))); return; }
            if (key == "POST /api/admin/mvs/update") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string id = Clean(Val(d, "id", ""), 40);
                var list = ReadDb("mv_submissions");
                var item = list.FirstOrDefault(x => Str(x, "id") == id);
                if (item == null) { SendJson(stream, 404, Map("error", "MV submission not found.")); return; }
                string st = Clean(Val(d, "status", ""), 20);
                if (!string.IsNullOrEmpty(st)) item["status"] = st;
                if (d.ContainsKey("adminNote")) item["adminNote"] = Clean(d["adminNote"], 1000);
                WriteDb("mv_submissions", list);
                SendJson(stream, 200, Map("ok", true));
                return;
            }
            if (key == "GET /api/admin/demos") { SendJson(stream, 200, Map("demos", ReadDb("demos"))); return; }
            if (key == "GET /api/admin/releases") { SendJson(stream, 200, Map("releases", ReadDb("releases"))); return; }
            if (key == "GET /api/admin/users") {
                var list = ReadDb("users").Select(u => Map(
                    "id", u["id"], "username", u["username"], "name", u["name"],
                    "role", u["role"], "division", NormalizeDivision(Str(u, "division")),
                    "active", u["active"], "createdAt", u["createdAt"]
                )).ToList();
                SendJson(stream, 200, Map("users", list));
                return;
            }
            if (key == "POST /api/admin/users") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string name = Clean(Val(d, "name", ""), 80);
                string email = Clean(Val(d, "email", ""), 120).ToLowerInvariant();
                if (string.IsNullOrEmpty(email)) email = Clean(Val(d, "username", ""), 120).ToLowerInvariant();
                string pw = Str(d, "password");
                string role = Clean(Val(d, "role", "artist"), 20) == "admin" ? "admin" : "artist";
                string division = NormalizeDivision(Str(d, "division"));
                if (string.IsNullOrEmpty(name) || string.IsNullOrEmpty(email)) { SendJson(stream, 400, Map("error", "Name and email are required.")); return; }
                if (!Regex.IsMatch(email, @"^[^\s@]+@[^\s@]+\.[^\s@]+$")) { SendJson(stream, 400, Map("error", "Invalid email format.")); return; }
                if (pw.Length < 8) { SendJson(stream, 400, Map("error", "Password must be at least 8 characters.")); return; }
                var users = ReadDb("users");
                if (users.Any(x => Str(x, "email").ToLowerInvariant() == email)) { SendJson(stream, 400, Map("error", "Email is already registered.")); return; }
                string uname = email.Split('@')[0];
                var nu = Map("id", NewHex(8), "username", uname, "email", email, "name", name, "role", role, "division", division,
                    "active", true, "createdAt", DateTime.UtcNow.ToString("o"));
                SetPassword(nu, pw);
                users.Add(nu); WriteDb("users", users);
                SendJson(stream, 200, Map("user", PublicUser(nu)));
                return;
            }
            if (key == "POST /api/admin/users/update") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string id = Clean(Val(d, "id", ""), 40);
                string action = Clean(Val(d, "action", ""), 20);
                var users = ReadDb("users");
                var u = users.FirstOrDefault(x => Str(x, "id") == id);
                if (u == null) { SendJson(stream, 404, Map("error", "Akun tidak ditemukan.")); return; }
                if (id == Str(user, "id") && action != "reset" && action != "division") { SendJson(stream, 400, Map("error", "Tidak dapat menonaktifkan akun sendiri.")); return; }
                if (action == "toggle") u["active"] = !Convert.ToBoolean(Val(u, "active", false));
                else if (action == "division") {
                    u["division"] = NormalizeDivision(Str(d, "division"));
                } else if (action == "reset") {
                    string pw = Str(d, "password");
                    if (pw.Length < 8) { SendJson(stream, 400, Map("error", "Password minimal 8 karakter.")); return; }
                    SetPassword(u, pw);
                } else if (action == "delete") users = users.Where(x => Str(x, "id") != id).ToList();
                WriteDb("users", users);
                SendJson(stream, 200, Map("ok", true, "user", PublicUser(u)));
                return;
            }
            if (key == "POST /api/admin/demos/update") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string id = Clean(Val(d, "id", ""), 40);
                string action = Clean(Val(d, "action", ""), 20);
                string status = Clean(Val(d, "status", ""), 20);
                var demos = ReadDb("demos");
                var item = demos.FirstOrDefault(x => Str(x, "id") == id);
                if (item == null) { SendJson(stream, 404, Map("error", "Demo tidak ditemukan.")); return; }
                if (action == "delete") {
                    string fp = SafeJoin(UploadDir, Str(item, "file").Replace('/', Path.DirectorySeparatorChar));
                    if (fp != null && File.Exists(fp)) File.Delete(fp);
                    demos = demos.Where(x => Str(x, "id") != id).ToList();
                } else {
                    if (!string.IsNullOrEmpty(status)) item["status"] = status;
                    if (d.ContainsKey("adminNote")) item["adminNote"] = Clean(d["adminNote"], 1000);
                }
                WriteDb("demos", demos);
                SendJson(stream, 200, Map("ok", true));
                return;
            }
            if (key == "POST /api/admin/releases/update") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string id = Clean(Val(d, "id", ""), 40);
                string action = Clean(Val(d, "action", ""), 30);
                string status = Clean(Val(d, "status", ""), 20);
                var releases = ReadDb("releases");
                var item = releases.FirstOrDefault(x => Str(x, "id") == id);
                if (item == null) { SendJson(stream, 404, Map("error", "Rilisan tidak ditemukan.")); return; }
                if (action == "delete") {
                    string dir = Path.Combine(UploadDir, "releases", id);
                    if (Directory.Exists(dir)) Directory.Delete(dir, true);
                    releases = releases.Where(x => Str(x, "id") != id).ToList();
                    WriteDb("releases", releases);
                    SendJson(stream, 200, Map("ok", true));
                    return;
                }
                if (action == "analytics" && d.ContainsKey("analytics")) {
                    var anIn = AsDict(d["analytics"]);
                    long st = 0, ls = 0, sv = 0, pl = 0;
                    long.TryParse(Str(anIn, "streams", "0"), out st);
                    long.TryParse(Str(anIn, "listeners", "0"), out ls);
                    long.TryParse(Str(anIn, "saves", "0"), out sv);
                    long.TryParse(Str(anIn, "playlists", "0"), out pl);
                    item["analytics"] = Map(
                        "streams", Math.Max(0, st),
                        "listeners", Math.Max(0, ls),
                        "saves", Math.Max(0, sv),
                        "playlists", Math.Max(0, pl),
                        "topPlatform", Clean(Val(anIn, "topPlatform", "Spotify"), 60)
                    );
                    WriteDb("releases", releases);
                    SendJson(stream, 200, Map("ok", true, "analytics", item["analytics"]));
                    return;
                }
                if (action == "publish_to_catalog") {
                    var site = ReadSite();
                    var catReleases = AsDictList(Val(site, "releases"));
                    var catArtists = AsDictList(Val(site, "artists"));
                    string srcCover = SafeJoin(UploadDir, Str(item, "cover").Replace('/', Path.DirectorySeparatorChar));
                    string pubCover = "/assets/img/cover1.jpg";
                    if (srcCover != null && File.Exists(srcCover)) {
                        string cname = "rel_" + id + "_cover" + Path.GetExtension(srcCover).ToLowerInvariant();
                        File.Copy(srcCover, Path.Combine(CatalogUploadDir, cname), true);
                        pubCover = "/catalog-media/" + cname;
                    }
                    string pubAudio = "";
                    int bpmVal = 120;
                    var trList = AsDictList(Val(item, "tracks"));
                    if (trList.Count > 0) {
                        var firstTr = trList[0];
                        int.TryParse(Str(firstTr, "bpm"), out bpmVal);
                        if (bpmVal <= 0) bpmVal = 120;
                        string srcAudio = SafeJoin(UploadDir, Str(firstTr, "file").Replace('/', Path.DirectorySeparatorChar));
                        if (srcAudio != null && File.Exists(srcAudio)) {
                            string aname = "rel_" + id + "_audio" + Path.GetExtension(srcAudio).ToLowerInvariant();
                            File.Copy(srcAudio, Path.Combine(CatalogUploadDir, aname), true);
                            pubAudio = "/catalog-media/" + aname;
                        }
                    }
                    string primArt = Str(item, "primaryArtist");
                    var matchedArt = catArtists.FirstOrDefault(a => string.Equals(Str(a, "name"), primArt, StringComparison.OrdinalIgnoreCase));
                    string catId = "pub_" + id;
                    string rDate = Str(item, "releaseDate", "2026");
                    string yearStr = rDate.Length >= 4 ? rDate.Substring(0, 4) : "2026";
                    string divName = NormalizeDivision(Str(item, "division"));
                    var catItem = Map(
                        "id", catId,
                        "cat", string.IsNullOrEmpty(Str(item, "catalogNumber")) ? ("TTVR-" + (catReleases.Count + 1).ToString("D3")) : Str(item, "catalogNumber"),
                        "type", Str(item, "releaseType", "SINGLE").ToUpperInvariant(),
                        "division", divName,
                        "artistId", matchedArt != null ? Str(matchedArt, "id") : (catArtists.Count > 0 ? Str(catArtists[0], "id") : "art1"),
                        "artist", primArt,
                        "title", Str(item, "releaseTitle"),
                        "date", yearStr,
                        "featured", false,
                        "producerCredit", divName + " \u2022 Out Now",
                        "cover", pubCover,
                        "audioUrl", pubAudio,
                        "bpm", bpmVal,
                        "rootHz", 55.0,
                        "desc", string.IsNullOrEmpty(Str(item, "description")) ? (Str(item, "releaseType") + " resmi oleh " + primArt + ".") : Str(item, "description"),
                        "spotify", string.IsNullOrEmpty(Str(item, "spotify")) ? "https://open.spotify.com" : Str(item, "spotify"),
                        "appleMusic", string.IsNullOrEmpty(Str(item, "appleMusic")) ? "https://music.apple.com" : Str(item, "appleMusic"),
                        "youtube", string.IsNullOrEmpty(Str(item, "youtube")) ? "https://music.youtube.com" : Str(item, "youtube"),
                        "downloadUrl", ""
                    );
                    int existIdx = catReleases.FindIndex(x => Str(x, "id") == catId);
                    if (existIdx >= 0) catReleases[existIdx] = catItem;
                    else catReleases.Insert(0, catItem);
                    site["releases"] = catReleases;
                    WriteSite(site);
                    item["status"] = "released";
                    WriteDb("releases", releases);
                    SendJson(stream, 200, Map("ok", true, "site", site));
                    return;
                }
                if (!string.IsNullOrEmpty(status)) item["status"] = status;
                if (d.ContainsKey("adminNote")) item["adminNote"] = Clean(d["adminNote"], 1000);
                WriteDb("releases", releases);
                SendJson(stream, 200, Map("ok", true));
                return;
            }

            // CMS: Fetch metadata & DSP links from https://220link.my.id/<slug>
            if (key == "POST /api/admin/fetch-220link") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string rawUrl = Clean(Val(d, "url", ""), 400);
                Uri parsedUri;
                if (!Uri.TryCreate(rawUrl, UriKind.Absolute, out parsedUri) ||
                    !(string.Equals(parsedUri.Host, "220link.my.id", StringComparison.OrdinalIgnoreCase) || string.Equals(parsedUri.Host, "www.220link.my.id", StringComparison.OrdinalIgnoreCase))) {
                    SendJson(stream, 400, Map("error", "URL harus dari domain 220link.my.id.")); return;
                }
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                string html = "";
                using (var wc = new WebClient()) {
                    wc.Encoding = Encoding.UTF8;
                    wc.Headers.Add("User-Agent", "TwoTwentyVoltRecords/2.0");
                    html = wc.DownloadString(parsedUri.ToString());
                }
                Func<string, string> pickMeta = prop => {
                    var m1 = Regex.Match(html, @"<meta[^>]+(?:property|name)=[""']" + prop + @"[""'][^>]+content=[""']([^""']+)[""']", RegexOptions.IgnoreCase);
                    if (!m1.Success) m1 = Regex.Match(html, @"<meta[^>]+content=[""']([^""']+)[""'][^>]+(?:property|name)=[""']" + prop + @"[""']", RegexOptions.IgnoreCase);
                    return m1.Success ? WebUtility.HtmlDecode(m1.Groups[1].Value).Trim() : "";
                };
                string rawTitle = pickMeta("og:title");
                if (string.IsNullOrEmpty(rawTitle)) {
                    var tm = Regex.Match(html, @"<title[^>]*>([^<]+)</title>", RegexOptions.IgnoreCase);
                    if (tm.Success) rawTitle = WebUtility.HtmlDecode(tm.Groups[1].Value).Trim();
                }
                string artist = "";
                string title = rawTitle;
                var sm = Regex.Match(rawTitle, @"^(.+?)\s*[-–—|•]\s*(.+)$");
                if (sm.Success) { title = sm.Groups[1].Value.Trim(); artist = sm.Groups[2].Value.Trim(); }
                var urls = new List<string>();
                foreach (Match hm in Regex.Matches(html, @"https?://[^\s""'<>\\)]+", RegexOptions.IgnoreCase)) {
                    urls.Add(WebUtility.HtmlDecode(hm.Value));
                }
                Func<string, string> findLink = pat => urls.FirstOrDefault(u => Regex.IsMatch(u, pat, RegexOptions.IgnoreCase)) ?? "";
                string spotifyUrl = findLink(@"open\.spotify\.com/(track|album|artist|playlist)");
                if (string.IsNullOrEmpty(spotifyUrl)) spotifyUrl = findLink(@"open\.spotify\.com");
                string appleUrl = findLink(@"music\.apple\.com/[^\s""'<>]+");
                if (string.IsNullOrEmpty(appleUrl)) appleUrl = findLink(@"music\.apple\.com");
                string youtubeUrl = findLink(@"music\.youtube\.com/[^\s""'<>]+");
                if (string.IsNullOrEmpty(youtubeUrl)) youtubeUrl = findLink(@"(youtube\.com/watch|youtu\.be/)");
                string audioUrl = pickMeta("og:audio");
                if (string.IsNullOrEmpty(audioUrl)) audioUrl = findLink(@"\.(mp3|m4a|wav|ogg)(\?|$)");

                // Try Apple Music / iTunes Lookup API for 30s official previewUrl
                if (string.IsNullOrEmpty(audioUrl) && !string.IsNullOrEmpty(appleUrl)) {
                    try {
                        var amId = Regex.Match(appleUrl, @"[?&]i=(\d+)");
                        if (!amId.Success) amId = Regex.Match(appleUrl, @"/(\d{6,})(?:\?|$)");
                        if (amId.Success) {
                            using (var wc2 = new WebClient()) {
                                wc2.Encoding = Encoding.UTF8;
                                string itRaw = wc2.DownloadString("https://itunes.apple.com/lookup?id=" + amId.Groups[1].Value);
                                var pm = Regex.Match(itRaw, @"""previewUrl""\s*:\s*""([^""]+)""");
                                if (pm.Success) audioUrl = pm.Groups[1].Value.Replace(@"\/", "/");
                            }
                        }
                    } catch {}
                }

                // Fallback: Try Spotify embed page for 30s preview_url
                if (string.IsNullOrEmpty(audioUrl) && !string.IsNullOrEmpty(spotifyUrl)) {
                    try {
                        var spM = Regex.Match(spotifyUrl, @"open\.spotify\.com/(track|album)/([A-Za-z0-9]+)");
                        if (spM.Success) {
                            using (var wc3 = new WebClient()) {
                                wc3.Encoding = Encoding.UTF8;
                                wc3.Headers.Add("User-Agent", "Mozilla/5.0");
                                string emHtml = wc3.DownloadString("https://open.spotify.com/embed/" + spM.Groups[1].Value + "/" + spM.Groups[2].Value);
                                var pm = Regex.Match(emHtml, @"""audioPreview""\s*:\s*\{\s*""url""\s*:\s*""([^""]+)""");
                                if (!pm.Success) pm = Regex.Match(emHtml, @"""preview_url""\s*:\s*""([^""]+)""");
                                if (pm.Success) audioUrl = pm.Groups[1].Value.Replace(@"\u002F", "/").Replace(@"\/", "/");
                            }
                        }
                    } catch {}
                }

                SendJson(stream, 200, Map(
                    "ok", true,
                    "smartLinkUrl", parsedUri.ToString(),
                    "title", title,
                    "artist", artist,
                    "coverUrl", pickMeta("og:image"),
                    "desc", pickMeta("og:description"),
                    "audioUrl", audioUrl,
                    "spotify", spotifyUrl,
                    "appleMusic", appleUrl,
                    "youtube", youtubeUrl
                ));
                return;
            }

            // CMS: Catalog Release Create/Update
            if (key == "POST /api/admin/site/release") {
                Dictionary<string, string> fields; List<PartFile> files;
                ParseMultipart(body, headers.ContainsKey("Content-Type") ? headers["Content-Type"] : "", out fields, out files);
                Func<string, int, string> F = (k, m) => Clean(fields.ContainsKey(k) ? fields[k] : "", m);
                if (string.IsNullOrEmpty(F("title", 200)) || string.IsNullOrEmpty(F("artist", 160))) {
                    SendJson(stream, 400, Map("error", "Judul rilisan dan nama artist wajib diisi.")); return;
                }
                var site = ReadSite();
                var catReleases = AsDictList(Val(site, "releases"));
                var catArtists = AsDictList(Val(site, "artists"));
                string id = string.IsNullOrEmpty(F("id", 60)) ? ("rel_" + NewHex(6)) : F("id", 60);
                var existing = catReleases.FirstOrDefault(x => Str(x, "id") == id);

                string coverUrl = existing != null ? Str(existing, "cover", "/assets/img/cover1.jpg") : "/assets/img/cover1.jpg";
                var coverFile = files.FirstOrDefault(x => x.Field == "cover");
                if (coverFile != null) {
                    string cext = Path.GetExtension(coverFile.Filename).ToLowerInvariant();
                    if (!ImageExt.Contains(cext)) { SendJson(stream, 400, Map("error", "Cover art harus JPG, PNG, atau WEBP.")); return; }
                    string cname = "cover_" + id + "_" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + cext;
                    File.WriteAllBytes(Path.Combine(CatalogUploadDir, cname), coverFile.Data);
                    coverUrl = "/catalog-media/" + cname;
                } else if (!string.IsNullOrEmpty(F("coverUrl", 400))) {
                    coverUrl = F("coverUrl", 400);
                }

                string audioUrl = existing != null ? Str(existing, "audioUrl", "") : "";
                if (F("clearAudio", 10) == "yes") audioUrl = "";
                else if (!string.IsNullOrEmpty(F("audioUrl", 500))) audioUrl = F("audioUrl", 500);
                var audioFile = files.FirstOrDefault(x => x.Field == "audio");
                if (audioFile != null) {
                    string aext = Path.GetExtension(audioFile.Filename).ToLowerInvariant();
                    if (!AudioExt.Contains(aext)) { SendJson(stream, 400, Map("error", "File musik harus MP3, WAV, FLAC, M4A, AAC, OGG, atau AIFF.")); return; }
                    string aname = "audio_" + id + "_" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + aext;
                    File.WriteAllBytes(Path.Combine(CatalogUploadDir, aname), audioFile.Data);
                    audioUrl = "/catalog-media/" + aname;
                }

                bool featured = F("featured", 10) == "yes";
                if (featured) {
                    foreach (var r in catReleases) r["featured"] = false;
                }

                int bpm = 124;
                if (!int.TryParse(F("bpm", 10), out bpm) || bpm <= 0) {
                    bpm = existing != null ? Convert.ToInt32(Val(existing, "bpm", 124)) : 124;
                }
                double rootHz = 55.0;
                if (!double.TryParse(F("rootHz", 20), System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out rootHz) || rootHz <= 20) {
                    rootHz = existing != null ? Convert.ToDouble(Val(existing, "rootHz", 55.0)) : 55.0;
                }

                var tracksOut = new List<Dictionary<string, object>>();
                string trJson = F("tracksJson", 16000);
                if (!string.IsNullOrEmpty(trJson)) {
                    try {
                        var parsedTr = AsDictList(j.DeserializeObject(trJson));
                        for (int tidx = 0; tidx < Math.Min(parsedTr.Count, 30); tidx++) {
                            var tr = parsedTr[tidx];
                            string tTitle = Clean(Val(tr, "title", ""), 200);
                            string tAudio = Clean(Val(tr, "audioUrl", ""), 400);
                            var tf = files.FirstOrDefault(x => x.Field == "trackAudio_" + tidx);
                            if (tf != null && AudioExt.Contains(Path.GetExtension(tf.Filename))) {
                                string tn = "tr_" + id + "_" + tidx + "_" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + Path.GetExtension(tf.Filename).ToLowerInvariant();
                                File.WriteAllBytes(Path.Combine(CatalogUploadDir, tn), tf.Data);
                                tAudio = "/catalog-media/" + tn;
                            }
                            if (!string.IsNullOrEmpty(tTitle) || !string.IsNullOrEmpty(tAudio)) {
                                tracksOut.Add(Map("title", tTitle, "audioUrl", tAudio));
                            }
                        }
                    } catch {}
                }
                if (string.IsNullOrEmpty(audioUrl) && tracksOut.Count > 0 && !string.IsNullOrEmpty(Str(tracksOut[0], "audioUrl"))) {
                    audioUrl = Str(tracksOut[0], "audioUrl");
                }

                string divName = NormalizeDivision(F("division", 80));
                string artistName = F("artist", 160);
                var matchedArt = catArtists.FirstOrDefault(a => Str(a, "id") == F("artistId", 60) || string.Equals(Str(a, "name"), artistName, StringComparison.OrdinalIgnoreCase));

                var newItem = Map(
                    "id", id,
                    "cat", string.IsNullOrEmpty(F("cat", 60)) ? (existing != null ? Str(existing, "cat") : ("TTVR-" + (catReleases.Count + 1).ToString("D3"))) : F("cat", 60),
                    "type", string.IsNullOrEmpty(F("type", 30)) ? "SINGLE" : F("type", 30).ToUpperInvariant(),
                    "division", divName,
                    "artistId", !string.IsNullOrEmpty(F("artistId", 60)) ? F("artistId", 60) : (matchedArt != null ? Str(matchedArt, "id") : (existing != null ? Str(existing, "artistId") : "")),
                    "artist", artistName,
                    "title", F("title", 200),
                    "date", string.IsNullOrEmpty(F("date", 30)) ? "2026" : F("date", 30),
                    "featured", featured || (existing != null && Convert.ToBoolean(Val(existing, "featured", false))),
                    "producerCredit", string.IsNullOrEmpty(F("producerCredit", 240)) ? (divName + " \u2022 Official Release") : F("producerCredit", 240),
                    "cover", coverUrl,
                    "audioUrl", audioUrl,
                    "tracks", tracksOut,
                    "bpm", bpm,
                    "rootHz", rootHz,
                    "desc", F("desc", 2000),
                    "spotify", string.IsNullOrEmpty(F("spotify", 400)) ? "https://open.spotify.com" : F("spotify", 400),
                    "appleMusic", string.IsNullOrEmpty(F("appleMusic", 400)) ? "https://music.apple.com" : F("appleMusic", 400),
                    "youtube", string.IsNullOrEmpty(F("youtube", 400)) ? "https://music.youtube.com" : F("youtube", 400),
                    "downloadUrl", F("downloadUrl", 400),
                    "smartLinkUrl", string.IsNullOrEmpty(F("smartLinkUrl", 400)) ? (existing != null ? Str(existing, "smartLinkUrl") : "") : F("smartLinkUrl", 400)
                );

                int idx = catReleases.FindIndex(x => Str(x, "id") == id);
                if (idx >= 0) catReleases[idx] = newItem;
                else catReleases.Insert(0, newItem);

                if (!catReleases.Any(r => Convert.ToBoolean(Val(r, "featured", false))) && catReleases.Count > 0) {
                    catReleases[0]["featured"] = true;
                }
                site["releases"] = catReleases;
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            // CMS: Music Videos Gallery List
            if (key == "POST /api/admin/site/videos") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string action = Clean(Val(d, "action", ""), 20);
                string id = Clean(Val(d, "id", ""), 60);
                var site = ReadSite();
                var list = AsDictList(Val(site, "musicVideos"));
                if (action == "delete") {
                    list = list.Where(v => Str(v, "id") != id).ToList();
                } else {
                    string title = Clean(Val(d, "title", ""), 200);
                    string artist = Clean(Val(d, "artist", ""), 140);
                    string ytUrl = Clean(Val(d, "youtubeUrl", ""), 400);
                    if (string.IsNullOrEmpty(title) || string.IsNullOrEmpty(ytUrl)) {
                        SendJson(stream, 400, Map("error", "Judul video dan link YouTube wajib diisi.")); return;
                    }
                    string vid = string.IsNullOrEmpty(id) ? ("mv_" + NewHex(5)) : id;
                    var item = Map("id", vid, "title", title, "artist", string.IsNullOrEmpty(artist) ? "Two-Twenty Volt Records" : artist, "youtubeUrl", ytUrl);
                    int idx = list.FindIndex(v => Str(v, "id") == vid);
                    if (idx >= 0) list[idx] = item;
                    else list.Add(item);
                }
                site["musicVideos"] = list;
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            if (key == "POST /api/admin/site/release/delete") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string id = Clean(Val(d, "id", ""), 60);
                var site = ReadSite();
                var catReleases = AsDictList(Val(site, "releases")).Where(x => Str(x, "id") != id).ToList();
                if (!catReleases.Any(r => Convert.ToBoolean(Val(r, "featured", false))) && catReleases.Count > 0) {
                    catReleases[0]["featured"] = true;
                }
                site["releases"] = catReleases;
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            // CMS: Music Videos Gallery List
            if (key == "POST /api/admin/site/videos") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string action = Clean(Val(d, "action", ""), 20);
                string id = Clean(Val(d, "id", ""), 60);
                var site = ReadSite();
                var list = AsDictList(Val(site, "musicVideos"));
                if (action == "delete") {
                    list = list.Where(v => Str(v, "id") != id).ToList();
                } else {
                    string title = Clean(Val(d, "title", ""), 200);
                    string artist = Clean(Val(d, "artist", ""), 140);
                    string ytUrl = Clean(Val(d, "youtubeUrl", ""), 400);
                    if (string.IsNullOrEmpty(title) || string.IsNullOrEmpty(ytUrl)) {
                        SendJson(stream, 400, Map("error", "Judul video dan link YouTube wajib diisi.")); return;
                    }
                    string vid = string.IsNullOrEmpty(id) ? ("mv_" + NewHex(5)) : id;
                    var item = Map("id", vid, "title", title, "artist", string.IsNullOrEmpty(artist) ? "Two-Twenty Volt Records" : artist, "youtubeUrl", ytUrl);
                    int idx = list.FindIndex(v => Str(v, "id") == vid);
                    if (idx >= 0) list[idx] = item;
                    else list.Add(item);
                }
                site["musicVideos"] = list;
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            // CMS: Artist Create/Update
            if (key == "POST /api/admin/site/artist") {
                Dictionary<string, string> fields; List<PartFile> files;
                ParseMultipart(body, headers.ContainsKey("Content-Type") ? headers["Content-Type"] : "", out fields, out files);
                Func<string, int, string> F = (k, m) => Clean(fields.ContainsKey(k) ? fields[k] : "", m);
                if (string.IsNullOrEmpty(F("name", 140))) {
                    SendJson(stream, 400, Map("error", "Nama artist wajib diisi.")); return;
                }
                var site = ReadSite();
                var catArtists = AsDictList(Val(site, "artists"));
                string id = string.IsNullOrEmpty(F("id", 60)) ? ("art_" + NewHex(6)) : F("id", 60);
                var existing = catArtists.FirstOrDefault(x => Str(x, "id") == id);

                string photoUrl = existing != null ? Str(existing, "photo", "/assets/img/artist1.jpg") : "/assets/img/artist1.jpg";
                var photoFile = files.FirstOrDefault(x => x.Field == "photo");
                if (photoFile != null) {
                    string pext = Path.GetExtension(photoFile.Filename).ToLowerInvariant();
                    if (!ImageExt.Contains(pext)) { SendJson(stream, 400, Map("error", "Foto artist harus JPG, PNG, atau WEBP.")); return; }
                    string pname = "artist_" + id + "_" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + pext;
                    File.WriteAllBytes(Path.Combine(CatalogUploadDir, pname), photoFile.Data);
                    photoUrl = "/catalog-media/" + pname;
                } else if (!string.IsNullOrEmpty(F("photoUrl", 400))) {
                    photoUrl = F("photoUrl", 400);
                }

                string audioUrl = existing != null ? Str(existing, "audioUrl", "") : "";
                if (F("clearAudio", 10) == "yes") audioUrl = "";
                else if (!string.IsNullOrEmpty(F("audioUrl", 500))) audioUrl = F("audioUrl", 500);
                var audioFile = files.FirstOrDefault(x => x.Field == "audio");
                if (audioFile != null) {
                    string aext = Path.GetExtension(audioFile.Filename).ToLowerInvariant();
                    if (!AudioExt.Contains(aext)) { SendJson(stream, 400, Map("error", "File audio harus MP3, WAV, FLAC, M4A, AAC, OGG, atau AIFF.")); return; }
                    string aname = "artist_audio_" + id + "_" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + aext;
                    File.WriteAllBytes(Path.Combine(CatalogUploadDir, aname), audioFile.Data);
                    audioUrl = "/catalog-media/" + aname;
                }

                string tracksRaw = F("tracks", 1200);
                var trackList = new List<string>();
                if (!string.IsNullOrEmpty(tracksRaw)) {
                    foreach (var part in tracksRaw.Split(new char[] { '\r', '\n', ',' }, StringSplitOptions.RemoveEmptyEntries)) {
                        string tr = part.Trim();
                        if (!string.IsNullOrEmpty(tr) && trackList.Count < 12) trackList.Add(tr);
                    }
                } else if (existing != null && Val(existing, "tracks") is IEnumerable) {
                    foreach (var obj in (IEnumerable)Val(existing, "tracks")) {
                        string tr = Convert.ToString(obj).Trim();
                        if (!string.IsNullOrEmpty(tr)) trackList.Add(tr);
                    }
                }

                var newArt = Map(
                    "id", id,
                    "name", F("name", 140),
                    "division", NormalizeDivision(F("division", 80)),
                    "role", string.IsNullOrEmpty(F("role", 140)) ? "Recording Artist" : F("role", 140),
                    "photo", photoUrl,
                    "ig", F("ig", 120),
                    "spotify", F("spotify", 400),
                    "audioUrl", audioUrl,
                    "bio", F("bio", 2500),
                    "tracks", trackList
                );

                int idx = catArtists.FindIndex(x => Str(x, "id") == id);
                if (idx >= 0) catArtists[idx] = newArt;
                else catArtists.Add(newArt);
                site["artists"] = catArtists;
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            // CMS: Music Videos Gallery List
            if (key == "POST /api/admin/site/videos") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string action = Clean(Val(d, "action", ""), 20);
                string id = Clean(Val(d, "id", ""), 60);
                var site = ReadSite();
                var list = AsDictList(Val(site, "musicVideos"));
                if (action == "delete") {
                    list = list.Where(v => Str(v, "id") != id).ToList();
                } else {
                    string title = Clean(Val(d, "title", ""), 200);
                    string artist = Clean(Val(d, "artist", ""), 140);
                    string ytUrl = Clean(Val(d, "youtubeUrl", ""), 400);
                    if (string.IsNullOrEmpty(title) || string.IsNullOrEmpty(ytUrl)) {
                        SendJson(stream, 400, Map("error", "Judul video dan link YouTube wajib diisi.")); return;
                    }
                    string vid = string.IsNullOrEmpty(id) ? ("mv_" + NewHex(5)) : id;
                    var item = Map("id", vid, "title", title, "artist", string.IsNullOrEmpty(artist) ? "Two-Twenty Volt Records" : artist, "youtubeUrl", ytUrl);
                    int idx = list.FindIndex(v => Str(v, "id") == vid);
                    if (idx >= 0) list[idx] = item;
                    else list.Add(item);
                }
                site["musicVideos"] = list;
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            if (key == "POST /api/admin/site/artist/delete") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string id = Clean(Val(d, "id", ""), 60);
                var site = ReadSite();
                site["artists"] = AsDictList(Val(site, "artists")).Where(x => Str(x, "id") != id).ToList();
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            // CMS: Music Videos Gallery List
            if (key == "POST /api/admin/site/videos") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string action = Clean(Val(d, "action", ""), 20);
                string id = Clean(Val(d, "id", ""), 60);
                var site = ReadSite();
                var list = AsDictList(Val(site, "musicVideos"));
                if (action == "delete") {
                    list = list.Where(v => Str(v, "id") != id).ToList();
                } else {
                    string title = Clean(Val(d, "title", ""), 200);
                    string artist = Clean(Val(d, "artist", ""), 140);
                    string ytUrl = Clean(Val(d, "youtubeUrl", ""), 400);
                    if (string.IsNullOrEmpty(title) || string.IsNullOrEmpty(ytUrl)) {
                        SendJson(stream, 400, Map("error", "Judul video dan link YouTube wajib diisi.")); return;
                    }
                    string vid = string.IsNullOrEmpty(id) ? ("mv_" + NewHex(5)) : id;
                    var item = Map("id", vid, "title", title, "artist", string.IsNullOrEmpty(artist) ? "Two-Twenty Volt Records" : artist, "youtubeUrl", ytUrl);
                    int idx = list.FindIndex(v => Str(v, "id") == vid);
                    if (idx >= 0) list[idx] = item;
                    else list.Add(item);
                }
                site["musicVideos"] = list;
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            // CMS: Appearance (Hero Photo, Music Video Spotlight, Rotating Spotlight + PNG, Contact)
            if (key == "POST /api/admin/site/appearance") {
                Dictionary<string, string> fields; List<PartFile> files;
                ParseMultipart(body, headers.ContainsKey("Content-Type") ? headers["Content-Type"] : "", out fields, out files);
                Func<string, int, string> F = (k, m) => Clean(fields.ContainsKey(k) ? fields[k] : "", m);
                var site = ReadSite();

                var heroObj = AsDict(Val(site, "hero"));
                if (!heroObj.ContainsKey("image") || string.IsNullOrEmpty(Str(heroObj, "image"))) heroObj["image"] = "/assets/img/hero.jpg";
                var heroFile = files.FirstOrDefault(x => x.Field == "heroImage");
                if (heroFile != null) {
                    string hext = Path.GetExtension(heroFile.Filename).ToLowerInvariant();
                    if (!ImageExt.Contains(hext)) { SendJson(stream, 400, Map("error", "Hero photo must be JPG, PNG, or WEBP.")); return; }
                    string hname = "hero_" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + hext;
                    File.WriteAllBytes(Path.Combine(CatalogUploadDir, hname), heroFile.Data);
                    heroObj["image"] = "/catalog-media/" + hname;
                }
                var slideList = new List<string>();
                string rawSlides = F("heroSlides", 4000);
                if (!string.IsNullOrEmpty(rawSlides)) {
                    foreach (var line in rawSlides.Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries)) {
                        var t = line.Trim();
                        if (!string.IsNullOrEmpty(t)) slideList.Add(t);
                    }
                }
                int sIdx = 0;
                foreach (var sf in files.Where(x => x.Field == "heroSlideFiles")) {
                    string sext = Path.GetExtension(sf.Filename).ToLowerInvariant();
                    if (!ImageExt.Contains(sext)) { SendJson(stream, 400, Map("error", "Slideshow photo must be JPG, PNG, or WEBP.")); return; }
                    string sname = "hero_slide_" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + "_" + (sIdx++) + sext;
                    File.WriteAllBytes(Path.Combine(CatalogUploadDir, sname), sf.Data);
                    slideList.Add("/catalog-media/" + sname);
                }
                if (slideList.Count > 0) {
                    heroObj["images"] = slideList;
                    if (heroFile == null) heroObj["image"] = slideList[0];
                }
                site["hero"] = heroObj;

                site["musicVideo"] = Map(
                    "enabled", F("mvEnabled", 10) == "yes",
                    "eyebrow", string.IsNullOrEmpty(F("mvEyebrow", 120)) ? "OFFICIAL MUSIC VIDEO // SPOTLIGHT" : F("mvEyebrow", 120),
                    "title", string.IsNullOrEmpty(F("mvTitle", 200)) ? "OVERLOAD (OFFICIAL VIDEO)" : F("mvTitle", 200),
                    "artist", string.IsNullOrEmpty(F("mvArtist", 140)) ? "KAZE" : F("mvArtist", 140),
                    "youtubeUrl", F("mvYoutubeUrl", 400)
                );

                var curTicker = AsDict(Val(site, "ticker"));
                string pngUrl = Str(curTicker, "pngUrl", "");
                if (F("clearTickerPng", 10) == "yes") pngUrl = "";
                var pngFile = files.FirstOrDefault(x => x.Field == "tickerPng");
                if (pngFile != null) {
                    string pext = Path.GetExtension(pngFile.Filename).ToLowerInvariant();
                    if (!ImageExt.Contains(pext)) { SendJson(stream, 400, Map("error", "Spotlight image must be PNG, JPG, or WEBP.")); return; }
                    string pname = "spotlight_" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + pext;
                    File.WriteAllBytes(Path.Combine(CatalogUploadDir, pname), pngFile.Data);
                    pngUrl = "/catalog-media/" + pname;
                }
                var tItems = new List<string>();
                string tRaw = F("tickerItems", 4000);
                if (!string.IsNullOrEmpty(tRaw)) {
                    foreach (var ln in tRaw.Split(new char[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries)) {
                        string tr = ln.Trim();
                        if (!string.IsNullOrEmpty(tr) && tItems.Count < 12) tItems.Add(tr);
                    }
                }
                var slidesOut = new List<Dictionary<string, object>>();
                string slidesJson = F("tickerSlidesJson", 12000);
                if (!string.IsNullOrEmpty(slidesJson)) {
                    try {
                        var parsedSlides = AsDictList(j.DeserializeObject(slidesJson));
                        for (int idx = 0; idx < Math.Min(parsedSlides.Count, 12); idx++) {
                            var s = parsedSlides[idx];
                            string sText = Clean(Val(s, "text", ""), 300);
                            string sPng = Clean(Val(s, "pngUrl", ""), 400);
                            var upFile = files.FirstOrDefault(x => x.Field == "slidePng_" + idx);
                            if (upFile != null && ImageExt.Contains(Path.GetExtension(upFile.Filename))) {
                                string fn = "slide_" + DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + "_" + idx + Path.GetExtension(upFile.Filename).ToLowerInvariant();
                                File.WriteAllBytes(Path.Combine(CatalogUploadDir, fn), upFile.Data);
                                sPng = "/catalog-media/" + fn;
                            }
                            if (!string.IsNullOrEmpty(sText) || !string.IsNullOrEmpty(sPng)) {
                                slidesOut.Add(Map("text", sText, "pngUrl", sPng));
                                tItems.Add(sText);
                            }
                        }
                    } catch {}
                }
                site["ticker"] = Map("pngUrl", pngUrl, "items", tItems, "slides", slidesOut);

                string vidsJson = F("musicVideosJson", 16000);
                if (!string.IsNullOrEmpty(vidsJson)) {
                    try {
                        var parsedVids = AsDictList(j.DeserializeObject(vidsJson));
                        var vidsOut = new List<Dictionary<string, object>>();
                        for (int i = 0; i < Math.Min(parsedVids.Count, 24); i++) {
                            var v = parsedVids[i];
                            string vt = Clean(Val(v, "title", ""), 200);
                            string vu = Clean(Val(v, "youtubeUrl", ""), 400);
                            if (!string.IsNullOrEmpty(vt) && !string.IsNullOrEmpty(vu)) {
                                vidsOut.Add(Map(
                                    "id", string.IsNullOrEmpty(Clean(Val(v, "id", ""), 60)) ? ("mv_" + NewHex(5)) : Clean(Val(v, "id", ""), 60),
                                    "title", vt,
                                    "artist", string.IsNullOrEmpty(Clean(Val(v, "artist", ""), 140)) ? "Two-Twenty Volt Records" : Clean(Val(v, "artist", ""), 140),
                                    "youtubeUrl", vu
                                ));
                            }
                        }
                        site["musicVideos"] = vidsOut;
                    } catch {}
                }

                site["contact"] = Map(
                    "email", string.IsNullOrEmpty(F("contactEmail", 160)) ? "220voltrecords@gmail.com" : F("contactEmail", 160),
                    "subtitle", string.IsNullOrEmpty(F("contactSubtitle", 400)) ? "For A&R, Booking, Brand Partnerships, Sync Licensing & Press Inquiries" : F("contactSubtitle", 400)
                );

                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            // CMS: Music Videos Gallery List
            if (key == "POST /api/admin/site/videos") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string action = Clean(Val(d, "action", ""), 20);
                string id = Clean(Val(d, "id", ""), 60);
                var site = ReadSite();
                var list = AsDictList(Val(site, "musicVideos"));
                if (action == "delete") {
                    list = list.Where(v => Str(v, "id") != id).ToList();
                } else {
                    string title = Clean(Val(d, "title", ""), 200);
                    string artist = Clean(Val(d, "artist", ""), 140);
                    string ytUrl = Clean(Val(d, "youtubeUrl", ""), 400);
                    if (string.IsNullOrEmpty(title) || string.IsNullOrEmpty(ytUrl)) {
                        SendJson(stream, 400, Map("error", "Judul video dan link YouTube wajib diisi.")); return;
                    }
                    string vid = string.IsNullOrEmpty(id) ? ("mv_" + NewHex(5)) : id;
                    var item = Map("id", vid, "title", title, "artist", string.IsNullOrEmpty(artist) ? "Two-Twenty Volt Records" : artist, "youtubeUrl", ytUrl);
                    int idx = list.FindIndex(v => Str(v, "id") == vid);
                    if (idx >= 0) list[idx] = item;
                    else list.Add(item);
                }
                site["musicVideos"] = list;
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            // CMS: About Section Update
            if (key == "POST /api/admin/site/about") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                var site = ReadSite();
                var curAbout = AsDict(Val(site, "about"));
                var statsIn = AsDictList(Val(d, "stats"));
                var statsOut = new List<Dictionary<string, object>>();
                if (statsIn.Count > 0) {
                    foreach (var s in statsIn.Take(4)) {
                        statsOut.Add(Map("num", Clean(Val(s, "num", ""), 30), "label", Clean(Val(s, "label", ""), 80)));
                    }
                } else {
                    statsOut = AsDictList(Val(curAbout, "stats"));
                }
                site["about"] = Map(
                    "eyebrow", string.IsNullOrEmpty(Clean(Val(d, "eyebrow", ""), 120)) ? "MANIFESTO // LABEL PROFILE" : Clean(Val(d, "eyebrow", ""), 120),
                    "title", string.IsNullOrEmpty(Clean(Val(d, "title", ""), 160)) ? "ABOUT TWO-TWENTY VOLT RECORDS" : Clean(Val(d, "title", ""), 160),
                    "lead", Clean(Val(d, "lead", ""), 1200),
                    "para1", Clean(Val(d, "para1", ""), 2000),
                    "para2", Clean(Val(d, "para2", ""), 2000),
                    "stats", statsOut,
                    "hqTitle", string.IsNullOrEmpty(Clean(Val(d, "hqTitle", ""), 140)) ? "HEADQUARTERS & BUSINESS INQUIRIES" : Clean(Val(d, "hqTitle", ""), 140),
                    "hqDesc", Clean(Val(d, "hqDesc", ""), 400),
                    "hqContact", Clean(Val(d, "hqContact", ""), 240),
                    "instagram", string.IsNullOrEmpty(Clean(Val(d, "instagram", ""), 400)) ? "https://instagram.com" : Clean(Val(d, "instagram", ""), 400),
                    "youtube", string.IsNullOrEmpty(Clean(Val(d, "youtube", ""), 400)) ? "https://youtube.com" : Clean(Val(d, "youtube", ""), 400),
                    "spotify", string.IsNullOrEmpty(Clean(Val(d, "spotify", ""), 400)) ? "https://open.spotify.com" : Clean(Val(d, "spotify", ""), 400),
                    "tiktok", string.IsNullOrEmpty(Clean(Val(d, "tiktok", ""), 400)) ? "https://tiktok.com" : Clean(Val(d, "tiktok", ""), 400)
                );
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }

            // CMS: Music Videos Gallery List
            if (key == "POST /api/admin/site/videos") {
                var d = j.Deserialize<Dictionary<string, object>>(Encoding.UTF8.GetString(body)) ?? new Dictionary<string, object>();
                string action = Clean(Val(d, "action", ""), 20);
                string id = Clean(Val(d, "id", ""), 60);
                var site = ReadSite();
                var list = AsDictList(Val(site, "musicVideos"));
                if (action == "delete") {
                    list = list.Where(v => Str(v, "id") != id).ToList();
                } else {
                    string title = Clean(Val(d, "title", ""), 200);
                    string artist = Clean(Val(d, "artist", ""), 140);
                    string ytUrl = Clean(Val(d, "youtubeUrl", ""), 400);
                    if (string.IsNullOrEmpty(title) || string.IsNullOrEmpty(ytUrl)) {
                        SendJson(stream, 400, Map("error", "Judul video dan link YouTube wajib diisi.")); return;
                    }
                    string vid = string.IsNullOrEmpty(id) ? ("mv_" + NewHex(5)) : id;
                    var item = Map("id", vid, "title", title, "artist", string.IsNullOrEmpty(artist) ? "Two-Twenty Volt Records" : artist, "youtubeUrl", ytUrl);
                    int idx = list.FindIndex(v => Str(v, "id") == vid);
                    if (idx >= 0) list[idx] = item;
                    else list.Add(item);
                }
                site["musicVideos"] = list;
                WriteSite(site);
                SendJson(stream, 200, Map("ok", true, "site", site));
                return;
            }
        }

        SendJson(stream, 404, Map("error", "Endpoint tidak ditemukan."));
    }

    private static int IndexOfBytes(byte[] hay, byte[] needle, int start) {
        for (int i = start; i <= hay.Length - needle.Length; i++) {
            bool ok = true;
            for (int j = 0; j < needle.Length; j++) { if (hay[i + j] != needle[j]) { ok = false; break; } }
            if (ok) return i;
        }
        return -1;
    }

    private static void ParseMultipart(byte[] buf, string contentType, out Dictionary<string, string> fields, out List<PartFile> files) {
        fields = new Dictionary<string, string>();
        files = new List<PartFile>();
        var m = Regex.Match(contentType ?? "", @"boundary=(?:""([^""]+)""|([^;]+))", RegexOptions.IgnoreCase);
        if (!m.Success) throw new Exception("Format multipart tidak valid.");
        string bStr = "--" + (m.Groups[1].Success ? m.Groups[1].Value : m.Groups[2].Value.Trim());
        byte[] boundary = Encoding.ASCII.GetBytes(bStr);
        byte[] crlfBoundary = Encoding.ASCII.GetBytes("\r\n" + bStr);
        byte[] dblCrlf = Encoding.ASCII.GetBytes("\r\n\r\n");

        int pos = IndexOfBytes(buf, boundary, 0);
        while (pos != -1) {
            pos += boundary.Length;
            if (pos + 1 < buf.Length && buf[pos] == 45 && buf[pos + 1] == 45) break;
            pos += 2;
            int next = IndexOfBytes(buf, crlfBoundary, pos);
            if (next == -1) break;
            int hEnd = IndexOfBytes(buf, dblCrlf, pos);
            if (hEnd != -1 && hEnd < next) {
                string head = Encoding.UTF8.GetString(buf, pos, hEnd - pos);
                int bodyStart = hEnd + 4;
                int bodyLen = next - bodyStart;
                var nm = Regex.Match(head, @"name=""([^""]*)""", RegexOptions.IgnoreCase);
                var fn = Regex.Match(head, @"filename=""([^""]*)""", RegexOptions.IgnoreCase);
                var ct = Regex.Match(head, @"Content-Type:\s*([^\r\n]+)", RegexOptions.IgnoreCase);
                if (nm.Success) {
                    string fieldName = nm.Groups[1].Value;
                    if (fn.Success) {
                        string fileName = fn.Groups[1].Value;
                        if (!string.IsNullOrEmpty(fileName) && bodyLen > 0) {
                            byte[] fBytes = new byte[bodyLen];
                            Buffer.BlockCopy(buf, bodyStart, fBytes, 0, bodyLen);
                            files.Add(new PartFile { Field = fieldName, Filename = fileName, ContentType = ct.Success ? ct.Groups[1].Value : "application/octet-stream", Data = fBytes });
                        }
                    } else {
                        string val = Encoding.UTF8.GetString(buf, bodyStart, bodyLen);
                        if (fields.ContainsKey(fieldName)) fields[fieldName] = fields[fieldName] + ", " + val;
                        else fields[fieldName] = val;
                    }
                }
            }
            pos = next + 2;
        }
    }

    private static string SafeJoin(string baseDir, string rel) {
        string full = Path.GetFullPath(Path.Combine(baseDir, rel));
        if (full.StartsWith(baseDir + Path.DirectorySeparatorChar, StringComparison.OrdinalIgnoreCase) || string.Equals(full, baseDir, StringComparison.OrdinalIgnoreCase))
            return full;
        return null;
    }

    private static string GetMime(string ext) {
        switch (ext.ToLowerInvariant()) {
            case ".html": return "text/html; charset=utf-8";
            case ".css": return "text/css; charset=utf-8";
            case ".js": return "application/javascript; charset=utf-8";
            case ".json": return "application/json; charset=utf-8";
            case ".png": return "image/png";
            case ".jpg": case ".jpeg": return "image/jpeg";
            case ".webp": return "image/webp";
            case ".svg": return "image/svg+xml";
            case ".ico": return "image/x-icon";
            case ".mp3": return "audio/mpeg";
            case ".wav": return "audio/wav";
            case ".flac": return "audio/flac";
            case ".m4a": return "audio/mp4";
            case ".aac": return "audio/aac";
            case ".ogg": return "audio/ogg";
            case ".aiff": case ".aif": return "audio/aiff";
            default: return "application/octet-stream";
        }
    }

    private void ServeFile(Stream stream, string method, string filePath, Dictionary<string, string> reqHeaders, bool download, string cacheControl) {
        if (!File.Exists(filePath)) { SendStatus(stream, 404, "Not Found"); return; }
        var fi = new FileInfo(filePath);
        long total = fi.Length;
        string mime = GetMime(fi.Extension);
        string etag = "\"" + total.ToString("x") + "-" + fi.LastWriteTimeUtc.Ticks.ToString("x") + "\"";
        string extra = download ? "Content-Disposition: attachment; filename=\"" + SafeName(fi.Name) + "\"\r\n" : "";

        if (!reqHeaders.ContainsKey("Range") && reqHeaders.ContainsKey("If-None-Match") && reqHeaders["If-None-Match"] == etag) {
            string head304 = "HTTP/1.1 304 Not Modified\r\nETag: " + etag + "\r\nCache-Control: " + cacheControl + "\r\nConnection: close\r\n\r\n";
            byte[] hb304 = Encoding.ASCII.GetBytes(head304);
            stream.Write(hb304, 0, hb304.Length);
            return;
        }

        if (reqHeaders.ContainsKey("Range")) {
            var m = Regex.Match(reqHeaders["Range"], @"bytes=(\d*)-(\d*)");
            if (m.Success) {
                long start = string.IsNullOrEmpty(m.Groups[1].Value) ? 0 : long.Parse(m.Groups[1].Value);
                long end = string.IsNullOrEmpty(m.Groups[2].Value) ? total - 1 : long.Parse(m.Groups[2].Value);
                if (start >= 0 && end < total && start <= end) {
                    long len = end - start + 1;
                    string head206 = "HTTP/1.1 206 Partial Content\r\nContent-Type: " + mime + "\r\nAccept-Ranges: bytes\r\nETag: " + etag + "\r\nCache-Control: " + cacheControl + "\r\nContent-Range: bytes " + start + "-" + end + "/" + total + "\r\nContent-Length: " + len + "\r\nConnection: close\r\n" + extra + "\r\n";
                    byte[] hb = Encoding.ASCII.GetBytes(head206);
                    stream.Write(hb, 0, hb.Length);
                    if (method != "HEAD") {
                        using (var fs = new FileStream(filePath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite)) {
                            fs.Seek(start, SeekOrigin.Begin);
                            CopyBytes(fs, stream, len);
                        }
                    }
                    return;
                }
            }
        }

        string head = "HTTP/1.1 200 OK\r\nContent-Type: " + mime + "\r\nAccept-Ranges: bytes\r\nETag: " + etag + "\r\nCache-Control: " + cacheControl + "\r\nContent-Length: " + total + "\r\nConnection: close\r\n" + extra + "\r\n";
        byte[] hBytes = Encoding.ASCII.GetBytes(head);
        stream.Write(hBytes, 0, hBytes.Length);
        if (method != "HEAD") {
            using (var fs = new FileStream(filePath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite)) {
                CopyBytes(fs, stream, total);
            }
        }
    }

    private static void CopyBytes(Stream src, Stream dst, long count) {
        byte[] buf = new byte[65536];
        long rem = count;
        while (rem > 0) {
            int r = src.Read(buf, 0, (int)Math.Min(buf.Length, rem));
            if (r <= 0) break;
            dst.Write(buf, 0, r);
            rem -= r;
        }
    }

    private void SendJson(Stream stream, int code, object obj, string setCookie = null) {
        byte[] data = Encoding.UTF8.GetBytes(Json().Serialize(obj));
        string statusText = code == 200 ? "OK" : code == 400 ? "Bad Request" : code == 401 ? "Unauthorized" : code == 403 ? "Forbidden" : code == 404 ? "Not Found" : "Error";
        string cookieHeader = setCookie != null ? "Set-Cookie: " + setCookie + "\r\n" : "";
        string head = "HTTP/1.1 " + code + " " + statusText + "\r\nContent-Type: application/json; charset=utf-8\r\nCache-Control: no-store\r\nContent-Length: " + data.Length + "\r\nConnection: close\r\n" + cookieHeader + "\r\n";
        byte[] hb = Encoding.ASCII.GetBytes(head);
        stream.Write(hb, 0, hb.Length);
        stream.Write(data, 0, data.Length);
    }

    private static void SendRedirect(Stream stream, string loc) {
        byte[] hb = Encoding.ASCII.GetBytes("HTTP/1.1 302 Found\r\nLocation: " + loc + "\r\nContent-Length: 0\r\nConnection: close\r\n\r\n");
        stream.Write(hb, 0, hb.Length);
    }

    private static void SendStatus(Stream stream, int code, string msg) {
        byte[] body = Encoding.UTF8.GetBytes(msg);
        byte[] hb = Encoding.ASCII.GetBytes("HTTP/1.1 " + code + " " + msg + "\r\nContent-Type: text/plain\r\nContent-Length: " + body.Length + "\r\nConnection: close\r\n\r\n");
        stream.Write(hb, 0, hb.Length);
        stream.Write(body, 0, body.Length);
    }
}
'@

Add-Type -TypeDefinition $csharp -ReferencedAssemblies 'System.Web.Extensions'

Write-Host ""
Write-Host "  ==============================================================" -ForegroundColor White
Write-Host "  TWO-TWENTY VOLT RECORDS | OFFICIAL LABEL SERVER" -ForegroundColor White
Write-Host "  Website Utama  : http://localhost:$Port" -ForegroundColor Gray
Write-Host "  Admin Console  : http://localhost:$Port/admin" -ForegroundColor Gray
Write-Host "  ==============================================================" -ForegroundColor White
Write-Host ""

$srv = New-Object TwoTwentyVoltServer($Root, $Port)
if (-not $NoBrowser) {
    Start-Process "http://localhost:$Port" | Out-Null
}
try {
    $srv.Start()
} finally {
    $srv.Stop()
}
