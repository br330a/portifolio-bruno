import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { publicPages, navigation, resolvePage, projectPath, legacyDestination } from '../src/data/routes.js'
import { selectedProjects } from '../src/data/portfolio.js'

test('rotas públicas possuem caminhos únicos e navegação consistente', () => {
  assert.equal(navigation.length, 4)
  assert.equal(publicPages.length, 4 + selectedProjects.length)
  assert.equal(new Set(publicPages.map(page => page.path)).size, publicPages.length)
  for (const page of publicPages) {
    assert.equal(resolvePage(page.path), page)
    assert.equal(resolvePage(page.path.replace(/\/$/, '')), page)
    assert.ok(page.title && page.description)
  }
  assert.equal(resolvePage('/rota-errada/').id, 'not-found')
})
test('páginas individuais correspondem aos seis projetos sem expor CRM', () => {
  for (const project of selectedProjects) assert.equal(resolvePage(projectPath(project.id)).project, project)
  assert.deepEqual(resolvePage('/projetos/minitti-crm/').project.links, [])
  assert.ok(existsSync(new URL('../public/projects/minitti-crm-redacted.webp', import.meta.url)))
})
test('links antigos da página única preservam seus destinos', () => {
  for (const [hash, target] of [['#projetos','/projetos/'], ['#carreira','/sobre/#carreira'], ['#orcamento','/servicos/#orcamento'], ['#demonstracoes','/servicos/#demonstracoes']]) {
    assert.equal(legacyDestination('/', hash), target)
    assert.notEqual(resolvePage(target.split('#')[0]).id, 'not-found')
  }
  assert.equal(legacyDestination('/servicos/', '#orcamento'), null)
  assert.equal(legacyDestination('/', '#contato'), null)
  assert.equal(legacyDestination('/', '#inicio'), null)
})
