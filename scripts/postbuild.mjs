import { copyFileSync, existsSync, mkdirSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const outDir = 'out'
const nestedDir = join(outDir, '/docs')
const cloudflareAssets = ['_headers', '_redirects']

// need to move most things into /docs so they are served correctly
mkdirSync(nestedDir, { recursive: true })
for (const entry of readdirSync(outDir)) {
  if (entry === 'docs' || cloudflareAssets.includes(entry)) continue
  renameSync(join(outDir, entry), join(nestedDir, entry))
}

// copy cloudflare assets, but not into /docs, since they are managed by cloudflare
for (const file of cloudflareAssets) {
  const src = join('cloudflare', file)
  if (existsSync(src)) copyFileSync(src, join(outDir, file))
}

// build a sitemap
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return entry.name.startsWith('_') ? [] : files(path)
    return entry.name.endsWith('.html') ? [path] : []
  })
}

const routes = files(nestedDir)
  .map((file) => `/${relative(nestedDir, file).split(sep).join('/')}`.replace(/\.html$/, ''))
  .filter((route) => route !== '/404' && route !== '/500')
  .map((route) => (route === '/index' ? '/' : route.replace(/\/index$/, '')))
  .sort()

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>https://kettu.cc/docs${route}</loc></url>`).join('\n')}
</urlset>
`

writeFileSync(join(nestedDir, 'sitemap.xml'), sitemap)
