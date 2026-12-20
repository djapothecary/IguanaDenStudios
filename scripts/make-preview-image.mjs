// Draws public/preview.png, the 1200x630 card that LinkedIn and others show for
// the site. Run `npm run build` first, then `npm run preview-image`. Needs Chrome;
// set CHROME_PATH if it isn't in the usual Windows location.
import { execFileSync } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const chrome = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const page = await readFile(join(root, 'dist/index.html'), 'utf8')
const eye = page.match(/<svg class="eye"[\s\S]*?<\/svg>/)?.[0]
if (!eye) throw new Error('No eye artwork in dist/index.html. Run `npm run build` first.')

const font = async (path) =>
  `url(data:font/woff2;base64,${(await readFile(join(root, 'node_modules/@fontsource', path))).toString('base64')})`

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Display; src: ${await font('chakra-petch/files/chakra-petch-latin-600-normal.woff2')} }
@font-face { font-family: Mono; src: ${await font('ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2')} }
:root { --lime: #c6ff00; --pink: #f90086; --teal: #08fbcf }
body { margin: 0; width: 1200px; height: 630px; overflow: hidden; position: relative; background: #0a0a0a; color: #f2f4ee }
.eye { position: absolute; width: 760px; left: 560px; top: -65px; overflow: visible; filter: drop-shadow(0 0 22px rgb(198 255 0 / .2)) }
.text { position: absolute; left: 72px; top: 0; height: 630px; display: flex; flex-direction: column; justify-content: center }
h1 { margin: 0; font: 600 78px/1.08 Display; letter-spacing: -.02em }
p { margin: 0 0 28px; font: 500 25px/1.4 Mono; color: var(--lime) }
.brand { margin: 36px 0 0; font: 600 30px Display; color: #a9b0a2 }
</style><body>${eye}<div class="text"><p>David Waidmann<br>Enterprise AI Architect</p>
<h1>Enterprise C#<br>for AI that has<br>to behave.</h1><p class="brand">Iguana Den Studios</p></div>`

const work = await mkdtemp(join(tmpdir(), 'preview-image-'))
try {
  const source = join(work, 'card.html')
  await writeFile(source, html)
  execFileSync(chrome, [
    '--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--user-data-dir=${join(work, 'profile')}`, '--window-size=1200,630',
    `--screenshot=${join(root, 'public/preview.png')}`, pathToFileURL(source).href,
  ], { stdio: 'ignore', timeout: 60_000 })
  console.log('Wrote public/preview.png')
} finally {
  await rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
