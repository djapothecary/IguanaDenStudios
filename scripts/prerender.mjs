// Writes the rendered page into dist/index.html, so crawlers and link previews
// see real content without running JavaScript. Runs as part of `npm run build`.
import { readFile, rm, writeFile } from 'node:fs/promises'

const page = new URL('../dist/index.html', import.meta.url)
const serverDir = new URL('../dist-ssr/', import.meta.url)
const placeholder = '<div id="root"></div>'

const { render } = await import(new URL('entry-server.js', serverDir).href)
const html = await readFile(page, 'utf8')
if (!html.includes(placeholder)) {
  throw new Error(`dist/index.html has no ${placeholder} to fill`)
}
await writeFile(page, html.replace(placeholder, () => `<div id="root">${render()}</div>`))
await rm(serverDir, { recursive: true })
console.log('Pre-rendered dist/index.html')
