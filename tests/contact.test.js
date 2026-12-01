import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { contact } from '../src/data/contact.js'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')

test('WhatsApp direciona ao número correto com mensagem genérica', () => {
  const url = new URL(contact.whatsapp)
  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.pathname, '/5511995038969')
  assert.match(url.searchParams.get('text'), /portfólio/)
  assert.doesNotMatch(url.searchParams.get('text'), /negócio/)
})

test('e-mail local e Gmail utilizam o destinatário correto', () => {
  assert.equal(contact.mailto, 'mailto:brunogoncalvesminitti@gmail.com')
  const url = new URL(contact.gmail)
  assert.equal(url.origin, 'https://mail.google.com')
  assert.equal(url.searchParams.get('to'), contact.email)
  assert.equal(url.searchParams.get('view'), 'cm')
})

test('CTA, ícone flutuante, formulário e menu usam os contatos centralizados', () => {
  const ui = read('../src/components/ProfessionalPortfolio.jsx')
  const app = read('../src/App.jsx')
  assert.match(ui, /href=\{contact\.whatsapp\}[^>]*>Entrar em contato/)
  assert.match(ui, /href=\{contact\.mailto\}/)
  assert.match(ui, /href=\{contact\.gmail\}/)
  assert.match(ui, /clipboard\.writeText\(contact\.email\)/)
  assert.match(app, /className="whatsapp-float" href=\{contact\.whatsapp\}/)
  assert.match(read('../src/pages/Services.jsx'), /whatsappNumber=\{contact\.whatsappNumber\}/)
})
