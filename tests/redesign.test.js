import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { selectedProjects } from '../src/data/portfolio.js'
import { projectImages } from '../src/data/projectImages.js'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')

test('páginas profissionais e comerciais são módulos independentes', () => {
  const app = read('../src/App.jsx')
  for (const file of ['Home', 'Projects', 'ProjectDetails', 'About', 'Services']) {
    assert.ok(app.includes(`./pages/${file}.jsx`))
    assert.ok(existsSync(new URL(`../src/pages/${file}.jsx`, import.meta.url)))
  }
})

test('estudos de caso apresentam links antes da imagem e navegação entre projetos', () => {
  const ui = read('../src/pages/ProjectDetails.jsx')
  assert.ok(ui.indexOf('<ProjectLinks project=') < ui.indexOf('<ProjectCover project='))
  for (const project of selectedProjects) assert.ok(ui.includes(project.id))
  assert.match(ui, /projectPath\(previous.id\)/)
  assert.match(ui, /projectPath\(next.id\)/)
})

test('recursos responsivos possuem dimensões válidas e arquivos WebP', () => {
  for (const image of Object.values(projectImages).filter(image => image.small)) {
    assert.ok(image.smallWidth > 0 && image.smallWidth < image.width)
    const file = readFileSync(new URL(`../public${image.small}`, import.meta.url))
    assert.equal(file.subarray(0, 4).toString(), 'RIFF')
    assert.equal(file.subarray(8, 12).toString(), 'WEBP')
  }
})

test('contatos permanecem disponíveis na navbar e o menu expõe seu estado', () => {
  const app = read('../src/App.jsx')
  assert.match(app, /<div className="header-actions">\s*<SocialLinks/)
  assert.match(app, /aria-expanded=\{menuOpen\}/)
  assert.match(app, /aria-controls="main-navigation"/)
})
