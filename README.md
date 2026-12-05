# TWO-TWENTY VOLT RECORDS • Official Music Label Website

Website resmi **Two-Twenty Volt Records** dan **Haze Division**, dilengkapi dengan:
1. **Home, Releases, Artists & About**: Showcase rilisan dengan pemutar musik asli maupun Studio Beat Preview, roster artist berdasarkan divisi resmi (**Two-Twenty Volt Records** dan **Haze Division**), switch bahasa `ID / EN` yang ringkas, serta transisi tab horizontal dengan *directional motion blur*.
2. **Tab Send Demo (`/demo`)**: Formulir kurasi publik A&R lengkap dengan identitas artist, pilihan divisi tujuan, kontak aktif (WhatsApp, Instagram, Discord, Email), judul lagu, catatan singkat, serta upload file audio dengan preview.
3. **Tab Release Form (`/release-form`)**: Tersembunyi dari pengunjung publik dan hanya muncul apabila login menggunakan **Akun Artist**. Mengikuti standar distribusi global seperti **DistroKid** dan **Symphonic Distribution** (format rilisan, jadwal & sinkronisasi zona waktu, pilihan DSP stores, YouTube Content ID & TikTok Commercial, UPC/ISRC, P-Line/C-Line, kredit legal Composer/Lyricist/Producer/Engineer, royalty splits, detik preview TikTok, lirik, dan pitching editorial DSP).
4. **Label Admin Console (`/admin`)**: Tersembunyi dari tab biasa dan hanya muncul pada **Akun Admin**. Dilengkapi fitur lengkap untuk:
   - Melihat detail pengirim **Submit Demo** dan **Submit Music / Release** beserta pemutar audio & unduhan master.
   - Mengganti musik, cover art, foto, divisi, dan seluruh teks/statistik pada tab **Releases**, **Artists**, dan **About** secara langsung (CMS).
   - Membuat serta mengelola akun login Artist & Admin.

## Cara Menjalankan di Windows

Klik 2x file **`START-SERVER.bat`** (atau jalankan lewat terminal):
```powershell
powershell -ExecutionPolicy Bypass -File .\server.ps1
```
Atau menggunakan **Node.js** (untuk hosting/VPS):
```bash
node server.js
```

Buka di browser: **`http://localhost:3000`**
