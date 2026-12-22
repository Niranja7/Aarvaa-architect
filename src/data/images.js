// Central image registry. Every image is used once across the site.
// Swap any URL for your own project photography when available.
const u = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=60`

export const images = {
  about: '/images/photo-1600585154340-be6161a56a0c.avif',
  aboutSmall: '/images/photo-1600607687939-ce8a6c25118c.avif',
  cta: u('photo-1600566753190-17f0baa2a6c3', 2200),

  services: {
    architecture: '/images/photo-1503387762-592deb58ef4e.avif',
    construction: '/images/photo-1504307651254-35680f356dfd.avif',
    interior: '/images/photo-1618221195710-dd6b41faaea6.avif',
    renovation: '/images/photo-1581578731548-c64695cc6952.avif',
    planning: '/images/photo-1586023492125-27b2c045efd7.avif',
  },

  projects: {
    independent: '/images/photo-1564013799919-ab600027ffc6.avif',
    villa: '/images/photo-1600596542815-ffad4c1539a9.avif',
    duplex: '/projects/duplex-house.jpg',
    traditional: '/projects/traditional-home.jpg',
    apartment: '/images/photo-1545324418-cc1a3fa10c00.avif',
    renovation: '/projects/home-renovation.jpg',
  },

  why: '/images/photo-1600047509807-ba8f99d2cdde.avif',
  whySmall: '/images/photo-1600566752355-35792bedcfea.avif',

  gallery: [
    { src: '/images/photo-1512917774080-9991f1c4c750.avif', alt: 'Contemporary villa with pool at dusk', tall: true },
    { src: '/images/photo-1600210492486-724fe5c67fb0.avif', alt: 'Warm modern living room interior' },
    { src: '/images/photo-1600573472592-401b489a3cdc.avif', alt: 'Clean white building elevation' },
    { src: '/images/photo-1600607688969-a5bfcd646154.avif', alt: 'Elegant bedroom interior', tall: true },
    { src: '/images/photo-1448630360428-65456885c650.avif', alt: 'Modern residential facade' },
    { src: '/images/photo-1600585152220-90363fe7e115.avif', alt: 'Home with landscaped garden' },
    { src: '/images/photo-1600121848594-d8644e57abab.avif', alt: 'Spacious kitchen design', tall: true },
    { src: '/images/photo-1523217582562-09d0def993a6.avif', alt: 'Architectural house exterior' },
  ],
}

// Inline SVG fallback shown if any remote image fails to load.
export const FALLBACK_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#F4F0E8"/><g fill="none" stroke="#C2A477" stroke-width="3"><path d="M300 380 400 220l100 160z"/><path d="M270 380h260M360 380v-60h80v60"/></g><text x="400" y="440" text-anchor="middle" font-family="Georgia,serif" font-size="22" letter-spacing="6" fill="#25231F">AARVAA</text></svg>`
  )
