// Generates one 1200x630 share card per project into public/static/og/<id>.png, plus the
// home card (public/static/twitter-card.png) and the default card (public/static/1200x630.png).
// Reads frontmatter from src/content/projects/*, fills scripts/og-template.html and renders it
// with a local Chrome/Chromium (no npm dependencies). Run `npm run og` after adding or
// editing a project, then commit the PNGs. Set CHROME_PATH if Chrome is not auto-detected.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, extname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const projectsDir = join(root, 'src/content/projects')
const outDir = join(root, 'public/static/og')

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((p) => p && existsSync(p))
if (!chrome) {
  console.error('No Chrome or Chromium found. Set CHROME_PATH and run again.')
  process.exit(1)
}

// Minimal frontmatter reader for the simple `key: value` lines these files use.
function readFrontmatter(file) {
  const text = readFileSync(file, 'utf8')
  const match = text.match(/^---\n([\s\S]*?)\n---/)
  const data = {}
  for (const line of (match?.[1] ?? '').split('\n')) {
    const m = line.match(/^([A-Za-z]+):\s*(.+)$/)
    if (!m || line.trimStart().startsWith('#')) continue
    const raw = m[2].trim()
    try {
      data[m[1]] = JSON.parse(raw)
    } catch {
      data[m[1]] = raw.replace(/^['"]|['"]$/g, '')
    }
  }
  return data
}

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

mkdirSync(outDir, { recursive: true })
const template = readFileSync(join(root, 'scripts/og-template.html'), 'utf8')
const fonts = pathToFileURL(join(root, 'public/fonts')).href
const assets = pathToFileURL(join(root, 'src/assets/doodles')).href

function render({ name, caption = '', facts = '', out, nameSize = 120 }) {
  // Roughly how many lines the name takes in the 760px column at this size.
  const lines = Math.ceil((String(name).length * nameSize * 0.48) / 760)
  const html = template
    .replaceAll('{{fonts}}', fonts)
    .replaceAll('{{assets}}', assets)
    .replaceAll('{{nameSize}}', String(nameSize))
    .replaceAll('{{captionTop}}', String(196 + nameSize * Math.min(lines, 2) + 26))
    .replaceAll('{{name}}', escapeHtml(name))
    .replaceAll('{{caption}}', escapeHtml(caption))
    .replaceAll('{{facts}}', facts)
  const tmp = join(tmpdir(), `og-${basename(out, '.png')}.html`)
  writeFileSync(tmp, html)
  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--run-all-compositor-stages-before-draw',
    '--window-size=1200,630',
    `--screenshot=${out}`,
    pathToFileURL(tmp).href,
  ], { stdio: 'ignore' })
  console.log(`wrote ${out.replace(root + '/', '')}`)
}

for (const file of readdirSync(projectsDir).filter((f) => /\.mdx?$/.test(f))) {
  const id = basename(file, extname(file))
  const p = readFrontmatter(join(projectsDir, file))
  if (!p.name) continue

  const when = p.year ?? p.status
  const facts = `<b>${escapeHtml(p.name)}</b> &middot; ${escapeHtml([p.role, when].filter(Boolean).join(' '))}`
  const len = String(p.name).length
  const nameSize = len > 12 ? 104 : 128
  render({ name: p.name, caption: p.caption ?? '', facts, nameSize, out: join(outDir, `${id}.png`) })
}

const home = {
  name: "Hello! I'm Rohan,",
  caption: 'I build backends that stay calm under load.',
  facts: '<b>SWE at TechCrafter</b> &middot; Open to projects',
  nameSize: 84,
}
render({ ...home, out: join(root, 'public/static/twitter-card.png') })
render({ ...home, out: join(root, 'public/static/1200x630.png') })
