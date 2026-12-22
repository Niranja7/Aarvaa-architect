// SAMPLE contact details — replace with the company's real information.
export const contact = {
  phone: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
  email: 'hello@your-domain.example',
  address: 'Your Office Address, Street Name, City, State - 000000',
  whatsapp: 'https://wa.me/910000000000?text=Hello%20AARVAA%2C%20I%20would%20like%20to%20discuss%20my%20project.',
  mapsEmbed: '', // Paste a Google Maps embed URL here to replace the placeholder
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    linkedin: 'https://linkedin.com/',
    youtube: 'https://youtube.com/',
  },
}

// Builds a WhatsApp chat link with a pre-filled message.
export const whatsappLink = (message = 'Hello AARVAA, I would like to discuss my project.') =>
  `https://wa.me/910000000000?text=${encodeURIComponent(message)}`
