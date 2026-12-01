import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { projectImages } from '../src/data/projectImages.js'
import { selectedProjects } from '../src/data/portfolio.js'

test('cinco imagens de projetos possuem arquivos JPEG e descrição acessível', () => {
  assert.deepEqual(Object.keys(projectImages).sort(), ['advanced-pilates', 'amparo', 'isite', 'ritmo', 'studylens'])
  for (const [id, image] of Object.entries(projectImages)) {
    assert.ok(selectedProjects.some(project => project.id === id))
    assert.ok(image.alt && image.width > 0 && image.height > 0)
    const file = readFileSync(new URL(`../public${image.src}`, import.meta.url))
    assert.equal(file.subarray(0, 3).toString('hex'), 'ffd8ff')
  }
})

test('StudyLens preserva orientação vertical e Amparo explicita origem ilustrativa', () => {
  assert.ok(projectImages.studylens.portrait)
  assert.ok(projectImages.studylens.height > projectImages.studylens.width)
  assert.match(projectImages.amparo.caption, /gerada por IA.*não é uma captura real/)
  const ui = readFileSync(new URL('../src/components/ProfessionalPortfolio.jsx', import.meta.url), 'utf8')
  assert.match(ui, /projectImages\[project\.id\]\?\.caption/)
  assert.match(ui, /minitti-crm-redacted\.webp/)
})
