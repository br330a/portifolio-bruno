import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { normalizeSiteUrl } from './site-url.mjs'

// O sitemap usa a origem efetivamente emitida pelo Vite, inclusive se SITE_URL
// for definida em um arquivo .env. Evita divergência entre canonical e sitemap.
const dist = resolve('dist')
const html = await readFile(resolve(dist, 'index.html'), 'utf8')
const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"\s*\/?\s*>/i)?.[1]
const siteUrl = normalizeSiteUrl(canonical || '')

let robots = 'User-agent: *\nAllow: /\n'
if (siteUrl) {
  robots += `\nSitemap: ${siteUrl}/sitemap.xml\n`
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`
  await writeFile(resolve(dist, 'sitemap.xml'), sitemap)
  console.log(`SEO público configurado para ${siteUrl}`)
} else {
  await rm(resolve(dist, 'sitemap.xml'), { force: true })
  console.log('Build sem canonical: sitemap não gerado.')
}
await writeFile(resolve(dist, 'robots.txt'), robots)
