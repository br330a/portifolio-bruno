import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { profile, selectedProjects, skillGroups } from '../src/data/portfolio.js'
import { DEFAULT_SITE_URL, normalizeSiteUrl } from '../scripts/site-url.mjs'

test('projetos selecionados têm identidade única e conteúdo completo', () => {
  assert.equal(selectedProjects.length, 6)
  assert.equal(new Set(selectedProjects.map(project => project.id)).size, selectedProjects.length)
  for (const project of selectedProjects) {
    assert.ok(project.name && project.kind && project.description && project.contribution)
    assert.ok(project.tags.length > 0)
    for (const link of project.links) assert.equal(new URL(link.url).protocol, 'https:')
  }
})

test('CRM privado não expõe link para repositório ou aplicação', () => {
  const crm = selectedProjects.find(project => project.id === 'minitti-crm')
  assert.match(crm.kind, /Privado/)
  assert.deepEqual(crm.links, [])
})

test('Amparo e resultados históricos possuem contexto e limitações', () => {
  assert.match(selectedProjects.find(project => project.id === 'amparo').evidence, /não é dispositivo médico/)
  assert.match(selectedProjects.find(project => project.id === 'advanced-pilates').evidence, /avaliação anterior/)
})

test('currículo existe e possui assinatura PDF', () => {
  const path = new URL(`../public${profile.resume}`, import.meta.url)
  assert.ok(existsSync(path))
  assert.equal(readFileSync(path).subarray(0, 5).toString(), '%PDF-')
})

test('links profissionais HTTPS e competências sem frameworks não dominados', () => {
  assert.equal(new URL(profile.github).protocol, 'https:')
  assert.equal(new URL(profile.linkedin).protocol, 'https:')
  assert.doesNotMatch(skillGroups.flatMap(group => group.skills).join(' '), /Express|Node\.js|JWT/)
})

test('origem canônica padrão é válida e URLs com caminho ou segredos são rejeitadas', () => {
  assert.equal(normalizeSiteUrl(DEFAULT_SITE_URL), DEFAULT_SITE_URL)
  assert.equal(normalizeSiteUrl(`${DEFAULT_SITE_URL}/`), DEFAULT_SITE_URL)
  assert.throws(() => normalizeSiteUrl('https://example.com/path'))
  assert.throws(() => normalizeSiteUrl('https://user:secret@example.com'))
  assert.throws(() => normalizeSiteUrl('http://example.com'))
})

test('seções e links internos possuem destinos correspondentes no código', () => {
  const sources = ['../src/App.jsx', '../src/components/ProfessionalPortfolio.jsx', '../src/components/BriefingWizard.jsx', '../src/pages/Home.jsx', '../src/pages/Projects.jsx', '../src/pages/ProjectDetails.jsx', '../src/pages/About.jsx', '../src/pages/Services.jsx']
    .map(path => readFileSync(new URL(path, import.meta.url), 'utf8')).join('\n')
  const ids = new Set([...sources.matchAll(/\bid="([\w-]+)"/g)].map(match => match[1]))
  const links = [...sources.matchAll(/href="#([\w-]+)"/g)].map(match => match[1])
  for (const id of links) assert.ok(ids.has(id), `Destino ausente: ${id}`)
})
