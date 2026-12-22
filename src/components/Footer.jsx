import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import Logo from './Logo'
import { contact } from '../data/contact'
import { services } from '../data/services'

const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Services', to: '/#services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Process', to: '/#process' },
  { label: 'Contact', to: '/#contact' },
]

const socials = [
  { label: 'Instagram', icon: Instagram, href: contact.social.instagram },
  { label: 'Facebook', icon: Facebook, href: contact.social.facebook },
  { label: 'LinkedIn', icon: Linkedin, href: contact.social.linkedin },
  { label: 'YouTube', icon: Youtube, href: contact.social.youtube },
]

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">
            Architecture and construction for modern Indian homes — thoughtfully designed, honestly built.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ label, icon: Icon, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center border border-white/20 transition-colors hover:border-accent hover:bg-accent hover:text-primary">
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-accent">Navigate</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {nav.map((n) => (
              <li key={n.label}><Link to={n.to} className="transition-colors hover:text-accent">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-accent">Services</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {services.map((s) => (
              <li key={s.id}><Link to="/#services" className="transition-colors hover:text-accent">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-accent">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li><a href={contact.phoneHref} className="hover:text-accent">{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`} className="break-all hover:text-accent">{contact.email}</a></li>
            <li>{contact.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-6 text-xs text-white/55">
          © {new Date().getFullYear()} AARVAA Architects &amp; Builders. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
