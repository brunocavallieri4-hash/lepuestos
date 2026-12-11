export const site = {
  name: 'Lepuestos',
  url: 'https://lepuestos.com.ar',
  tagline: 'Repuestos para autos chinos, con envío a todo el país',
  whatsapp: '5493510000000',
  whatsappDisplay: '+54 9 351 000-0000',
  email: 'ventas@lepuestos.com.ar',
  city: 'Córdoba, Argentina',
  address: 'Córdoba Capital, Córdoba',
  responseTime: 'dentro de las 24 hs hábiles',
  hours: 'Lunes a viernes de 9 a 18 hs · Sábados de 9 a 13 hs',
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export function mailtoUrl(subject: string, body: string, cc?: string) {
  const params = new URLSearchParams({ subject, body })
  if (cc) params.set('cc', cc)
  return `mailto:${site.email}?${params.toString().replace(/\+/g, '%20')}`
}
