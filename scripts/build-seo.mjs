import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { normalizeSiteUrl } from './site-url.mjs'
import { navigation, publicPages } from '../src/data/routes.js'
import { selectedProjects, profile } from '../src/data/portfolio.js'
import { contact } from '../src/data/contact.js'

const dist = resolve('dist')
const template = await readFile(resolve(dist, 'index.html'), 'utf8')
const canonical = template.match(/<link\s+rel="canonical"\s+href="([^"]+)"\s*\/?\s*>/i)?.[1]
const siteUrl = normalizeSiteUrl(canonical || '')
const escapeHtml = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const nav = navigation.map(page => `<a href="${page.path}">${escapeHtml(page.label)}</a>`).join(' · ')
const projects = selectedProjects.map(project => `<li><a href="/projetos/${project.id}/">${escapeHtml(project.name)}</a></li>`).join('')
function pageFallback(page) {
  const extra = page.project ? `<p>${escapeHtml(page.project.contribution)}</p>${page.project.evidence ? `<p>${escapeHtml(page.project.evidence)}</p>` : ''}` : page.id === 'home' || page.id === 'projects' ? `<ul>${projects}</ul>` : page.id === 'about' ? `<p>Engenharia de Software na FIAP (2026–2029), robótica competitiva desde 2019 e mentoria voluntária FTC desde 2025.</p><a href="${profile.resume}">Currículo PDF</a>` : page.id === 'services' ? '<p>Sites institucionais, landing pages e reformulação de sites. O formulário de orçamento requer JavaScript.</p>' : ''
  return `<noscript><main style="max-width:760px;padding:32px;margin:auto;font-family:system-ui,sans-serif;color:#1a2622;background:#fff"><nav aria-label="Navegação">${nav}</nav><h1>${escapeHtml(page.title)}</h1><p>${escapeHtml(page.description)}</p>${extra}<p><a href="${escapeHtml(contact.whatsapp)}">WhatsApp</a> · <a href="${escapeHtml(contact.mailto)}">E-mail</a> · <a href="${escapeHtml(contact.gmail)}">Gmail</a> · <a href="${profile.github}">GitHub</a> · <a href="${profile.linkedin}">LinkedIn</a></p></main></noscript>`
}
function pageHtml(page) {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const url = siteUrl ? `${siteUrl}${page.path}` : ''
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${description}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, `$1${title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${description}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/i, `$1${title}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i, `$1${description}$2`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, pageFallback(page))
  if (url && page.id !== 'not-found') {
    html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${url}$2`)
      .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/i, `$1${url}$2`)
  } else {
    html = html.replace(/<link\s+rel="canonical"[^>]*>/i, '').replace(/<meta\s+property="og:url"[^>]*>/i, '')
  }
  if (page.id === 'not-found') html = html.replace(/(<meta\s+name="robots"\s+content=")[^"]*(")/i, '$1noindex, follow$2')
  return html
}
// Gera HTML de entrada real por rota, sem depender de fallback SPA ou roteador externo.
for (const page of publicPages) {
  const folder = resolve(dist, `.${page.path}`)
  await mkdir(folder, { recursive: true })
  await writeFile(resolve(folder, 'index.html'), pageHtml(page))
}
await writeFile(resolve(dist, '404.html'), pageHtml({ id: 'not-found', path: '/404.html', title: 'Página não encontrada | Bruno Minitti', description: 'Volte ao início para explorar o portfólio.' }))
let robots = 'User-agent: *\nAllow: /\n'
if (siteUrl) {
  robots += `\nSitemap: ${siteUrl}/sitemap.xml\n`
  const entries = publicPages.map(page => `  <url><loc>${escapeHtml(siteUrl + page.path)}</loc></url>`).join('\n')
  await writeFile(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`)
  console.log(`SEO público configurado para ${siteUrl} (${publicPages.length} páginas)`)
} else {
  await rm(resolve(dist, 'sitemap.xml'), { force: true })
  console.log('Build sem canonical: sitemap não gerado.')
}
await writeFile(resolve(dist, 'robots.txt'), robots)
