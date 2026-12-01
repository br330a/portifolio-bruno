import { profile } from './portfolio.js'

const message = 'Olá, Bruno! Conheci seu portfólio e gostaria de conversar.'

export const contact = Object.freeze({
  email: profile.email,
  mailto: `mailto:${profile.email}`,
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`,
  whatsappNumber: profile.whatsappNumber,
  whatsapp: `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(message)}`,
})
