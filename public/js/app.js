/* ==========================================================================
   TWO-TWENTY VOLT RECORDS & HAZE DIVISION • FRONTEND APPLICATION
   Directional Motion-Blur Router, Hybrid Audio Player, DistroKid/Symphonic
   Release Portal & Live Admin CMS
   ========================================================================== */
(function () {
  'use strict';

  // ------------------------------------------------------------------ INITIAL FALLBACK SITE DATA
  let SITE = {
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

  // ------------------------------------------------------------------ BILINGUAL DICTIONARY
  const I18N = {
    id: {
      nav_home: 'HOME',
      nav_releases: 'RELEASES',
      nav_artists: 'ARTISTS',
      nav_about: 'ABOUT',
      nav_contact: 'CONTACT',
      nav_demo: 'SEND DEMO',
      nav_catalog: 'CATALOG',
      nav_release_form: 'RELEASE FORM',
      nav_login: 'LOGIN',
      btn_watch_youtube: 'TONTON DI YOUTUBE ↗',
      mv_section_heading: 'VIDEO MUSIK',
      mv_more_videos: 'VIDEO MUSIK LAINNYA',
      contact_eyebrow: 'KONTAK RESMI // EMAIL LANGSUNG',
      contact_title: 'HUBUNGI KAMI',
      contact_kicker: 'TWO-TWENTY VOLT RECORDS',
      contact_sub: 'Untuk keperluan A&R, Booking, Brand Partnership, Sync Licensing & Media Press',
      contact_btn_send: 'KIRIM EMAIL ↗',
      contact_btn_copy: 'SALIN EMAIL',
      hero_title: 'PURE VOLTAGE.<br/><span class="stroke-text">NO COMPROMISE.</span>',
      hero_sub: 'Rumah bagi generasi baru Hip-Hop, R&B, Drill, dan Electronic. Two-Twenty Volt Records bersama Haze Division membangun kultur, mendistribusikan karya ke seluruh dunia, dan mengangkat talenta orisinal ke panggung global.',
      btn_send_demo_hero: 'SEND DEMO',
      btn_explore_releases: 'LIHAT RILISAN',
      btn_artist_portal: 'RELEASE FORM',
      sec_latest_releases: 'RILISAN TERBARU',
      btn_view_all_releases: 'SEMUA RILISAN ↗',
      sec_roster: 'OFFICIAL ARTISTS',
      btn_view_all_artists: 'SEMUA ARTIST ↗',
      banner_demo_title: 'PUNYA KARYA TERBAIK? SEND YOUR DEMO.',
      banner_demo_desc: 'Tim A&R Two-Twenty Volt Records dan Haze Division mendengarkan setiap kiriman demo secara langsung. Lengkapi profil singkat, kontak aktif, dan unggah file audio demo terbaikmu.',
      cta_send_demo_now: 'KIRIM DEMO SEKARANG',
      demo_page_title: 'KIRIM DEMO AUDIO',
      demo_page_desc: 'Kirimkan rekaman demo terbaikmu langsung ke meja kurasi A&R Two-Twenty Volt Records dan Haze Division. Lengkapi nama artist, kontak aktif, dan unggah file audionya.',
      ar_rules_title: 'KETENTUAN KURASI A&R',
      ar_rules_list: '<li>01. Isi nama artist/proyek dan minimal <strong>satu kontak aktif</strong> (WhatsApp, Instagram, Discord, atau Email).</li><li>02. Pilih divisi tujuan antara <strong>Two-Twenty Volt Records</strong> atau <strong>Haze Division</strong> sesuai karakter musikmu.</li><li>03. Materi merupakan karya orisinal dan belum terikat kontrak eksklusif dengan label lain.</li><li>04. Format audio yang didukung: <strong>MP3, WAV, FLAC, M4A, AAC, OGG, AIFF</strong> (Maks. 80 MB).</li>',
      demo_step1_title: 'PROFIL PENGIRIM & DIVISI TUJUAN',
      demo_step1_sub: 'IDENTITAS ARTIST UNTUK TIM A&R',
      demo_step2_title: 'KONTAK AKTIF (WHATSAPP / INSTAGRAM / DISCORD / EMAIL)',
      demo_step2_sub: 'ISI MINIMAL SALAH SATU KONTAK AKTIF *',
      demo_step3_title: 'DETAIL LAGU & FILE AUDIO DEMO',
      demo_drop_title: 'Klik atau seret file audio demo ke sini',
      demo_drop_sub: 'MP3 • WAV • FLAC • M4A • AAC • OGG • AIFF (MAKS. 80 MB)',
      demo_submit_btn: 'SUBMIT DEMO KE TWO-TWENTY VOLT RECORDS',
      demo_lbl_artist: 'NAMA ARTIST / STAGE NAME <span class="req">* WAJIB</span>',
      demo_lbl_div: 'DIVISI LABEL TUJUAN',
      demo_lbl_genre: 'GENRE MUSIK',
      demo_lbl_bpm: 'TEMPO / BPM (OPSIONAL)',
      demo_lbl_title: 'JUDUL AUDIO / LAGU DEMO <span class="req">* WAJIB</span>',
      demo_lbl_portfolio: 'LINK PORTFOLIO / SPOTIFY / SOUNDCLOUD (OPSIONAL)',
      demo_lbl_msg: 'CATATAN SINGKAT UNTUK A&R (OPSIONAL)',
      rf_sub_new: '+ ISI FORM RILISAN',
      rf_sub_mine: 'RIWAYAT RILISAN SAYA',
      rf_sub_pw: 'PASSWORD AKUN',
      rf_guide_title: 'STANDAR DISTRIBUSI GLOBAL',
      rf_eyebrow: 'STANDAR DISTRIBUSI GLOBAL // TWO-TWENTY VOLT RECORDS',
      rf_title: 'PORTAL PENGIRIMAN RILISAN',
      rf_s1: 'INFORMASI UTAMA RILISAN',
      rf_s2: 'JADWAL RILIS, PLATFORM DSP & HAK CIPTA',
      rf_s3: 'COVER ARTWORK (1:1 PERSEGI • OPSIONAL)',
      rf_s4: 'DAFTAR TRACK, MASTER AUDIO & KREDIT',
      rf_s5: 'PROFIL ARTIST DSP & KONFIRMASI',
      rf_guide_list: '<li><strong>01. Lead Time Editorial:</strong> Disarankan submit minimal 14–21 hari sebelum tanggal rilis untuk kurasi editorial Spotify &amp; Apple Music. <strong>Sangat disarankan rilis di hari Jumat</strong> agar sesuai standar perilisan dunia.</li><li><strong>02. Spesifikasi Artwork:</strong> Rasio wajib 1:1 persegi (3000×3000 px RGB, JPG/PNG). Tanpa logo store, URL, harga, atau gambar buram. Jika belum punya cover art, Anda bisa request desain ke tim Admin / A&amp;R di bawah.</li><li><strong>03. Master Audio Lossless:</strong> Gunakan WAV (16-bit min, maks 96-bit, 44.1 kHz – 192 kHz) tanpa clipping di atas -0.3 dBTP.</li><li><strong>04. Kredit Legal:</strong> Kolom Songwriter / Composer &amp; Lyricist wajib menggunakan nama lengkap asli sesuai identitas.</li><li><strong>05. TikTok &amp; Content ID:</strong> Tentukan detik mulai preview viral (TikTok/Reels) di setiap track dan pilih opsi monetisasi UGC dengan tepat.</li>',
      rf_submit_btn: 'KIRIM FORM RILISAN KE TWO-TWENTY VOLT RECORDS',
      adm_sub: 'KELOLA DEMO, SUBMIT MUSIC, KATALOG RELEASES, ROSTER ARTISTS, ABOUT & AKUN',
      adm_refresh: 'REFRESH SEMUA DATA',
      adm_kpi_new_demos: 'DEMO BARU',
      adm_kpi_demos: 'TOTAL SUBMIT DEMO',
      adm_kpi_releases: 'SUBMIT MUSIC / RILISAN',
      adm_kpi_cat_rel: 'KATALOG RELEASES',
      adm_kpi_cat_art: 'ROSTER ARTISTS',
      adm_kpi_artists: 'AKUN ARTIST AKTIF',
      adm_tab_demos: 'INBOX SUBMIT DEMO',
      adm_tab_subs: 'INBOX SUBMIT MUSIC',
      adm_tab_rel: 'EDIT TAB RELEASES',
      adm_tab_art: 'EDIT TAB ARTISTS',
      adm_tab_about: 'EDIT TAB ABOUT',
      adm_tab_app: 'EDIT HOME, MV & BANNER',
      adm_tab_users: 'AKUN ARTIST & ADMIN',
      login_modal_desc: 'Masuk menggunakan akun Artist.',
      login_modal_title: 'MASUK AKUN',
      adm_u_name: 'NAMA ARTIST / ADMIN *',
      adm_u_role: 'TIPE AKSES',
      adm_u_div: 'DIVISI AKUN (MENENTUKAN P-LINE & C-LINE)',
    },
    en: {
      nav_home: 'HOME',
      nav_releases: 'RELEASES',
      nav_artists: 'ARTISTS',
      nav_about: 'ABOUT',
      nav_contact: 'CONTACT',
      nav_demo: 'SEND DEMO',
      nav_catalog: 'CATALOG',
      nav_release_form: 'RELEASE FORM',
      nav_login: 'LOGIN',
      btn_watch_youtube: 'WATCH ON YOUTUBE ↗',
      mv_section_heading: 'MUSIC VIDEO',
      mv_more_videos: 'MORE MUSIC VIDEOS',
      contact_eyebrow: 'OFFICIAL INQUIRIES // DIRECT EMAIL',
      contact_title: 'CONTACT US',
      contact_kicker: 'TWO-TWENTY VOLT RECORDS',
      contact_sub: 'For A&R, Booking, Brand Partnerships, Sync Licensing & Press Inquiries',
      contact_btn_send: 'SEND EMAIL ↗',
      contact_btn_copy: 'COPY EMAIL',
      hero_title: 'PURE VOLTAGE.<br/><span class="stroke-text">NO COMPROMISE.</span>',
      hero_sub: 'Home to the next wave of Hip-Hop, R&B, Drill, and Electronic music. Two-Twenty Volt Records and Haze Division champion creative freedom, global DSP distribution, and underground authenticity.',
      btn_send_demo_hero: 'SEND DEMO',
      btn_explore_releases: 'EXPLORE RELEASES',
      btn_artist_portal: 'RELEASE FORM',
      sec_latest_releases: 'FRESH RELEASES',
      btn_view_all_releases: 'VIEW ALL RELEASES ↗',
      sec_roster: 'OFFICIAL ARTISTS',
      btn_view_all_artists: 'FULL ROSTER ↗',
      banner_demo_title: 'GOT THE VOLTAGE? SEND YOUR DEMO.',
      banner_demo_desc: 'Our A&R team at Two-Twenty Volt Records and Haze Division reviews every submission directly. Share your artist profile, active contact, and best unreleased track.',
      cta_send_demo_now: 'SEND DEMO NOW',
      demo_page_title: 'SEND YOUR DEMO',
      demo_page_desc: 'Submit your best unreleased track straight to Two-Twenty Volt Records A&R. Provide your artist name, active contact, and audio file.',
      ar_rules_title: 'A&R CURATION GUIDELINES',
      ar_rules_list: '<li>01. Provide your artist/project name and at least <strong>one active contact</strong> (WhatsApp, Instagram, Discord, or Email).</li><li>02. Include links to your existing catalog, unreleased private demos, or Spotify/SoundCloud profile if available.</li><li>03. Submissions must be original works and not bound by an exclusive contract with another label.</li><li>04. Supported audio formats: <strong>WAV &amp; MP3</strong> (Max. 80 MB).</li>',
      demo_step1_title: 'ARTIST PROFILE',
      demo_step1_sub: 'ARTIST IDENTITY FOR A&R TEAM',
      demo_step2_title: 'ACTIVE CONTACT (WHATSAPP / INSTAGRAM / DISCORD / EMAIL)',
      demo_step2_sub: 'PROVIDE AT LEAST ONE ACTIVE CONTACT *',
      demo_step3_title: 'TRACK DETAILS & DEMO AUDIO FILE',
      demo_drop_title: 'Click or drag & drop demo audio file here',
      demo_drop_sub: 'WAV • MP3 (MAX. 80 MB)',
      demo_submit_btn: 'SUBMIT DEMO TO TWO-TWENTY VOLT RECORDS',
      demo_lbl_artist: 'ARTIST / STAGE NAME <span class="req">* REQUIRED</span>',
      demo_lbl_div: 'TARGET LABEL DIVISION',
      demo_lbl_genre: 'MUSIC GENRE',
      demo_lbl_bpm: 'TEMPO / BPM (OPTIONAL)',
      demo_lbl_title: 'TRACK / DEMO TITLE <span class="req">* REQUIRED</span>',
      demo_lbl_portfolio: 'PORTFOLIO / SPOTIFY / SOUNDCLOUD LINK (OPTIONAL)',
      demo_lbl_msg: 'SHORT NOTE FOR A&R (OPTIONAL)',
      rf_sub_new: '+ SUBMIT NEW RELEASE',
      rf_sub_mine: 'MY RELEASES & STATUS',
      rf_sub_pw: 'ACCOUNT PASSWORD',
      rf_guide_title: 'GLOBAL DISTRIBUTION STANDARDS',
      rf_eyebrow: 'DISTROKID & SYMPHONIC STANDARD // GLOBAL DISTRIBUTION',
      rf_title: 'RELEASE SUBMISSION PORTAL',
      rf_s1: 'CORE RELEASE INFORMATION',
      rf_s2: 'RELEASE SCHEDULE, DSP STORES & RIGHTS',
      rf_s3: 'COVER ARTWORK (1:1 SQUARE • OPTIONAL)',
      rf_s4: 'TRACKLIST, AUDIO MASTERS & CREDITS',
      rf_s5: 'DSP ARTIST PROFILES & CONFIRMATION',
      rf_guide_list: '<li><strong>01. Editorial Lead Time:</strong> Submit at least 14 to 21 days before your release date for Spotify for Artists &amp; Apple Music editorial pitching. <strong>Friday releases are strongly recommended</strong> to align with the global music release standard.</li><li><strong>02. Artwork Specs:</strong> 1:1 square ratio (3000×3000 px RGB, JPG/PNG). No store logos, URLs, pricing, or blurry/upscaled images. If you don\'t have cover art yet, you can request our Admin / A&amp;R team to design it below.</li><li><strong>03. Lossless Audio Master:</strong> Upload WAV only (16-bit min, up to 96-bit, 44.1 kHz to 192 kHz) without clipping above -0.3 dBTP.</li><li><strong>04. Legal Credits:</strong> Songwriter / Composer &amp; Lyricist fields must use full legal names (not stage names) for DSP publishing verification.</li><li><strong>05. TikTok &amp; Content ID:</strong> Set the viral preview start timestamp (TikTok/Reels) for each track and select UGC monetization options accurately.</li>',
      rf_submit_btn: 'SUBMIT RELEASE TO TWO-TWENTY VOLT RECORDS',
      adm_sub: 'MANAGE DEMOS, MUSIC SUBMISSIONS, RELEASES CATALOG, ROSTER ARTISTS, ABOUT & ACCOUNTS',
      adm_refresh: 'REFRESH ALL DATA',
      adm_kpi_new_demos: 'NEW DEMOS',
      adm_kpi_demos: 'TOTAL DEMOS',
      adm_kpi_releases: 'MUSIC SUBMISSIONS',
      adm_kpi_cat_rel: 'RELEASES CATALOG',
      adm_kpi_cat_art: 'ROSTER ARTISTS',
      adm_kpi_artists: 'ACTIVE ARTIST ACCOUNTS',
      adm_tab_demos: 'DEMO INBOX',
      adm_tab_subs: 'MUSIC SUBMISSIONS',
      adm_tab_rel: 'EDIT RELEASES TAB',
      adm_tab_art: 'EDIT ARTISTS TAB',
      adm_tab_about: 'EDIT ABOUT TAB',
      adm_tab_app: 'EDIT HOME, MV & BANNER',
      adm_tab_users: 'ARTIST & ADMIN ACCOUNTS',
      login_modal_desc: 'Sign in using your Artist account.',
      login_modal_title: 'SIGN IN',
      adm_u_name: 'ARTIST / ADMIN NAME *',
      adm_u_role: 'ACCESS ROLE',
      adm_u_div: 'ACCOUNT DIVISION (SETS P-LINE & C-LINE)',
    },
  };

  const currentLang = 'en';
  let currentUser = null;
  let currentTab = 'home';
  let activeReleaseFilter = 'ALL';
  let activeDivisionFilter = 'ALL';
  let pendingAdminRedirect = false;

  // Admin cached lists for instant search/filter
  let adminDemosCache = [];
  let adminReleasesCache = [];
  let activeDemoStatusFilter = 'ALL';
  let activeSubStatusFilter = 'ALL';

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtBytes = b => b > 1048576 ? (b / 1048576).toFixed(2) + ' MB' : Math.max(1, Math.round((b || 0) / 1024)) + ' KB';
  const fmtTime = sec => {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };
  const fmtDate = iso => {
    if (!iso) return '-';
    try { return new Date(iso).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }); }
    catch { return iso; }
  };

  async function apiJson(url, body) {
    const r = await fetch(url, {
      method: body !== undefined ? 'POST' : 'GET',
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
      credentials: 'same-origin',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || `Permintaan gagal (HTTP ${r.status})`);
    return d;
  }

  function measureAudioDuration(file) {
    return new Promise(resolve => {
      if (!file) return resolve(0);
      const a = document.createElement('audio');
      const u = URL.createObjectURL(file);
      const done = val => { URL.revokeObjectURL(u); resolve(Math.round(val || 0)); };
      a.preload = 'metadata';
      a.onloadedmetadata = () => done(isFinite(a.duration) ? a.duration : 0);
      a.onerror = () => done(0);
      setTimeout(() => done(0), 3000);
      a.src = u;
    });
  }

  // ------------------------------------------------------------------ DIRECTIONAL MOTION-BLUR ROUTER
  const TAB_ORDER = ['home', 'releases', 'artists', 'about', 'contact', 'demo', 'catalog', 'release-form', 'admin'];
  const PATH_TO_TAB = {
    '/': 'home',
    '/releases': 'releases',
    '/artists': 'artists',
    '/about': 'about',
    '/contact': 'contact',
    '/demo': 'demo',
    '/catalog': 'catalog',
    '/releaseform': 'release-form',
    '/release-form': 'release-form',
    '/artist': 'release-form',
    '/artist/release': 'release-form',
    '/login': 'home',
    '/admin': 'admin',
  };
  const TAB_TO_PATH = {
    'home': '/',
    'releases': '/releases',
    'artists': '/artists',
    'about': '/about',
    'contact': '/contact',
    'demo': '/demo',
    'catalog': '/catalog',
    'release-form': '/release-form',
    'admin': '/admin',
  };

  let gliderTimer = null;
  function syncNavGlider() {
    const glider = document.getElementById('navGlider');
    const activeBtn = document.querySelector(`.nav-tab[data-tab="${currentTab}"]`);
    if (!glider || !activeBtn || activeBtn.style.display === 'none' || window.innerWidth <= 960) {
      if (glider) glider.style.opacity = '0';
      return;
    }
    glider.style.opacity = '1';
    glider.style.width = `${Math.max(20, activeBtn.offsetWidth - 26)}px`;
    glider.style.transform = `translate3d(${activeBtn.offsetLeft + 13}px, 0, 0)`;
  }
  window.addEventListener('resize', syncNavGlider, { passive: true });
  function syncFloatingMvMiniPlayer() {
    const slot = document.getElementById('mvPlayerSlot');
    const sec = document.getElementById('mvSpotlightSection');
    const homePanel = document.getElementById('panel-home');
    if (!slot || !sec || !homePanel) return;
    if (!mvIsUnmuted || sec.style.display === 'none') {
      slot.classList.remove('is-floating-mini');
      homePanel.classList.remove('has-bg-mini');
      slot.style.left = '';
      slot.style.top = '';
      slot.style.bottom = '';
      slot.style.right = '';
      return;
    }
    const onOtherTab = currentTab !== 'home';
    homePanel.classList.toggle('has-bg-mini', onOtherTab);
    const rect = sec.getBoundingClientRect();
    const shouldFloat = onOtherTab || rect.bottom < 120;
    slot.classList.toggle('is-floating-mini', shouldFloat);
    if (!shouldFloat) {
      slot.style.left = '';
      slot.style.top = '';
      slot.style.bottom = '';
      slot.style.right = '';
    }
  }

  window.addEventListener('scroll', () => {
    document.body.classList.toggle('is-scrolled', window.scrollY > 40);
    syncFloatingMvMiniPlayer();
  }, { passive: true });

  function animateElementHorizontal(el, direction) {
    if (!el) return;
    el.classList.remove('motion-slide-right', 'motion-slide-left');
    void el.offsetWidth;
    const cls = direction >= 0 ? 'motion-slide-right' : 'motion-slide-left';
    el.classList.add(cls);
    const cleanup = () => el.classList.remove('motion-slide-right', 'motion-slide-left');
    el.addEventListener('animationend', cleanup, { once: true });
    setTimeout(cleanup, 420);
  }

  let pageLoaderTimer = null;
  function showPageLoader() {
    const el = document.getElementById('globalPageLoader');
    if (!el) return;
    clearTimeout(pageLoaderTimer);
    el.classList.add('is-active');
  }
  function hidePageLoader() {
    const el = document.getElementById('globalPageLoader');
    if (!el) return;
    clearTimeout(pageLoaderTimer);
    el.classList.remove('is-active');
  }
  function flashPageLoader(ms = 420) {
    const el = document.getElementById('globalPageLoader');
    if (!el) return;
    clearTimeout(pageLoaderTimer);
    el.classList.add('is-active');
    pageLoaderTimer = setTimeout(() => el.classList.remove('is-active'), ms);
  }

  let transitionCleanupTimer = null;
  function switchTab(tabName, pushUrl = true, animate = true) {
    if (tabName !== '404' && !TAB_TO_PATH[tabName]) tabName = 'home';

    // Guard admin tab for non-admins
    if (tabName === 'admin' && (!currentUser || !['admin', 'division_manager'].includes(currentUser.role))) {
      pendingAdminRedirect = true;
      openLoginModal();
      return;
    }

    const prevTab = currentTab;
    const prevIdx = TAB_ORDER.indexOf(prevTab);
    const nextIdx = TAB_ORDER.indexOf(tabName);
    const dir = nextIdx >= prevIdx ? 1 : -1;
    currentTab = tabName;

    const prevPanel = document.getElementById('panel-' + prevTab);
    const nextPanel = document.getElementById('panel-' + tabName);

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.getElementById('mainNavTabs').classList.remove('open');
    const mobBtn = document.getElementById('mobileMenuBtn');
    if (mobBtn) mobBtn.classList.remove('is-open');
    syncNavGlider();
    syncFloatingMvMiniPlayer();
    requestAnimationFrame(syncFilterGliders);

    clearTimeout(transitionCleanupTimer);
    document.querySelectorAll('.tab-panel').forEach(p => {
      if (p !== nextPanel) {
        p.classList.remove('active', 'enter-from-right', 'enter-from-left', 'leave-to-left', 'leave-to-right');
      }
    });
    if (nextPanel) {
      nextPanel.classList.remove('enter-from-right', 'enter-from-left', 'leave-to-left', 'leave-to-right');
      nextPanel.classList.add('active');
      if (animate && prevPanel && prevPanel !== nextPanel) {
        if (!prevPanel.classList.contains('has-bg-mini')) {
          prevPanel.classList.add(dir >= 0 ? 'leave-to-left' : 'leave-to-right');
        }
        void nextPanel.offsetWidth;
        nextPanel.classList.add(dir >= 0 ? 'enter-from-right' : 'enter-from-left');
        transitionCleanupTimer = setTimeout(() => {
          nextPanel.classList.remove('enter-from-right', 'enter-from-left');
          prevPanel.classList.remove('leave-to-left', 'leave-to-right');
        }, 380);
      }
    }

    if (pushUrl && window.location.protocol !== 'file:') {
      const targetPath = TAB_TO_PATH[tabName];
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ tab: tabName }, '', targetPath);
      }
    }
    window.scrollTo(0, 0);

    if (tabName === 'home' && ytPlayerInstance && typeof ytPlayerInstance.playVideo === 'function') {
      setTimeout(() => { try { ytPlayerInstance.playVideo(); } catch {} }, 120);
    }
    if (tabName === 'catalog' && currentUser) {
      loadMyCatalog();
    }
    if (tabName === 'release-form' && currentUser) {
      loadMyReleases();
    }
    if (tabName === 'admin' && currentUser && ['admin', 'division_manager'].includes(currentUser.role)) {
      loadAdminAll();
    }
  }

  // Global Event Delegation
  document.addEventListener('click', e => {
    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) {
      e.preventDefault();
      switchTab(tabBtn.dataset.tab);
      return;
    }
    const gotoBtn = e.target.closest('[data-goto]');
    if (gotoBtn) {
      e.preventDefault();
      switchTab(gotoBtn.dataset.goto);
      return;
    }
    const playBtn = e.target.closest('[data-play-release]');
    if (playBtn) {
      e.preventDefault();
      toggleReleasePreview(playBtn.dataset.playRelease);
      return;
    }
    const playTrBtn = e.target.closest('[data-play-rel-track]');
    if (playTrBtn) {
      e.preventDefault();
      const [rid, tidx] = playTrBtn.dataset.playRelTrack.split(':');
      const r = SITE.releases.find(x => x.id === rid);
      const tr = r && Array.isArray(r.tracks) ? r.tracks[Number(tidx)] : null;
      if (r && tr && tr.audioUrl) {
        startPlaybackItem({
          id: `${r.id}_tr_${tidx}`,
          releaseRefId: r.id,
          artist: r.artist,
          cat: r.cat,
          title: tr.title,
          cover: r.cover,
          audioUrl: tr.audioUrl,
        });
      }
      return;
    }
    const playArtBtn = e.target.closest('[data-play-artist]');
    if (playArtBtn) {
      e.preventDefault();
      playArtistAudioSample(playArtBtn.dataset.playArtist);
      return;
    }
    const streamBtn = e.target.closest('[data-stream-release]');
    if (streamBtn) {
      e.preventDefault();
      openStreamModal(streamBtn.dataset.streamRelease);
      return;
    }
    const artistTrigger = e.target.closest('[data-open-artist]');
    if (artistTrigger) {
      e.preventDefault();
      const art = SITE.artists.find(x => x.id === artistTrigger.dataset.openArtist);
      if (art && art.profileSlug) {
        window.location.href = `/${encodeURIComponent(art.profileSlug)}`;
      } else if (art && art.spotify && /^https?:\/\//i.test(art.spotify)) {
        window.open(art.spotify, '_blank', 'noopener,noreferrer');
      } else {
        openArtistModal(artistTrigger.dataset.openArtist);
      }
      return;
    }
    const releaseCard = e.target.closest('[data-release-card]');
    if (releaseCard) {
      e.preventDefault();
      const rel = SITE.releases.find(x => x.id === releaseCard.dataset.releaseCard);
      const targetUrl = rel && (rel.smartLinkUrl || rel.spotify || rel.appleMusic || rel.youtube);
      if (targetUrl && /^https?:\/\//i.test(targetUrl)) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      } else if (rel) {
        openStreamModal(rel.id);
      }
    }
  });

  window.addEventListener('popstate', () => {
    const t = PATH_TO_TAB[window.location.pathname] || 'home';
    switchTab(t, false, true);
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', e => {
    e.stopPropagation();
    const navTabs = document.getElementById('mainNavTabs');
    const isOpen = navTabs.classList.toggle('open');
    document.getElementById('mobileMenuBtn').classList.toggle('is-open', isOpen);
  });

  document.addEventListener('click', e => {
    const navTabs = document.getElementById('mainNavTabs');
    if (navTabs && navTabs.classList.contains('open')) {
      if (!e.target.closest('#mainNavTabs') && !e.target.closest('#mobileMenuBtn')) {
        navTabs.classList.remove('open');
        const mobBtn = document.getElementById('mobileMenuBtn');
        if (mobBtn) mobBtn.classList.remove('is-open');
      }
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const navTabs = document.getElementById('mainNavTabs');
      if (navTabs) navTabs.classList.remove('open');
      const mobBtn = document.getElementById('mobileMenuBtn');
      if (mobBtn) mobBtn.classList.remove('is-open');
    }
  });

  function syncBtn53Letters(root = document) {
    root.querySelectorAll('.btn-53').forEach(btn => {
      const orig = btn.querySelector('.btn-53-original');
      const letters = btn.querySelector('.btn-53-letters');
      if (!orig || !letters) return;
      const txt = orig.textContent.trim();
      letters.innerHTML = Array.from(txt).map(ch => `<span>${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('');
    });
  }

  function setBtnText(btn, label) {
    if (!btn) return;
    const orig = btn.querySelector('.btn-53-original');
    const txt17 = btn.querySelector('.btn-17-text');
    if (orig) {
      orig.textContent = label;
      syncBtn53Letters(btn.parentElement || document);
    } else if (txt17) {
      txt17.textContent = label;
    } else {
      btn.textContent = label;
    }
  }

  // ------------------------------------------------------------------ COMPACT LANGUAGE SWITCHER
  function applyLang() {
    const dict = I18N[currentLang] || I18N.id;
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.dataset.i18nHtml;
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-lang-ind]').forEach(el => {
      el.classList.toggle('active', el.dataset.langInd === currentLang);
    });
    syncBtn53Letters();
    if (currentUser && currentUser.role === 'division_manager') {
      const nat = document.getElementById('navAdminTab');
      if (nat) nat.textContent = 'DIV. CONSOLE';
      if (typeof syncAdminRoleScope === 'function') syncAdminRoleScope();
    }
    requestAnimationFrame(syncNavGlider);
    if (typeof syncAdminRoleScope === 'function') syncAdminRoleScope();
  }

  const themeSwitchInput = document.getElementById('themeSwitchInput');
  if (themeSwitchInput) {
    let themeAnimTimer = null;
    const sfxSwitchOn = new Audio('/assets/sfx/switch-on.ogg');
    const sfxSwitchOff = new Audio('/assets/sfx/switch-off.ogg');
    sfxSwitchOn.preload = 'auto';
    sfxSwitchOff.preload = 'auto';
    themeSwitchInput.checked = localStorage.getItem('ttvr_theme') !== 'light';
    themeSwitchInput.addEventListener('change', () => {
      const root = document.documentElement;
      const isLight = !themeSwitchInput.checked;
      try {
        const sfx = isLight ? sfxSwitchOff : sfxSwitchOn;
        sfx.currentTime = 0;
        sfx.play().catch(() => {});
      } catch {}
      const applyThemeState = () => {
        root.classList.toggle('light-mode', isLight);
        localStorage.setItem('ttvr_theme', isLight ? 'light' : 'dark');
        window.dispatchEvent(new CustomEvent('ttvr-theme-change'));
      };

      const slot = themeSwitchInput.closest('.theme-switch-slot') || themeSwitchInput;
      const rect = slot.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      if (typeof document.startViewTransition === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        requestAnimationFrame(() => {
          const transition = document.startViewTransition(() => applyThemeState());
          transition.ready.then(() => {
            root.animate(
              { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
              { duration: 520, easing: 'cubic-bezier(0.25, 1, 0.5, 1)', pseudoElement: '::view-transition-new(root)' }
            );
          }).catch(() => {});
        });
      } else {
        clearTimeout(themeAnimTimer);
        root.classList.add('theme-animating');
        void root.offsetWidth;
        applyThemeState();
        themeAnimTimer = setTimeout(() => root.classList.remove('theme-animating'), 560);
      }
    });
  }

  // ------------------------------------------------------------------ RENDER SITE CATALOG, ROSTER & ABOUT
  function phantomCallingCardHtml() {
    return `
      <div class="uiv-card-socket" aria-hidden="true">
        <div class="uiv-calling-card">
          <div class="uiv-card-face uiv-card-front">
            <svg class="uiv-mask-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z" stroke="black" stroke-width="3" fill="white"></path>
              <circle cx="12" cy="12" r="3" fill="black"></circle>
            </svg>
          </div>
          <div class="uiv-card-face uiv-card-back">
            <svg class="uiv-star-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="black" stroke="black" stroke-width="2"></path>
            </svg>
          </div>
        </div>
      </div>
    `;
  }

  const PHANTOM_TRIGGERS_HTML = Array.from({ length: 9 }, (_, i) => `<div class="uiv-ptrig uiv-p-${i + 1}"></div>`).join('');

  function releaseCardHtml(r) {
    const isPlaying = playerState.currentId === r.id && playerState.playing;
    return `
      <article class="release-card uiv-phantom-card ${isPlaying ? 'playing' : ''}" data-release-card="${esc(r.id)}">
        ${PHANTOM_TRIGGERS_HTML}
        <div class="uiv-phantom-wrapper">
          <div class="uiv-shard-layer uiv-layer-1"></div>
          <div class="uiv-shard-layer uiv-layer-2"></div>
          <div class="uiv-shard-layer uiv-layer-3"></div>
          <div class="uiv-action-star"></div>
          <div class="uiv-heist-content">
            <div class="uiv-heist-head">
              <span class="uiv-heist-meta">${esc(r.type)}</span>
              ${phantomCallingCardHtml()}
            </div>
            <div class="release-art">
              <img src="${esc(r.cover)}" alt="${esc(r.artist)} • ${esc(r.title)}" loading="lazy" decoding="async" />
              <div class="play-overlay">
                <button type="button" class="play-circle" data-play-release="${esc(r.id)}" aria-label="Play Preview">
                  ${isPlaying ? '❚❚' : '▶'}
                </button>
              </div>
            </div>
            <div class="release-division-badge">${esc(r.division || 'Two-Twenty Volt Records')}</div>
            <div class="release-artist">${esc(r.artist)}</div>
            <h3 class="release-name" style="margin-top:4px">${esc(r.title)}</h3>
          </div>
        </div>
      </article>
    `;
  }

  function artistCardHtml(a) {
    return `
      <article class="artist-card uiv-phantom-card" data-open-artist="${esc(a.id)}">
        ${PHANTOM_TRIGGERS_HTML}
        <div class="uiv-phantom-wrapper">
          <div class="uiv-shard-layer uiv-layer-1"></div>
          <div class="uiv-shard-layer uiv-layer-2"></div>
          <div class="uiv-shard-layer uiv-layer-3"></div>
          <div class="uiv-action-star"></div>
          <div class="uiv-heist-content">
            <div class="uiv-heist-head">
              <span class="uiv-heist-meta">${esc(a.division || 'Two-Twenty Volt Records')}</span>
              ${phantomCallingCardHtml()}
            </div>
            <div class="artist-photo">
              <img src="${esc(a.photo)}" alt="${esc(a.name)}" loading="lazy" decoding="async" />
            </div>
            <h3 class="artist-name" style="margin-top:10px">${esc(a.name)}</h3>
            <div class="artist-role" style="margin-top:4px;display:flex;justify-content:space-between;align-items:center">
              <span>${esc(a.role)}</span>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  const vinylAudio = document.getElementById('globalAudioEl') || new Audio();
  vinylAudio.preload = 'metadata';
  const vpState = { index: 0, shuffle: false, repeat: false, playing: false, listOpen: false, expanded: false, view: 'compact', customMeta: null, volOpen: false, volume: 1 };

  function syncUnifiedPlayerView() {
    const box = document.getElementById('heroSpotlightBox');
    const bar = document.getElementById('playerBar');
    const isMobile = window.innerWidth <= 768;
    const effectiveView = isMobile ? (playerState && playerState.currentId && vpState.view !== 'closed' ? 'full' : 'closed') : vpState.view;

    if (effectiveView === 'full' && playerState && playerState.meta) {
      if (box) box.classList.add('is-hidden-mode');
      if (bar) bar.classList.add('active');
      document.body.classList.add('has-player');
    } else if (effectiveView === 'compact' && !isMobile) {
      if (bar) bar.classList.remove('active');
      document.body.classList.remove('has-player');
      if (box) box.classList.remove('is-hidden-mode');
    } else {
      if (bar) bar.classList.remove('active');
      document.body.classList.remove('has-player');
      if (box) box.classList.add('is-hidden-mode');
    }
  }

  function getVinylTracks() {
    if (Array.isArray(SITE.playerTracks) && SITE.playerTracks.length) {
      return SITE.playerTracks;
    }
    const fromRel = (SITE.releases || []).filter(r => r.audioUrl).map(r => ({
      id: r.id,
      title: r.title,
      artist: r.artist,
      audioUrl: r.audioUrl,
      cover: r.cover,
    }));
    if (fromRel.length) return fromRel;
    return (SITE.releases || []).slice(0, 5).map(r => ({
      id: r.id,
      title: r.title,
      artist: r.artist,
      audioUrl: r.audioUrl || '',
      cover: r.cover,
    }));
  }

  function vinylDiscSvg(size) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 128 128" class="${size === 128 ? 'uiv-vp-disc-svg' : ''}">
        <rect width="128" height="128" fill="#050505"></rect>
        <circle cx="20" cy="20" r="2" fill="#ffffff"></circle>
        <circle cx="40" cy="30" r="2" fill="#ffffff"></circle>
        <circle cx="60" cy="10" r="2" fill="#ffffff"></circle>
        <circle cx="80" cy="40" r="2" fill="#ffffff"></circle>
        <circle cx="100" cy="20" r="2" fill="#ffffff"></circle>
        <circle cx="120" cy="50" r="2" fill="#ffffff"></circle>
        <circle cx="90" cy="30" r="10" fill="#ffffff" fill-opacity="0.45"></circle>
        <circle cx="90" cy="30" r="8" fill="#ffffff"></circle>
        <path d="M0 128 Q32 64 64 128 T128 128" fill="#27272a" stroke="#050505" stroke-width="1"></path>
        <path d="M0 128 Q32 48 64 128 T128 128" fill="#3f3f46" stroke="#050505" stroke-width="1"></path>
        <path d="M0 128 Q32 32 64 128 T128 128" fill="#18181b" stroke="#050505" stroke-width="1"></path>
        <path d="M0 128 Q16 64 32 128 T64 128" fill="#27272a" stroke="#050505" stroke-width="1"></path>
        <path d="M64 128 Q80 64 96 128 T128 128" fill="#52525b" stroke="#050505" stroke-width="1"></path>
      </svg>
    `;
  }

  function discArtworkHtml(size, coverUrl) {
    if (coverUrl) {
      return `<img src="${esc(coverUrl)}" alt="Cover Art" class="${size === 128 ? 'uiv-vp-disc-img' : 'uiv-vp-mini-img'}" />`;
    }
    return vinylDiscSvg(size);
  }

  function getActiveVinylTrack() {
    if (vpState.customMeta) return vpState.customMeta;
    const tracks = getVinylTracks();
    return tracks[vpState.index] || tracks[0] || { title: 'No Tracks', artist: 'Two-Twenty Volt Records' };
  }

  function syncVinylPlayerUI() {
    const wrap = document.getElementById('uivVinylPlayer');
    if (!wrap) return;
    const tracks = getVinylTracks();
    const tr = getActiveVinylTrack();
    wrap.classList.toggle('is-playing', vpState.playing);
    wrap.classList.toggle('is-open', vpState.expanded || vpState.listOpen || vpState.volOpen);
    const titleEl = document.getElementById('vpTitle');
    const artEl = document.getElementById('vpArtist');
    if (titleEl) titleEl.textContent = tr.title || 'Untitled';
    if (artEl) artEl.textContent = tr.artist || 'Two-Twenty Volt Records';
    const topDiscEl = document.getElementById('vpTopDiscSlot');
    const miniDiscEl = document.getElementById('vpMiniDiscSlot');
    const coverRef = tr.cover || '';
    if (topDiscEl && topDiscEl.dataset.cover !== coverRef) {
      topDiscEl.dataset.cover = coverRef;
      topDiscEl.innerHTML = discArtworkHtml(128, coverRef);
    }
    if (miniDiscEl && miniDiscEl.dataset.cover !== coverRef) {
      miniDiscEl.dataset.cover = coverRef;
      miniDiscEl.innerHTML = discArtworkHtml(96, coverRef);
    }
    const statusInp = document.getElementById('vpPlayStatus');
    if (statusInp) statusInp.checked = vpState.playing;
    const playIc = document.getElementById('vpIconPlay');
    const pauseIc = document.getElementById('vpIconPause');
    if (playIc) playIc.style.display = vpState.playing ? 'none' : 'block';
    if (pauseIc) pauseIc.style.display = vpState.playing ? 'block' : 'none';
    const modeInp = document.getElementById('vpPlayMode');
    if (modeInp) modeInp.checked = vpState.shuffle;
    const repIc = document.getElementById('vpIconRepeat');
    const shufIc = document.getElementById('vpIconShuffle');
    if (repIc) repIc.style.display = vpState.shuffle ? 'none' : 'block';
    if (shufIc) shufIc.style.display = vpState.shuffle ? 'block' : 'none';
    const volPop = document.getElementById('vpVolPop');
    const volRng = document.getElementById('vpVolRange');
    if (volPop) volPop.classList.toggle('show', vpState.volOpen);
    if (volRng) volRng.value = String(vpState.volume);
    const plBox = document.getElementById('vpPlaylistBox');
    if (plBox) {
      plBox.classList.toggle('show', vpState.listOpen);
      plBox.innerHTML = tracks.length
        ? tracks.map((t, i) => `
            <button type="button" class="uiv-vp-pl-item ${!vpState.customMeta && i === vpState.index ? 'active' : ''}" data-vp-pick="${i}">
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.title)}</span>
              <span style="opacity:0.65;font-size:0.7rem;flex-shrink:0">${esc(t.artist)}</span>
            </button>
          `).join('')
        : '<div style="padding:8px;font-size:0.76rem;color:#71717a">Belum ada track di player.</div>';
    }
  }

  function playVinylTrack(idx, autoPlay = true) {
    const tracks = getVinylTracks();
    if (!tracks.length) return;
    vpState.customMeta = null;
    vpState.index = ((idx % tracks.length) + tracks.length) % tracks.length;
    const tr = tracks[vpState.index];
    if (tr && tr.audioUrl) {
      if (mvIsUnmuted) toggleMvCinemaSound(true);
      playerState.currentId = tr.id;
      playerState.meta = tr;
      playerState.mode = 'file';
      if (vpState.view === 'closed') vpState.view = window.innerWidth > 768 ? 'compact' : 'full';
      const absUrl = new URL(tr.audioUrl, window.location.origin).href;
      if (vinylAudio.dataset.loadedUrl !== tr.audioUrl && vinylAudio.src !== absUrl) {
        vinylAudio.src = tr.audioUrl;
        vinylAudio.dataset.loadedUrl = tr.audioUrl;
      }
      if (autoPlay) {
        vinylAudio.play().then(() => { vpState.playing = true; playerState.playing = true; syncVinylPlayerUI(); updatePlayerUI(); syncPlayingCardStates(); }).catch(() => { vpState.playing = false; playerState.playing = false; syncVinylPlayerUI(); updatePlayerUI(); syncPlayingCardStates(); });
      }
    } else {
      vinylAudio.pause();
      vpState.playing = false;
      playerState.playing = false;
    }
    syncVinylPlayerUI();
    updatePlayerUI();
    syncUnifiedPlayerView();
    syncPlayingCardStates();
  }

  vinylAudio.addEventListener('timeupdate', () => {
    const dur = vinylAudio.duration || 0;
    const cur = vinylAudio.currentTime || 0;
    const curEl = document.getElementById('vpCurTime');
    const durEl = document.getElementById('vpDurTime');
    const rngEl = document.getElementById('vpRange');
    if (curEl) curEl.textContent = fmtTime(cur);
    if (durEl && dur > 0) durEl.textContent = fmtTime(dur);
    if (rngEl && dur > 0) rngEl.value = String(Math.round((cur / dur) * 100));
  });
  vinylAudio.addEventListener('loadedmetadata', () => {
    const durEl = document.getElementById('vpDurTime');
    if (durEl && vinylAudio.duration) durEl.textContent = fmtTime(vinylAudio.duration);
  });
  vinylAudio.addEventListener('ended', () => {
    if (vpState.customMeta) {
      vpState.playing = false;
      syncVinylPlayerUI();
      return;
    }
    const tracks = getVinylTracks();
    if (!tracks.length) return;
    if (vpState.shuffle && tracks.length > 1) {
      const next = Math.floor(Math.random() * tracks.length);
      playVinylTrack(next, true);
    } else {
      playVinylTrack(vpState.index + 1, true);
    }
  });
  vinylAudio.addEventListener('play', () => { vpState.playing = true; syncVinylPlayerUI(); });
  vinylAudio.addEventListener('pause', () => { vpState.playing = false; syncVinylPlayerUI(); });

  function syncHeroSpotlightPlacement() {
    const box = document.getElementById('heroSpotlightBox');
    if (!box) return;
    if (window.innerWidth > 768) {
      if (box.parentElement !== document.body) document.body.appendChild(box);
    } else {
      const heroGrid = document.querySelector('.hero-grid');
      if (heroGrid && box.parentElement !== heroGrid) heroGrid.appendChild(box);
    }
    syncUnifiedPlayerView();
  }
  window.addEventListener('resize', syncHeroSpotlightPlacement, { passive: true });

  function renderHeroSpotlight() {
    const box = document.getElementById('heroSpotlightBox');
    if (!box) return;
    const tracks = getVinylTracks();
    if (!tracks.length && !vpState.customMeta) {
      box.innerHTML = '';
      return;
    }
    if (vpState.index >= tracks.length) vpState.index = 0;
    syncHeroSpotlightPlacement();
    const tr = getActiveVinylTrack();
    box.innerHTML = `
      <!-- From Uiverse.io by hoshikawamaki - https://uiverse.io/hoshikawamaki/pretty-panther-5
           MIT License, Copyright (c) hoshikawamaki (Haruhi Yunona) -->
      <div class="uiv-vp-wrap" id="uivVinylPlayer">
        <div class="uiv-vp-playlist" id="vpPlaylistBox"></div>
        <div class="uiv-vp-top-disc">
          <div id="vpTopDiscSlot" data-cover="${esc(tr.cover || '')}">${discArtworkHtml(128, tr.cover)}</div>
          <div class="uiv-vp-hole"></div>
        </div>
        <div class="uiv-vp-card">
          <div class="uiv-vp-top-actions">
            <button type="button" class="uiv-vp-win-btn" id="vpExpandBtn" title="Expand to Full Player" aria-label="Expand Player">⤢</button>
            <button type="button" class="uiv-vp-win-btn" id="vpCloseBtn" title="Close Player" aria-label="Close Player">✕</button>
          </div>
          <div class="uiv-vp-header">
            <div class="uiv-vp-mini-disc">
              <div id="vpMiniDiscSlot" data-cover="${esc(tr.cover || '')}">${discArtworkHtml(96, tr.cover)}</div>
              <div class="uiv-vp-mini-hole"></div>
            </div>
            <div class="uiv-vp-meta">
              <p class="uiv-vp-title" id="vpTitle"></p>
              <p class="uiv-vp-artist" id="vpArtist"></p>
            </div>
          </div>
          <div class="uiv-vp-progress-row">
            <span class="uiv-vp-time" id="vpCurTime">0:00</span>
            <input type="range" min="0" max="100" value="0" class="uiv-vp-range" id="vpRange" aria-label="Seek Track" />
            <span class="uiv-vp-time" id="vpDurTime">0:00</span>
          </div>
          <div class="uiv-vp-controls">
            <label for="vpPlayMode" class="uiv-vp-ctrl-btn is-secondary" title="Toggle Shuffle / Repeat">
              <input type="checkbox" id="vpPlayMode" style="display:none" />
              <svg id="vpIconRepeat" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>
              <svg id="vpIconShuffle" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>
            </label>
            <button type="button" class="uiv-vp-ctrl-btn" id="vpPrevBtn" aria-label="Previous Track">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="19 20 9 12 19 4 19 20"></polygon><line x1="5" y1="19" x2="5" y2="5"></line></svg>
            </button>
            <label for="vpPlayStatus" class="uiv-vp-ctrl-btn" aria-label="Play / Pause">
              <input type="checkbox" id="vpPlayStatus" style="display:none" />
              <svg id="vpIconPlay" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              <svg id="vpIconPause" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
            </label>
            <button type="button" class="uiv-vp-ctrl-btn" id="vpNextBtn" aria-label="Next Track">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4"></polygon><line x1="19" y1="5" x2="19" y2="19"></line></svg>
            </button>
            <div class="uiv-vp-vol-wrap">
              <div class="uiv-vp-vol-pop" id="vpVolPop">
                <input type="range" id="vpVolRange" min="0" max="1" step="0.05" value="${vpState.volume}" aria-label="Volume" />
              </div>
              <button type="button" class="uiv-vp-ctrl-btn is-secondary" id="vpVolBtn" title="Volume" aria-label="Volume">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
              </button>
            </div>
            <button type="button" class="uiv-vp-ctrl-btn is-secondary" id="vpListBtn" aria-label="Tracklist">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
            </button>
          </div>
        </div>
      </div>
    `;
    syncVinylPlayerUI();

    document.getElementById('vpPlayStatus').addEventListener('change', e => {
      const wantPlay = e.target.checked;
      if (wantPlay) {
        const curTr = getActiveVinylTrack();
        if (!curTr || !curTr.audioUrl) {
          vpState.playing = false;
          syncVinylPlayerUI();
          return;
        }
        if (vpState.customMeta) {
          vinylAudio.play().catch(() => {});
        } else {
          playVinylTrack(vpState.index, true);
        }
      } else {
        vinylAudio.pause();
        vpState.playing = false;
        syncVinylPlayerUI();
      }
    });
    document.getElementById('vpPlayMode').addEventListener('change', e => {
      vpState.shuffle = e.target.checked;
      syncVinylPlayerUI();
    });
    document.getElementById('vpPrevBtn').addEventListener('click', () => playVinylTrack(vpState.index - 1, true));
    document.getElementById('vpNextBtn').addEventListener('click', () => {
      const list = getVinylTracks();
      if (vpState.shuffle && list.length > 1) playVinylTrack(Math.floor(Math.random() * list.length), true);
      else playVinylTrack(vpState.index + 1, true);
    });
    document.getElementById('vpRange').addEventListener('input', e => {
      if (vinylAudio.duration > 0) {
        vinylAudio.currentTime = (Number(e.target.value) / 100) * vinylAudio.duration;
      }
    });
    document.getElementById('vpVolBtn').addEventListener('click', e => {
      e.stopPropagation();
      vpState.volOpen = !vpState.volOpen;
      vpState.listOpen = false;
      syncVinylPlayerUI();
    });
    document.getElementById('vpVolRange').addEventListener('input', e => {
      vpState.volume = Number(e.target.value);
      vinylAudio.volume = vpState.volume;
      const barVol = document.getElementById('playerVolume');
      if (barVol) barVol.value = String(vpState.volume);
    });
    document.getElementById('vpExpandBtn').addEventListener('click', e => {
      e.stopPropagation();
      const curTr = getActiveVinylTrack();
      if (!playerState.meta && curTr) {
        playerState.currentId = curTr.id || 'vp_cur';
        playerState.meta = curTr;
        playerState.mode = 'file';
        playerState.playing = vpState.playing;
      }
      vpState.view = 'full';
      vpState.listOpen = false;
      vpState.volOpen = false;
      updatePlayerUI();
      syncUnifiedPlayerView();
    });
    document.getElementById('vpCloseBtn').addEventListener('click', e => {
      e.stopPropagation();
      stopAllAudio();
      playerState.currentId = null;
      playerState.meta = null;
      vpState.customMeta = null;
      vpState.view = 'closed';
      vpState.listOpen = false;
      vpState.volOpen = false;
      syncVinylPlayerUI();
      syncUnifiedPlayerView();
    });
    document.getElementById('vpListBtn').addEventListener('click', () => {
      vpState.listOpen = !vpState.listOpen;
      vpState.volOpen = false;
      syncVinylPlayerUI();
    });
    document.getElementById('vpPlaylistBox').addEventListener('click', e => {
      const pick = e.target.closest('[data-vp-pick]');
      if (!pick) return;
      vpState.listOpen = false;
      playVinylTrack(Number(pick.dataset.vpPick), true);
    });

    // Make Compact Vinyl Player freely draggable across the viewport
    const vpWrap = document.getElementById('uivVinylPlayer');
    if (vpWrap && !box.dataset.dragBound) {
      box.dataset.dragBound = '1';
      let dragging = false, sx = 0, sy = 0, ol = 0, ot = 0;
      box.addEventListener('pointerdown', e => {
        if (window.innerWidth <= 768 || e.button !== 0) return;
        if (e.target.closest('button, label, input, a, .uiv-vp-playlist')) return;
        dragging = true;
        const r = box.getBoundingClientRect();
        ol = r.left;
        ot = r.top;
        sx = e.clientX;
        sy = e.clientY;
        box.classList.add('is-dragging');
        box.style.setProperty('left', ol + 'px', 'important');
        box.style.setProperty('top', ot + 'px', 'important');
        box.style.setProperty('right', 'auto', 'important');
        box.style.setProperty('bottom', 'auto', 'important');
        try { box.setPointerCapture(e.pointerId); } catch {}
      });
      box.addEventListener('pointermove', e => {
        if (!dragging) return;
        const r = box.getBoundingClientRect();
        const nl = Math.max(8, Math.min(window.innerWidth - r.width - 8, ol + (e.clientX - sx)));
        const nt = Math.max(8, Math.min(window.innerHeight - r.height - 8, ot + (e.clientY - sy)));
        box.style.setProperty('left', nl + 'px', 'important');
        box.style.setProperty('top', nt + 'px', 'important');
      });
      const stopDrag = () => {
        if (!dragging) return;
        dragging = false;
        box.classList.remove('is-dragging');
      };
      box.addEventListener('pointerup', stopDrag);
      box.addEventListener('pointercancel', stopDrag);
    }
  }

  function renderAboutSection() {
    const ab = SITE.about || {};
    document.getElementById('aboutEyebrow').textContent = ab.eyebrow || 'MANIFESTO // LABEL PROFILE';
    document.getElementById('aboutTitle').textContent = ab.title || 'ABOUT TWO-TWENTY VOLT RECORDS';
    document.getElementById('aboutLead').textContent = ab.lead || '';
    document.getElementById('aboutPara1').textContent = ab.para1 || '';
    document.getElementById('aboutPara2').textContent = ab.para2 || '';
    document.getElementById('aboutHqTitle').textContent = ab.hqTitle || 'HEADQUARTERS & BUSINESS INQUIRIES';
    document.getElementById('aboutHqDesc').textContent = ab.hqDesc || '';
    document.getElementById('aboutHqContact').textContent = ab.hqContact || '';

    const stats = Array.isArray(ab.stats) ? ab.stats : [];
    document.getElementById('aboutStatsGrid').innerHTML = stats.map(s => `
      <div class="stat-box">
        <div class="stat-num">${esc(s.num)}</div>
        <div class="stat-label">${esc(s.label)}</div>
      </div>
    `).join('');

    const igEl = document.getElementById('ftLinkIg');
    const ytEl = document.getElementById('ftLinkYt');
    const spEl = document.getElementById('ftLinkSp');
    const dcEl = document.getElementById('ftLinkDc');
    if (igEl && ab.instagram) igEl.href = ab.instagram;
    if (ytEl && ab.youtube) ytEl.href = ab.youtube;
    if (spEl && ab.spotify) spEl.href = ab.spotify;
    if (dcEl && (ab.discord || ab.tiktok)) dcEl.href = ab.discord || ab.tiktok;
  }

  function renderCatalogs() {
    renderHeroSpotlight();
    document.getElementById('homeReleasesGrid').innerHTML = SITE.releases.slice(0, 4).map(releaseCardHtml).join('');

    const filteredRel = activeReleaseFilter === 'ALL'
      ? SITE.releases
      : SITE.releases.filter(r => String(r.type || '').toUpperCase() === activeReleaseFilter);
    document.getElementById('catalogReleasesGrid').innerHTML = filteredRel.length
      ? filteredRel.map(releaseCardHtml).join('')
      : '<div style="padding:36px;grid-column:1/-1;color:var(--gray-400)" class="mono">BELUM ADA RILISAN PADA KATEGORI INI.</div>';

    document.getElementById('homeArtistsGrid').innerHTML = SITE.artists.slice(0, 4).map(artistCardHtml).join('');

    const filteredArt = activeDivisionFilter === 'ALL'
      ? SITE.artists
      : SITE.artists.filter(a => (a.division || 'Two-Twenty Volt Records') === activeDivisionFilter);
    document.getElementById('fullArtistsGrid').innerHTML = filteredArt.length
      ? filteredArt.map(artistCardHtml).join('')
      : '<div style="padding:36px;grid-column:1/-1;color:var(--gray-400)" class="mono">BELUM ADA ARTIST PADA DIVISI INI.</div>';

    renderAboutSection();
    renderHomeVisuals();
  }

  // ------------------------------------------------------------------ HOME VISUALS: HERO, ROTATING SPOTLIGHT, MV & CONTACT
  let rotatingTimer = null;
  let rotatingIdx = 0;

  function extractYoutubeId(url) {
    const m = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/.exec(String(url || ''));
    return m ? m[1] : '';
  }

  let heroSlideTimer = null;
  function renderHomeVisuals() {
    const heroImg = document.getElementById('heroBgImg');
    const heroSlides = Array.isArray(SITE.hero && SITE.hero.images) && SITE.hero.images.length
      ? SITE.hero.images
      : (SITE.hero && SITE.hero.image ? [SITE.hero.image] : []);
    if (heroImg && heroSlides.length) {
      heroImg.src = heroSlides[0];
      if (heroSlideTimer) { clearInterval(heroSlideTimer); heroSlideTimer = null; }
      if (heroSlides.length > 1) {
        let hIdx = 0;
        heroSlideTimer = setInterval(() => {
          hIdx = (hIdx + 1) % heroSlides.length;
          heroImg.style.opacity = '0';
          setTimeout(() => {
            heroImg.onload = () => {
              heroImg.style.opacity = '1';
              heroImg.onload = null;
            };
            heroImg.src = heroSlides[hIdx];
            if (heroImg.complete) heroImg.style.opacity = '1';
          }, 900);
        }, 6000);
      }
    }

    const ticker = SITE.ticker || {};
    const pngEl = document.getElementById('rotatingSpotlightPng');
    const txtEl = document.getElementById('rotatingSpotlightText');
    const slides = Array.isArray(ticker.slides) && ticker.slides.length
      ? ticker.slides
      : (Array.isArray(ticker.items) && ticker.items.length
          ? ticker.items.map(t => ({ text: t, pngUrl: ticker.pngUrl || '' }))
          : [
              { text: 'TWO-TWENTY VOLT RECORDS • OFFICIAL MUSIC LABEL', pngUrl: '' },
              { text: 'HAZE DIVISION • EXPERIMENTAL SOUND', pngUrl: '' },
            ]);

    const applySlide = s => {
      if (txtEl) txtEl.textContent = (s && s.text) || '';
      if (pngEl) {
        const isLight = document.documentElement.classList.contains('light-mode');
        const activePng = s ? (isLight ? (s.pngLightUrl || s.pngUrl) : (s.pngUrl || s.pngLightUrl)) : '';
        if (activePng) {
          pngEl.src = activePng;
          pngEl.style.display = 'block';
        } else {
          pngEl.style.display = 'none';
        }
      }
    };

    rotatingIdx = 0;
    applySlide(slides[0]);
    if (window._ttvrThemeSlideHandler) {
      window.removeEventListener('ttvr-theme-change', window._ttvrThemeSlideHandler);
    }
    window._ttvrThemeSlideHandler = () => applySlide(slides[rotatingIdx] || slides[0]);
    window.addEventListener('ttvr-theme-change', window._ttvrThemeSlideHandler);
    clearInterval(rotatingTimer);
    if (slides.length > 1 && txtEl) {
      rotatingTimer = setInterval(() => {
        txtEl.classList.add('is-switching');
        if (pngEl) pngEl.style.opacity = '0';
        setTimeout(() => {
          rotatingIdx = (rotatingIdx + 1) % slides.length;
          applySlide(slides[rotatingIdx]);
          txtEl.classList.remove('is-switching');
          if (pngEl) pngEl.style.opacity = '1';
        }, 300);
      }, 3800);
    }

    const mv = SITE.musicVideo || {};
    const mvSec = document.getElementById('mvSpotlightSection');
    const mvWrap = document.getElementById('mvEmbedWrap');
    const mvHeader = document.getElementById('mvFrameHeader');
    const ytId = extractYoutubeId(mv.youtubeUrl);
    if (mvSec && mv.enabled && ytId) {
      mvSec.style.display = 'block';
      document.getElementById('mvSpotlightTitle').textContent = mv.title || 'MUSIC VIDEO';
      document.getElementById('mvSpotlightArtist').textContent = mv.artist || '';
      const wn = document.getElementById('mvWatchNowBtn');
      if (wn) wn.href = mv.youtubeUrl || '#';
      if (mvWrap.dataset.ytId !== ytId) {
        if (mvHeader) mvHeader.classList.remove('is-hidden');
        mountYoutubeSpotlight(ytId, mv.title || 'Music Video', true);
      }
      const gallery = Array.isArray(SITE.musicVideos) ? SITE.musicVideos : [];
      const galWrap = document.getElementById('mvGalleryWrap');
      const galGrid = document.getElementById('mvGalleryGrid');
      if (galWrap && galGrid && gallery.length) {
        galWrap.style.display = 'block';
        galGrid.innerHTML = gallery.map(v => {
          const vidId = extractYoutubeId(v.youtubeUrl);
          if (!vidId) return '';
          return `
            <button type="button" class="mv-card" data-play-mv="${esc(v.id)}">
              <div class="mv-thumb">
                <img src="https://img.youtube.com/vi/${esc(vidId)}/hqdefault.jpg" alt="${esc(v.title)}" loading="lazy" />
                <div class="mv-card-inframe">
                  <div style="min-width:0">
                    <div class="mono" style="color:var(--gray-300);font-size:0.56rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(v.artist || 'TTVR')}</div>
                    <div style="font-weight:700;font-size:0.74rem;line-height:1.15;color:var(--white);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(v.title)}</div>
                  </div>
                  <span class="mv-play-badge">▶</span>
                </div>
              </div>
            </button>
          `;
        }).join('');
      } else if (galWrap) {
        galWrap.style.display = 'none';
      }
    } else if (mvSec) {
      mvSec.style.display = 'none';
    }

    const ct = SITE.contact || {};
    const email = ct.email || '220voltrecords@gmail.com';
    const sub = ct.subtitle || 'For A&R, Booking, Brand Partnerships, Sync Licensing & Press Inquiries';
    document.getElementById('contactEmailDisplay').textContent = email;
    document.getElementById('contactSubtitleDisplay').textContent = sub;
    document.getElementById('contactMailtoBtn').href = 'mailto:' + email;
  }

  let ytPlayerInstance = null;
  let mvIsUnmuted = false;
  function mountYoutubeSpotlight(ytId, title, startMuted = true) {
    const mvWrap = document.getElementById('mvEmbedWrap');
    const mvHeader = document.getElementById('mvFrameHeader');
    const scrim = document.getElementById('mvCinemaScrim');
    const dock = document.getElementById('mvGalleryWrap');
    const slot = document.getElementById('mvPlayerSlot');
    if (!mvWrap || !slot) return;
    mvWrap.dataset.ytId = ytId;
    mvIsUnmuted = !startMuted;
    if (!startMuted) {
      stopAllAudio();
      playerState.currentId = null;
      playerState.meta = null;
      document.getElementById('playerBar').classList.remove('active');
      document.body.classList.remove('has-player');
    }
    if (mvHeader) mvHeader.classList.toggle('is-hidden', !startMuted);
    if (scrim) scrim.classList.toggle('is-bright', !startMuted);
    if (dock) dock.classList.toggle('is-compact', !startMuted);

    // Recreate ytSpotlightPlayerEl inside mvPlayerSlot while keeping mvMiniControls
    const oldEl = document.getElementById('ytSpotlightPlayerEl');
    if (oldEl) oldEl.remove();
    const playerDiv = document.createElement('div');
    playerDiv.id = 'ytSpotlightPlayerEl';
    playerDiv.style.cssText = 'width:100%;height:100%';
    slot.appendChild(playerDiv);
    const initPlayer = () => {
      if (ytPlayerInstance && typeof ytPlayerInstance.destroy === 'function') {
        try { ytPlayerInstance.destroy(); } catch {}
      }
      ytPlayerInstance = new window.YT.Player('ytSpotlightPlayerEl', {
        videoId: ytId,
        playerVars: { autoplay: 1, mute: startMuted ? 1 : 0, loop: 1, playlist: ytId, controls: 0, rel: 0, modestbranding: 1, playsinline: 1, cc_load_policy: 0, iv_load_policy: 3 },
        events: {
          onStateChange: ev => {
            if (!mvHeader) return;
            if (ev.data === 2 || ev.data === 0) {
              mvHeader.classList.remove('is-hidden');
            } else if (ev.data === 1 && mvIsUnmuted) {
              mvHeader.classList.add('is-hidden');
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
      if (!document.getElementById('ytIframeApiScript')) {
        const s = document.createElement('script');
        s.id = 'ytIframeApiScript';
        s.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(s);
      }
    }
  }

  function toggleMvCinemaSound(forceMute = null) {
    const mvHeader = document.getElementById('mvFrameHeader');
    const scrim = document.getElementById('mvCinemaScrim');
    const dock = document.getElementById('mvGalleryWrap');
    const slot = document.getElementById('mvPlayerSlot');
    mvIsUnmuted = forceMute !== null ? !forceMute : !mvIsUnmuted;
    if (mvIsUnmuted) {
      // Stop & hide sticky audio player so audio never overlaps
      stopAllAudio();
      playerState.currentId = null;
      playerState.meta = null;
      document.getElementById('playerBar').classList.remove('active');
      document.body.classList.remove('has-player');
      try { if (ytPlayerInstance) { ytPlayerInstance.unMute(); ytPlayerInstance.setVolume(100); ytPlayerInstance.playVideo(); } } catch {}
      if (mvHeader) mvHeader.classList.add('is-hidden');
      if (scrim) scrim.classList.add('is-bright');
      if (dock) dock.classList.add('is-compact');
    } else {
      try { if (ytPlayerInstance) ytPlayerInstance.mute(); } catch {}
      if (mvHeader) mvHeader.classList.remove('is-hidden');
      if (scrim) scrim.classList.remove('is-bright');
      if (dock) dock.classList.remove('is-compact');
      const homePanel = document.getElementById('panel-home');
      if (homePanel) homePanel.classList.remove('has-bg-mini');
      if (slot) {
        slot.classList.remove('is-floating-mini');
        slot.style.left = '';
        slot.style.top = '';
        slot.style.bottom = '';
        slot.style.right = '';
      }
    }
  }
  document.getElementById('mvCinemaScrim').addEventListener('click', () => toggleMvCinemaSound());
  document.getElementById('mvWatchNowBtn').addEventListener('click', e => {
    e.stopPropagation();
  });
  document.getElementById('mvMiniCloseBtn').addEventListener('click', e => {
    e.stopPropagation();
    toggleMvCinemaSound(true);
  });

  // Draggable Floating Mini Player
  (function initMiniDrag() {
    const dragBar = document.getElementById('mvMiniDragBar');
    const slot = document.getElementById('mvPlayerSlot');
    if (!dragBar || !slot) return;
    let dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
    dragBar.addEventListener('pointerdown', e => {
      if (!slot.classList.contains('is-floating-mini')) return;
      dragging = true;
      const rect = slot.getBoundingClientRect();
      origLeft = rect.left;
      origTop = rect.top;
      startX = e.clientX;
      startY = e.clientY;
      slot.style.bottom = 'auto';
      slot.style.right = 'auto';
      slot.style.left = origLeft + 'px';
      slot.style.top = origTop + 'px';
      dragBar.setPointerCapture(e.pointerId);
    });
    dragBar.addEventListener('pointermove', e => {
      if (!dragging) return;
      const nx = Math.max(8, Math.min(window.innerWidth - 296, origLeft + (e.clientX - startX)));
      const ny = Math.max(70, Math.min(window.innerHeight - 170, origTop + (e.clientY - startY)));
      slot.style.left = nx + 'px';
      slot.style.top = ny + 'px';
    });
    const stopDrag = () => { dragging = false; };
    dragBar.addEventListener('pointerup', stopDrag);
    dragBar.addEventListener('pointercancel', stopDrag);
  })();

  document.getElementById('mvGalleryGrid').addEventListener('click', e => {
    const card = e.target.closest('[data-play-mv]');
    if (!card) return;
    const gallery = Array.isArray(SITE.musicVideos) ? SITE.musicVideos : [];
    const idx = gallery.findIndex(x => x.id === card.dataset.playMv);
    if (idx < 0) return;
    const clicked = gallery[idx];
    const prevSpot = {
      id: 'spot_' + Date.now(),
      title: (SITE.musicVideo && SITE.musicVideo.title) || 'MUSIC VIDEO',
      artist: (SITE.musicVideo && SITE.musicVideo.artist) || '',
      youtubeUrl: (SITE.musicVideo && SITE.musicVideo.youtubeUrl) || '',
    };
    if (!SITE.musicVideo) SITE.musicVideo = { enabled: true };
    SITE.musicVideo.title = clicked.title;
    SITE.musicVideo.artist = clicked.artist;
    SITE.musicVideo.youtubeUrl = clicked.youtubeUrl;
    if (prevSpot.youtubeUrl) {
      gallery[idx] = prevSpot;
    }
    const ytId = extractYoutubeId(clicked.youtubeUrl);
    if (!ytId) return;
    document.getElementById('mvSpotlightTitle').textContent = clicked.title;
    document.getElementById('mvSpotlightArtist').textContent = clicked.artist || '';
    const wn = document.getElementById('mvWatchNowBtn');
    if (wn) wn.href = clicked.youtubeUrl || '#';
    renderHomeVisuals();
    mountYoutubeSpotlight(ytId, clicked.title, false);
    document.getElementById('mvSpotlightSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('copyContactEmailBtn').addEventListener('click', () => {
    const email = document.getElementById('contactEmailDisplay').textContent.trim();
    navigator.clipboard.writeText(email);
    const btn = document.getElementById('copyContactEmailBtn');
    const orig = btn.querySelector('.btn-53-original');
    const prev = orig ? orig.textContent : btn.textContent;
    setBtnText(btn, currentLang === 'en' ? '✓ COPIED' : '✓ TERSALIN');
    setTimeout(() => { setBtnText(btn, prev); }, 1600);
  });

  // Lightweight in-place playing state toggle (avoids DOM rebuilds during playback!)
  function syncPlayingCardStates() {
    document.querySelectorAll('[data-release-card]').forEach(card => {
      const id = card.dataset.releaseCard;
      const on = playerState.currentId === id && playerState.playing;
      card.classList.toggle('playing', on);
      const btn = card.querySelector('.play-circle');
      if (btn) btn.textContent = on ? '❚❚' : '▶';
    });
    const heroBtn = document.getElementById('heroPlayBtn');
    if (heroBtn) {
      const on = playerState.currentId === heroBtn.dataset.playRelease && playerState.playing;
      heroBtn.textContent = on ? '❚❚ PAUSE' : '▶ PREVIEW';
    }
  }

  async function loadSiteData() {
    try {
      const data = await apiJson('/api/site');
      if (data && Array.isArray(data.releases) && Array.isArray(data.artists)) {
        SITE = data;
      }
    } catch {}
    renderCatalogs();
  }

  // Filter Bars with Directional Motion Blur + Liquid Glass Glider
  function syncFilterGliders() {
    document.querySelectorAll('.liquid-filter-bar').forEach(bar => {
      const glider = bar.querySelector('.filter-glider');
      const active = bar.querySelector('.filter-chip.active');
      if (!glider || !active || !bar.offsetWidth) {
        if (glider) glider.style.opacity = '0';
        return;
      }
      glider.style.opacity = '1';
      glider.style.width = `${active.offsetWidth}px`;
      glider.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
    });
  }
  window.addEventListener('resize', syncFilterGliders, { passive: true });
  requestAnimationFrame(syncFilterGliders);

  const REL_TYPES_ORDER = ['ALL', 'SINGLE', 'EP', 'ALBUM'];
  document.getElementById('releaseTypeFilter').addEventListener('click', e => {
    const chip = e.target.closest('[data-rtype]');
    if (!chip || chip.dataset.rtype === activeReleaseFilter) return;
    const prevIdx = REL_TYPES_ORDER.indexOf(activeReleaseFilter);
    const nextIdx = REL_TYPES_ORDER.indexOf(chip.dataset.rtype);
    activeReleaseFilter = chip.dataset.rtype;
    document.querySelectorAll('#releaseTypeFilter .filter-chip').forEach(c => c.classList.toggle('active', c === chip));
    syncFilterGliders();
    renderCatalogs();
    animateElementHorizontal(document.getElementById('catalogReleasesGrid'), nextIdx >= prevIdx ? 1 : -1);
  });

  const DIV_ORDER = ['ALL', 'Two-Twenty Volt Records', 'Haze Division', 'Juvenile Dragonian'];
  document.getElementById('artistDivisionFilter').addEventListener('click', e => {
    const chip = e.target.closest('[data-division]');
    if (!chip || chip.dataset.division === activeDivisionFilter) return;
    const prevIdx = DIV_ORDER.indexOf(activeDivisionFilter);
    const nextIdx = DIV_ORDER.indexOf(chip.dataset.division);
    activeDivisionFilter = chip.dataset.division;
    document.querySelectorAll('#artistDivisionFilter .filter-chip').forEach(c => c.classList.toggle('active', c === chip));
    syncFilterGliders();
    renderCatalogs();
    animateElementHorizontal(document.getElementById('fullArtistsGrid'), nextIdx >= prevIdx ? 1 : -1);
  });

  // ------------------------------------------------------------------ MODALS (STREAM SMART-LINKS, ARTIST PROFILE & LOGIN)
  const infoModal = document.getElementById('infoModal');
  const modalBody = document.getElementById('modalBody');
  function openModal(html) {
    modalBody.innerHTML = html;
    infoModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    infoModal.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  infoModal.addEventListener('click', e => { if (e.target === infoModal) closeModal(); });

  const loginModal = document.getElementById('loginModal');
  let loginCloseTimer = null;
  function openLoginModal() {
    clearTimeout(loginCloseTimer);
    loginModal.classList.remove('is-closing');
    document.getElementById('loginAlert').className = 'alert-box';
    loginModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('loginEmail').focus(), 60);
  }
  function closeLoginModal() {
    if (!loginModal.classList.contains('open') || loginModal.classList.contains('is-closing')) return;
    loginModal.classList.add('is-closing');
    clearTimeout(loginCloseTimer);
    loginCloseTimer = setTimeout(() => {
      loginModal.classList.remove('open', 'is-closing');
      document.body.style.overflow = '';
    }, 260);
  }
  loginModal.addEventListener('click', e => {
    if (e.target === loginModal) closeLoginModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && loginModal.classList.contains('open')) closeLoginModal();
  });
  document.getElementById('loginModalCloseBtn').addEventListener('click', closeLoginModal);
  const gBtn = document.getElementById('gateOpenLoginBtn');
  if (gBtn) gBtn.addEventListener('click', openLoginModal);
  document.getElementById('footerLoginBtn').addEventListener('click', openLoginModal);

  function openStreamModal(relId) {
    const r = SITE.releases.find(x => x.id === relId) || SITE.releases[0];
    if (!r) return;
    if (r.smartLinkUrl && !(Array.isArray(r.tracks) && r.tracks.length)) {
      openModal(`
        <div style="padding-top:26px;overflow:hidden;border-radius:8px;background:#000">
          <iframe src="${esc(r.smartLinkUrl)}" title="${esc(r.title)}" style="width:100%;height:74vh;min-height:460px;border:0;display:block"></iframe>
        </div>
      `);
      return;
    }
    const tracks = Array.isArray(r.tracks) ? r.tracks : [];
    openModal(`
      <div class="mono" style="color:var(--gray-400);margin-bottom:10px">${esc(r.cat)} // ${esc(r.division || 'Two-Twenty Volt Records')}</div>
      <div style="display:grid;grid-template-columns:126px 1fr;gap:20px;align-items:center;padding-bottom:22px;margin-bottom:22px;border-bottom:1px solid var(--line)">
        <img src="${esc(r.cover)}" alt="${esc(r.title)}" style="width:126px;height:126px;object-fit:cover;border:1px solid var(--line)" />
        <div>
          <div class="mono" style="color:var(--gray-300)">${esc(r.artist)} • ${esc(r.date || '2026')}</div>
          <h2 class="section-title" style="font-size:2.5rem;margin:4px 0 8px">${esc(r.title)}</h2>
          <p style="font-size:0.86rem;color:var(--gray-300)">${esc(r.desc)}</p>
        </div>
      </div>
      ${tracks.length ? `
        <div class="mono" style="color:var(--white);margin-bottom:8px">TRACKLIST (${tracks.length} TRACKS)</div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:18px">
          ${tracks.map((tr, i) => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);background:var(--surface)">
              <div style="font-size:0.88rem;font-weight:600"><span class="mono" style="color:var(--gray-400);margin-right:8px">${String(i + 1).padStart(2, '0')}</span>${esc(tr.title)}</div>
              ${tr.audioUrl ? `<button type="button" class="btn btn-primary btn-sm" data-play-rel-track="${esc(r.id)}:${i}" onclick="document.getElementById('infoModal').classList.remove('open')">▶ PLAY</button>` : '<span class="mono" style="color:var(--gray-500);font-size:0.62rem">NO AUDIO</span>'}
            </div>
          `).join('')}
        </div>
      ` : ''}
      <div style="display:flex;flex-direction:column;gap:10px">
        ${r.audioUrl && !tracks.length ? `<button type="button" class="btn btn-primary" data-play-release="${esc(r.id)}" onclick="document.getElementById('infoModal').classList.remove('open')">▶ PLAY OFFICIAL AUDIO PREVIEW</button>` : ''}
        ${r.smartLinkUrl ? `
          <div style="border:1px solid var(--line-strong);background:#000;overflow:hidden;border-radius:10px">
            <iframe src="${esc(r.smartLinkUrl)}" title="${esc(r.title)}" style="width:100%;height:420px;border:0;display:block" loading="lazy"></iframe>
          </div>
          <a href="${esc(r.smartLinkUrl)}" target="_blank" rel="noreferrer" class="btn btn-outline btn-sm" style="justify-content:space-between"><span>OPEN IN NEW TAB</span><span>220LINK.MY.ID ↗</span></a>
        ` : `
          ${r.spotify ? `<a href="${esc(r.spotify)}" target="_blank" rel="noreferrer" class="btn btn-outline" style="justify-content:space-between"><span>SPOTIFY</span><span>LISTEN ↗</span></a>` : ''}
          ${r.appleMusic ? `<a href="${esc(r.appleMusic)}" target="_blank" rel="noreferrer" class="btn btn-outline" style="justify-content:space-between"><span>APPLE MUSIC</span><span>LISTEN ↗</span></a>` : ''}
          ${r.youtube ? `<a href="${esc(r.youtube)}" target="_blank" rel="noreferrer" class="btn btn-outline" style="justify-content:space-between"><span>YOUTUBE MUSIC</span><span>WATCH / LISTEN ↗</span></a>` : ''}
        `}
        ${r.downloadUrl ? `<a href="${esc(r.downloadUrl)}" target="_blank" rel="noreferrer" class="btn btn-outline" style="justify-content:space-between"><span>DIRECT DOWNLOAD</span><span>OPEN ↗</span></a>` : ''}
      </div>
    `);
  }

  function openArtistModal(artId) {
    const a = SITE.artists.find(x => x.id === artId) || SITE.artists[0];
    if (!a) return;
    const rel = SITE.releases.find(r => r.artistId === a.id || r.artist.toLowerCase() === a.name.toLowerCase());
    openModal(`
      <div class="mono" style="color:var(--gray-400);margin-bottom:12px">OFFICIAL ROSTER // ${esc(a.division || 'Two-Twenty Volt Records')}</div>
      <div style="display:grid;grid-template-columns:176px 1fr;gap:24px;align-items:start">
        <img src="${esc(a.photo)}" alt="${esc(a.name)}" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line)" />
        <div>
          <h2 class="section-title" style="font-size:3rem;margin-bottom:4px">${esc(a.name)}</h2>
          <div class="mono" style="color:var(--gray-400);margin-bottom:14px">${esc(a.role)}${a.ig ? ' • ' + esc(a.ig) : ''}</div>
          <p style="font-size:0.91rem;color:var(--gray-300);margin-bottom:18px">${esc(a.bio)}</p>
          ${Array.isArray(a.tracks) && a.tracks.length ? `
            <div class="mono" style="color:var(--white);margin-bottom:8px">KEY CATALOG TRACKS</div>
            <ul style="list-style:none;display:flex;flex-direction:column;gap:6px;margin-bottom:18px">
              ${a.tracks.map((t, i) => `<li class="mono" style="color:var(--gray-300)">${String(i + 1).padStart(2, '0')} • ${esc(t)}</li>`).join('')}
            </ul>
          ` : ''}
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            ${a.audioUrl ? `<button type="button" class="btn btn-primary btn-sm" data-play-artist="${esc(a.id)}" onclick="document.getElementById('infoModal').classList.remove('open')">▶ PLAY ARTIST AUDIO</button>` : (rel ? `<button type="button" class="btn btn-primary btn-sm" data-play-release="${esc(rel.id)}" onclick="document.getElementById('infoModal').classList.remove('open')">▶ PLAY LATEST RELEASE</button>` : '')}
            ${a.spotify ? `<a href="${esc(a.spotify)}" target="_blank" rel="noreferrer" class="btn btn-outline btn-sm">SPOTIFY PROFILE ↗</a>` : ''}
            ${(() => {
              const mp = (window.__PROFILE_LINKS__ || []).find(p =>
                (p.artistId && p.artistId === a.id) ||
                (p.displayName && p.displayName.toLowerCase() === String(a.name || '').toLowerCase()) ||
                (p.slug && p.slug === String(a.name || '').toLowerCase().replace(/[^a-z0-9_-]+/g, '-'))
              );
              return mp ? `<a href="/${esc(mp.slug)}" class="btn btn-outline btn-sm">PROFILE /${esc(mp.slug).toUpperCase()} ↗</a>` : '';
            })()}
          </div>
        </div>
      </div>
    `);
  }

  // ------------------------------------------------------------------ HYBRID AUDIO ENGINE (HTML5 STREAMING + PRE-ALLOCATED SYNTH)
  const globalAudio = vinylAudio;
  const playerSeek = document.getElementById('playerSeek');
  const playerVolume = document.getElementById('playerVolume');
  window.addEventListener('scroll', () => {
    document.body.classList.toggle('scrolled', window.scrollY > 120);
    const spot = document.getElementById('rotatingSpotlight');
    const hero = document.querySelector('#panel-home .hero');
    if (spot && hero) {
      if (window.innerWidth <= 768 && currentTab === 'home') {
        const shouldPin = hero.getBoundingClientRect().bottom <= 58;
        spot.classList.toggle('is-mobile-pinned', shouldPin);
      } else {
        spot.classList.remove('is-mobile-pinned');
      }
    }
  }, { passive: true });
  if (playerVolume) {
    playerVolume.addEventListener('input', e => {
      vpState.volume = Number(e.target.value);
      globalAudio.volume = vpState.volume;
      const vpVolRng = document.getElementById('vpVolRange');
      if (vpVolRng) vpVolRng.value = String(vpState.volume);
    });
  }
  const playerState = {
    mode: 'none', // 'file' | 'synth'
    playing: false,
    currentId: null,
    meta: null,
  };

  function stopAllAudio() {
    globalAudio.pause();
    playerState.playing = false;
    updatePlayerUI();
    syncPlayingCardStates();
  }

  function startPlaybackItem(item) {
    globalAudio.pause();
    if (!item.audioUrl) {
      openStreamModal(item.releaseRefId || item.id);
      return;
    }
    if (mvIsUnmuted) {
      toggleMvCinemaSound(true);
    }
    vpState.customMeta = item;
    if (vpState.view === 'closed') {
      vpState.view = window.innerWidth > 768 ? 'compact' : 'full';
    }
    playerState.currentId = item.id;
    playerState.meta = item;
    playerState.playing = true;
    playerState.mode = 'file';
    if (globalAudio.dataset.loadedUrl !== item.audioUrl) {
      globalAudio.src = item.audioUrl;
      globalAudio.dataset.loadedUrl = item.audioUrl;
    }
    globalAudio.play().catch(() => {
      playerState.playing = false;
      vpState.playing = false;
      updatePlayerUI();
      syncVinylPlayerUI();
      syncPlayingCardStates();
    });
    updatePlayerUI();
    syncVinylPlayerUI();
    syncUnifiedPlayerView();
    syncPlayingCardStates();
  }

  function toggleReleasePreview(relId) {
    const rel = SITE.releases.find(r => r.id === relId) || SITE.releases[0];
    if (!rel) return;
    if (playerState.currentId === rel.id) {
      if (playerState.playing) {
        stopAllAudio();
      } else if (playerState.mode === 'file' && rel.audioUrl) {
        playerState.playing = true;
        globalAudio.play().catch(() => {});
        updatePlayerUI();
        syncPlayingCardStates();
      } else {
        startPlaybackItem(rel);
      }
    } else {
      startPlaybackItem(rel);
    }
  }

  function playArtistAudioSample(artId) {
    const a = SITE.artists.find(x => x.id === artId);
    if (!a || !a.audioUrl) return;
    const item = {
      id: 'artist_sample_' + a.id,
      artist: a.name,
      cat: a.division || 'Two-Twenty Volt Records',
      title: a.name + ' • Audio Preview',
      cover: a.photo,
      audioUrl: a.audioUrl,
      releaseRefId: (SITE.releases.find(r => r.artistId === a.id) || SITE.releases[0] || {}).id,
    };
    startPlaybackItem(item);
  }

  function updatePlayerUI() {
    const meta = playerState.meta;
    if (!meta) return;
    syncUnifiedPlayerView();
    document.getElementById('playerCover').src = meta.cover || '/assets/img/cover1.jpg';
    document.getElementById('playerArtist').textContent = `${meta.artist} // ${meta.cat || meta.division || 'TTVR'}`;
    document.getElementById('playerTitle').textContent = meta.title;
    document.getElementById('playerVinyl').classList.toggle('spinning', playerState.playing);
    document.getElementById('playerEq').classList.toggle('playing', playerState.playing);
    document.getElementById('playerToggleBtn').textContent = playerState.playing ? '❚❚ PAUSE' : '▶ PLAY';

    const scrubWrap = document.getElementById('playerScrubberWrap');
    const statusTxt = document.getElementById('playerStatusText');
    if (playerState.mode === 'file') {
      scrubWrap.style.display = 'flex';
      statusTxt.style.display = 'none';
    } else {
      scrubWrap.style.display = 'none';
      statusTxt.style.display = 'inline';
      statusTxt.textContent = 'TWO-TWENTY VOLT STUDIO PREVIEW';
    }

    document.getElementById('playerStreamBtn').onclick = () => {
      openStreamModal(meta.releaseRefId || meta.id);
    };
  }

  globalAudio.addEventListener('timeupdate', () => {
    if (playerState.mode !== 'file') return;
    const dur = globalAudio.duration || 0;
    const cur = globalAudio.currentTime || 0;
    document.getElementById('playerCurTime').textContent = fmtTime(cur);
    document.getElementById('playerDurTime').textContent = fmtTime(dur);
    if (dur > 0) playerSeek.value = String(Math.round((cur / dur) * 1000));
  });
  globalAudio.addEventListener('play', () => {
    playerState.playing = true;
    updatePlayerUI();
    syncPlayingCardStates();
  });
  globalAudio.addEventListener('pause', () => {
    playerState.playing = false;
    updatePlayerUI();
    syncPlayingCardStates();
  });
  globalAudio.addEventListener('error', () => {
    playerState.playing = false;
    updatePlayerUI();
    syncPlayingCardStates();
  });
  globalAudio.addEventListener('ended', () => {
    playerState.playing = false;
    updatePlayerUI();
    syncPlayingCardStates();
  });
  playerSeek.addEventListener('input', () => {
    if (playerState.mode === 'file' && globalAudio.duration > 0) {
      globalAudio.currentTime = (Number(playerSeek.value) / 1000) * globalAudio.duration;
    }
  });

  document.getElementById('playerToggleBtn').addEventListener('click', () => {
    if (!playerState.meta) return;
    if (playerState.playing) {
      stopAllAudio();
    } else if (globalAudio.src) {
      playerState.playing = true;
      vpState.playing = true;
      globalAudio.play().catch(() => {});
      updatePlayerUI();
      syncVinylPlayerUI();
      syncPlayingCardStates();
    } else if (playerState.currentId) {
      toggleReleasePreview(playerState.currentId);
    }
  });
  const playerMiniBtn = document.getElementById('playerMiniBtn');
  if (playerMiniBtn) {
    playerMiniBtn.addEventListener('click', () => {
      vpState.view = 'compact';
      syncVinylPlayerUI();
      syncUnifiedPlayerView();
    });
  }
  document.getElementById('playerCloseBtn').addEventListener('click', () => {
    stopAllAudio();
    playerState.currentId = null;
    playerState.meta = null;
    vpState.customMeta = null;
    vpState.view = 'closed';
    syncVinylPlayerUI();
    syncUnifiedPlayerView();
  });

  // ------------------------------------------------------------------ UPLOAD HELPER & ALERTS
  function mediaFileUrl(ref, kind = 'img', download = false) {
    const s = String(ref || '').trim();
    if (!s) return '';
    const dm = /drive\.google\.com\/file\/d\/([A-Za-z0-9_-]{10,120})/.exec(s);
    const normalized = dm ? `gdrive-${kind}:${dm[1]}` : s;
    const base = (normalized.startsWith('/files/') || normalized.startsWith('/catalog-media/') || /^https?:\/\//i.test(normalized))
      ? normalized
      : `/files/${normalized}`;
    if (!download) return base;
    return base + (base.includes('?') ? '&' : '?') + 'download=1';
  }

  async function uploadToGoogleDrive(file, onByteProgress) {
    const kind = (file.type || '').startsWith('image/') ? 'img' : 'aud';
    const r = await apiJson('/api/drive/upload-url', {
      filename: file.name,
      mimeType: file.type || 'application/octet-stream',
      origin: window.location.origin,
    });
    const info = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('PUT', r.uploadUrl, true);
      xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
      xhr.upload.onprogress = e => {
        if (e.lengthComputable && onByteProgress) onByteProgress(e.loaded);
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try { resolve(JSON.parse(xhr.responseText || '{}')); } catch { resolve({}); }
        } else {
          reject(new Error('Google Drive upload failed (' + xhr.status + ')'));
        }
      };
      xhr.onerror = () => reject(new Error('Network error while uploading file to Google Drive.'));
      xhr.send(file);
    });
    if (!info || !info.id) throw new Error('Google Drive did not return a file ID.');
    await apiJson('/api/drive/finalize', { fileId: info.id, kind }).catch(() => {});
    return info.id;
  }

  async function uploadFormWithProgress(url, formData, onProgress) {
    const entries = Array.from(formData.entries());
    const outFd = new FormData();
    const isLocalHost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const largeFiles = entries.filter(([, v]) => v instanceof File && v.size > 512 * 1024);
    const totalLargeBytes = largeFiles.reduce((acc, [, v]) => acc + v.size, 0);
    let completedLargeBytes = 0;

    for (const [k, v] of entries) {
      if (v instanceof File && v.size > 512 * 1024) {
        try {
          const driveId = await uploadToGoogleDrive(v, loaded => {
            if (onProgress && totalLargeBytes > 0) {
              const pct = Math.min(95, Math.round(((completedLargeBytes + loaded) / totalLargeBytes) * 92));
              onProgress(pct);
            }
          });
          completedLargeBytes += v.size;
          outFd.append(k + '_driveId', driveId);
          outFd.append(k + '_driveName', v.name);
          outFd.append(k + '_driveSize', String(v.size));
        } catch (err) {
          if (isLocalHost && /not configured|Endpoint tidak ditemukan|404|503/i.test(err.message)) {
            outFd.append(k, v);
          } else {
            throw err;
          }
        }
      } else {
        outFd.append(k, v);
      }
    }
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', url, true);
      xhr.withCredentials = true;
      xhr.upload.onprogress = e => {
        if (e.lengthComputable && onProgress) {
          const base = totalLargeBytes > 0 ? 92 : 0;
          const span = totalLargeBytes > 0 ? 8 : 100;
          onProgress(base + Math.round((e.loaded / e.total) * span));
        }
      };
      xhr.onload = () => {
        let data = {};
        try { data = JSON.parse(xhr.responseText || '{}'); } catch {}
        if (xhr.status >= 200 && xhr.status < 300) resolve(data);
        else reject(new Error(data.error || `Gagal mengirim data (HTTP ${xhr.status})`));
      };
      xhr.onerror = () => reject(new Error('Tidak dapat terhubung ke server Two-Twenty Volt Records. Pastikan server sudah aktif.'));
      xhr.send(outFd);
    });
  }

  function showAlert(el, type, msg) {
    el.className = `alert-box show ${type}`;
    el.innerHTML = msg;
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // ------------------------------------------------------------------ SEND DEMO FORM
  const demoForm = document.getElementById('demoForm');
  const demoAudioInput = document.getElementById('demoAudio');
  const demoDropzone = document.getElementById('demoDropzone');
  const demoFilePreview = document.getElementById('demoFilePreview');
  const demoAudioPreview = document.getElementById('demoAudioPreview');

  ['dragenter', 'dragover'].forEach(ev => demoDropzone.addEventListener(ev, e => {
    e.preventDefault(); demoDropzone.classList.add('dragover');
  }));
  ['dragleave', 'drop'].forEach(ev => demoDropzone.addEventListener(ev, () => {
    demoDropzone.classList.remove('dragover');
  }));

  demoAudioInput.addEventListener('change', async () => {
    const file = demoAudioInput.files[0];
    if (!file) {
      demoFilePreview.classList.remove('show');
      demoAudioPreview.removeAttribute('src');
      document.getElementById('demoDurationSec').value = '0';
      return;
    }
    document.getElementById('demoFileName').textContent = file.name;
    document.getElementById('demoFileSize').textContent = fmtBytes(file.size);
    demoAudioPreview.src = URL.createObjectURL(file);
    demoFilePreview.classList.add('show');
    const dur = await measureAudioDuration(file);
    document.getElementById('demoDurationSec').value = String(dur);
  });

  demoForm.addEventListener('submit', async e => {
    e.preventDefault();
    const alertEl = document.getElementById('demoAlert');
    alertEl.className = 'alert-box';

    const artistName = demoForm.artistName.value.trim();
    const wa = demoForm.whatsapp.value.trim();
    const ig = demoForm.instagram.value.trim();
    const dc = demoForm.discord.value.trim();
    const em = demoForm.email.value.trim();
    const title = demoForm.title.value.trim();
    const file = demoAudioInput.files[0];

    if (!artistName) {
      return showAlert(alertEl, 'error', 'Harap isi <strong>Nama Artist / Stage Name</strong> Anda.');
    }
    if (!wa && !ig && !dc && !em) {
      return showAlert(alertEl, 'error', 'Harap isi minimal <strong>satu kontak aktif</strong> (WhatsApp, Instagram, Discord, atau Email).');
    }
    if (!title) {
      return showAlert(alertEl, 'error', 'Harap masukkan <strong>Judul Audio</strong> demo Anda.');
    }
    if (!file) {
      return showAlert(alertEl, 'error', 'Harap unggah <strong>File Audio Demo</strong> Anda.');
    }
    if (!/\.(wav|mp3)$/i.test(file.name)) {
      return showAlert(alertEl, 'error', 'Format audio demo wajib <strong>WAV atau MP3</strong>.');
    }
    if (file.size > 80 * 1024 * 1024) {
      return showAlert(alertEl, 'error', 'Ukuran file audio melebihi batas maksimum 80 MB.');
    }

    const btn = document.getElementById('demoSubmitBtn');
    const progWrap = document.getElementById('demoProgressWrap');
    const progFill = document.getElementById('demoProgressFill');
    const progPct = document.getElementById('demoProgressPct');

    btn.disabled = true;
    progWrap.classList.add('show');
    progFill.style.width = '0%';
    progPct.textContent = '0%';

    try {
      const fd = new FormData(demoForm);
      const res = await uploadFormWithProgress('/api/demo', fd, pct => {
        progFill.style.width = pct + '%';
        progPct.textContent = pct + '%';
      });
      demoForm.reset();
      demoFilePreview.classList.remove('show');
      demoAudioPreview.removeAttribute('src');
      showAlert(
        alertEl,
        'success',
        `✓ DEMO BERHASIL DIKIRIM! Kode Referensi A&amp;R: <span class="mono">${esc(res.id)}</span>.<br/>Tim A&amp;R Two-Twenty Volt Records akan meninjau karya Anda dan menghubungi melalui kontak yang dicantumkan.`
      );
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    } finally {
      btn.disabled = false;
      setTimeout(() => progWrap.classList.remove('show'), 800);
    }
  });

  // ------------------------------------------------------------------ AUTHENTICATION & ROLE-BASED HEADER UI
  function syncAuthUI() {
    const navReleaseTab = document.getElementById('navReleaseTab');
    const navAdminTab = document.getElementById('navAdminTab');
    const heroPortalBtn = document.getElementById('heroArtistPortalBtn');
    const navUserArea = document.getElementById('navUserArea');
    const gateView = document.getElementById('releaseGateView');
    const portalView = document.getElementById('releasePortalView');
    const ftRelease = document.getElementById('footerReleaseLi');
    const ftAdmin = document.getElementById('footerAdminLi');
    const ftLogin = document.getElementById('footerLoginLi');

    const isArtist = Boolean(currentUser && currentUser.role === 'artist');
    const isAdmin = Boolean(currentUser && currentUser.role === 'admin');
    const isDivManager = Boolean(currentUser && currentUser.role === 'division_manager');
    const isStaff = isAdmin || isDivManager;
    const navCatalogTab = document.getElementById('navCatalogTab');
    if (navCatalogTab) navCatalogTab.style.display = isArtist ? 'inline-flex' : 'none';

    // Strictly hide Release Form tab in top bar unless logged into Artist account
    if (navReleaseTab) navReleaseTab.style.display = isArtist ? 'inline-flex' : 'none';
    heroPortalBtn.style.display = isArtist ? 'inline-flex' : 'none';
    ftRelease.style.display = isArtist ? 'list-item' : 'none';

    // Show Admin / Division Console tab for Admin or Division Manager
    navAdminTab.style.display = isStaff ? 'inline-flex' : 'none';
    navAdminTab.textContent = isDivManager ? 'DIV. CONSOLE' : ((I18N[currentLang] || I18N.id).nav_admin || 'ADMIN');
    ftAdmin.style.display = isStaff ? 'list-item' : 'none';
    ftLogin.style.display = currentUser ? 'none' : 'list-item';

    function accountOrbBtnHtml(id, title) {
      return `
        <button type="button" class="uiv-orb-btn" id="${esc(id)}" title="${esc(title)}" aria-label="${esc(title)}">
          <div class="uiv-orb-sphere-wrap">
            <div class="uiv-orb-sphere">
              <div class="uiv-orb-sphere-hi1"></div>
              <div class="uiv-orb-sphere-hi2"></div>
            </div>
          </div>
          <div class="uiv-orb-glass-wrap">
            <div class="uiv-orb-glass">
              <div class="uiv-orb-glass-tint"></div>
              <div class="uiv-orb-glass-shine"></div>
              <div class="uiv-orb-glass-grain"></div>
              <div class="uiv-orb-glass-sweep"></div>
              <div class="uiv-orb-icon-wrap">
                <svg class="uiv-orb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
            </div>
          </div>
        </button>
      `;
    }

    if (currentUser) {
      navUserArea.innerHTML = `
        <div class="account-menu-wrap" style="position:relative">
          ${accountOrbBtnHtml('accountProfileBtn', currentUser.name || 'Account')}
          <div id="accountDropdown" class="ttvr-account-dropdown">
            <div style="font-weight:700;font-size:0.86rem;color:var(--white);margin-bottom:2px">${esc(currentUser.name)}</div>
            <div class="mono" style="font-size:0.68rem;color:var(--gray-400);margin-bottom:8px;word-break:break-all">${esc(currentUser.email || currentUser.username)}</div>
            <div class="mono" style="font-size:0.62rem;color:var(--gray-300);padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.14)">${esc((currentUser.role || '').toUpperCase())} • ${esc(currentUser.division || 'Two-Twenty Volt Records')}</div>
            <button type="button" class="btn btn-outline btn-sm" id="topLogoutBtn" style="width:100%">LOGOUT</button>
          </div>
        </div>
      `;
      const profBtn = document.getElementById('accountProfileBtn');
      const profDrop = document.getElementById('accountDropdown');
      profBtn.addEventListener('click', e => {
        e.stopPropagation();
        profDrop.classList.toggle('is-open');
      });
      document.addEventListener('click', e => {
        if (profDrop && !profDrop.contains(e.target) && !profBtn.contains(e.target)) {
          profDrop.classList.remove('is-open');
        }
      });
      document.getElementById('topLogoutBtn').addEventListener('click', performLogout);
    } else {
      navUserArea.innerHTML = accountOrbBtnHtml('openLoginModalBtn', (I18N[currentLang] || I18N.id).nav_login || 'Login');
      document.getElementById('openLoginModalBtn').addEventListener('click', openLoginModal);
    }

    if (currentUser && (isArtist || isAdmin)) {
      gateView.style.display = 'none';
      portalView.style.display = 'block';
      document.getElementById('portalWelcomeText').textContent =
        `SIGNED IN: ${currentUser.name.toUpperCase()} (@${currentUser.username}) // ${currentUser.division || 'Two-Twenty Volt Records'}`;
      const paInput = document.getElementById('relPrimaryArtist');
      if (paInput && !paInput.value && isArtist) paInput.value = currentUser.name;
      applyDivisionLock();
      if (document.getElementById('tracksContainer').children.length === 0) addTrackItem();
    } else {
      gateView.style.display = 'block';
      portalView.style.display = 'none';
    }

    requestAnimationFrame(syncNavGlider);
    if (typeof syncAdminRoleScope === 'function') syncAdminRoleScope();
  }

  // Locked P-Line / C-Line based on account division (only admin can change division)
  function applyDivisionLock() {
    const sel = document.getElementById('relDivisionSelect');
    if (!sel || !currentUser) return;
    const isAdmin = currentUser.role === 'admin';
    if (!isAdmin) sel.value = currentUser.division || 'Two-Twenty Volt Records';
    else if (!sel.dataset.touched) sel.value = currentUser.division || 'Two-Twenty Volt Records';
    sel.disabled = !isAdmin;
    if (sel._syncCombo) sel._syncCombo();
    document.getElementById('pLineDisplay').value = sel.value;
    document.getElementById('cLineDisplay').value = sel.value;
    const yr = String(new Date().getFullYear());
    const py = document.getElementById('pYearInput');
    const cy = document.getElementById('cYearInput');
    if (py && !py.value) py.value = yr;
    if (cy && !cy.value) cy.value = yr;
  }
  document.getElementById('relDivisionSelect').addEventListener('change', e => {
    e.target.dataset.touched = '1';
    applyDivisionLock();
  });

  async function performLogout() {
    try { await apiJson('/api/logout', {}); } catch {}
    currentUser = null;
    syncAuthUI();
    if (currentTab === 'admin' || currentTab === 'release-form') {
      switchTab('home');
    }
  }

  async function checkSession() {
    try {
      const data = await apiJson('/api/me');
      currentUser = data.user || null;
    } catch {
      currentUser = null;
    }
    syncAuthUI();
  }

  document.getElementById('artistLoginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const alertEl = document.getElementById('loginAlert');
    alertEl.className = 'alert-box';
    const btn = document.getElementById('loginSubmitBtn');
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
      return showAlert(alertEl, 'error', 'Please enter your email and password.');
    }

    btn.disabled = true;
    try {
      const data = await apiJson('/api/login', { email, password });
      currentUser = data.user;
      document.getElementById('artistLoginForm').reset();
      closeLoginModal();
      syncAuthUI();

      if (currentUser.role === 'admin' || currentUser.role === 'division_manager') {
        pendingAdminRedirect = false;
        switchTab('admin');
      } else if (currentUser.role === 'artist') {
        window.location.href = '/artist-hub';
      }
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    } finally {
      btn.disabled = false;
    }
  });

  function setLoginMode(mode) {
    const loginForm = document.getElementById('artistLoginForm');
    const forgotForm = document.getElementById('forgotPasswordForm');
    const resetForm = document.getElementById('resetPasswordForm');
    const alertEl = document.getElementById('loginAlert');
    alertEl.className = 'alert-box';
    loginForm.style.display = mode === 'login' ? '' : 'none';
    forgotForm.style.display = mode === 'forgot' ? '' : 'none';
    resetForm.style.display = mode === 'reset' ? '' : 'none';
  }
  document.getElementById('showForgotBtn').addEventListener('click', () => setLoginMode('forgot'));
  document.getElementById('backToLoginBtn').addEventListener('click', () => setLoginMode('login'));

  document.getElementById('forgotPasswordForm').addEventListener('submit', async e => {
    e.preventDefault();
    const alertEl = document.getElementById('loginAlert');
    const email = document.getElementById('forgotEmail').value.trim();
    if (!email) return showAlert(alertEl, 'error', 'Please enter your email address.');
    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      await apiJson('/api/forgot-password', { email });
      showAlert(alertEl, 'success', 'If that email is registered, a password reset link has been sent.');
      e.target.reset();
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    } finally {
      btn.disabled = false;
    }
  });

  let pendingResetToken = new URLSearchParams(window.location.search).get('reset') || '';
  if (pendingResetToken) {
    setLoginMode('reset');
    openLoginModal();
  }

  document.getElementById('resetPasswordForm').addEventListener('submit', async e => {
    e.preventDefault();
    const alertEl = document.getElementById('loginAlert');
    const pw = document.getElementById('resetNewPassword').value;
    const confirm = document.getElementById('resetConfirmPassword').value;
    if (pw.length < 6) return showAlert(alertEl, 'error', 'Password must be at least 6 characters.');
    if (pw !== confirm) return showAlert(alertEl, 'error', 'Passwords do not match.');
    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      await apiJson('/api/reset-password', { token: pendingResetToken, password: pw });
      pendingResetToken = '';
      window.history.replaceState({}, '', window.location.pathname);
      e.target.reset();
      setLoginMode('login');
      showAlert(alertEl, 'success', 'Password updated. You can now sign in.');
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    } finally {
      btn.disabled = false;
    }
  });

  // ------------------------------------------------------------------ DISTROKID / SYMPHONIC RELEASE PORTAL
  const RSUB_ORDER = ['new', 'mine', 'pw'];
  let activeReleaseSub = 'new';
  document.querySelectorAll('[data-rsub]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.rsub;
      if (target === activeReleaseSub) return;
      const dir = RSUB_ORDER.indexOf(target) >= RSUB_ORDER.indexOf(activeReleaseSub) ? 1 : -1;
      activeReleaseSub = target;
      document.querySelectorAll('[data-rsub]').forEach(b => b.classList.toggle('active', b === btn));
      const map = { new: 'subviewNewRelease', mine: 'subviewMyReleases', pw: 'subviewArtistPw' };
      Object.entries(map).forEach(([k, id]) => {
        const el = document.getElementById(id);
        el.classList.toggle('active', k === target);
        if (k === target) animateElementHorizontal(el, dir);
      });
      if (target === 'mine') loadMyReleases();
    });
  });

  // Conditional Fields in DistroKid/Symphonic Form
  const DSP_PRIMARY_GENRES = [
    'African',
    'Christmas Repertoire',
    'Classical',
    'Country',
    'Dance-orchestra',
    'Gospel',
    'Jazz',
    'Khaleeji',
    'Kids and Youth Program (Children)',
    'Pop',
    'Rock',
    'Singer / Songwriter',
    'Soundtracks',
    'Spoken Word',
    'Urban Music',
    'Worldmusic',
    'African > African Dancehall',
    'African > African Reggae',
    'African > Afrikaans',
    'African > Afro House',
    'African > Afro Soul',
    'African > Afro-Beat',
    'African > Afro-folk',
    'African > Afro-fusion',
    'African > Afro-Pop',
    'African > Afrobeats',
    'African > Gqom',
    'Christmas Repertoire > Christmas Classic',
    'Christmas Repertoire > Christmas Pop',
    'Christmas Repertoire > Christmas Songs',
    'Classical > Classical - New / Contemporary Music',
    'Classical > Classical - New / Contemporary Music > 12-tone compositions',
    'Classical > Classical - New / Contemporary Music > Electronic Music / Computer Music',
    'Classical > Classical - New / Contemporary Music > Minimal Music',
    'Classical > Classical - New / Contemporary Music > Modern Music (other styles)',
    'Classical > Classical - New / Contemporary Music > Neo Classical',
    'Classical > Classical - New / Contemporary Music > Neo-Romanticism',
    'Classical > Classical - New / Contemporary Music > New Simplicity',
    'Classical > Classical - New / Contemporary Music > Popular Modern',
    'Classical > Classical - New / Contemporary Music > Postmodern Music / polystylism',
    'Classical > Classical - Vocal',
    'Classical > Classical - Vocal > Choir (choir music)',
    'Classical > Classical - Vocal > Sacred music',
    'Classical > Classical - Vocal > Secular Music',
    'Classical > Classical - Vocal > Singer (Singer Portraits)',
    'Classical > Classical - Vocal > Song (Art Song)',
    'Classical > Classical Crossover / Popular Classical',
    'Classical > Classical Music Instrumental',
    'Classical > Classical Music Instrumental > Ballet',
    'Classical > Classical Music Instrumental > Concert / solo instrument with orchestra',
    'Classical > Classical Music Instrumental > Music for Chamber Ensemble',
    'Classical > Classical Music Instrumental > Solo Instrument (Instr. without Orchestra or accompaniment)',
    'Country > Alternative Country',
    'Country > Americana',
    'Country > Bluegrass',
    'Country > Cajun/Zydeco',
    'Country > Contemporary Bluegrass',
    'Country > Country Pop',
    'Country > Country Rock',
    'Country > Honkytonk',
    'Country > Mainstream',
    'Country > Outlaw Country',
    'Country > Square- / Line Dance',
    'Country > TexMex',
    'Country > Thai Country',
    'Country > Traditional Bluegrass',
    'Country > Urban Cowboy',
    'Country > Western Swing',
    'Dance & Electronic > 140 / Deep Dubstep / Grime',
    'Dance & Electronic > Afro House',
    'Dance & Electronic > Amapiano',
    'Dance & Electronic > Bass House',
    'Dance & Electronic > Big Beat',
    'Dance & Electronic > Breakbeat',
    'Dance & Electronic > Dance / Pop',
    'Dance & Electronic > DJ Tool',
    'Dance & Electronic > Drum & Bass',
    'Dance & Electronic > Drum & Bass > Deep',
    'Dance & Electronic > Drum & Bass > Halftime',
    'Dance & Electronic > Drum & Bass > Jump Up',
    'Dance & Electronic > Drum & Bass > Jungle',
    'Dance & Electronic > Drum & Bass > Liquid',
    'Dance & Electronic > Dubstep',
    'Dance & Electronic > Dubstep > Melodic Dubstep',
    'Dance & Electronic > Dubstep > Midtempo',
    'Dance & Electronic > EDM',
    'Dance & Electronic > Electro/Ambient',
    'Dance & Electronic > Electro/Ambient > Ambient',
    'Dance & Electronic > Electro/Ambient > Chillout',
    'Dance & Electronic > Electro/Ambient > Downbeat',
    'Dance & Electronic > Electro/Ambient > Electro',
    'Dance & Electronic > Electro/Ambient > Electronica',
    'Dance & Electronic > Electronic',
    'Dance & Electronic > Hard Dance / Hardcore',
    'Dance & Electronic > Hard Dance / Hardcore > Frenchcore',
    'Dance & Electronic > Hard Dance / Hardcore > Hard House',
    'Dance & Electronic > Hard Dance / Hardcore > Hardstyle',
    'Dance & Electronic > Hard Dance / Hardcore > Neo Rave',
    'Dance & Electronic > Hard Dance / Hardcore > Terror',
    'Dance & Electronic > Hard Dance / Hardcore > UK / Happy Hardcore',
    'Dance & Electronic > Hard Dance / Hardcore > Uptempo',
    'Dance & Electronic > Hard Techno',
    'Dance & Electronic > House',
    'Dance & Electronic > House > Acid House',
    'Dance & Electronic > House > Funky House',
    'Dance & Electronic > House > Garage House',
    'Dance & Electronic > Indie Dance',
    'Dance & Electronic > Jackin House',
    'Dance & Electronic > Leftfield',
    'Dance & Electronic > Mainstage',
    'Dance & Electronic > Mainstage > Future House',
    'Dance & Electronic > Mainstage > Future Rave',
    'Dance & Electronic > Mainstage > Speed House',
    'Dance & Electronic > Melodic House & Techno',
    'Dance & Electronic > Melodic House & Techno > Melodic House',
    'Dance & Electronic > Melodic House & Techno > Melodic Techno',
    'Dance & Electronic > Minimal / Deep Tech',
    'Dance & Electronic > Minimal / Deep Tech > Bounce',
    'Dance & Electronic > Minimal / Deep Tech > Deep Tech',
    'Dance & Electronic > Nu Disco / Disco',
    'Dance & Electronic > Nu Disco / Disco > Funk / Soul',
    'Dance & Electronic > Nu Disco / Disco > Italo',
    'Dance & Electronic > Organic House / Downtempo',
    'Dance & Electronic > Progressive House',
    'Dance & Electronic > Psy-Trance',
    'Dance & Electronic > Psy-Trance > Progressive Psy',
    'Dance & Electronic > Psy-Trance > Psychedelic',
    'Dance & Electronic > Psy-Trance > Psycore & Hi-Tech',
    'Dance & Electronic > Tech House',
    'Dance & Electronic > Tech House > Latin Tech',
    'Dance & Electronic > Techno (Peak Time / Driving)',
    'Dance & Electronic > Techno (Peak Time / Driving) > Driving',
    'Dance & Electronic > Techno (Peak Time / Driving) > Peak Time',
    'Dance & Electronic > Techno (Raw / Deep / Hypnotic)',
    'Dance & Electronic > Techno (Raw / Deep / Hypnotic) > Broken',
    'Dance & Electronic > Techno (Raw / Deep / Hypnotic) > Deep / Hypnotic',
    'Dance & Electronic > Techno (Raw / Deep / Hypnotic) > Dub',
    'Dance & Electronic > Techno (Raw / Deep / Hypnotic) > EBM',
    'Dance & Electronic > Techno (Raw / Deep / Hypnotic) > Raw',
    'Dance & Electronic > Techno (Raw / Deep / Hypnotic) > Acid',
    'Dance & Electronic > Techno (Raw / Deep / Hypnotic) > Gabba',
    'Dance & Electronic > Techno (Raw / Deep / Hypnotic) > Progressive Electro House',
    'Dance & Electronic > Trance (Main Floor)',
    'Dance & Electronic > Trance (Main Floor) > Hard Trance',
    'Dance & Electronic > Trance (Main Floor) > Progressive Trance',
    'Dance & Electronic > Trance (Main Floor) > Tech Trance',
    'Dance & Electronic > Trance (Main Floor) > Uplifting Trance',
    'Dance & Electronic > Trance (Raw / Deep / Hypnotic) > Hypnotic Trance',
    'Dance & Electronic > Trance (Raw / Deep / Hypnotic) > Raw Trance',
    'Dance & Electronic > Trap / Future Bass',
    'Dance & Electronic > Trap / Future Bass > Baile Funk',
    'Dance & Electronic > Trap / Future Bass > Future Bass',
    'Dance & Electronic > Trap / Future Bass > Trap',
    'Dance & Electronic > Trap / Future Bass > Wave',
    'Dance & Electronic > UK Garage / Bassline',
    'Dance & Electronic > UK Garage / Bassline > Bassline',
    'Dance & Electronic > UK Garage / Bassline > 2 Step',
    'Dance & Electronic > UK Garage / Bassline > UK Garage',
    'Dance-orchestra > Historical',
    'Dance-orchestra > Latin American',
    'Dance-orchestra > Modern dance',
    'Dance-orchestra > Party',
    'Dance-orchestra > Standard',
    'Gospel > Progressive Southern gospel',
    'Gospel > Southern Gospel',
    'Gospel > Urban contemporary gospel',
    'Jazz > Mainstream Jazz',
    'Jazz > Mainstream Jazz > Vocal',
    'Jazz > Modern',
    'Jazz > Modern > Acid Jazz / Dancefloor Jazz',
    'Jazz > Modern > Avantgarde / Free',
    'Jazz > Modern > Bebop',
    'Jazz > Modern > Bossa Nova',
    'Jazz > Modern > Cool',
    'Jazz > Traditional / Swing',
    'Khaleeji > Khaleeji Hip-Hop',
    'Khaleeji > Khaleeji Jalsat',
    'Khaleeji > Khaleeji Shailat',
    'Khaleeji > Khaleeji Tarab',
    'Kids and Youth Program (Children) > Music',
    'Kids and Youth Program (Children) > Spoken Word',
    'Kids and Youth Program (Children) > Spoken Word > Childrens audio plays',
    'Kids and Youth Program (Children) > Spoken Word > Childrens Special Interest',
    'Kids and Youth Program (Children) > Spoken Word > Childrens Stories (Readings / Audiobook)',
    'Kids and Youth Program (Children) > Spoken Word > Fairytales',
    'Pop > Entertainer',
    'Pop > Entertainer > American',
    'Pop > Entertainer > English',
    'Pop > Entertainer > France / Chanson',
    'Pop > Karaoke',
    'Pop > Pop instrumental',
    'Pop > Pop instrumental > New Age',
    'Pop > Pop instrumental > Orchester/Combos',
    'Pop > Pop instrumental > Soloists',
    'Pop > Pop instrumental > Synthi instrumental',
    'Pop > Pop international',
    'Pop > Pop international > Art Pop',
    'Pop > Pop international > Austro Pop',
    'Pop > Pop international > Brit Pop',
    'Pop > Pop international > Chamber Pop',
    'Pop > Pop international > Dansk Top (Pop)',
    'Pop > Pop international > Easy Listening',
    'Pop > Pop international > Euro Pop',
    'Pop > Pop international > French Pop',
    'Pop > Pop international > Party',
    'Pop > Pop international > Synthi Pop',
    'Rock > Alternative',
    'Rock > Alternative > Dark Wave',
    'Rock > Alternative > Funpunk',
    'Rock > Alternative > Garage',
    'Rock > Alternative > Grunge',
    'Rock > Alternative > Independent',
    'Rock > Alternative > Industrial',
    'Rock > Alternative > Internat. Punk',
    'Rock > Metal',
    'Rock > Metal > Gothic',
    'Rock > Metal > Gothic Metal',
    'Rock > Metal > Grind Core',
    'Rock > Metal > Hard Rock',
    'Rock > Metal > Hardcore',
    'Rock > Metal > Heavy Metal',
    'Rock > Metal > New Metal',
    'Rock > Metal > Power Metal',
    'Rock > Metal > Thrash Metal',
    'Rock > Rock n Roll',
    'Soundtracks > Foreign Cinema',
    'Soundtracks > Instrumental',
    'Soundtracks > Musical',
    'Soundtracks > Original Score',
    'Soundtracks > Sound Effects',
    'Soundtracks > Soundtrack',
    'Soundtracks > TV Soundtrack',
    'Soundtracks > Video Game',
    'Spoken Word > Audio Book',
    'Spoken Word > Comedy / Humor',
    'Spoken Word > Miscellaneous',
    'Spoken Word > Production / Theater',
    'Spoken Word > Radio drama (no Children!)',
    'Spoken Word > Readings',
    'Spoken Word > Sound Effects',
    'Spoken Word > Special Interest',
    'Urban Music > Blues',
    'Urban Music > Blues > Chicago Blues',
    'Urban Music > Blues > Classics Blues',
    'Urban Music > Blues > Delta / Country Blues',
    'Urban Music > Funk',
    'Urban Music > HipHop / Rap',
    'Urban Music > HipHop / Rap > Credible / Hardcore',
    'Urban Music > HipHop / Rap > G-Funk',
    'Urban Music > HipHop / Rap > Mainstream',
    'Urban Music > HipHop / Rap > Turntablism',
    'Urban Music > HipHop / Rap > Underground',
    'Urban Music > Reggae',
    'Urban Music > Reggae > Dancehall',
    'Urban Music > Reggae > Dub/Raggamuffin',
    'Urban Music > Reggae > Mainstream',
    'Urban Music > Reggae > Roots',
    'Urban Music > Reggae > Ska',
    'Urban Music > Rhythm and Blues',
    'Urban Music > Rhythm and Blues > Contemporary R&B',
    'Urban Music > Rhythm and Blues > Traditional R&B',
    'Urban Music > Soul',
    'Urban Music > Soul > Contemporary',
    'Urban Music > Soul > Motown',
    'Urban Music > Soul > PhillySound',
    'Urban Music > Spiritual / Gospel',
    'Urban Music > Swingbeat',
    'Worldmusic > Folk/Folklore',
    'Worldmusic > Folk/Folklore > Eastern Europe',
    'Worldmusic > Folk/Folklore > North America',
    'Worldmusic > Folk/Folklore > Scandinavia',
    'Worldmusic > Folk/Folklore > Scotland',
    'Worldmusic > Folk/Folklore > Spain / Portugal',
    'Worldmusic > Folk/Folklore > Spain / Portugal > Fado',
    'Worldmusic > Folk/Folklore > Spain / Portugal > Flamenco / Sevillanas',
    'Worldmusic > Folk/Folklore > Yiddish / Klezmer',
    'Worldmusic > Latin America',
    'Worldmusic > Latin America > Andean',
    'Worldmusic > Latin America > Calypso',
    'Worldmusic > Latin America > Samba',
    'Worldmusic > Latin America > Steelband',
    'Worldmusic > Latin America > Tango',
    'Worldmusic > Worldmusic',
    'Worldmusic > Worldmusic > Arabia',
    'Worldmusic > Worldmusic > Asia',
    'Worldmusic > Worldmusic > Australia',
    'Worldmusic > Worldmusic > NewAge / Meditation',
    'Worldmusic > Worldmusic > NewAge / Nature',
    'Worldmusic > Worldmusic > South Pacific',
    'Worldmusic > Worldmusic > Worldbeat',
  ];

  function makeSearchableSelect(selectEl, items, placeholderText, forceSearchable = true) {
    if (!selectEl || selectEl.dataset.comboAttached) return;
    selectEl.dataset.comboAttached = '1';
    const opts = Array.isArray(items) && items.length
      ? items.map(it => typeof it === 'string' ? { value: it, label: it } : it)
      : Array.from(selectEl.options).map(o => ({ value: o.value, label: o.textContent.trim() }));
    const searchable = forceSearchable && opts.length > 8;
    selectEl.style.display = 'none';

    const wrap = document.createElement('div');
    wrap.className = 'ttvr-combo';

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'input ttvr-combo-input';
    inp.placeholder = placeholderText || 'Select...';
    inp.autocomplete = 'off';
    if (!searchable) {
      inp.readOnly = true;
      inp.style.cursor = 'pointer';
    }
    const curOpt = opts.find(o => o.value === selectEl.value) || opts[0];
    inp.value = curOpt ? curOpt.label : '';

    const menu = document.createElement('div');
    menu.className = 'ttvr-combo-menu';

    wrap.appendChild(inp);
    wrap.appendChild(menu);
    selectEl.parentNode.insertBefore(wrap, selectEl.nextSibling);

    function renderMenu(filterText) {
      const q = searchable ? String(filterText || '').trim().toLowerCase() : '';
      const filtered = q ? opts.filter(it => it.label.toLowerCase().includes(q)) : opts;
      menu.innerHTML = filtered.length
        ? filtered.slice(0, 140).map(it => `<button type="button" class="ttvr-combo-opt ${it.value === selectEl.value ? 'active' : ''}" data-val="${esc(it.value)}" data-lbl="${esc(it.label)}">${esc(it.label)}</button>`).join('')
        : '<div class="ttvr-combo-empty">No matching results</div>';
    }

    function syncComboState() {
      const match = opts.find(o => o.value === selectEl.value) || opts[0];
      if (match) inp.value = match.label;
      inp.disabled = Boolean(selectEl.disabled);
      inp.style.opacity = selectEl.disabled ? '0.6' : '';
      inp.style.cursor = selectEl.disabled ? 'not-allowed' : (searchable ? 'text' : 'pointer');
      if (selectEl.disabled) menu.classList.remove('open');
    }
    selectEl._syncCombo = syncComboState;
    syncComboState();

    selectEl.addEventListener('change', syncComboState);

    inp.addEventListener('focus', () => {
      if (selectEl.disabled) return;
      if (searchable) inp.select();
      renderMenu('');
      menu.classList.add('open');
    });
    if (!searchable) {
      inp.addEventListener('click', () => {
        if (selectEl.disabled) return;
        if (!menu.classList.contains('open')) {
          renderMenu('');
          menu.classList.add('open');
        }
      });
    } else {
      inp.addEventListener('input', () => {
        if (selectEl.disabled) return;
        renderMenu(inp.value);
        menu.classList.add('open');
      });
    }
    menu.addEventListener('mousedown', e => {
      const opt = e.target.closest('.ttvr-combo-opt');
      if (!opt) return;
      e.preventDefault();
      selectEl.value = opt.dataset.val;
      inp.value = opt.dataset.lbl;
      menu.classList.remove('open');
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
    });
    inp.addEventListener('blur', () => {
      setTimeout(() => {
        menu.classList.remove('open');
        if (searchable) {
          const exact = opts.find(it => it.label.toLowerCase() === inp.value.trim().toLowerCase());
          if (exact) {
            selectEl.value = exact.value;
            inp.value = exact.label;
          } else {
            const cur = opts.find(o => o.value === selectEl.value);
            inp.value = cur ? cur.label : '';
          }
        }
      }, 130);
    });
  }

  function enhanceFormSelects(rootEl = document) {
    rootEl.querySelectorAll('.form-card select.select').forEach(sel => {
      makeSearchableSelect(sel, null, 'Select...', false);
    });
  }

  const primaryGenreSelect = document.querySelector('#releaseForm select[name="genre"]');
  if (primaryGenreSelect) {
    primaryGenreSelect.innerHTML = DSP_PRIMARY_GENRES.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join('');
    primaryGenreSelect.value = 'Urban Music > HipHop / Rap > Underground';
    makeSearchableSelect(primaryGenreSelect, DSP_PRIMARY_GENRES, 'Search genre (e.g. Trap, R&B, House)...');
  }

  const DSP_AUDIO_LANGUAGES = [
    'Afrikaans', 'Albanian', 'Arabic', 'Armenian', 'Belarusian', 'Bengali',
    'Bosnian', 'Bulgarian', 'Cantonese', 'Catalan', 'Créole', 'Croatian',
    'Czech', 'Danish', 'Dutch', 'English', 'Estonian', 'Faroese', 'Finnish',
    'French', 'German', 'Greek', 'Haitian', 'Hebrew', 'Hindi', 'Hungarian',
    'Icelandic', 'Indonesian', 'Irish', 'Italian', 'Japanese', 'Kazakh',
    'Korean', 'Lao', 'Latin', 'Latvian', 'Lithuanian', 'Macedonian',
    'Malagasy', 'Malay', 'Mandarin Chinese (Simplified)',
    'Mandarin Chinese (Traditional)', 'Maori', 'Modern Greek (1453-)',
    'Norwegian', 'Persian', 'Polish', 'Portuguese', 'Punjabi', 'Romanian',
    'Russian', 'Sanskrit', 'Serbian', 'Slovak', 'Slovenian', 'Spanish',
    'Swahili', 'Swedish', 'Tagalog', 'Tajik', 'Tamil', 'Telugu', 'Thai',
    'Turkish', 'Ukrainian', 'Urdu', 'Uzbek', 'Vietnamese', 'Zulu',
    'Instrumental',
  ];

  const metaLangSelect = document.querySelector('#releaseForm select[name="language"]');
  if (metaLangSelect) {
    metaLangSelect.innerHTML = DSP_AUDIO_LANGUAGES.map(l => `<option value="${esc(l)}">${esc(l)}</option>`).join('');
    metaLangSelect.value = 'English';
    makeSearchableSelect(metaLangSelect, DSP_AUDIO_LANGUAGES, 'Search language (e.g. English, Indonesian)...');
  }
  const trackLangDatalist = document.getElementById('trackLanguagesList');
  if (trackLangDatalist) {
    trackLangDatalist.innerHTML = DSP_AUDIO_LANGUAGES.map(l => `<option value="${esc(l)}"></option>`).join('');
  }
  enhanceFormSelects(document);
  const tracksContainerEl = document.getElementById('tracksContainer');
  if (tracksContainerEl && 'MutationObserver' in window) {
    new MutationObserver(() => enhanceFormSelects(tracksContainerEl)).observe(tracksContainerEl, { childList: true });
  }

  function localDateOffsetStr(days = 0) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  const relDateInput = document.querySelector('#releaseForm input[name="releaseDate"]');
  if (relDateInput) {
    relDateInput.min = localDateOffsetStr(3);
    relDateInput.addEventListener('click', () => { try { relDateInput.showPicker && relDateInput.showPicker(); } catch {} });
  }
  const origRelDateInput = document.getElementById('origReleaseDateInput');
  if (origRelDateInput) {
    origRelDateInput.removeAttribute('min');
    origRelDateInput.addEventListener('click', () => { try { if (!origRelDateInput.disabled && origRelDateInput.showPicker) origRelDateInput.showPicker(); } catch {} });
  }

  document.getElementById('prevReleasedSelect').addEventListener('change', e => {
    const yes = e.target.value === 'yes';
    document.getElementById('origReleaseDateInput').disabled = !yes;
    document.getElementById('origReleaseDateWrap').style.opacity = yes ? '1' : '0.5';
  });
  document.getElementById('preOrderSelect').addEventListener('change', e => {
    const yes = e.target.value === 'yes';
    document.getElementById('preOrderDateInput').disabled = !yes;
    document.getElementById('preOrderDateWrap').style.opacity = yes ? '1' : '0.5';
  });
  document.getElementById('territoriesSelect').addEventListener('change', e => {
    document.getElementById('territoryNotesWrap').style.display = e.target.value === 'Custom' ? 'flex' : 'none';
  });
  const toggleAllStoresBtn = document.getElementById('toggleAllStoresBtn');
  function syncToggleAllStoresLabel() {
    const boxes = Array.from(document.querySelectorAll('#dspStoresGrid input[type="checkbox"]'));
    if (!toggleAllStoresBtn || !boxes.length) return;
    toggleAllStoresBtn.textContent = boxes.every(b => b.checked) ? 'UNCHECK ALL' : 'SELECT ALL';
  }
  toggleAllStoresBtn.addEventListener('click', () => {
    const boxes = Array.from(document.querySelectorAll('#dspStoresGrid input[type="checkbox"]'));
    const allChecked = boxes.every(b => b.checked);
    boxes.forEach(b => { b.checked = !allChecked; });
    syncToggleAllStoresLabel();
  });
  document.getElementById('dspStoresGrid').addEventListener('change', syncToggleAllStoresLabel);
  syncToggleAllStoresLabel();

  // Artist Password Update
  document.getElementById('artistPwForm').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const msg = document.getElementById('pwMsg');
    msg.textContent = 'Menyimpan...';
    try {
      await apiJson('/api/account/password', { current: form.current.value, next: form.next.value });
      form.reset();
      msg.textContent = '✓ Password akun berhasil diperbarui.';
    } catch (err) {
      msg.textContent = '✕ ' + err.message;
    }
  });

  // Open native calendar picker whenever any date input is clicked
  document.addEventListener('click', e => {
    const dt = e.target.closest('input[type="date"]');
    if (dt && !dt.disabled && typeof dt.showPicker === 'function') {
      try { dt.showPicker(); } catch {}
    }
  });

  // Cover Art Design Request toggle
  const coverReqCheck = document.getElementById('coverDesignRequestCheck');
  if (coverReqCheck) {
    coverReqCheck.addEventListener('change', () => {
      document.getElementById('coverDesignNotesWrap').style.display = coverReqCheck.checked ? 'flex' : 'none';
    });
  }

  // Primary Artist (Max 3, 4+ -> Various Artists) & Dynamic Per-Artist Spotify/Apple Profiles
  function renderArtistProfileInputs() {
    const box = document.getElementById('artistProfilesContainer');
    if (!box) return;
    const rawPrim = (document.getElementById('relPrimaryArtist').value || '').split(',').map(s => s.trim()).filter(Boolean);
    const rawFeat = (document.getElementById('relFeaturingArtist').value || '').split(',').map(s => s.trim()).filter(Boolean);
    const hint = document.getElementById('primaryArtistHint');
    if (rawPrim.length >= 4) {
      document.getElementById('relPrimaryArtist').value = 'Various Artists';
      if (hint) hint.textContent = '4+ primary artists detected -> automatically set to Various Artists.';
    } else if (hint) {
      hint.textContent = 'Up to 3 primary artists. Adding 4+ automatically sets Various Artists.';
    }
    const allArtists = [
      ...rawPrim.slice(0, 3).map(n => ({ name: n, role: 'Primary Artist' })),
      ...rawFeat.map(n => ({ name: n, role: 'Featuring Artist' })),
    ];
    if (!allArtists.length) allArtists.push({ name: 'Primary Artist', role: 'Primary Artist' });
    box.innerHTML = allArtists.map((a, idx) => `
      <div class="admin-card" data-aprofile-card="${idx}" style="padding:14px 16px;margin-bottom:0">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <div class="mono" style="color:var(--white);font-size:0.68rem">${esc(a.name)} (${esc(a.role)})</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn btn-outline btn-sm" data-aprofile-new="${idx}" style="padding:4px 10px;font-size:0.62rem">NEW ARTIST</button>
          </div>
        </div>
        <div id="aprofileSearchResults_${idx}" style="display:none;margin-bottom:10px"></div>
        <div class="field-grid" id="aprofileFields_${idx}">
          <div class="field" style="margin:0">
            <label style="display:flex;justify-content:space-between;align-items:center">
              <span>SPOTIFY PROFILE LINK</span>
              <a href="https://open.spotify.com/search/${encodeURIComponent(a.name)}/artists" target="_blank" rel="noreferrer" class="mono" style="font-size:0.58rem;color:var(--gray-300);text-decoration:underline">CARI DI SPOTIFY ↗</a>
            </label>
            <input type="url" class="input" data-aprofile-sp="${idx}" data-aname="${esc(a.name)}" placeholder="https://open.spotify.com/artist/..." />
          </div>
          <div class="field" style="margin:0">
            <label>APPLE MUSIC PROFILE LINK</label>
            <input type="url" class="input" data-aprofile-ap="${idx}" data-aname="${esc(a.name)}" placeholder="https://music.apple.com/artist/..." />
          </div>
        </div>
        <div class="mono" id="aprofileNewNote_${idx}" style="display:none;font-size:0.64rem;color:var(--white);padding:8px 10px;border:1px solid var(--line);border-radius:8px">
          ✓ NEW ARTIST: Profil Spotify &amp; Apple Music baru akan dibuat otomatis saat rilis.
        </div>
      </div>
    `).join('');
  }
  const relPrimInp = document.getElementById('relPrimaryArtist');
  const relFeatInp = document.getElementById('relFeaturingArtist');
  if (relPrimInp) relPrimInp.addEventListener('blur', renderArtistProfileInputs);
  if (relFeatInp) relFeatInp.addEventListener('blur', renderArtistProfileInputs);
  renderArtistProfileInputs();

  const artistProfilesBox = document.getElementById('artistProfilesContainer');
  const artSearchModal = document.getElementById('artistSearchModal');
  const artSearchInput = document.getElementById('artistSearchQueryInput');
  const artSearchResults = document.getElementById('artistSearchModalResults');
  let activeSearchArtistIdx = null;

  function renderArtistSearchCard(item, platform) {
    const isSp = platform === 'spotify';
    const badge = isSp ? 'SPOTIFY' : 'APPLE MUSIC';
    const fallbackSvg = isSp
      ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`
      : `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.62.71-1.16 1.86-1.01 2.96 1.08.08 2.17-.52 2.83-1.33z"/></svg>`;
    const avatar = item.image
      ? `<img src="${esc(item.image)}" alt="${esc(item.name)}" style="width:48px;height:48px;object-fit:cover;border-radius:50%;border:1px solid rgba(255,255,255,0.22)" />`
      : `<div style="width:48px;height:48px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.16);color:#fff">${fallbackSvg}</div>`;
    return `
      <div style="display:grid;grid-template-columns:48px 1fr auto;gap:12px;align-items:center;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1)">
        ${avatar}
        <div style="min-width:0">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong style="font-size:0.92rem;color:var(--white)">${esc(item.name)}</strong>
            <span class="mono" style="font-size:0.56rem;padding:2px 8px;border:1px solid rgba(255,255,255,0.22);border-radius:99px;color:var(--gray-300)">${badge}</span>
          </div>
          <div class="mono" style="font-size:0.62rem;color:var(--gray-400);margin-top:2px">${esc(item.genre || 'Artist')}${item.sub ? ' • ' + esc(item.sub) : ''}</div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-modal-pick-platform="${platform}" data-modal-pick-url="${esc(item.url)}" style="padding:6px 14px;font-size:0.64rem">PILIH</button>
      </div>
    `;
  }

  async function runArtistModalSearch(q) {
    if (!artSearchResults) return;
    const query = String(q || '').trim();
    if (!query) return;
    artSearchResults.innerHTML = '<div class="mono" style="color:var(--gray-400);font-size:0.72rem;padding:12px">Mencari daftar profil artist...</div>';
    try {
      const d = await apiJson(`/api/search-artist?q=${encodeURIComponent(query)}`);
      const sp = d.spotify || [];
      const ap = d.apple || [];
      const blocks = [];
      if (sp.length) {
        blocks.push(`<div class="mono" style="font-size:0.64rem;color:var(--gray-300);margin-top:4px">SPOTIFY PROFILES (${sp.length})</div>`);
        blocks.push(...sp.map(x => renderArtistSearchCard(x, 'spotify')));
      } else {
        const note = d.spotifyNote ? ` (${esc(d.spotifyNote)})` : '';
        blocks.push(`<div class="admin-card mono" style="font-size:0.68rem;color:var(--gray-400);display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px"><span>Spotify tidak ditemukan${note}</span><a href="https://open.spotify.com/search/${encodeURIComponent(query)}/artists" target="_blank" rel="noreferrer" class="btn btn-outline btn-sm" style="padding:5px 10px;font-size:0.62rem">CARI DI SPOTIFY ↗</a></div>`);
      }
      if (ap.length) {
        blocks.push(`<div class="mono" style="font-size:0.64rem;color:var(--gray-300);margin-top:8px">APPLE MUSIC PROFILES (${ap.length})</div>`);
        blocks.push(...ap.map(x => renderArtistSearchCard(x, 'apple')));
      } else {
        blocks.push(`<div class="mono" style="font-size:0.68rem;color:var(--gray-400);padding:8px">Tidak ada hasil Apple Music untuk "${esc(query)}".</div>`);
      }
      artSearchResults.innerHTML = blocks.join('');
    } catch {
      artSearchResults.innerHTML = '<div class="mono" style="color:#ef4444;font-size:0.72rem">Gagal mencari profil artist.</div>';
    }
  }

  if (artSearchModal) {
    document.getElementById('artistSearchCloseBtn').addEventListener('click', () => artSearchModal.classList.remove('open'));
    artSearchModal.addEventListener('click', e => { if (e.target === artSearchModal) artSearchModal.classList.remove('open'); });
    document.getElementById('artistSearchModalForm').addEventListener('submit', e => {
      e.preventDefault();
      runArtistModalSearch(artSearchInput.value);
    });
    artSearchResults.addEventListener('click', e => {
      const pick = e.target.closest('[data-modal-pick-url]');
      if (!pick || activeSearchArtistIdx === null) return;
      const plat = pick.dataset.modalPickPlatform;
      const url = pick.dataset.modalPickUrl;
      const sel = plat === 'spotify'
        ? `[data-aprofile-sp="${activeSearchArtistIdx}"]`
        : `[data-aprofile-ap="${activeSearchArtistIdx}"]`;
      const inp = artistProfilesBox && artistProfilesBox.querySelector(sel);
      if (inp) inp.value = url;
      pick.textContent = '✓ DIPILIH';
    });
  }

  if (artistProfilesBox) {
    artistProfilesBox.addEventListener('click', e => {
      const newBtn = e.target.closest('[data-aprofile-new]');
      if (newBtn) {
        const idx = newBtn.dataset.aprofileNew;
        const card = artistProfilesBox.querySelector(`[data-aprofile-card="${idx}"]`);
        const fieldsWrap = document.getElementById(`aprofileFields_${idx}`);
        const note = document.getElementById(`aprofileNewNote_${idx}`);
        const spInp = artistProfilesBox.querySelector(`[data-aprofile-sp="${idx}"]`);
        const apInp = artistProfilesBox.querySelector(`[data-aprofile-ap="${idx}"]`);
        const isNew = card.dataset.isNew === '1';
        if (isNew) {
          card.dataset.isNew = '0';
          fieldsWrap.style.display = '';
          note.style.display = 'none';
          if (spInp) spInp.disabled = false;
          if (apInp) apInp.disabled = false;
          newBtn.textContent = 'NEW ARTIST';
        } else {
          card.dataset.isNew = '1';
          fieldsWrap.style.display = 'none';
          note.style.display = 'block';
          if (spInp) { spInp.value = ''; spInp.disabled = true; }
          if (apInp) { apInp.value = ''; apInp.disabled = true; }
          newBtn.textContent = '✓ NEW ARTIST';
        }
        return;
      }

      const srchBtn = e.target.closest('[data-aprofile-search]');
      if (srchBtn && artSearchModal) {
        activeSearchArtistIdx = srchBtn.dataset.aprofileSearch;
        const q = (srchBtn.dataset.q || '').trim();
        artSearchInput.value = q === 'Primary Artist' ? '' : q;
        artSearchModal.classList.add('open');
        if (artSearchInput.value.trim()) runArtistModalSearch(artSearchInput.value);
        else artSearchResults.innerHTML = '<div class="mono" style="color:var(--gray-400);font-size:0.72rem">Ketik nama artist lalu klik SEARCH.</div>';
      }
    });
  }
  // Cover Artwork Preview & 1:1 Validation
  document.getElementById('releaseCoverInput').addEventListener('change', e => {
    const file = e.target.files[0];
    const box = document.getElementById('coverPreviewBox');
    const info = document.getElementById('coverMetaInfo');
    const dimInput = document.getElementById('coverDimensionsInput');
    if (!file) {
      box.innerHTML = '<span>PREVIEW<br/>1:1 ARTWORK</span>';
      info.textContent = '';
      dimInput.value = '';
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const ratioOk = Math.abs(img.width - img.height) <= 24;
      const hiRes = img.width >= 1400 && img.height >= 1400;
      dimInput.value = `${img.width}x${img.height}`;
      info.textContent = `${file.name} • ${img.width}×${img.height}px (${fmtBytes(file.size)}) ${ratioOk ? '✓ RASIO 1:1 OK' : '⚠ WAJIB PERSEGI 1:1'} ${hiRes ? '• RESOLUSI DSP OK' : '• DISARANKAN 3000×3000 PX'}`;
    };
    img.src = url;
    box.innerHTML = `<img src="${url}" alt="Artwork Preview" />`;
  });

  // Dynamic Multi-Track Builder (DistroKid / Symphonic Track Metadata)
  const tracksContainer = document.getElementById('tracksContainer');
  function reindexTracks() {
    const items = Array.from(tracksContainer.querySelectorAll('.track-item'));
    document.getElementById('trackCountInput').value = String(items.length);
    items.forEach((item, idx) => {
      item.querySelector('.track-no-label').textContent = `TRACK #${String(idx + 1).padStart(2, '0')}`;
      item.querySelector('.remove-track-btn').style.display = items.length > 1 ? 'inline-flex' : 'none';
      item.querySelectorAll('[data-tfield]').forEach(inp => {
        inp.name = `track_${idx}_${inp.dataset.tfield}`;
      });
    });
  }

  function addTrackItem() {
    const div = document.createElement('div');
    div.className = 'track-item';
    div.innerHTML = `
      <div class="track-item-head">
        <span class="mono track-no-label" style="color:var(--white);font-weight:700">TRACK #01</span>
        <button type="button" class="btn btn-outline btn-sm remove-track-btn">REMOVE TRACK</button>
      </div>
      <input type="hidden" data-tfield="durationSec" value="0" />

      <div class="field-grid">
        <div class="field">
          <label>TRACK TITLE <span class="req">* REQUIRED</span></label>
          <input type="text" class="input" data-tfield="title" placeholder="Track title (without feat.)" required />
        </div>
        <div class="field">
          <label>TRACK VERSION / MIX (OPTIONAL)</label>
          <input type="text" class="input" data-tfield="version" placeholder="Original Mix / Radio Edit / Sped Up" />
        </div>
      </div>

      <div class="field-grid">
        <div class="field">
          <label>FEATURING ARTIST(S) (OPTIONAL)</label>
          <input type="text" class="input" data-tfield="featuring" placeholder="Separate with commas if multiple" />
        </div>
        <div class="field">
          <label>REMIXER (OPTIONAL)</label>
          <input type="text" class="input" data-tfield="remixer" placeholder="Leave blank if none" />
        </div>
      </div>

      <div class="field-grid">
        <div class="field">
          <label>EXPLICIT &amp; VOCALS</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <select class="select" data-tfield="explicit">
              <option value="no">Clean</option>
              <option value="yes">Explicit</option>
              <option value="clean_edit">Radio Edit</option>
            </select>
            <select class="select track-vocal-sel" data-tfield="isInstrumental">
              <option value="no">Contains Vocals</option>
              <option value="yes">Instrumental</option>
            </select>
          </div>
        </div>
        <div class="field track-lang-wrap">
          <label>TRACK LANGUAGE (TYPE OR SELECT) <span class="req">*</span></label>
          <input type="text" class="input" data-tfield="language" list="trackLanguagesList" placeholder="Type or select language (e.g. English, Indonesian, Japanese...)" />
        </div>
      </div>

      <div class="field-grid">
        <div class="field">
          <label>TIKTOK / REELS PREVIEW START (MM:SS)</label>
          <input type="text" class="input" data-tfield="previewStart" value="00:30" placeholder="e.g. 00:45" />
        </div>
        <div class="field">
          <label>ISRC CODE (LEAVE BLANK FOR AUTO-ISRC)</label>
          <input type="text" class="input" data-tfield="isrc" placeholder="Optional" />
        </div>
      </div>

      <div class="field-grid">
        <div class="field">
          <label>SONGWRITER / COMPOSER (FULL LEGAL NAME) <span class="req">* REQUIRED</span></label>
          <input type="text" class="input" data-tfield="composer" placeholder="Full legal name" required />
        </div>
        <div class="field">
          <label>LYRICIST (FULL LEGAL NAME) <span class="req">* REQUIRED</span></label>
          <input type="text" class="input" data-tfield="lyricist" placeholder="Full legal name" required />
        </div>
      </div>

      <div class="field-grid">
        <div class="field">
          <label>PRODUCER(S) (OPTIONAL)</label>
          <input type="text" class="input" data-tfield="producer" placeholder="Producer / beatmaker name" />
        </div>
        <div class="field">
          <label>MIXING &amp; MASTERING ENGINEER (OPTIONAL)</label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <input type="text" class="input" data-tfield="mixEngineer" placeholder="Mixing Eng. (Optional)" />
            <input type="text" class="input" data-tfield="masterEngineer" placeholder="Mastering Eng. (Optional)" />
          </div>
        </div>
      </div>

      <div class="field">
        <label>ADDITIONAL PERFORMERS / SESSION CREDITS (OPTIONAL)</label>
        <input type="text" class="input" data-tfield="contributors" placeholder="e.g. Guitar by Alfredo Antolin, Backing Vocals by D4NI5" />
      </div>

      <div class="field">
        <label>AUDIO MASTER FILE (WAV REQUIRED: 16-BIT MIN, UP TO 96-BIT, 44.1 kHz – 192 kHz) <span class="req">* REQUIRED</span></label>
        <input type="file" class="input track-audio-file" data-tfield="audio" accept=".wav,audio/wav" required />
        <audio class="admin-audio track-local-preview" controls preload="metadata" style="display:none"></audio>
      </div>

      <div class="field" style="margin-top:8px">
        <label>Lyrics (Optional)</label>
        <textarea class="textarea" data-tfield="lyrics" style="min-height:68px"></textarea>
      </div>
    `;

    const vocalSel = div.querySelector('.track-vocal-sel');
    const langWrap = div.querySelector('.track-lang-wrap');
    vocalSel.addEventListener('change', () => {
      langWrap.style.display = vocalSel.value === 'yes' ? 'none' : 'flex';
    });

    const fileInp = div.querySelector('.track-audio-file');
    const audPrev = div.querySelector('.track-local-preview');
    const durInp = div.querySelector('[data-tfield="durationSec"]');
    fileInp.addEventListener('change', async () => {
      const f = fileInp.files[0];
      if (!f) {
        audPrev.style.display = 'none';
        audPrev.removeAttribute('src');
        durInp.value = '0';
        return;
      }
      audPrev.src = URL.createObjectURL(f);
      audPrev.style.display = 'block';
      durInp.value = String(await measureAudioDuration(f));
    });

    div.querySelector('.remove-track-btn').addEventListener('click', () => {
      div.remove();
      reindexTracks();
    });
    tracksContainer.appendChild(div);
    reindexTracks();
    animateElementHorizontal(div, 1);
  }

  document.getElementById('addTrackBtn').addEventListener('click', addTrackItem);

  // Submit DistroKid/Symphonic Release Form
  document.getElementById('releaseForm').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const alertEl = document.getElementById('releaseAlert');
    alertEl.className = 'alert-box';

    if (!currentUser) {
      return showAlert(alertEl, 'error', 'Sesi login telah berakhir. Silakan login kembali.');
    }
    if (!document.getElementById('rightsConfirmedCheck').checked) {
      return showAlert(alertEl, 'error', 'Harap centang pernyataan kepemilikan lisensi master audio &amp; artwork terlebih dahulu.');
    }

    const stores = Array.from(document.querySelectorAll('#dspStoresGrid input:checked')).map(c => c.value);
    const monet = Array.from(document.querySelectorAll('#monetizationGrid input:checked')).map(c => c.value);
    document.getElementById('storesHiddenInput').value = stores.join(', ');
    document.getElementById('monetizationHiddenInput').value = monet.join(', ');

    const profiles = [];
    document.querySelectorAll('[data-aprofile-sp]').forEach(spInp => {
      const idx = spInp.dataset.aprofileSp;
      const card = document.querySelector(`[data-aprofile-card="${idx}"]`);
      const apInp = document.querySelector(`[data-aprofile-ap="${idx}"]`);
      const isNew = Boolean(card && card.dataset.isNew === '1');
      profiles.push({
        name: spInp.dataset.aname,
        isNew,
        spotify: isNew ? 'NEW_ARTIST' : spInp.value.trim(),
        appleMusic: isNew ? 'NEW_ARTIST' : (apInp ? apInp.value.trim() : ''),
      });
    });
    document.getElementById('artistProfilesJsonInput').value = JSON.stringify(profiles);

    const btn = document.getElementById('releaseSubmitBtn');
    const progWrap = document.getElementById('releaseProgressWrap');
    const progFill = document.getElementById('releaseProgressFill');
    const progPct = document.getElementById('releaseProgressPct');

    reindexTracks();
    const divSel = document.getElementById('relDivisionSelect');
    const divWasDisabled = divSel.disabled;
    divSel.disabled = false;
    btn.disabled = true;
    progWrap.classList.add('show');
    progFill.style.width = '0%';
    progPct.textContent = '0%';

    try {
      const fd = new FormData(form);
      divSel.disabled = divWasDisabled;
      const res = await uploadFormWithProgress('/api/release', fd, pct => {
        progFill.style.width = pct + '%';
        progPct.textContent = pct + '%';
      });
      form.reset();
      if (currentUser.role === 'artist') {
        document.getElementById('relPrimaryArtist').value = currentUser.name;
      }
      delete divSel.dataset.touched;
      applyDivisionLock();
      document.getElementById('coverPreviewBox').innerHTML = '<span>PREVIEW<br/>1:1 ARTWORK</span>';
      document.getElementById('coverMetaInfo').textContent = '';
      tracksContainer.innerHTML = '';
      addTrackItem();
      showAlert(
        alertEl,
        'success',
        `✓ RELEASE BERHASIL DISUBMIT! Kode Distribusi: <span class="mono">${esc(res.code)}</span>.<br/>Tim distribusi Two-Twenty Volt Records akan memverifikasi master audio, kredit, dan artwork Anda. Pantau statusnya pada menu <strong>My Releases &amp; Status</strong>.`
      );
      loadMyReleases();
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    } finally {
      btn.disabled = false;
      setTimeout(() => progWrap.classList.remove('show'), 900);
    }
  });

  async function loadMyReleases() {
    const box = document.getElementById('myReleasesList');
    if (!currentUser || !box) return;
    box.innerHTML = '<div class="mono" style="color:var(--gray-400)">MEMUAT RIWAYAT RILISAN...</div>';
    try {
      const d = await apiJson('/api/my-releases');
      const list = d.releases || [];
      if (!list.length) {
        box.innerHTML = `
          <div style="border:1px solid var(--line);background:var(--obsidian);padding:40px;text-align:center">
            <div class="mono" style="color:var(--gray-400);margin-bottom:10px">BELUM ADA RILISAN TERDAFTAR</div>
            <p style="color:var(--gray-300);font-size:0.9rem">Anda belum mengirimkan Form Rilisan. Klik <strong>+ SUBMIT NEW RELEASE</strong> untuk mendistribusikan karya baru.</p>
          </div>
        `;
        return;
      }
      box.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:14px">
          ${list.map(item => `
            <div style="border:1px solid var(--line-strong);background:var(--obsidian);padding:20px;display:grid;grid-template-columns:84px 1fr auto;gap:20px;align-items:center">
              ${item.cover ? `<img src="${esc(mediaFileUrl(item.cover, 'img'))}" alt="${esc(item.releaseTitle)}" style="width:84px;height:84px;object-fit:cover;border:1px solid var(--line)" />` : `<div class="mono" style="width:84px;height:84px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:0.58rem;color:var(--gray-400);border:1px solid var(--line)">DESIGN<br/>REQUEST</div>`}
              <div>
                <div class="mono" style="color:var(--gray-400);font-size:0.66rem">${esc(item.code)} • ${esc(item.division || 'Two-Twenty Volt Records')} • ${esc(item.releaseType)} (${item.tracks} TRACK) • RILIS: ${esc(item.releaseDate)}</div>
                <div style="font-family:var(--font-display);font-size:2rem;line-height:1;margin:4px 0">${esc(item.primaryArtist)} : ${esc(item.releaseTitle)}${item.releaseVersion ? ' (' + esc(item.releaseVersion) + ')' : ''}</div>
                ${item.adminNote ? `<div style="margin-top:8px;padding:8px 12px;border-left:2px solid var(--white);background:var(--surface);font-size:0.84rem;color:var(--gray-300)"><strong>Catatan Distribusi:</strong> ${esc(item.adminNote)}</div>` : ''}
              </div>
              <div style="text-align:right">
                <span class="status-pill ${esc(item.status)}">${esc(item.status)}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } catch {
      box.innerHTML = '<div class="mono">Gagal memuat riwayat rilisan.</div>';
    }
  }

  // ==================================================================
  // LABEL ADMIN CONSOLE (INBOX DEMO, SUBMIT MUSIC, CMS RELEASES/ARTISTS/ABOUT & USERS)
  // ==================================================================
  const ADMIN_SUB_ORDER = ['demos', 'submissions', 'cms-releases', 'cms-artists', 'cms-profiles', 'cms-about', 'cms-appearance', 'users'];
  let activeAdminSub = 'demos';

  document.getElementById('adminSubTabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-atab]');
    if (!btn) return;
    const target = btn.dataset.atab;
    if (target === activeAdminSub) return;
    const dir = ADMIN_SUB_ORDER.indexOf(target) >= ADMIN_SUB_ORDER.indexOf(activeAdminSub) ? 1 : -1;
    activeAdminSub = target;
    document.querySelectorAll('#adminSubTabs .filter-chip').forEach(b => b.classList.toggle('active', b === btn));
    syncFilterGliders();
    ADMIN_SUB_ORDER.forEach(k => {
      const panel = document.getElementById('atab-' + k);
      panel.classList.toggle('active', k === target);
      if (k === target) animateElementHorizontal(panel, dir);
    });
  });

  document.getElementById('adminRefreshAllBtn').addEventListener('click', () => loadAdminAll());

  async function loadAdminStats() {
    const s = await apiJson('/api/admin/stats');
    document.getElementById('stNewDemos').textContent = s.newDemos ?? 0;
    document.getElementById('stDemos').textContent = s.demos ?? 0;
    document.getElementById('stReleases').textContent = s.releases ?? 0;
    document.getElementById('stCatalogReleases').textContent = s.catalogReleases ?? SITE.releases.length;
    document.getElementById('stCatalogArtists').textContent = s.catalogArtists ?? SITE.artists.length;
    document.getElementById('stArtists').textContent = s.activeArtists ?? s.artists ?? 0;
  }

  // -------------------- 1. DETAILED DEMO SUBMISSIONS INBOX
  function renderAdminDemos() {
    const box = document.getElementById('adminDemosList');
    const q = (document.getElementById('demoSearchInput').value || '').trim().toLowerCase();
    const list = adminDemosCache.filter(d => {
      if (activeDemoStatusFilter !== 'ALL' && d.status !== activeDemoStatusFilter) return false;
      if (!q) return true;
      const c = d.contact || {};
      const hay = [d.code, d.artistName, d.division, d.genre, d.title, d.message, c.whatsapp, c.instagram, c.discord, c.email].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (!list.length) {
      box.innerHTML = '<div class="admin-card mono" style="color:var(--gray-400)">TIDAK ADA DATA SUBMIT DEMO YANG SESUAI FILTER.</div>';
      return;
    }

    box.innerHTML = list.map(d => {
      const c = d.contact || {};
      const waNum = (c.whatsapp || '').replace(/[^\d]/g, '').replace(/^0/, '62');
      const igHandle = (c.instagram || '').replace(/^@/, '');
      const code = d.code || ('TTVR-DM-' + String(d.id || '').slice(0, 6).toUpperCase());
      return `
        <div class="admin-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:14px">
            <div>
              <div class="mono" style="color:var(--gray-400)">
                ${esc(code)} • DIKIRIM: ${fmtDate(d.createdAt)} • DIVISI TUJUAN: <strong style="color:var(--white)">${esc(d.division || 'Two-Twenty Volt Records')}</strong>
              </div>
              <h3 style="font-family:var(--font-display);font-size:2.3rem;line-height:1;margin:6px 0">
                ${esc(d.artistName || 'Submitter')} : ${esc(d.title)}
              </h3>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="status-pill ${esc(d.status)}">${esc(d.status)}</span>
              <a href="${esc(mediaFileUrl(d.file, 'aud', true))}" class="btn btn-outline btn-sm">DOWNLOAD AUDIO</a>
              <button type="button" class="btn btn-outline btn-sm" data-demo-del="${esc(d.id)}">HAPUS</button>
            </div>
          </div>

          <div class="detail-meta-grid">
            <div class="meta-kv"><span class="k">NAMA PENGIRIM / ARTIST</span><span class="v">${esc(d.artistName || '-')}</span></div>
            <div class="meta-kv"><span class="k">DIVISI TUJUAN</span><span class="v">${esc(d.division || 'Two-Twenty Volt Records')}</span></div>
            <div class="meta-kv"><span class="k">GENRE &amp; TEMPO</span><span class="v">${esc(d.genre || '-')}${d.bpm ? ' • ' + esc(d.bpm) : ''}</span></div>
            <div class="meta-kv"><span class="k">FILE AUDIO ASLI</span><span class="v">${esc(d.originalName)} (${esc(d.format || 'AUDIO')} • ${fmtBytes(d.size)}${d.durationSec ? ' • ' + fmtTime(d.durationSec) : ''})</span></div>
            <div class="meta-kv"><span class="k">PORTFOLIO / DSP LINK</span><span class="v">${d.portfolioLink ? `<a href="${esc(d.portfolioLink)}" target="_blank" rel="noreferrer" style="text-decoration:underline">Buka Link Portfolio ↗</a>` : '-'}</span></div>
            <div class="meta-kv"><span class="k">INFO AKUN / PERANGKAT</span><span class="v">${d.submittedAccount ? '@' + esc(d.submittedAccount.username) : 'Public Visitor'}${d.userAgent ? ' • ' + esc(String(d.userAgent).slice(0, 48)) : ''}</span></div>
          </div>

          <div style="margin:10px 0">
            ${c.whatsapp ? `<a class="contact-chip" href="https://wa.me/${esc(waNum)}" target="_blank" rel="noreferrer">WHATSAPP: ${esc(c.whatsapp)} ↗</a>` : ''}
            ${c.instagram ? `<a class="contact-chip" href="https://instagram.com/${esc(igHandle)}" target="_blank" rel="noreferrer">INSTAGRAM: @${esc(igHandle)} ↗</a>` : ''}
            ${c.discord ? `<span class="contact-chip">DISCORD: ${esc(c.discord)}</span>` : ''}
            ${c.email ? `<a class="contact-chip" href="mailto:${esc(c.email)}">EMAIL: ${esc(c.email)} ↗</a>` : ''}
          </div>

          ${d.message ? `<div style="padding:12px 14px;border-left:2px solid var(--white);background:var(--surface);font-size:0.86rem;color:var(--gray-300);margin-bottom:12px"><strong>Pesan Pengirim:</strong> ${esc(d.message)}</div>` : ''}

          <audio class="admin-audio" controls preload="none" src="${esc(mediaFileUrl(d.file, 'aud'))}" style="max-width:520px;margin-bottom:14px"></audio>

          <div style="display:grid;grid-template-columns:190px 1fr auto;gap:10px;align-items:center;padding-top:12px;border-top:1px solid var(--line)">
            <select class="select" id="dstat-${esc(d.id)}">
              ${['new', 'listened', 'shortlist', 'signed', 'rejected'].map(s => `<option value="${s}" ${d.status === s ? 'selected' : ''}>STATUS: ${s.toUpperCase()}</option>`).join('')}
            </select>
            <input type="text" class="input" id="dnote-${esc(d.id)}" value="${esc(d.adminNote || '')}" placeholder="Catatan kurasi internal A&amp;R untuk demo ini..." />
            <button type="button" class="btn btn-primary btn-sm" data-demo-save="${esc(d.id)}">SIMPAN</button>
          </div>
        </div>
      `;
    }).join('');
  }

  document.getElementById('demoSearchInput').addEventListener('input', renderAdminDemos);
  document.getElementById('demoStatusFilterBar').addEventListener('click', e => {
    const chip = e.target.closest('[data-dstatus]');
    if (!chip) return;
    activeDemoStatusFilter = chip.dataset.dstatus;
    document.querySelectorAll('#demoStatusFilterBar .filter-chip').forEach(c => c.classList.toggle('active', c === chip));
    renderAdminDemos();
    animateElementHorizontal(document.getElementById('adminDemosList'), 1);
  });

  document.getElementById('adminDemosList').addEventListener('click', async e => {
    const save = e.target.closest('[data-demo-save]');
    if (save) {
      const id = save.dataset.demoSave;
      const status = document.getElementById('dstat-' + id).value;
      const adminNote = document.getElementById('dnote-' + id).value;
      await apiJson('/api/admin/demos/update', { id, status, adminNote });
      const found = adminDemosCache.find(x => x.id === id);
      if (found) { found.status = status; found.adminNote = adminNote; }
      save.textContent = '✓ TERSIMPAN';
      setTimeout(() => { save.textContent = 'SIMPAN'; }, 1400);
      loadAdminStats();
      return;
    }
    const del = e.target.closest('[data-demo-del]');
    if (del) {
      if (!confirm('Hapus kiriman demo ini beserta file audionya?')) return;
      await apiJson('/api/admin/demos/update', { id: del.dataset.demoDel, action: 'delete' });
      await Promise.all([loadAdminDemos(), loadAdminStats()]);
    }
  });

  async function loadAdminDemos() {
    const d = await apiJson('/api/admin/demos');
    adminDemosCache = d.demos || [];
    renderAdminDemos();
  }

  // -------------------- 2. DETAILED MUSIC / RELEASE SUBMISSIONS INBOX
  function renderAdminSubmissions() {
    const box = document.getElementById('adminSubmissionsList');
    const q = (document.getElementById('subSearchInput').value || '').trim().toLowerCase();
    const list = adminReleasesCache.filter(r => {
      if (activeSubStatusFilter !== 'ALL' && r.status !== activeSubStatusFilter) return false;
      if (!q) return true;
      const tNames = (r.tracks || []).map(t => `${t.title} ${t.composer} ${t.isrc}`).join(' ');
      const hay = [r.code, r.primaryArtist, r.featuring, r.releaseTitle, r.username, r.accountName, r.upc, r.genre, r.division, tNames].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (!list.length) {
      box.innerHTML = '<div class="admin-card mono" style="color:var(--gray-400)">BELUM ADA SUBMIT MUSIC / FORM RILISAN YANG SESUAI FILTER.</div>';
      return;
    }

    box.innerHTML = list.map(r => `
      <div class="admin-card">
        <div style="display:grid;grid-template-columns:144px 1fr;gap:22px;align-items:start">
          <div>
            ${r.cover ? `<img src="${esc(mediaFileUrl(r.cover, 'img'))}" alt="Cover" style="width:144px;height:144px;object-fit:cover;border:1px solid var(--line-strong);margin-bottom:8px" />` : `<div class="mono" style="width:144px;height:144px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:0.64rem;color:var(--gray-400);border:1px solid var(--line-strong);margin-bottom:8px">COVER DESIGN<br/>REQUESTED</div>`}
            <div class="mono" style="font-size:0.62rem;color:var(--gray-400);margin-bottom:6px">
              ${esc(r.coverDimensions || '1:1 ARTWORK')}${r.coverSize ? ' • ' + fmtBytes(r.coverSize) : ''}
            </div>
            ${r.cover ? `<a href="${esc(mediaFileUrl(r.cover, 'img', true))}" class="btn btn-outline btn-sm" style="width:100%;padding:7px;margin-bottom:6px">DL COVER</a>` : ''}
            <button type="button" class="btn btn-primary btn-sm" data-rel-publish="${esc(r.id)}" style="width:100%;padding:7px" title="Tampilkan langsung ke Tab Releases di Website">+ PUBLISH KE WEB</button>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:6px">
              <div>
                <div class="mono" style="color:var(--gray-400)">
                  ${esc(r.code || r.id)} • SUBMITTED BY: <strong style="color:var(--white)">${esc(r.accountName || r.username)} (@${esc(r.username)})</strong> • ${fmtDate(r.createdAt)}
                </div>
                <h3 style="font-family:var(--font-display);font-size:2.4rem;line-height:0.98;margin:4px 0">
                  ${esc(r.primaryArtist)}${r.featuring ? ' feat. ' + esc(r.featuring) : ''} : ${esc(r.releaseTitle)}${r.releaseVersion ? ' (' + esc(r.releaseVersion) + ')' : ''}
                </h3>
              </div>
              <div style="display:flex;gap:8px;align-items:center">
                <span class="status-pill ${esc(r.status)}">${esc(r.status)}</span>
                <button type="button" class="btn btn-outline btn-sm" data-rel-del="${esc(r.id)}">HAPUS</button>
              </div>
            </div>

            <!-- COMPLETE DISTROKID / SYMPHONIC METADATA SHEET -->
            <div class="detail-meta-grid">
              <div class="meta-kv"><span class="k">IMPRINT DIVISION</span><span class="v">${esc(r.division || 'Two-Twenty Volt Records')}</span></div>
              <div class="meta-kv"><span class="k">FORMAT &amp; EXPLICIT</span><span class="v">${esc(r.releaseType)} • ${esc(String(r.explicit || 'no').toUpperCase())}</span></div>
              <div class="meta-kv"><span class="k">GENRE / SUB-GENRE</span><span class="v">${esc(r.genre)}${r.subGenre ? ' / ' + esc(r.subGenre) : ''}</span></div>
              <div class="meta-kv"><span class="k">BAHASA METADATA</span><span class="v">${esc(r.language || '-')}</span></div>
              <div class="meta-kv"><span class="k">JADWAL RILIS &amp; SYNC</span><span class="v">${esc(r.releaseDate)} (${r.releaseTimeSync === 'global_wib' ? 'Global WIB' : '00:00 Local Time'})</span></div>
              <div class="meta-kv"><span class="k">PRE-ORDER &amp; PRE-SAVE</span><span class="v">${r.preOrder ? 'Pre-Order: ' + esc(r.preOrderDate || 'Yes') : 'No Pre-Order'} • ${r.preSaveLink !== false ? 'Pre-Save ON' : 'Pre-Save OFF'}</span></div>
              <div class="meta-kv"><span class="k">TERITORI &amp; PRICE TIER</span><span class="v">${esc(r.territories || 'Worldwide')}${r.territoryNotes ? ' (' + esc(r.territoryNotes) + ')' : ''} • ${esc(r.priceTier || 'Standard')}</span></div>
              <div class="meta-kv"><span class="k">UPC &amp; CATALOG NO</span><span class="v">UPC: ${esc(r.upc || 'Auto-Assign')} • CAT: ${esc(r.catalogNumber || 'Auto')}</span></div>
              <div class="meta-kv"><span class="k">℗ P-LINE &amp; © C-LINE</span><span class="v">℗ ${esc(r.pYear || '2026')} ${esc(r.pLine || r.copyright || 'Two-Twenty Volt Records')} | © ${esc(r.cYear || '2026')} ${esc(r.cLine || 'Two-Twenty Volt Records')}</span></div>
              <div class="meta-kv"><span class="k">PREVIOUSLY RELEASED</span><span class="v">${r.previouslyReleased ? 'Ya (' + esc(r.originalReleaseDate || '-') + ')' : 'Brand New Release'}</span></div>
              <div class="meta-kv"><span class="k">FOCUS TRACK &amp; HOMETOWN</span><span class="v">${esc(r.focusTrack || '-')} • ${esc(r.hometown || '-')}</span></div>
              <div class="meta-kv"><span class="k">MOODS &amp; INSTRUMENTS</span><span class="v">${esc(r.moods || '-')} | ${esc(r.instruments || '-')}</span></div>
            </div>

            ${r.stores ? `<div style="font-size:0.8rem;color:var(--gray-300);margin-bottom:6px"><strong>Target DSP Stores:</strong> ${esc(r.stores)}</div>` : ''}
            ${r.monetization ? `<div style="font-size:0.8rem;color:var(--gray-300);margin-bottom:10px"><strong>Monetization &amp; Content ID:</strong> ${esc(r.monetization)}</div>` : ''}

            <div style="margin-bottom:12px">
              ${r.spotify ? `<a class="contact-chip" href="${esc(r.spotify)}" target="_blank" rel="noreferrer">SPOTIFY (${esc(r.spotifyProfileMode || 'link')}) ↗</a>` : `<span class="contact-chip">SPOTIFY: ${esc(r.spotifyProfileMode || '-')}</span>`}
              ${r.appleMusic ? `<a class="contact-chip" href="${esc(r.appleMusic)}" target="_blank" rel="noreferrer">APPLE MUSIC (${esc(r.appleProfileMode || 'link')}) ↗</a>` : `<span class="contact-chip">APPLE: ${esc(r.appleProfileMode || '-')}</span>`}
              ${r.youtube ? `<span class="contact-chip">YOUTUBE: ${esc(r.youtube)}</span>` : ''}
              ${r.instagram ? `<span class="contact-chip">IG: ${esc(r.instagram)}</span>` : ''}
              ${r.tiktok ? `<span class="contact-chip">TIKTOK: ${esc(r.tiktok)}</span>` : ''}
            </div>

            ${r.description ? `<div style="padding:10px 14px;border-left:2px solid var(--white);background:var(--surface);font-size:0.84rem;color:var(--gray-300);margin-bottom:8px"><strong>DSP Editorial Pitch:</strong> ${esc(r.description)}</div>` : ''}
            ${r.marketingDrivers ? `<div style="padding:10px 14px;border-left:2px solid var(--gray-500);background:var(--surface);font-size:0.83rem;color:var(--gray-300);margin-bottom:8px"><strong>Marketing Drivers:</strong> ${esc(r.marketingDrivers)}</div>` : ''}
            ${r.notes ? `<div style="font-size:0.82rem;color:var(--gray-400);margin-bottom:12px"><strong>Catatan Artist:</strong> ${esc(r.notes)}</div>` : ''}

            <div class="mono" style="margin:12px 0 8px;color:var(--white)">DETAIL MASTER TRACKLIST (${(r.tracks || []).length} TRACK)</div>
            <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px">
              ${(r.tracks || []).map(t => `
                <div style="border:1px solid var(--line);background:var(--black);padding:14px">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:8px">
                    <div>
                      <strong style="font-size:0.96rem">#${String(t.no).padStart(2, '0')} • ${esc(t.title)}${t.version ? ' (' + esc(t.version) + ')' : ''}</strong>
                      ${t.featuring ? `<span style="color:var(--gray-400)"> feat. ${esc(t.featuring)}</span>` : ''}
                      ${t.remixer ? `<span style="color:var(--gray-400)"> [Remix: ${esc(t.remixer)}]</span>` : ''}
                      <span class="status-pill" style="margin-left:6px">${esc(t.originType || 'Original')}</span>
                      <span class="status-pill">${t.isInstrumental ? 'INSTRUMENTAL' : 'VOCAL'}</span>
                      <span class="status-pill">${esc(String(t.explicit || 'clean').toUpperCase())}</span>
                      <div class="mono" style="color:var(--gray-300);font-size:0.65rem;margin-top:6px;line-height:1.5">
                        COMPOSER: ${esc(t.composer || '-')} | LYRICIST: ${esc(t.lyricist || '-')} | PRODUCER: ${esc(t.producer || '-')}<br/>
                        MIX: ${esc(t.mixEngineer || '-')} | MASTER: ${esc(t.masterEngineer || '-')} | PUBLISHER: ${esc(t.publisher || '-')}<br/>
                        SPLITS: ${esc(t.royaltySplits || '-')} | ISRC: ${esc(t.isrc || 'Auto')} | BPM/KEY: ${esc(t.bpm || '-')} / ${esc(t.musicalKey || '-')} | TIKTOK START: ${esc(t.previewStart || '00:30')}
                        ${t.contributors ? `<br/>CONTRIBUTORS: ${esc(t.contributors)}` : ''}
                      </div>
                    </div>
                    <a href="${esc(mediaFileUrl(t.file, 'aud', true))}" class="btn btn-outline btn-sm">DL MASTER (${esc(t.format || 'AUDIO')} • ${fmtBytes(t.size)}${t.durationSec ? ' • ' + fmtTime(t.durationSec) : ''})</a>
                  </div>
                  <audio class="admin-audio" controls preload="none" src="${esc(mediaFileUrl(t.file, 'aud'))}" style="max-width:500px"></audio>
                  ${t.lyrics ? `<details style="margin-top:8px"><summary class="mono" style="cursor:pointer;color:var(--gray-400);font-size:0.66rem">LIHAT LIRIK LAGU</summary><pre style="margin-top:8px;padding:10px;background:var(--surface);font-family:var(--font-sans);font-size:0.82rem;white-space:pre-wrap;color:var(--gray-300)">${esc(t.lyrics)}</pre></details>` : ''}
                </div>
              `).join('')}
            </div>

            <div style="display:grid;grid-template-columns:190px 1fr auto;gap:10px;align-items:center;padding-top:12px;border-top:1px solid var(--line)">
              <select class="select" id="rstat-${esc(r.id)}">
                ${['submitted', 'review', 'approved', 'released', 'rejected'].map(s => `<option value="${s}" ${r.status === s ? 'selected' : ''}>${s.toUpperCase()}</option>`).join('')}
              </select>
              <input type="text" class="input" id="rnote-${esc(r.id)}" value="${esc(r.adminNote || '')}" placeholder="Catatan status distribusi / UPC / link untuk artist..." />
              <button type="button" class="btn btn-primary btn-sm" data-rel-save="${esc(r.id)}">SIMPAN STATUS</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(5,1fr) auto;gap:8px;align-items:end;margin-top:10px;padding-top:10px;border-top:1px dashed var(--line)">
              <div class="field" style="margin:0"><label>STREAMS</label><input type="number" class="input" id="ran-streams-${esc(r.id)}" value="${(r.analytics && r.analytics.streams) || 0}" min="0" /></div>
              <div class="field" style="margin:0"><label>LISTENERS</label><input type="number" class="input" id="ran-listeners-${esc(r.id)}" value="${(r.analytics && r.analytics.listeners) || 0}" min="0" /></div>
              <div class="field" style="margin:0"><label>SAVES</label><input type="number" class="input" id="ran-saves-${esc(r.id)}" value="${(r.analytics && r.analytics.saves) || 0}" min="0" /></div>
              <div class="field" style="margin:0"><label>PLAYLISTS</label><input type="number" class="input" id="ran-playlists-${esc(r.id)}" value="${(r.analytics && r.analytics.playlists) || 0}" min="0" /></div>
              <div class="field" style="margin:0"><label>TOP DSP</label><input type="text" class="input" id="ran-top-${esc(r.id)}" value="${esc((r.analytics && r.analytics.topPlatform) || 'Spotify')}" /></div>
              <button type="button" class="btn btn-outline btn-sm" data-rel-analytics="${esc(r.id)}">SAVE ANALYTICS</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  document.getElementById('subSearchInput').addEventListener('input', renderAdminSubmissions);
  document.getElementById('subStatusFilterBar').addEventListener('click', e => {
    const chip = e.target.closest('[data-rstatus]');
    if (!chip) return;
    activeSubStatusFilter = chip.dataset.rstatus;
    document.querySelectorAll('#subStatusFilterBar .filter-chip').forEach(c => c.classList.toggle('active', c === chip));
    renderAdminSubmissions();
    animateElementHorizontal(document.getElementById('adminSubmissionsList'), 1);
  });

  document.getElementById('adminSubmissionsList').addEventListener('click', async e => {
    const save = e.target.closest('[data-rel-save]');
    if (save) {
      const id = save.dataset.relSave;
      const status = document.getElementById('rstat-' + id).value;
      const adminNote = document.getElementById('rnote-' + id).value;
      await apiJson('/api/admin/releases/update', { id, status, adminNote });
      const found = adminReleasesCache.find(x => x.id === id);
      if (found) { found.status = status; found.adminNote = adminNote; }
      save.textContent = '✓ TERSIMPAN';
      setTimeout(() => { save.textContent = 'SIMPAN STATUS'; }, 1400);
      loadAdminStats();
      return;
    }
    const saveAn = e.target.closest('[data-rel-analytics]');
    if (saveAn) {
      const id = saveAn.dataset.relAnalytics;
      const analytics = {
        streams: Number(document.getElementById('ran-streams-' + id).value) || 0,
        listeners: Number(document.getElementById('ran-listeners-' + id).value) || 0,
        saves: Number(document.getElementById('ran-saves-' + id).value) || 0,
        playlists: Number(document.getElementById('ran-playlists-' + id).value) || 0,
        topPlatform: document.getElementById('ran-top-' + id).value.trim() || 'Spotify',
      };
      await apiJson('/api/admin/releases/update', { id, action: 'analytics', analytics });
      const found = adminReleasesCache.find(x => x.id === id);
      if (found) found.analytics = analytics;
      saveAn.textContent = '✓ SAVED';
      setTimeout(() => { saveAn.textContent = 'SAVE ANALYTICS'; }, 1400);
      return;
    }
    const pub = e.target.closest('[data-rel-publish]');
    if (pub) {
      if (!confirm('Tampilkan rilisan ini beserta cover art & master audio Track #01 ke katalog publik Tab Releases?')) return;
      pub.disabled = true;
      try {
        const res = await apiJson('/api/admin/releases/update', { id: pub.dataset.relPublish, action: 'publish_to_catalog' });
        if (res.site) { SITE = res.site; renderCatalogs(); renderAdminCmsLists(); }
        await Promise.all([loadAdminSubmissions(), loadAdminStats()]);
        alert('✓ Berhasil dipublikasikan ke katalog Tab Releases!');
      } catch (err) {
        alert(err.message);
      } finally {
        pub.disabled = false;
      }
      return;
    }
    const del = e.target.closest('[data-rel-del]');
    if (del) {
      if (!confirm('Hapus data rilisan ini beserta seluruh file masternya?')) return;
      await apiJson('/api/admin/releases/update', { id: del.dataset.relDel, action: 'delete' });
      await Promise.all([loadAdminSubmissions(), loadAdminStats()]);
    }
  });

  async function loadAdminSubmissions() {
    const d = await apiJson('/api/admin/releases');
    adminReleasesCache = d.releases || [];
    renderAdminSubmissions();
  }

  // -------------------- 3 & 4 & 5. WEBSITE CMS (RELEASES, ARTISTS, ABOUT)
  function populateAboutCmsForm() {
    const ab = SITE.about || {};
    document.getElementById('abFormEyebrow').value = ab.eyebrow || '';
    document.getElementById('abFormTitle').value = ab.title || '';
    document.getElementById('abFormLead').value = ab.lead || '';
    document.getElementById('abFormPara1').value = ab.para1 || '';
    document.getElementById('abFormPara2').value = ab.para2 || '';
    const st = Array.isArray(ab.stats) ? ab.stats : [];
    for (let i = 0; i < 4; i++) {
      document.getElementById('abStatNum' + i).value = (st[i] && st[i].num) || '';
      document.getElementById('abStatLbl' + i).value = (st[i] && st[i].label) || '';
    }
    document.getElementById('abFormHqTitle').value = ab.hqTitle || '';
    document.getElementById('abFormHqDesc').value = ab.hqDesc || '';
    document.getElementById('abFormHqContact').value = ab.hqContact || '';
    document.getElementById('abFormIg').value = ab.instagram || '';
    document.getElementById('abFormYt').value = ab.youtube || '';
    document.getElementById('abFormSp').value = ab.spotify || '';
    document.getElementById('abFormTt').value = ab.tiktok || '';
  }

  function renderAdminCmsLists() {
    // Populate Artist select dropdown inside CMS Release Form
    const artSelect = document.getElementById('cmsRelArtistId');
    artSelect.innerHTML = `<option value="">Pilih Roster Artist...</option>` +
      SITE.artists.map(a => `<option value="${esc(a.id)}">${esc(a.name)} (${esc(a.division)})</option>`).join('');

    // CMS Releases List
    document.getElementById('cmsReleasesList').innerHTML = SITE.releases.map((r, idx) => `
      <div class="admin-card" style="display:grid;grid-template-columns:76px 1fr auto;gap:16px;align-items:center">
        <img src="${esc(r.cover)}" alt="${esc(r.title)}" style="width:76px;height:76px;object-fit:cover;border:1px solid var(--line)" />
        <div>
          <div class="mono" style="color:var(--gray-400);font-size:0.65rem">
            #${idx + 1} • ${esc(r.cat)} • ${esc(r.type)} • ${esc(r.division || 'Two-Twenty Volt Records')}
            ${r.featured ? ' • <strong style="color:var(--white)">★ HERO SPOTLIGHT</strong>' : ''}
            ${r.audioUrl ? ' • <strong style="color:var(--white)">♫ CUSTOM AUDIO</strong>' : ' • STUDIO BEAT'}
          </div>
          <div style="font-family:var(--font-display);font-size:1.85rem;line-height:1">${esc(r.artist)} : ${esc(r.title)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button type="button" class="btn btn-outline btn-sm" data-cms-rel-move="up" data-id="${esc(r.id)}" ${idx === 0 ? 'disabled' : ''} title="Naikkan posisi" style="padding:6px 10px">↑</button>
          <button type="button" class="btn btn-outline btn-sm" data-cms-rel-move="down" data-id="${esc(r.id)}" ${idx === SITE.releases.length - 1 ? 'disabled' : ''} title="Turunkan posisi" style="padding:6px 10px">↓</button>
          <button type="button" class="btn btn-outline btn-sm" data-cms-rel-edit="${esc(r.id)}">EDIT</button>
          <button type="button" class="btn btn-outline btn-sm" data-cms-rel-del="${esc(r.id)}">HAPUS</button>
        </div>
      </div>
    `).join('');

    // CMS Artists List (scoped to division for Division Manager)
    const isDivMgr = Boolean(currentUser && currentUser.role === 'division_manager');
    const visibleArtists = isDivMgr
      ? SITE.artists.filter(a => (a.division || 'Two-Twenty Volt Records') === (currentUser.division || 'Two-Twenty Volt Records'))
      : SITE.artists;
    document.getElementById('cmsArtistsList').innerHTML = visibleArtists.map((a, idx) => `
      <div class="admin-card" style="display:grid;grid-template-columns:68px 1fr auto;gap:16px;align-items:center">
        <img src="${esc(a.photo)}" alt="${esc(a.name)}" style="width:68px;height:84px;object-fit:cover;border:1px solid var(--line)" />
        <div>
          <div class="mono" style="color:var(--gray-400);font-size:0.65rem">
            #${idx + 1} • ${esc(a.division || 'Two-Twenty Volt Records')} • ${esc(a.role)}
            ${a.syncSpotify ? ' • <strong style="color:var(--white)">SPOTIFY AUTO-SYNC</strong>' : ''}
            ${a.audioUrl ? ' • <strong style="color:var(--white)">♫ AUDIO SAMPLE</strong>' : ''}
          </div>
          <div style="font-family:var(--font-display);font-size:1.95rem;line-height:1">${esc(a.name)}</div>
          <div class="mono" style="color:var(--gray-500);font-size:0.64rem">${esc(a.ig || '')}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <button type="button" class="btn btn-outline btn-sm" data-cms-art-move="up" data-id="${esc(a.id)}" ${idx === 0 ? 'disabled' : ''} title="Naikkan posisi" style="padding:6px 10px">↑</button>
          <button type="button" class="btn btn-outline btn-sm" data-cms-art-move="down" data-id="${esc(a.id)}" ${idx === visibleArtists.length - 1 ? 'disabled' : ''} title="Turunkan posisi" style="padding:6px 10px">↓</button>
          <button type="button" class="btn btn-outline btn-sm" data-cms-art-edit="${esc(a.id)}">EDIT</button>
          <button type="button" class="btn btn-outline btn-sm" data-cms-art-del="${esc(a.id)}">HAPUS</button>
        </div>
      </div>
    `).join('');

    populateAboutCmsForm();
    populateAppearanceCmsForm();
  }

  let draftSlides = [];
  let draftVideos = [];
  let draftPlayerTracks = [];

  function renderDraftPlayerTracks() {
    const box = document.getElementById('cmsPlayerTracksList');
    if (!box) return;
    box.innerHTML = draftPlayerTracks.length
      ? draftPlayerTracks.map((pt, idx) => `
          <div class="admin-card" style="padding:12px 14px;margin-bottom:0">
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr auto;gap:8px;align-items:center">
              <input type="text" class="input" data-pt-title="${idx}" value="${esc(pt.title || '')}" placeholder="Judul Lagu..." />
              <input type="text" class="input" data-pt-artist="${idx}" value="${esc(pt.artist || '')}" placeholder="Nama Artist..." />
              <input type="text" class="input" data-pt-audio="${idx}" value="${esc(pt.audioUrl || '')}" placeholder="Audio URL atau Upload ↓" />
              <button type="button" class="btn btn-outline btn-sm" data-pt-del="${idx}">HAPUS</button>
            </div>
            <div style="display:flex;align-items:center;gap:10px;margin-top:8px;flex-wrap:wrap">
              <input type="file" class="input" data-pt-file="${idx}" accept=".mp3,.wav,.flac,.m4a,.aac,.ogg,.aiff,audio/*" style="max-width:260px" />
              <span class="mono" style="font-size:0.62rem;color:var(--gray-400)">${pt.audioUrl ? 'Audio aktif' : 'Upload MP3/WAV'}</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px;margin-top:8px;flex-wrap:wrap">
              ${pt.cover ? `<img src="${esc(pt.cover)}" alt="" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1px solid var(--line-strong)" />` : ''}
              <input type="text" class="input" data-pt-cover="${idx}" value="${esc(pt.cover || '')}" placeholder="Cover Art URL atau Upload →" style="flex:1;min-width:160px" />
              <input type="file" class="input" data-pt-cover-file="${idx}" accept="image/*" style="max-width:240px" />
            </div>
          </div>
        `).join('')
      : '<div class="mono" style="color:var(--gray-500)">Belum ada track khusus player (otomatis memakai audio dari Katalog Rilisan).</div>';
  }

  function renderDraftSlides() {
    const box = document.getElementById('cmsSlidesList');
    if (!box) return;
    box.innerHTML = draftSlides.map((s, idx) => `
      <div class="admin-card" style="padding:14px 16px;margin-bottom:0">
        <div style="display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center">
          <div style="display:flex;gap:4px">
            <button type="button" class="btn btn-outline btn-sm" data-slide-up="${idx}" ${idx === 0 ? 'disabled' : ''} title="Naikkan urutan" style="padding:6px 10px">↑</button>
            <button type="button" class="btn btn-outline btn-sm" data-slide-down="${idx}" ${idx === draftSlides.length - 1 ? 'disabled' : ''} title="Turunkan urutan" style="padding:6px 10px">↓</button>
          </div>
          <input type="text" class="input" data-slide-text="${idx}" value="${esc(s.text || '')}" placeholder="Teks sesi spotlight #${idx + 1}..." />
          <button type="button" class="btn btn-outline btn-sm" data-slide-del="${idx}">HAPUS</button>
        </div>
        <div class="field-grid" style="margin-top:10px;gap:10px">
          <div class="field" style="margin:0">
            <label style="font-size:0.62rem">LOGO MODE GELAP (BANNER PUTIH → PAKAI LOGO HITAM)</label>
            <input type="file" class="input" data-slide-file="${idx}" accept=".png,.jpg,.jpeg,.webp,image/*" />
            ${s.pngUrl ? `
              <div style="display:flex;align-items:center;gap:8px;margin-top:6px">
                <span class="mono" style="color:var(--gray-400);font-size:0.6rem">Aktif (Gelap)</span>
                <button type="button" class="btn btn-outline btn-sm" data-slide-clear-png="${idx}" style="padding:3px 9px;font-size:0.6rem">HAPUS</button>
              </div>
            ` : ''}
          </div>
          <div class="field" style="margin:0">
            <label style="font-size:0.62rem">LOGO MODE TERANG (BANNER HITAM → PAKAI LOGO PUTIH)</label>
            <input type="file" class="input" data-slide-file-light="${idx}" accept=".png,.jpg,.jpeg,.webp,image/*" />
            ${s.pngLightUrl ? `
              <div style="display:flex;align-items:center;gap:8px;margin-top:6px">
                <span class="mono" style="color:var(--gray-400);font-size:0.6rem">Aktif (Terang)</span>
                <button type="button" class="btn btn-outline btn-sm" data-slide-clear-png-light="${idx}" style="padding:3px 9px;font-size:0.6rem">HAPUS</button>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderDraftVideos() {
    const box = document.getElementById('cmsVideosList');
    if (!box) return;
    box.innerHTML = draftVideos.length
      ? draftVideos.map((v, idx) => `
          <div class="admin-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px">
            <div>
              <div class="mono" style="color:var(--gray-400);font-size:0.64rem">${esc(v.artist || 'Two-Twenty Volt Records')}</div>
              <div style="font-weight:700">${esc(v.title)}</div>
              <div class="mono" style="color:var(--gray-500);font-size:0.62rem">${esc(v.youtubeUrl)}</div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-cms-vid-del="${idx}">HAPUS</button>
          </div>
        `).join('')
      : '<div class="mono" style="color:var(--gray-500)">Belum ada video di daftar.</div>';
  }

  function populateAppearanceCmsForm() {
    const mv = SITE.musicVideo || {};
    document.getElementById('appMvEnabled').checked = Boolean(mv.enabled);
    document.getElementById('appMvEyebrow').value = mv.eyebrow || '';
    document.getElementById('appMvArtist').value = mv.artist || '';
    document.getElementById('appMvTitle').value = mv.title || '';
    document.getElementById('appMvYoutubeUrl').value = mv.youtubeUrl || '';

    const tk = SITE.ticker || {};
    if (Array.isArray(tk.slides) && tk.slides.length) {
      draftSlides = tk.slides.map(s => ({ text: s.text || '', pngUrl: s.pngUrl || '', pngLightUrl: s.pngLightUrl || '' }));
    } else if (Array.isArray(tk.items) && tk.items.length) {
      draftSlides = tk.items.map(t => ({ text: t, pngUrl: tk.pngUrl || '', pngLightUrl: '' }));
    } else {
      draftSlides = [{ text: 'TWO-TWENTY VOLT RECORDS • OFFICIAL MUSIC LABEL', pngUrl: '', pngLightUrl: '' }];
    }
    renderDraftSlides();

    draftVideos = Array.isArray(SITE.musicVideos) ? SITE.musicVideos.map(v => ({ ...v })) : [];
    renderDraftVideos();

    draftPlayerTracks = Array.isArray(SITE.playerTracks) ? SITE.playerTracks.map(t => ({ ...t })) : [];
    renderDraftPlayerTracks();

    const ct = SITE.contact || {};
    document.getElementById('appContactEmail').value = ct.email || '220voltrecords@gmail.com';
    document.getElementById('appContactSubtitle').value = ct.subtitle || '';
  }

  document.getElementById('cmsAddSlideBtn').addEventListener('click', () => {
    draftSlides.push({ text: '', pngUrl: '', pngLightUrl: '' });
    renderDraftSlides();
  });

  document.getElementById('cmsSlidesList').addEventListener('input', e => {
    const inp = e.target.closest('[data-slide-text]');
    if (!inp) return;
    const idx = Number(inp.dataset.slideText);
    if (draftSlides[idx]) draftSlides[idx].text = inp.value;
  });

  document.getElementById('cmsSlidesList').addEventListener('click', e => {
    const up = e.target.closest('[data-slide-up]');
    if (up) {
      const i = Number(up.dataset.slideUp);
      if (i > 0) {
        [draftSlides[i - 1], draftSlides[i]] = [draftSlides[i], draftSlides[i - 1]];
        renderDraftSlides();
      }
      return;
    }
    const down = e.target.closest('[data-slide-down]');
    if (down) {
      const i = Number(down.dataset.slideDown);
      if (i < draftSlides.length - 1) {
        [draftSlides[i], draftSlides[i + 1]] = [draftSlides[i + 1], draftSlides[i]];
        renderDraftSlides();
      }
      return;
    }
    const clrPng = e.target.closest('[data-slide-clear-png]');
    if (clrPng) {
      const i = Number(clrPng.dataset.slideClearPng);
      if (draftSlides[i]) draftSlides[i].pngUrl = '';
      renderDraftSlides();
      return;
    }
    const clrPngLight = e.target.closest('[data-slide-clear-png-light]');
    if (clrPngLight) {
      const i = Number(clrPngLight.dataset.slideClearPngLight);
      if (draftSlides[i]) draftSlides[i].pngLightUrl = '';
      renderDraftSlides();
      return;
    }
    const del = e.target.closest('[data-slide-del]');
    if (!del) return;
    draftSlides.splice(Number(del.dataset.slideDel), 1);
    renderDraftSlides();
  });

  document.getElementById('cmsAddVideoBtn').addEventListener('click', () => {
    const title = document.getElementById('cmsVidTitle').value.trim();
    const artist = document.getElementById('cmsVidArtist').value.trim();
    const youtubeUrl = document.getElementById('cmsVidUrl').value.trim();
    if (!title || !youtubeUrl) {
      alert('Judul video dan link YouTube wajib diisi.');
      return;
    }
    draftVideos.push({ id: 'mv_' + Date.now(), title, artist: artist || 'Two-Twenty Volt Records', youtubeUrl });
    document.getElementById('cmsVidTitle').value = '';
    document.getElementById('cmsVidArtist').value = '';
    document.getElementById('cmsVidUrl').value = '';
    renderDraftVideos();
  });

  document.getElementById('cmsVideosList').addEventListener('click', e => {
    const del = e.target.closest('[data-cms-vid-del]');
    if (!del) return;
    draftVideos.splice(Number(del.dataset.cmsVidDel), 1);
    renderDraftVideos();
  });

  document.getElementById('cmsAddPlayerTrackBtn').addEventListener('click', () => {
    draftPlayerTracks.push({ id: 'vp_' + Date.now(), title: '', artist: '', audioUrl: '', cover: '' });
    renderDraftPlayerTracks();
  });

  document.getElementById('cmsImportCatalogTracksBtn').addEventListener('click', () => {
    const existingUrls = new Set(draftPlayerTracks.map(t => t.audioUrl).filter(Boolean));
    let added = 0;
    (SITE.releases || []).forEach(r => {
      if (r.audioUrl && !existingUrls.has(r.audioUrl)) {
        draftPlayerTracks.push({ id: 'vp_' + r.id, title: r.title, artist: r.artist, audioUrl: r.audioUrl, cover: r.cover || '' });
        existingUrls.add(r.audioUrl);
        added++;
      }
    });
    renderDraftPlayerTracks();
    if (!added) alert('Semua lagu ber-audio dari Katalog sudah ada di tracklist, atau belum ada release dengan file audio.');
  });

  document.getElementById('cmsPlayerTracksList').addEventListener('input', e => {
    const tInp = e.target.closest('[data-pt-title]');
    if (tInp) { draftPlayerTracks[Number(tInp.dataset.ptTitle)].title = tInp.value; return; }
    const aInp = e.target.closest('[data-pt-artist]');
    if (aInp) { draftPlayerTracks[Number(aInp.dataset.ptArtist)].artist = aInp.value; return; }
    const uInp = e.target.closest('[data-pt-audio]');
    if (uInp) { draftPlayerTracks[Number(uInp.dataset.ptAudio)].audioUrl = uInp.value; return; }
    const cInp = e.target.closest('[data-pt-cover]');
    if (cInp) { draftPlayerTracks[Number(cInp.dataset.ptCover)].cover = cInp.value; }
  });

  document.getElementById('cmsPlayerTracksList').addEventListener('click', e => {
    const del = e.target.closest('[data-pt-del]');
    if (!del) return;
    draftPlayerTracks.splice(Number(del.dataset.ptDel), 1);
    renderDraftPlayerTracks();
  });

  async function compressImageFile(file, maxW = 1920, quality = 0.82) {
    if (!file || !file.type.startsWith('image/') || file.size < 350 * 1024) return file;
    return new Promise(resolve => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const scale = Math.min(1, maxW / img.width);
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(blob => {
          resolve(blob ? new File([blob], file.name.replace(/\.\w+$/, '.jpg'), { type: 'image/jpeg' }) : file);
        }, 'image/jpeg', quality);
      };
      img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });
  }

  document.getElementById('cmsAppearanceForm').addEventListener('submit', async e => {
    e.preventDefault();
    const alertEl = document.getElementById('cmsAppAlert');
    const btn = document.getElementById('cmsAppearanceSaveBtn');
    btn.disabled = true;
    try {
      const fd = new FormData(e.target);
      const heroInp = e.target.querySelector('input[name="heroImage"]');
      if (heroInp && heroInp.files && heroInp.files[0]) {
        fd.delete('heroImage');
        fd.append('heroImage', await compressImageFile(heroInp.files[0]));
      }
      const slideInp = e.target.querySelector('input[name="heroSlideFiles"]');
      if (slideInp && slideInp.files && slideInp.files.length) {
        fd.delete('heroSlideFiles');
        for (const f of slideInp.files) {
          fd.append('heroSlideFiles', await compressImageFile(f));
        }
      }
      fd.append('tickerSlidesJson', JSON.stringify(draftSlides));
      fd.append('musicVideosJson', JSON.stringify(draftVideos));
      fd.append('playerTracksJson', JSON.stringify(draftPlayerTracks));
      document.querySelectorAll('[data-slide-file]').forEach(inp => {
        if (inp.files && inp.files[0]) {
          fd.append(`slidePng_${inp.dataset.slideFile}`, inp.files[0]);
        }
      });
      document.querySelectorAll('[data-slide-file-light]').forEach(inp => {
        if (inp.files && inp.files[0]) {
          fd.append(`slidePngLight_${inp.dataset.slideFileLight}`, inp.files[0]);
        }
      });
      document.querySelectorAll('[data-pt-file]').forEach(inp => {
        if (inp.files && inp.files[0]) {
          fd.append(`playerTrackAudio_${inp.dataset.ptFile}`, inp.files[0]);
        }
      });
      for (const inp of document.querySelectorAll('[data-pt-cover-file]')) {
        if (inp.files && inp.files[0]) {
          fd.append(`playerTrackCover_${inp.dataset.ptCoverFile}`, await compressImageFile(inp.files[0], 1000, 0.85));
        }
      }
      const res = await uploadFormWithProgress('/api/admin/site/appearance', fd);
      SITE = res.site;
      renderCatalogs();
      renderAdminCmsLists();
      showAlert(alertEl, 'success', '✓ Semua perubahan berhasil disimpan (Save Changes)!');
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    } finally {
      btn.disabled = false;
    }
  });

  let draftRelTracks = [];
  function renderDraftRelTracks() {
    const box = document.getElementById('cmsRelTracksList');
    if (!box) return;
    box.innerHTML = draftRelTracks.map((tr, idx) => `
      <div style="display:grid;grid-template-columns:1fr 200px auto;gap:8px;align-items:center">
        <input type="text" class="input" data-rtr-title="${idx}" value="${esc(tr.title || '')}" placeholder="Judul Track #${idx + 1}..." />
        <input type="file" class="input" data-rtr-file="${idx}" accept=".mp3,.wav,.flac,.m4a,.aac,.ogg,.aiff,audio/*" />
        <button type="button" class="btn btn-outline btn-sm" data-rtr-del="${idx}">HAPUS</button>
      </div>
    `).join('');
  }
  document.getElementById('cmsRelAddTrackBtn').addEventListener('click', () => {
    draftRelTracks.push({ title: '', audioUrl: '' });
    renderDraftRelTracks();
  });
  document.getElementById('cmsRelTracksList').addEventListener('input', e => {
    const inp = e.target.closest('[data-rtr-title]');
    if (!inp) return;
    const i = Number(inp.dataset.rtrTitle);
    if (draftRelTracks[i]) draftRelTracks[i].title = inp.value;
  });
  document.getElementById('cmsRelTracksList').addEventListener('click', e => {
    const del = e.target.closest('[data-rtr-del]');
    if (!del) return;
    draftRelTracks.splice(Number(del.dataset.rtrDel), 1);
    renderDraftRelTracks();
  });

  function resetCmsReleaseForm() {
    const f = document.getElementById('cmsReleaseForm');
    f.reset();
    document.getElementById('cmsRelId').value = '';
    document.getElementById('cmsRelCoverUrl').value = '';
    document.getElementById('cmsRelAudioUrl').value = '';
    document.getElementById('cmsRelSmartLink').value = '';
    document.getElementById('cmsRelFormHeading').textContent = 'TAMBAH RELEASE BARU';
    document.getElementById('cmsRelClearAudioWrap').style.display = 'none';
    document.getElementById('cmsRelAlert').className = 'alert-box';
    draftRelTracks = [];
    renderDraftRelTracks();
  }
  document.getElementById('cmsRelResetBtn').addEventListener('click', resetCmsReleaseForm);

  document.getElementById('cmsReleasesList').addEventListener('click', async e => {
    const mvBtn = e.target.closest('[data-cms-rel-move]');
    if (mvBtn) {
      mvBtn.disabled = true;
      const res = await apiJson('/api/admin/site/reorder', {
        type: 'releases', id: mvBtn.dataset.id, direction: mvBtn.dataset.cmsRelMove,
      });
      SITE = res.site;
      renderCatalogs();
      renderAdminCmsLists();
      return;
    }
    const editBtn = e.target.closest('[data-cms-rel-edit]');
    if (editBtn) {
      const r = SITE.releases.find(x => x.id === editBtn.dataset.cmsRelEdit);
      if (!r) return;
      resetCmsReleaseForm();
      document.getElementById('cmsRelFormHeading').textContent = 'EDIT RELEASE: ' + r.title;
      document.getElementById('cmsRelId').value = r.id;
      document.getElementById('cmsRelTitle').value = r.title || '';
      document.getElementById('cmsRelArtist').value = r.artist || '';
      document.getElementById('cmsRelType').value = (r.type || 'SINGLE').toUpperCase();
      document.getElementById('cmsRelDivision').value = r.division || 'Two-Twenty Volt Records';
      document.getElementById('cmsRelCat').value = r.cat || '';
      document.getElementById('cmsRelDate').value = r.date || '2026';
      document.getElementById('cmsRelArtistId').value = r.artistId || '';
      document.getElementById('cmsRelCredit').value = r.producerCredit || '';
      document.getElementById('cmsRelDesc').value = r.desc || '';
      document.getElementById('cmsRelFeatured').checked = Boolean(r.featured);
      document.getElementById('cmsRelSpotify').value = r.spotify || '';
      document.getElementById('cmsRelApple').value = r.appleMusic || '';
      document.getElementById('cmsRelYoutube').value = r.youtube || '';
      document.getElementById('cmsRelDownload').value = r.downloadUrl || '';
      document.getElementById('cmsRelSmartLink').value = r.smartLinkUrl || '';
      document.getElementById('cmsRelCoverUrl').value = r.cover || '';
      document.getElementById('cmsRelAudioUrl').value = r.audioUrl || '';
      document.getElementById('cmsRelClearAudioWrap').style.display = r.audioUrl ? 'flex' : 'none';
      draftRelTracks = Array.isArray(r.tracks) ? r.tracks.map(t => ({ title: t.title || '', audioUrl: t.audioUrl || '' })) : [];
      renderDraftRelTracks();
      document.getElementById('cmsReleaseForm').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    const delBtn = e.target.closest('[data-cms-rel-del]');
    if (delBtn) {
      if (!confirm('Hapus rilisan ini dari katalog publik Tab Releases?')) return;
      const res = await apiJson('/api/admin/site/release/delete', { id: delBtn.dataset.cmsRelDel });
      SITE = res.site;
      renderCatalogs();
      renderAdminCmsLists();
      loadAdminStats();
    }
  });

  document.getElementById('cmsFetch220LinkBtn').addEventListener('click', async () => {
    const url = document.getElementById('cmsRelSmartLink').value.trim();
    const alertEl = document.getElementById('cmsRelAlert');
    const btn = document.getElementById('cmsFetch220LinkBtn');
    if (!url) return showAlert(alertEl, 'error', 'Masukkan URL 220link.my.id terlebih dahulu.');
    btn.disabled = true;
    setBtnText(btn, 'FETCHING...');
    try {
      const d = await apiJson('/api/admin/fetch-220link', { url });
      if (d.title) document.getElementById('cmsRelTitle').value = d.title;
      if (d.artist) document.getElementById('cmsRelArtist').value = d.artist;
      if (d.desc) document.getElementById('cmsRelDesc').value = d.desc;
      if (d.coverUrl) document.getElementById('cmsRelCoverUrl').value = d.coverUrl;
      if (d.audioUrl) document.getElementById('cmsRelAudioUrl').value = d.audioUrl;
      if (d.spotify) document.getElementById('cmsRelSpotify').value = d.spotify;
      if (d.appleMusic) document.getElementById('cmsRelApple').value = d.appleMusic;
      if (d.youtube) document.getElementById('cmsRelYoutube').value = d.youtube;
      showAlert(alertEl, 'success', '✓ Metadata &amp; link DSP berhasil diambil dari 220link.my.id! Klik SIMPAN DATA RELEASE untuk menyimpan.');
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    } finally {
      btn.disabled = false;
      setBtnText(btn, 'FETCH 220LINK');
    }
  });

  document.getElementById('cmsReleaseForm').addEventListener('submit', async e => {
    e.preventDefault();
    const alertEl = document.getElementById('cmsRelAlert');
    const btn = document.getElementById('cmsRelSaveBtn');
    btn.disabled = true;
    try {
      const fd = new FormData(e.target);
      fd.append('tracksJson', JSON.stringify(draftRelTracks));
      document.querySelectorAll('[data-rtr-file]').forEach(inp => {
        if (inp.files && inp.files[0]) {
          fd.append(`trackAudio_${inp.dataset.rtrFile}`, inp.files[0]);
        }
      });
      const res = await uploadFormWithProgress('/api/admin/site/release', fd);
      SITE = res.site;
      renderCatalogs();
      renderAdminCmsLists();
      loadAdminStats();
      resetCmsReleaseForm();
      showAlert(alertEl, 'success', '✓ Data Release, Cover Art &amp; Musik berhasil disimpan ke Website!');
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    } finally {
      btn.disabled = false;
    }
  });

  function syncArtSpotifyToggleUI() {
    const chk = document.getElementById('cmsArtSyncSpotify');
    const wrap = document.getElementById('cmsArtPhotoFieldWrap');
    const inp = document.getElementById('cmsArtPhotoFile');
    if (!chk || !wrap || !inp) return;
    inp.disabled = chk.checked;
    wrap.style.opacity = chk.checked ? '0.45' : '1';
  }
  const cmsArtSyncChk = document.getElementById('cmsArtSyncSpotify');
  if (cmsArtSyncChk) cmsArtSyncChk.addEventListener('change', syncArtSpotifyToggleUI);

  function resetCmsArtistForm() {
    document.getElementById('cmsArtistForm').reset();
    document.getElementById('cmsArtId').value = '';
    const purl = document.getElementById('cmsArtPhotoUrl');
    if (purl) purl.value = '';
    const pwrap = document.getElementById('cmsArtPreviewWrap');
    if (pwrap) pwrap.style.display = 'none';
    document.getElementById('cmsArtFormHeading').textContent = 'TAMBAH ARTIST BARU';
    document.getElementById('cmsArtClearAudioWrap').style.display = 'none';
    document.getElementById('cmsArtAlert').className = 'alert-box';
    syncArtSpotifyToggleUI();
    if (currentUser && currentUser.role === 'division_manager') {
      const divSel = document.getElementById('cmsArtDivision');
      if (divSel) {
        divSel.value = currentUser.division || 'Two-Twenty Volt Records';
        divSel.disabled = true;
        if (divSel._syncCombo) divSel._syncCombo();
      }
    }
  }
  document.getElementById('cmsArtResetBtn').addEventListener('click', resetCmsArtistForm);

  async function runCmsSpotifyArtistFetch(silent = false) {
    const spInp = document.getElementById('cmsArtSpotify');
    const alertEl = document.getElementById('cmsArtAlert');
    const btn = document.getElementById('cmsFetchSpotifyArtBtn');
    const url = (spInp && spInp.value || '').trim();
    if (!url) {
      if (!silent) showAlert(alertEl, 'error', 'Masukkan link Spotify Artist terlebih dahulu.');
      return;
    }
    if (!/open\.spotify\.com\/artist\/|spotify:artist:/i.test(url)) {
      if (!silent) showAlert(alertEl, 'error', 'Link harus berupa URL profil artist Spotify (open.spotify.com/artist/...).');
      return;
    }
    if (btn) { btn.disabled = true; setBtnText(btn, 'FETCHING...'); }
    try {
      const d = await apiJson('/api/admin/fetch-spotify-artist', { url });
      if (d.name) document.getElementById('cmsArtName').value = d.name;
      if (d.genre && !document.getElementById('cmsArtRole').value.trim()) {
        document.getElementById('cmsArtRole').value = d.genre;
      }
      if (d.bio) document.getElementById('cmsArtBio').value = d.bio;
      if (d.image) {
        const purl = document.getElementById('cmsArtPhotoUrl');
        const pimg = document.getElementById('cmsArtPhotoPreview');
        const pwrap = document.getElementById('cmsArtPreviewWrap');
        if (purl) purl.value = d.image;
        if (pimg) pimg.src = d.image;
        if (pwrap) pwrap.style.display = 'flex';
      }
      showAlert(alertEl, 'success', `✓ Data Spotify Artist "${esc(d.name)}" berhasil dideteksi (Nama, Foto &amp; Bio)!`);
    } catch (err) {
      if (!silent) showAlert(alertEl, 'error', esc(err.message));
    } finally {
      if (btn) { btn.disabled = false; setBtnText(btn, 'FETCH SPOTIFY'); }
    }
  }
  const fetchSpArtBtn = document.getElementById('cmsFetchSpotifyArtBtn');
  if (fetchSpArtBtn) fetchSpArtBtn.addEventListener('click', () => runCmsSpotifyArtistFetch(false));
  const cmsArtSpInp = document.getElementById('cmsArtSpotify');
  if (cmsArtSpInp) {
    cmsArtSpInp.addEventListener('change', () => {
      if (/open\.spotify\.com\/artist\//i.test(cmsArtSpInp.value)) runCmsSpotifyArtistFetch(true);
    });
  }

  document.getElementById('cmsArtistsList').addEventListener('click', async e => {
    const mvBtn = e.target.closest('[data-cms-art-move]');
    if (mvBtn) {
      mvBtn.disabled = true;
      const res = await apiJson('/api/admin/site/reorder', {
        type: 'artists', id: mvBtn.dataset.id, direction: mvBtn.dataset.cmsArtMove,
      });
      SITE = res.site;
      renderCatalogs();
      renderAdminCmsLists();
      return;
    }
    const editBtn = e.target.closest('[data-cms-art-edit]');
    if (editBtn) {
      const a = SITE.artists.find(x => x.id === editBtn.dataset.cmsArtEdit);
      if (!a) return;
      resetCmsArtistForm();
      document.getElementById('cmsArtFormHeading').textContent = 'EDIT ARTIST: ' + a.name;
      document.getElementById('cmsArtId').value = a.id;
      document.getElementById('cmsArtName').value = a.name || '';
      document.getElementById('cmsArtDivision').value = a.division || 'Two-Twenty Volt Records';
      document.getElementById('cmsArtRole').value = a.role || '';
      document.getElementById('cmsArtIg').value = a.ig || '';
      document.getElementById('cmsArtSpotify').value = a.spotify || '';
      const purl = document.getElementById('cmsArtPhotoUrl');
      const pimg = document.getElementById('cmsArtPhotoPreview');
      const pwrap = document.getElementById('cmsArtPreviewWrap');
      if (purl) purl.value = a.photo || '';
      if (pimg && a.photo) pimg.src = a.photo;
      if (pwrap) pwrap.style.display = a.photo ? 'flex' : 'none';
      const syncChk = document.getElementById('cmsArtSyncSpotify');
      if (syncChk) syncChk.checked = Boolean(a.syncSpotify);
      syncArtSpotifyToggleUI();
      document.getElementById('cmsArtBio').value = a.bio || '';
      document.getElementById('cmsArtTracks').value = Array.isArray(a.tracks) ? a.tracks.join('\n') : '';
      document.getElementById('cmsArtClearAudioWrap').style.display = a.audioUrl ? 'flex' : 'none';
      document.getElementById('cmsArtistForm').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    const delBtn = e.target.closest('[data-cms-art-del]');
    if (delBtn) {
      if (!confirm('Hapus artist ini dari roster publik Tab Artists?')) return;
      const res = await apiJson('/api/admin/site/artist/delete', { id: delBtn.dataset.cmsArtDel });
      SITE = res.site;
      renderCatalogs();
      renderAdminCmsLists();
      loadAdminStats();
    }
  });

  document.getElementById('cmsArtistForm').addEventListener('submit', async e => {
    e.preventDefault();
    const alertEl = document.getElementById('cmsArtAlert');
    const btn = document.getElementById('cmsArtSaveBtn');
    btn.disabled = true;
    try {
      const fd = new FormData(e.target);
      if (currentUser && currentUser.role === 'division_manager') {
        fd.set('division', currentUser.division || 'Two-Twenty Volt Records');
      }
      const res = await uploadFormWithProgress('/api/admin/site/artist', fd);
      SITE = res.site;
      renderCatalogs();
      renderAdminCmsLists();
      loadAdminStats();
      resetCmsArtistForm();
      showAlert(alertEl, 'success', '✓ Data Artist, Divisi &amp; Foto berhasil diperbarui di Website!');
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById('cmsAboutForm').addEventListener('submit', async e => {
    e.preventDefault();
    const alertEl = document.getElementById('cmsAboutAlert');
    const stats = [];
    for (let i = 0; i < 4; i++) {
      stats.push({
        num: document.getElementById('abStatNum' + i).value.trim(),
        label: document.getElementById('abStatLbl' + i).value.trim(),
      });
    }
    const payload = {
      eyebrow: document.getElementById('abFormEyebrow').value.trim(),
      title: document.getElementById('abFormTitle').value.trim(),
      lead: document.getElementById('abFormLead').value.trim(),
      para1: document.getElementById('abFormPara1').value.trim(),
      para2: document.getElementById('abFormPara2').value.trim(),
      stats,
      hqTitle: document.getElementById('abFormHqTitle').value.trim(),
      hqDesc: document.getElementById('abFormHqDesc').value.trim(),
      hqContact: document.getElementById('abFormHqContact').value.trim(),
      instagram: document.getElementById('abFormIg').value.trim(),
      youtube: document.getElementById('abFormYt').value.trim(),
      spotify: document.getElementById('abFormSp').value.trim(),
      tiktok: document.getElementById('abFormTt').value.trim(),
    };
    try {
      const res = await apiJson('/api/admin/site/about', payload);
      SITE = res.site;
      renderCatalogs();
      showAlert(alertEl, 'success', '✓ Data Tab About &amp; Kontak Resmi berhasil diperbarui!');
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    }
  });

  // -------------------- 6. ARTIST & ADMIN ACCOUNTS MANAGEMENT
  document.getElementById('genPwBtn').addEventListener('click', () => {
    const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'TTVR-';
    for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)];
    document.getElementById('newArtistPw').value = out;
  });

  async function loadAdminUsers() {
    const { users } = await apiJson('/api/admin/users');
    document.getElementById('adminUsersList').innerHTML = (users || []).map(u => `
      <div class="admin-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px">
        <div>
          <div class="mono" style="color:var(--gray-400)">${esc(u.email || ('@' + u.username))} • ROLE: ${esc(u.role.toUpperCase())} • DIVISI: <strong style="color:var(--white)">${esc(u.division || 'Two-Twenty Volt Records')}</strong></div>
          <div style="font-family:var(--font-display);font-size:1.9rem;line-height:1.05">${esc(u.name)}</div>
          <span class="status-pill ${u.active ? 'approved' : ''}">${u.active ? 'AKTIF' : 'DINONAKTIFKAN'}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          ${currentUser && currentUser.role === 'admin' ? `
          <select class="select" data-udiv="${esc(u.id)}" style="width:auto;padding:7px 30px 7px 10px;font-size:0.75rem" title="Ubah Divisi Akun">
            <option value="Two-Twenty Volt Records" ${(u.division || 'Two-Twenty Volt Records') === 'Two-Twenty Volt Records' ? 'selected' : ''}>Two-Twenty Volt Records</option>
            <option value="Haze Division" ${u.division === 'Haze Division' ? 'selected' : ''}>Haze Division</option>
            <option value="Juvenile Dragonian" ${u.division === 'Juvenile Dragonian' ? 'selected' : ''}>Juvenile Dragonian</option>
          </select>` : ''}
          <button type="button" class="btn btn-outline btn-sm" data-uact="reset" data-uid="${esc(u.id)}">RESET PW</button>
          ${u.role !== 'admin' ? `
            <button type="button" class="btn btn-outline btn-sm" data-uact="toggle" data-uid="${esc(u.id)}">${u.active ? 'SUSPEND' : 'AKTIFKAN'}</button>
            <button type="button" class="btn btn-outline btn-sm" data-uact="delete" data-uid="${esc(u.id)}">HAPUS</button>
          ` : ''}
        </div>
      </div>
    `).join('');
  }

  document.getElementById('adminUsersList').addEventListener('change', async e => {
    const sel = e.target.closest('[data-udiv]');
    if (!sel) return;
    try {
      await apiJson('/api/admin/users/update', { id: sel.dataset.udiv, action: 'division', division: sel.value });
      await loadAdminUsers();
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById('adminUsersList').addEventListener('click', async e => {
    const btn = e.target.closest('[data-uact]');
    if (!btn) return;
    const id = btn.dataset.uid;
    const action = btn.dataset.uact;
    try {
      if (action === 'reset') {
        const pw = prompt('Masukkan password baru untuk akun ini (minimal 8 karakter):');
        if (!pw) return;
        await apiJson('/api/admin/users/update', { id, action: 'reset', password: pw });
        alert('✓ Password berhasil direset.');
      } else if (action === 'delete') {
        if (!confirm('Hapus akun ini secara permanen?')) return;
        await apiJson('/api/admin/users/update', { id, action: 'delete' });
      } else {
        await apiJson('/api/admin/users/update', { id, action });
      }
      await Promise.all([loadAdminUsers(), loadAdminStats()]);
    } catch (err) {
      alert(err.message);
    }
  });

  document.getElementById('createArtistForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target;
    const alertEl = document.getElementById('userAlert');
    alertEl.className = 'alert-box';
    const isDivMgr = Boolean(currentUser && currentUser.role === 'division_manager');
    const payload = {
      name: f.name.value.trim(),
      email: f.email.value.trim().toLowerCase(),
      password: f.password.value,
      role: isDivMgr ? 'artist' : f.role.value,
      division: isDivMgr ? (currentUser.division || 'Two-Twenty Volt Records') : f.division.value,
    };
    try {
      await apiJson('/api/admin/users', payload);
      const portalUrl = window.location.origin;
      const shareMsg = `TWO-TWENTY VOLT RECORDS • PORTAL ACCESS\nNama: ${payload.name}\nDivisi: ${payload.division}\nRole: ${payload.role.toUpperCase()}\nWebsite: ${portalUrl}\nEmail: ${payload.email}\nPassword: ${payload.password}`;
      document.getElementById('credShareText').textContent = shareMsg;
      document.getElementById('credShareBox').classList.add('show');
      f.reset();
      syncAdminRoleScope();
      await Promise.all([loadAdminUsers(), loadAdminStats()]);
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    }
  });

  document.getElementById('copyCredBtn').addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById('credShareText').textContent);
    const btn = document.getElementById('copyCredBtn');
    setBtnText(btn, '✓ TERSALIN');
    setTimeout(() => { setBtnText(btn, 'SALIN AKSES LOGIN'); }, 1800);
  });

  document.getElementById('adminPwForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target;
    const alertEl = document.getElementById('adminPwAlert');
    try {
      await apiJson('/api/account/password', { current: f.current.value, next: f.next.value });
      f.reset();
      showAlert(alertEl, 'success', '✓ Password Admin berhasil diperbarui.');
    } catch (err) {
      showAlert(alertEl, 'error', esc(err.message));
    }
  });

  function syncAdminRoleScope() {
    const isDivMgr = Boolean(currentUser && currentUser.role === 'division_manager');
    const divName = (currentUser && currentUser.division) || 'Two-Twenty Volt Records';
    const eyebrow = document.getElementById('adminConsoleEyebrow');
    const title = document.getElementById('adminConsoleTitle');
    const sub = document.getElementById('adminConsoleSub');
    if (eyebrow && title && sub) {
      if (isDivMgr) {
        eyebrow.textContent = `DIVISION CONTROL • ${divName.toUpperCase()}`;
        title.textContent = 'DIVISION CONSOLE';
        sub.textContent = `KELOLA AKUN ARTIST & HALAMAN ARTIST KHUSUS DIVISI ${divName.toUpperCase()}`;
      } else {
        eyebrow.textContent = 'EXECUTIVE CONTROL • TWO-TWENTY VOLT RECORDS & HAZE DIVISION';
        title.textContent = 'LABEL ADMIN CONSOLE';
        sub.textContent = (I18N[currentLang] || I18N.id).adm_sub || 'KELOLA DEMO, SUBMIT MUSIC, KATALOG RELEASES, ROSTER ARTISTS, ABOUT & AKUN';
      }
    }

    ['stNewDemos', 'stDemos', 'stReleases', 'stCatalogReleases'].forEach(id => {
      const kpi = document.getElementById(id)?.closest('.admin-kpi');
      if (kpi) kpi.style.display = isDivMgr ? 'none' : '';
    });

    const allowedForDivMgr = ['cms-artists', 'cms-profiles', 'users'];
    const subTabs = document.querySelectorAll('#adminSubTabs [data-atab]');
    let activeAllowed = false;
    subTabs.forEach(btn => {
      const ok = !isDivMgr || allowedForDivMgr.includes(btn.dataset.atab);
      btn.style.display = ok ? '' : 'none';
      if (ok && btn.classList.contains('active')) activeAllowed = true;
    });
    if (isDivMgr && !activeAllowed) {
      const firstBtn = document.querySelector('#adminSubTabs [data-atab="cms-artists"]');
      if (firstBtn) firstBtn.click();
    }

    const cmsDiv = document.getElementById('cmsArtDivision');
    if (cmsDiv) {
      if (isDivMgr) { cmsDiv.value = divName; cmsDiv.disabled = true; }
      else { cmsDiv.disabled = false; }
      if (cmsDiv._syncCombo) cmsDiv._syncCombo();
    }
    const createForm = document.getElementById('createArtistForm');
    if (createForm) {
      if (createForm.role) {
        if (isDivMgr) { createForm.role.value = 'artist'; createForm.role.disabled = true; }
        else { createForm.role.disabled = false; }
        if (createForm.role._syncCombo) createForm.role.disabled = createForm.role.disabled;
        if (createForm.role._syncCombo) createForm.role._syncCombo();
      }
      if (createForm.division) {
        if (isDivMgr) { createForm.division.value = divName; createForm.division.disabled = true; }
        else { createForm.division.disabled = false; }
        if (createForm.division._syncCombo) createForm.division._syncCombo();
      }
    }
    requestAnimationFrame(syncFilterGliders);
  }

  async function loadAdminAll() {
    if (!currentUser || !['admin', 'division_manager'].includes(currentUser.role)) return;
    syncAdminRoleScope();
    renderAdminCmsLists();
    if (currentUser.role === 'division_manager') {
      await Promise.all([
        loadAdminStats(),
        loadAdminUsers(),
        loadAdminProfiles(),
      ]).catch(() => {});
      return;
    }
    await Promise.all([
      loadAdminStats(),
      loadAdminDemos(),
      loadAdminSubmissions(),
      loadAdminUsers(),
      loadAdminProfiles(),
    ]).catch(() => {});
  }

  let ADMIN_PROFILES = [];
  function resetCmsProfForm() {
    const f = document.getElementById('cmsProfForm');
    if (!f) return;
    f.reset();
    document.getElementById('cmsProfId').value = '';
    document.getElementById('cmsProfHeading').textContent = 'CREATE / EDIT PROFILE PAGE';
    document.getElementById('cmsProfAlert').className = 'alert-box';
    const divSel = document.getElementById('cmsProfDivision');
    if (divSel && currentUser && currentUser.role === 'division_manager') {
      divSel.value = currentUser.division || 'Two-Twenty Volt Records';
      divSel.disabled = true;
      if (divSel._syncCombo) divSel._syncCombo();
    } else if (divSel) {
      divSel.disabled = false;
      if (divSel._syncCombo) divSel._syncCombo();
    }
  }
  const cmsProfResetBtn = document.getElementById('cmsProfResetBtn');
  if (cmsProfResetBtn) cmsProfResetBtn.addEventListener('click', resetCmsProfForm);

  async function loadAdminProfiles() {
    const box = document.getElementById('cmsProfilesList');
    if (!box) return;
    try {
      const d = await apiJson('/api/admin/profiles');
      ADMIN_PROFILES = d.profiles || [];
      window.__PROFILE_LINKS__ = ADMIN_PROFILES.map(p => ({ id: p.id, slug: p.slug, artistId: p.artistId || '', displayName: p.displayName }));
      // Populate owner dropdown from users list if available
      const ownerSel = document.getElementById('cmsProfOwner');
      if (ownerSel && ownerSel.options.length <= 1) {
        apiJson('/api/admin/users').then(ud => {
          const users = ud.users || [];
          ownerSel.innerHTML = '<option value="">(Auto / Unassigned)</option>' +
            users.map(u => `<option value="${esc(u.id)}">${esc(u.name)} (${esc(u.email || u.username)})</option>`).join('');
          if (ownerSel._syncCombo) ownerSel._syncCombo();
        }).catch(() => {});
      }
      box.innerHTML = ADMIN_PROFILES.length
        ? ADMIN_PROFILES.map(p => `
            <div class="admin-card" style="display:grid;grid-template-columns:58px 1fr auto;gap:14px;align-items:center">
              <img src="${esc(p.avatar || '/assets/logo-white.png')}" alt="${esc(p.displayName)}" style="width:58px;height:58px;border-radius:12px;object-fit:cover;border:1px solid var(--line)" />
              <div style="min-width:0">
                <div class="mono" style="color:var(--gray-400);font-size:0.64rem">/${esc(p.slug)} • ${esc(p.division || 'Two-Twenty Volt Records')}</div>
                <div style="font-family:var(--font-display);font-size:1.45rem;line-height:1.05">${esc(p.displayName)}</div>
                <div class="mono" style="color:var(--gray-500);font-size:0.62rem">${(p.socials || []).length} socials • ${(p.tracks || []).length} tracks</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                <a href="/${esc(p.slug)}" target="_blank" rel="noreferrer" class="btn btn-outline btn-sm">VIEW ↗</a>
                <button type="button" class="btn btn-outline btn-sm" data-prof-edit="${esc(p.id)}">EDIT</button>
                ${p.customLocked
                  ? `<span class="status-pill approved" title="Theme & URL slug locked; content is editable">CUSTOM THEME</span>`
                  : `<button type="button" class="btn btn-outline btn-sm" data-prof-del="${esc(p.id)}">HAPUS</button>`}
              </div>
            </div>
          `).join('')
        : '<div class="admin-card mono" style="color:var(--gray-400)">NO PROFILE PAGES YET.</div>';
    } catch {
      box.innerHTML = '<div class="admin-card mono" style="color:var(--gray-400)">FAILED TO LOAD PROFILE PAGES.</div>';
    }
  }

  const cmsProfilesList = document.getElementById('cmsProfilesList');
  if (cmsProfilesList) {
    cmsProfilesList.addEventListener('click', async e => {
      const editBtn = e.target.closest('[data-prof-edit]');
      if (editBtn) {
        const p = ADMIN_PROFILES.find(x => x.id === editBtn.dataset.profEdit);
        if (!p) return;
        document.getElementById('cmsProfId').value = p.id;
        document.getElementById('cmsProfSlug').value = p.slug || '';
        document.getElementById('cmsProfName').value = p.displayName || '';
        document.getElementById('cmsProfHandle').value = p.handle || '';
        document.getElementById('cmsProfRole').value = p.role || '';
        document.getElementById('cmsProfBio').value = p.bio || '';
        document.getElementById('cmsProfAvatarUrl').value = p.avatar || '';
        document.getElementById('cmsProfBannerUrl').value = p.banner || '';
        document.getElementById('cmsProfSocials').value = JSON.stringify(p.socials || [], null, 2);
        document.getElementById('cmsProfTracks').value = JSON.stringify(p.tracks || [], null, 2);
        const wmEl = document.getElementById('cmsProfWalkman');
        if (wmEl) wmEl.value = JSON.stringify(p.walkmanTracks || [], null, 2);
        document.getElementById('cmsProfCollabs').value = JSON.stringify(p.collaborators || [], null, 2);
        const divSel = document.getElementById('cmsProfDivision');
        if (divSel) { divSel.value = p.division || 'Two-Twenty Volt Records'; if (divSel._syncCombo) divSel._syncCombo(); }
        const ownerSel = document.getElementById('cmsProfOwner');
        if (ownerSel) { ownerSel.value = p.ownerUserId || ''; if (ownerSel._syncCombo) ownerSel._syncCombo(); }
        document.getElementById('cmsProfHeading').textContent = `EDIT: /${p.slug}`;
        document.getElementById('cmsProfForm').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      const delBtn = e.target.closest('[data-prof-del]');
      if (delBtn) {
        if (!confirm('Delete this profile page?')) return;
        try {
          await apiJson('/api/admin/profiles/delete', { id: delBtn.dataset.profDel });
          await loadAdminProfiles();
        } catch (err) { alert(err.message); }
      }
    });
  }

  const cmsProfForm = document.getElementById('cmsProfForm');
  if (cmsProfForm) {
    cmsProfForm.addEventListener('submit', async e => {
      e.preventDefault();
      const al = document.getElementById('cmsProfAlert');
      const btn = document.getElementById('cmsProfSaveBtn');
      btn.disabled = true;
      try {
        const fd = new FormData(e.target);
        if (currentUser && currentUser.role === 'division_manager') {
          fd.set('division', currentUser.division || 'Two-Twenty Volt Records');
        }
        const res = await uploadFormWithProgress('/api/admin/profiles', fd);
        resetCmsProfForm();
        await loadAdminProfiles();
        showAlert(al, 'success', `✓ Saved! Live at <a href="/${esc(res.profile.slug)}" target="_blank" style="text-decoration:underline;color:var(--white)">/${esc(res.profile.slug)} ↗</a>`);
      } catch (err) {
        showAlert(al, 'error', esc(err.message));
      } finally {
        btn.disabled = false;
      }
    });
  }

  async function loadMyCatalog() {
    if (!currentUser) return;
    document.getElementById('catalogAccountInfo').textContent = `${currentUser.name.toUpperCase()} (@${currentUser.username}) // ${currentUser.division || 'Two-Twenty Volt Records'}`;
    const relBox = document.getElementById('catalogMyReleasesList');
    const demoBox = document.getElementById('catalogMyDemosList');
    relBox.innerHTML = '<div class="mono" style="color:var(--gray-400)">LOADING CATALOG...</div>';
    try {
      const d = await apiJson('/api/my-catalog');
      const rels = d.releases || [];
      const demos = d.demos || [];
      let sumStreams = 0, sumListeners = 0, sumSaves = 0;
      rels.forEach(r => {
        const an = r.analytics || {};
        sumStreams += Number(an.streams) || 0;
        sumListeners += Number(an.listeners) || 0;
        sumSaves += Number(an.saves) || 0;
      });
      document.getElementById('catTotalStreams').textContent = sumStreams.toLocaleString();
      document.getElementById('catTotalListeners').textContent = sumListeners.toLocaleString();
      document.getElementById('catTotalSaves').textContent = sumSaves.toLocaleString();
      document.getElementById('catTotalReleases').textContent = String(rels.length);
      document.getElementById('catTotalDemos').textContent = String(demos.length);

      relBox.innerHTML = rels.length
        ? rels.map(r => {
            const an = r.analytics || {};
            return `
              <div class="admin-card" style="display:grid;grid-template-columns:84px 1fr;gap:18px;align-items:center">
                ${r.cover ? `<img src="${esc(mediaFileUrl(r.cover, 'img'))}" alt="${esc(r.releaseTitle)}" style="width:84px;height:84px;object-fit:cover;border:1px solid var(--line)" />` : `<div class="mono" style="width:84px;height:84px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:0.58rem;color:var(--gray-400);border:1px solid var(--line)">DESIGN<br/>REQUEST</div>`}
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
                    <div class="mono" style="color:var(--gray-400);font-size:0.66rem">${esc(r.code)} • ${esc(r.releaseType)} (${r.tracks} TRACKS) • ${esc(r.releaseDate)}</div>
                    <span class="status-pill ${esc(r.status)}">${esc(r.status)}</span>
                  </div>
                  <div style="font-family:var(--font-display);font-size:2rem;line-height:1;margin:4px 0">${esc(r.primaryArtist)} : ${esc(r.releaseTitle)}</div>
                  <div class="detail-meta-grid" style="margin:8px 0 0;grid-template-columns:repeat(auto-fit,minmax(120px,1fr))">
                    <div class="meta-kv"><span class="k">STREAMS</span><span class="v">${Number(an.streams || 0).toLocaleString()}</span></div>
                    <div class="meta-kv"><span class="k">LISTENERS</span><span class="v">${Number(an.listeners || 0).toLocaleString()}</span></div>
                    <div class="meta-kv"><span class="k">SAVES</span><span class="v">${Number(an.saves || 0).toLocaleString()}</span></div>
                    <div class="meta-kv"><span class="k">PLAYLISTS</span><span class="v">${Number(an.playlists || 0).toLocaleString()}</span></div>
                    <div class="meta-kv"><span class="k">TOP DSP</span><span class="v">${esc(an.topPlatform || 'Spotify')}</span></div>
                  </div>
                </div>
              </div>
            `;
          }).join('')
        : '<div class="admin-card mono" style="color:var(--gray-400)">NO RELEASES SUBMITTED YET.</div>';

      demoBox.innerHTML = demos.length
        ? demos.map(dm => `
            <div class="admin-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
              <div>
                <div class="mono" style="color:var(--gray-400);font-size:0.65rem">${esc(dm.code)} • ${esc(dm.division)} • ${fmtDate(dm.createdAt)}</div>
                <div style="font-family:var(--font-display);font-size:1.85rem;line-height:1;margin:4px 0">${esc(dm.artistName)} : ${esc(dm.title)}</div>
                ${dm.adminNote ? `<div style="font-size:0.82rem;color:var(--gray-300)"><strong>A&amp;R Note:</strong> ${esc(dm.adminNote)}</div>` : ''}
              </div>
              <span class="status-pill ${esc(dm.status)}">${esc(dm.status)}</span>
            </div>
          `).join('')
        : '<div class="admin-card mono" style="color:var(--gray-400)">NO DEMOS SUBMITTED UNDER THIS ACCOUNT YET.</div>';
    } catch {
      relBox.innerHTML = '<div class="mono">Failed to load catalog.</div>';
    }
  }
  document.getElementById('refreshCatalogBtn').addEventListener('click', loadMyCatalog);

  // ------------------------------------------------------------------ INITIALIZE APPLICATION
  const nowYear = String(new Date().getFullYear());
  document.getElementById('footerYear').textContent = nowYear;
  const pyInit = document.getElementById('pYearInput');
  const cyInit = document.getElementById('cYearInput');
  if (pyInit) pyInit.value = nowYear;
  if (cyInit) cyInit.value = nowYear;

  applyLang();
  renderCatalogs();

  Promise.all([
    loadSiteData(),
    checkSession(),
    fetch('/api/profiles').then(r => r.json()).then(d => { window.__PROFILE_LINKS__ = d.profiles || []; }).catch(() => {}),
  ]).then(() => {
    const params = new URLSearchParams(window.location.search);
    if (window.location.pathname.toLowerCase() === '/releaseform' || params.get('standalone') === '1') {
      document.documentElement.classList.add('standalone-mode');
    }
    if (params.get('login') === 'admin' || params.get('login') === '1' || window.location.pathname === '/login') {
      if (currentUser && ['admin', 'division_manager'].includes(currentUser.role) && params.get('login') === 'admin') {
        switchTab('admin', true, false);
        return;
      }
      if (!currentUser) openLoginModal();
    }
    const cleanPath = window.location.pathname.toLowerCase();
    const knownPaths = new Set([...Object.keys(PATH_TO_TAB), '/artist-hub', '/admin', '/login', '/releaseform', '/index.html']);
    let initialTab = params.get('tab') || PATH_TO_TAB[cleanPath] || (knownPaths.has(cleanPath) ? 'home' : '404');
    if (initialTab === 'admin' && (!currentUser || !['admin', 'division_manager'].includes(currentUser.role))) {
      initialTab = 'home';
      openLoginModal();
    }
    if (initialTab === 'release-form' && (!currentUser || !['artist', 'admin'].includes(currentUser.role))) {
      openLoginModal();
    }
    switchTab(initialTab, false, false);
    requestAnimationFrame(syncNavGlider);
    if (typeof syncAdminRoleScope === 'function') syncAdminRoleScope();
  }).finally(() => {
    setTimeout(hidePageLoader, 250);
  });
})();
