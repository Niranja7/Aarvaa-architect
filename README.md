# AARVAA Architects & Builders — Website

React + Vite + Tailwind CSS + Framer Motion + Lucide React + React Router.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build
npm run preview
```

The `dist/` folder can be deployed to Netlify, Vercel, GitHub Pages or any static host.
For Netlify/Vercel, add a rewrite of all paths to `/index.html` so `/projects` works on refresh.

## Things to edit

| What | Where |
| --- | --- |
| Phone, email, address, WhatsApp, social links, Google Maps embed | `src/data/contact.js` |
| Project names, locations, descriptions | `src/data/projects.js` |
| Services text | `src/data/services.js` |
| All image URLs (swap for your own photos) | `src/data/images.js` |
| Testimonials (currently labelled samples) | `src/components/Testimonials.jsx` |
| About-section statistics (sample numbers) | `src/components/About.jsx` |
| Colours | `tailwind.config.js` and `src/index.css` |

## Notes

- Images load from Unsplash. If any image fails, a branded fallback is shown automatically.
- The enquiry form validates and shows a success state, but does not send data anywhere yet.
  Connect it to a service (Formspree, EmailJS, your own API) in `src/components/Contact.jsx`.
- Contact details and testimonials are sample placeholders — replace before going live.
- Animations respect the operating system's reduced-motion setting.
