// Backend universal yt-dlp untuk TikTok/IG/FB/Twitter/dll — TANPA akses root:
// binary yt-dlp ikut terunduh otomatis via paket npm `youtube-dl-exec` (cukup npm install).
import { createRequire } from 'module'
const require = createRequire(import.meta.url)

let ydl = null
try { ydl = require('youtube-dl-exec') } catch {}

export const hasYtDlp = async () => !!ydl

export const ytdlpJson = async (url) => {
  if (!ydl) throw new Error('yt-dlp belum terpasang (npm install youtube-dl-exec)')
  return ydl(url, { dumpSingleJson: true, noWarnings: true, noPlaylist: true })
}

// ambil URL video/audio langsung (no watermark untuk TikTok: yt-dlp ambil versi asli)
export const ytdlpPick = (info, want = 'video') => {
  const fmts = (info.formats || []).filter(f => f.url && (want === 'audio' ? (f.acodec || '').startsWith('mp4a') || f.ext === 'm4a' || f.ext === 'mp3' : (f.vcodec || '').startsWith('avc')))
  const best = fmts.sort((a, b) => (b.filesize || b.tbr || 0) - (a.filesize || a.tbr || 0))[0] || (info.formats || []).filter(f => f.url).pop()
  if (!best) throw new Error('Format tidak tersedia')
  return { url: best.url, ext: best.ext || info.ext, title: info.title, thumbnail: info.thumbnail }
}
