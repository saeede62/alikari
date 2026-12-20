export const company = {
  name: 'ALIKARI',
  legalName: 'ALIKARI International Trading Co.',
  founded: 2009,
  email: 'info@alikari.com',
  exportEmail: 'export@alikari.com',
  importEmail: 'import@alikari.com',
  phone: '+98 21 8877 4455',
  phoneHref: '+982188774455',
  whatsapp: '+98 912 345 6789',
  whatsappHref: '989123456789',
  address: 'No. 12, Africa Boulevard, Tehran, Iran',
  hours: 'Saturday–Thursday · 09:00–18:00 (GMT+3:30)',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/alikari', short: 'in' },
    { label: 'Instagram', href: 'https://www.instagram.com/alikari', short: 'ig' },
    { label: 'WhatsApp', href: 'https://wa.me/989123456789', short: 'wa' },
  ],
}

export function whatsappLink(text) {
  return `https://wa.me/${company.whatsappHref}?text=${encodeURIComponent(text)}`
}

export function mailtoLink(subject, body) {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
