// Copies every project image from Behance into /public/work so the site can
// serve them from its own domain. Run: npm run fetch-images
// Then set USE_LOCAL_IMAGES = true in src/data/projects.js.
import { mkdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { projects } from '../src/data/projects.js'

const CDN = 'https://mir-s3-cdn-cf.behance.net'
const out = new URL('../public/work/', import.meta.url)
await mkdir(out, { recursive: true })

const jobs = []
for (const p of projects) {
  jobs.push([`${CDN}/projects/max_808/${p.cover}`, `cover-${p.cover}`])
  for (const img of p.images) {
    const file = typeof img === 'string' ? img : img.file
    const size = typeof img === 'string' ? 'max_1200' : img.size
    jobs.push([`${CDN}/project_modules/${size}/${file}`, file])
  }
}

let ok = 0
for (const [url, name] of jobs) {
  const dest = new URL(name, out)
  if (existsSync(dest)) { ok++; continue }
  const res = await fetch(url)
  if (!res.ok) { console.warn('Skipped', url, res.status); continue }
  await writeFile(dest, Buffer.from(await res.arrayBuffer()))
  ok++
  console.log('Saved', name)
}
console.log(`${ok}/${jobs.length} images in public/work`)
