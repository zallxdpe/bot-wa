// Path ffmpeg TANPA root: pakai binary bawaan paket npm `ffmpeg-static`.
// Kalau paket nggak ada (mis. panel nge-block postinstall), fallback ke ffmpeg di PATH.
import fs from 'fs'
const require = (await import('module')).createRequire(import.meta.url)
// prioritas: binary dari npm (@ffmpeg-installer/ffmpeg, ikut npm install, tanpa root) -> ffmpeg di PATH
export const FFMPEG_PATH = (() => {
  try { return require('@ffmpeg-installer/ffmpeg').path } catch {}
  try { return require('ffmpeg-static') } catch {}
  return 'ffmpeg'
})()
export const hasFfmpeg = async () => {
  try { await execFfmpeg(['-version']) ; return true } catch { return false }
}
const { execFile } = await import('child_process')
export const execFfmpeg = (args, timeoutMs = 120000) => new Promise((res, rej) =>
  execFile(FFMPEG_PATH, args, { timeout: timeoutMs }, (e, so, se) => e ? rej(new Error((se || '').split('\n').pop())) : res(se || so)))
