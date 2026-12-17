# Zall Bot WA — Baileys, siap hosting panel Node.js

Bot WhatsApp berbasis [Baileys v7](https://github.com/WhiskeySockets/Baileys): downloader multi-platform, converter video→audio, sticker maker, group tools. **Dirancang untuk hosting panel Node.js biasa (Pterodactyl dkk.) — tanpa akses root:**

- yt-dlp tidak perlu di-install manual — binary ikut terunduh otomatis via paket npm `youtube-dl-exec`
- ffmpeg tidak perlu `apt install` — binary ikut dari paket npm `@ffmpeg-installer/ffmpeg`
- Login pakai **pairing code** di console — cocok untuk panel tanpa layar/scanner
- Node.js 20+ (cek di panel: `node -v`)

> Bot ini versi pemisahan dari [wa-bot](https://github.com/zallxdpe/wa-bot) (yang sekarang fokus bot Telegram monitor).

## Fitur

| Kategori | Perintah |
|---|---|
| **Downloader** | `yts` · `play` · `yta/ytmp3` · `ytv/ytmp4` · `tiktok/tt` · `tiktokmp3` · `instagram/igdl` · `facebook/fbdl` · `twitter/twtdl` · `pinterest/pin` · `mediafire/mf` · `gitclone` |
| **Converter** | `tomp3/toaudio` · `toptt` (voice note) · `tomp4` (sticker→video) · `toimg` (sticker→gambar) |
| **Sticker** | `s/sticker/sgif` · `take/steal` (ganti watermark) · `smeme` (meme sticker) |
| **Group** | `kick` `add` `promote` `demote` `hidetag` `totag` `delete` `poll` `antilink` (auto-kick) `welcome` `linkgc` `revoke` `group open/close` `setname` `setdesc` |
| **Tools** | `weather/cuaca` · `translate/tr` · `calc` · `qrcode` · `shortlink` · `ss/webshot` · `readmore` · `style/font` · `time` · `quotes/fakta` · `tomp3url` |
| **Owner** | `bc` · `join` · `leave` · `block/unblock` · `self/public` · `restart` |
| **Main** | `menu [kategori]` · `ping/runtime` · `owner` · `script` · `donate` |

Total **90 perintah termasuk alias** — angka jujur, bukan klaim 1000.

## Cara deploy di panel Node.js

1. Upload repo ini (atau clone) ke panel, Node.js version pilih 20+.
2. Jalankan `npm install` di folder bot — sekali ini saja, semua binary (yt-dlp, ffmpeg) ikut masuk `node_modules`.
3. Startup command: `node index.js` (atau `npm start`).
4. Environment variables:

| Variable | Isi | Wajib |
|---|---|---|
| `WA_OWNER` | nomor kamu, format `62xxx` | ✅ |
| `WA_PHONE` | nomor yang dipakai bot, format `62xxx` | ✅ |
| `WA_PAIRING` | `true` (default, pairing code di console) / `false` (QR) | — |
| `WA_BOTNAME` | nama bot | — |
| `WA_PREFIX` | prefix command, default `.` (bisa beberapa: `.,#`) | — |

5. Buka console panel — bot print **pairing code**. Di HP: WhatsApp → *Settings* → *Linked Devices* → *Link with phone number instead* → masukkan kode.
6. Folder `sessions/` harus persist (kalau panel restart file-nya hilang, bot minta pairing ulang). VPS lokal? cukup `node index.js`.

## Status pengujian (jujur)

**Terverifikasi jalan (dites live):**
- ✅ Install via `npm install` murni: `youtube-dl-exec` (binary yt-dlp) dan `@ffmpeg-installer/ffmpeg` (binary ffmpeg) masuk otomatis, tanpa root
- ✅ Pipeline yt-dlp end-to-end: probe metadata → pilih format → unduh (dites penuh di sandbox)
- ✅ YouTube **search** (Innertube HTTP, tanpa binary)
- ✅ Converter: `tomp3` video→mp3 pakai ffmpeg dari npm
- ✅ Sticker maker gambar→webp (sharp)
- ✅ Handler + semua 90 perintah termuat (`npm run check`)

**Kode ada, belum bisa diverifikasi live dari lingkungan build:**
- ⚠️ Login WhatsApp end-to-end — butuh nomor WA asli untuk pairing. Kode pairing udah ada di console.
- ⚠️ `ytv/yta/play` ke YouTube asli — extractor Innertube kadang kena bot-check YouTube tergantung IP hosting (fallback yt-dlp otomatis ikut). Di hosting residensial umumnya jalan.
- ⚠️ `tiktok` via api.tikwm.com & `instagram/facebook/twitter/pinterest` via yt-dlp — platform ini kadang minta cookies; kalau kena, tambah cookies yt-dlp di server.
- ⚠️ Sticker **animasi** (video/gif) & `smeme` teks — butuh font `DejaVu` di server untuk teks meme; tanpa font, sticker tetap jalan tapi teks meme kosong. Sticker animasi pakai fluent-ffmpeg yang sudah dipasangkan ke binary npm otomatis.

## Disclaimer

Protokol tidak resmi (WhatsApp Web). Akun bisa kena pembatasan/banned oleh Meta — pakai nomor sekunder, tanggung risiko sendiri. Downloader melanggar ToS platform masing-masing, untuk penggunaan pribadi.

## Atribusi

- [`baileys` v7](https://github.com/WhiskeySockets/Baileys) — protokol WhatsApp (MIT)
- [wa-sticker-formatter](https://github.com/shoko0903/sticker-formatter) — sticker (MIT)
- [youtube-dl-exec](https://github.com/pynezzz/youtube-dl-exec) · [yt-dlp](https://github.com/yt-dlp/yt-dlp) — engine downloader
- [@ffmpeg-installer/ffmpeg](https://github.com/kribblo/node-ffmpeg-installer) — binary ffmpeg via npm
- Struktur terinspirasi pola umum bot MD open-source — ditulis ulang dari nol

## License

MIT — [LICENSE](LICENSE)
