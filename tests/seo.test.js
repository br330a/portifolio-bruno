import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { publicPages } from '../src/data/routes.js'

const script = fileURLToPath(new URL('../scripts/build-seo.mjs', import.meta.url))

test('sitemap e robots seguem canonical realmente emitido pelo build', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'portfolio-seo-'))
  try {
    await mkdir(join(cwd, 'dist'))
    const html = '<link rel="canonical" href="https://portfolio.example.com/" />'
    await writeFile(join(cwd, 'dist/index.html'), html)
    execFileSync(process.execPath, [script], { cwd })
    assert.match(await readFile(join(cwd, 'dist/sitemap.xml'), 'utf8'), /<loc>https:\/\/portfolio\.example\.com\/<\/loc>/)
    assert.match(await readFile(join(cwd, 'dist/robots.txt'), 'utf8'), /Sitemap: https:\/\/portfolio\.example\.com\/sitemap\.xml/)
    for (const page of publicPages) {
      const emitted = await readFile(join(cwd, 'dist', page.path, 'index.html'), 'utf8')
      assert.ok(emitted.includes(`href="https://portfolio.example.com${page.path}"`), page.path)
      assert.ok((await readFile(join(cwd, 'dist/sitemap.xml'), 'utf8')).includes(`<loc>https://portfolio.example.com${page.path}</loc>`))
    }
    assert.doesNotMatch(await readFile(join(cwd, 'dist/404.html'), 'utf8'), /rel="canonical"/)
    await writeFile(join(cwd, 'dist/index.html'), '<title>Sem canonical</title>')
    execFileSync(process.execPath, [script], { cwd })
    await assert.rejects(readFile(join(cwd, 'dist/sitemap.xml')), { code: 'ENOENT' })
    assert.doesNotMatch(await readFile(join(cwd, 'dist/robots.txt'), 'utf8'), /Sitemap:/)
  } finally {
    await rm(cwd, { recursive: true, force: true })
  }
})
