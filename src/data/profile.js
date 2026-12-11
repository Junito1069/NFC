export const profileConfig = {
  whatsapp: {
    label: 'WhatsApp',
    url: 'https://wa.me/18298502170',
  },
  instagram: {
    label: 'Instagram',
    username: '@jbmweb_shop',
    url: 'https://www.instagram.com/jbmweb_shop?hvrq=M3ZnOTl0dWJudDc2&utm_source=qr',
  },
  tiktok: {
    label: 'TikTok',
    username: '@jbmweb_shop',
    url: 'https://www.tiktok.com/@jbmweb_shop',
  },
  contactForm: null,
  location: null,
  website: null,
}

export const profileLinks = [
  { id: 'whatsapp', label: profileConfig.whatsapp.label, text: 'wa.me/18298502170', icon: 'whatsapp', url: profileConfig.whatsapp.url },
  { id: 'contact', label: 'Formulario de contacto', text: 'No configurado', icon: 'form', url: profileConfig.contactForm },
  { id: 'location', label: 'Ubicación', text: 'No configurada', icon: 'pin', url: profileConfig.location },
  { id: 'instagram', label: profileConfig.instagram.label, text: profileConfig.instagram.username, icon: 'instagram', url: profileConfig.instagram.url },
  { id: 'website', label: 'Página web', text: profileConfig.website ? 'Visitar sitio web' : 'No configurada', icon: 'globe', url: profileConfig.website },
]
